"""회사 홈페이지를 서버에서 빌드해 올린다. 쓰는 법은 cloud_deploy.sh, 정해 둔 값은 cloud_deploy.json.

지키는 것
- 문의함(standalone/data)은 올릴 때도 되돌릴 때도 건드리지 않는다. 올리기 전에 DB 사본을 따로 남긴다.
- 운영에 손대기 전에, 올릴 것을 DB 사본과 함께 다른 포트에 띄워 모든 주소를 지금 운영과 비교한다.
- pm2 정보에는 비밀값이 있다. 화면에 찍지 않는다. 재시작에 --update-env를 쓰지 않는다(비밀값이 지워진다).
- 어느 커밋이 올라가 있는지는 standalone/.deployed-commit에 적는다. 맥의 deploy.sh로 올리면 이 파일이 사라져 «모름»이 된다.
"""
import concurrent.futures
import filecmp
import html
import http.client
import json
import os
import re
import shutil
import signal
import socket
import sqlite3
import subprocess
import sys
import time
from urllib.parse import urlsplit

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with open(os.environ.get("OHI_CONFIG") or os.path.join(ROOT, "scripts/cloud_deploy.json"), encoding="utf-8") as _f:
    C = json.load(_f)
APP, STORE, LOCK = (os.path.expanduser(C[k]) for k in ("app", "backups", "lock"))
HOST = urlsplit(C["site"]).netloc
MARK = ".deployed-commit"
DB = os.path.join(APP, "data/ohitech.db")


class Stop(Exception):
    """운영을 바꾸지 않고 멈춘다."""


def say(*a):
    print(*a, flush=True)


def sh(*cmd, **kw):
    p = subprocess.run(cmd, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, encoding="utf-8", errors="replace", **kw)
    if p.returncode:
        raise Stop("%s 실패(rc=%d)\n%s" % (" ".join(cmd[:3]), p.returncode, p.stdout[-3000:]))
    return p.stdout


def read(path):
    try:
        with open(path, encoding="utf-8") as f:
            return f.read().strip()
    except FileNotFoundError:
        return ""


def write(path, text):
    with open(path + ".tmp", "w", encoding="utf-8") as f:
        f.write(text)
        f.flush()
        os.fsync(f.fileno())
    os.replace(path + ".tmp", path)


# ── 운영 상태 ──────────────────────────────────────────────

def live():
    """pm2가 돌리는 운영 앱. 예상과 다르면 멈춘다."""
    p = subprocess.run(["pm2", "jlist"], stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, encoding="utf-8")
    try:
        apps = [a for a in json.loads(p.stdout[p.stdout.index("["):]) if a["name"] == C["pm2_name"]]
    except ValueError:
        raise Stop("pm2의 답을 읽지 못했다")
    if len(apps) != 1:
        raise Stop("pm2에 %s가 %d개다" % (C["pm2_name"], len(apps)))
    env, pid = apps[0]["pm2_env"], apps[0]["pid"]
    if os.path.realpath(env["pm_exec_path"]) != os.path.realpath(os.path.join(APP, "server.js")):
        raise Stop("pm2가 돌리는 파일이 예상과 다르다: " + env["pm_exec_path"])
    port = env.get("PORT") or (env.get("env") or {}).get("PORT") or 3000
    node = os.path.realpath("/proc/%d/exe" % pid) if env["status"] == "online" and pid else None
    return {"status": env["status"], "pid": pid, "port": int(port), "node": node}


def rows():
    """문의함 등의 줄 수. 내용은 읽지 않는다."""
    db = sqlite3.connect("file:%s?mode=ro" % DB, uri=True, timeout=20)
    try:
        return {t: db.execute('SELECT COUNT(*) FROM "%s"' % t).fetchone()[0] for t in C["tables_never_shrink"]}
    except sqlite3.Error as e:
        raise Stop("문의함을 읽지 못했다: %s" % e)
    finally:
        db.close()


def copy_db(to):
    os.makedirs(os.path.dirname(to), mode=0o700, exist_ok=True)
    os.close(os.open(to, os.O_CREAT | os.O_WRONLY, 0o600))
    a, b = sqlite3.connect("file:%s?mode=ro" % DB, uri=True, timeout=20), sqlite3.connect(to)
    try:
        a.backup(b)
        ok = b.execute("PRAGMA quick_check").fetchone()[0]
    finally:
        a.close()
        b.close()
    if ok != "ok":
        raise Stop("DB 사본이 온전하지 않다: " + ok)


def room():
    with open("/proc/meminfo") as f:
        mem = int(re.search(r"MemAvailable:\s+(\d+)", f.read()).group(1)) // 1024
    disk = shutil.disk_usage(APP).free // 1024 ** 2
    say("서버 여유: 메모리 %dMB(필요 %d) · 디스크 %dMB(필요 %d)" % (mem, C["need_memory_mb"], disk, C["need_disk_mb"]))
    return mem >= C["need_memory_mb"] and disk >= C["need_disk_mb"]


class Hold:
    """서버의 배포 순서 잠금. AI office 배포나 맥의 배포와 겹치지 않게 한다."""

    def __init__(self, what):
        self.who, self.what = "클라우드-회사홈페이지-" + (os.environ.get("GATE_JOB") or str(os.getpid()))[:8], what

    def __enter__(self):
        if not os.path.exists(LOCK):
            raise Stop("배포 순서 잠금이 없다: " + LOCK)
        say(sh("bash", LOCK, "hold", self.who, self.what).strip())

    def __exit__(self, kind, *_):
        try:
            say(sh("bash", LOCK, "release", self.who, "실패" if kind else "끝").strip())
        except Stop as e:
            say("⚠ 잠금을 풀지 못했다. 사람이 풀어야 한다: %s" % e)


# ── 화면 비교 ──────────────────────────────────────────────

def get(port, path):
    c = http.client.HTTPConnection("127.0.0.1", port, timeout=20)
    try:
        c.request("GET", path, headers={"Host": HOST, "X-Forwarded-Proto": "https", "X-Forwarded-Host": HOST, "User-Agent": "ohitech-deploy-check"})
        r = c.getresponse()
        return r.status, r.getheader("Location") or "", r.getheader("X-Robots-Tag") or "", r.read().decode("utf-8", "replace")
    finally:
        c.close()


def local(url):
    u = urlsplit(html.unescape(url))
    return (u.path or "/") + ("?" + u.query if u.query else "") if u.netloc in ("", HOST) else None


def tags(name, text):
    for t in re.findall(r"<%s\b[^>]*>" % name, text):
        yield {k.lower(): html.unescape(v) for k, v in re.findall(r'([\w:-]+)="([^"]*)"', t)}


def look(port, path):
    """검색 노출에 닿는 것만 뽑는다."""
    try:
        status, to, header, body = get(port, path)
    except (OSError, http.client.HTTPException) as e:
        return {"status": 0, "to": repr(e)}
    d = {"status": status, "to": to and (local(to) or to)}
    if path in ("/robots.txt", "/sitemap.xml"):
        d["body"] = body
        return d
    if "<html" not in body[:2000]:
        return d
    metas = list(tags("meta", body))
    title = re.search(r"<title>(.*?)</title>", body, re.S)
    d["title"] = html.unescape(title.group(1)) if title else ""
    d["noindex"] = any("noindex" in x.lower() for x in [header] + [m.get("content", "") for m in metas if m.get("name", "").lower() in ("robots", "googlebot")])
    d["canonical"] = next((x.get("href", "") for x in tags("link", body) if x.get("rel") == "canonical"), "")
    d["owner"] = sorted(m["name"] + "=" + m.get("content", "") for m in metas if "verification" in m.get("name", ""))
    d["images"] = sorted({html.unescape(u) for u in re.findall(r'src="(/_next/image\?[^"]+)"', body)})[:2]
    return d


def site_urls(xml):
    found = re.findall(r"<loc>([^<]+)</loc>", xml) + re.findall(r'<xhtml:link[^>]*href="([^"]+)"', xml)
    return sorted({p for p in map(local, found) if p})


def snapshot(port, extra=()):
    """사이트맵의 모든 주소와 옛 주소를 연다."""
    paths = set(C["more_paths"]) | set(site_urls(look(port, "/sitemap.xml").get("body", ""))) | {"/"} | set(extra)
    with concurrent.futures.ThreadPoolExecutor(4) as ex:
        out = dict(zip(sorted(paths), ex.map(lambda p: look(port, p), sorted(paths))))
        more = sorted({u for d in out.values() for u in d.get("images", [])} | {d["to"] for d in out.values() if d["to"].startswith("/")} - set(out))
        out.update(zip(more, ex.map(lambda p: look(port, p), more)))
    return out


def blocks_all(robots):
    return bool(re.search(r"(?mi)^\s*disallow:\s*/\s*$", robots))


def compare(old, new, allow=()):
    """(막을 것, 알릴 것)"""
    bad, note = [], []
    for p, a in old.items():
        b = new.get(p, {"status": 0, "to": "열어 보지 않음"})
        errs = []
        if a["status"] == 200 and b["status"] != 200:
            end = new.get(b["to"], {})
            if b["status"] in (301, 308) and end.get("status") == 200:
                note.append("%s → %s로 넘어감" % (p, b["to"]))
            else:
                errs.append("열리지 않음(%s %s)" % (b["status"], b["to"]))
        elif a["status"] in (301, 302, 307, 308):
            end = b if b["status"] == 200 else new.get(b["to"], {})
            if end.get("status") != 200 and (b["status"], b["to"]) != (a["status"], a["to"]):
                errs.append("옛 주소가 넘어가지 않음(%s %s)" % (b["status"], b["to"]))
        if a["status"] == b["status"] == 200 and "title" in a:
            if "title" not in b:
                errs.append("html이 아니게 됨")
            else:
                if b["noindex"] and not a["noindex"]:
                    errs.append("검색을 막는 표시(noindex)가 생김")
                if a["canonical"] and urlsplit(b["canonical"]).netloc != urlsplit(a["canonical"]).netloc:
                    errs.append("대표 주소(canonical)가 사라지거나 다른 사이트를 가리킴")
                elif a["canonical"] != b["canonical"]:
                    note.append("%s 대표 주소: %s → %s" % (p, a["canonical"], b["canonical"]))
                if set(a["owner"]) - set(b["owner"]):
                    errs.append("검색엔진 소유 확인 표시가 사라짐")
                if a["title"] != b["title"]:
                    note.append("%s 제목: %s → %s" % (p, a["title"], b["title"]))
        if p == "/robots.txt" and blocks_all(b.get("body", "")) and not blocks_all(a.get("body", "")):
            errs.append("검색 로봇을 모두 막음")
        if p == "/sitemap.xml" and b["status"] == 200:
            x, y = set(site_urls(a.get("body", ""))), set(site_urls(b["body"]))
            if x and not y:
                errs.append("사이트맵이 비었음")
            note += ["사이트맵에서 빠짐: " + u for u in sorted(x - y)] + ["사이트맵에 더해짐: " + u for u in sorted(y - x)]
        for e in errs:
            (note if p in allow else bad).append("%s %s%s" % (p, e, " — 허락함" if p in allow else ""))
    bad += ["%s 새 주소가 열리지 않음(%s)" % (p, b["status"]) for p, b in new.items()
            if p not in old and p not in allow and (b["status"] == 0 or b["status"] >= 400)]
    return bad, note


def redirects(folder):
    """next.config의 옛 주소 가운데 변수 없는 것"""
    text = read(os.path.join(folder, ".next/routes-manifest.json"))
    return [r["source"] for r in json.loads(text).get("redirects", []) if not r.get("internal") and re.fullmatch(r"/[\w./-]*", r["source"])] if text else []


# ── 빌드와 파일 비교 ───────────────────────────────────────

def build(node):
    if os.environ.get("OHI_BUILT"):  # 시험에서만
        return os.environ["OHI_BUILT"]
    env = dict(os.environ, PATH=os.path.dirname(node) + ":" + os.environ["PATH"], NEXT_TELEMETRY_DISABLED="1", CI="1",
               npm_config_cache=os.path.join(os.environ.get("GATE_CACHE") or os.path.join(ROOT, ".npm-cache"), "npm"))
    t = time.time()
    # 운영과 같은 node로 짓는다. 그래야 better-sqlite3 바이너리가 맞는다
    sh("nice", "-n", "15", "npm", "ci", "--no-audit", "--no-fund", cwd=ROOT, env=env)
    sh("nice", "-n", "15", "npm", "run", "build", cwd=ROOT, env=env)
    new = os.path.join(ROOT, ".next/standalone")
    for f in ("server.js", "public/robots.txt", ".next/static", ".next/BUILD_ID"):
        if not os.path.exists(os.path.join(new, f)):
            raise Stop("빌드 결과에 %s가 없다" % f)
    say("빌드 됨: %d초 · node %s" % (time.time() - t, sh(node, "-v").strip()))
    return new


def files(folder):
    """빌드할 때마다 달라지는 것을 뺀, 비교할 수 있는 파일"""
    out = set()
    build_id = read(os.path.join(folder, ".next/BUILD_ID"))
    for top in ("public", ".next/static", ".next/server"):
        for d, _, names in os.walk(os.path.join(folder, top)):
            for n in names:
                p = os.path.relpath(os.path.join(d, n), folder)
                if n == ".DS_Store" or (build_id and build_id in p.split("/")):
                    continue
                if top == ".next/server" and (not n.endswith(".js") or n == "server-reference-manifest.js"):
                    continue
                out.add(p)
    return out


def changed(new):
    a, b = files(APP), files(new)
    diff = {p for p in a & b if not filecmp.cmp(os.path.join(APP, p), os.path.join(new, p), shallow=False)}
    return sorted(b - a), sorted(diff), sorted(a - b)


def show(title, items, most=25):
    if items:
        say("%s %d개" % (title, len(items)))
        for i in items[:most]:
            say("  " + i)
        if len(items) > most:
            say("  … 그 밖 %d개" % (len(items) - most))


def orphans(new):
    """운영의 public에만 있고 그 커밋에는 없던 파일. 누군가 서버에 직접 넣은 것이라 지우면 안 될 수 있다."""
    gone = [p for p in changed(new)[2] if p.startswith("public/")]
    mark = read(os.path.join(APP, MARK))
    known = set()
    if re.fullmatch(r"[0-9a-f]{40}", mark):
        p = subprocess.run(["git", "-c", "core.quotepath=off", "ls-tree", "-r", "--name-only", mark, "public"], cwd=ROOT,
                           stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, encoding="utf-8")
        known = set(p.stdout.splitlines())
    return [p for p in gone if p not in known]


def wait_up(port, alive, sec):
    end = time.time() + sec
    while time.time() < end:
        if not alive():
            return False
        try:
            if get(port, "/robots.txt")[0] == 200:
                return True
        except (OSError, http.client.HTTPException):
            pass
        time.sleep(.5)
    return False


def rehearse(new, node, paths):
    """올릴 것을 DB 사본과 함께 다른 포트에 띄워 본다. 메일 설정이 없어 아무것도 보내지 않는다."""
    data = os.path.join(new, "data")
    shutil.rmtree(data, ignore_errors=True)
    copy_db(os.path.join(data, "ohitech.db"))
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        port = s.getsockname()[1]
    env = {k: os.environ[k] for k in ("HOME", "PATH", "LANG", "GATE_JOB") if k in os.environ}
    p = subprocess.Popen([node, "server.js"], cwd=new, env=dict(env, PORT=str(port), HOSTNAME="127.0.0.1"),
                         stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        if not wait_up(port, lambda: p.poll() is None, C["start_wait_sec"]):
            raise Stop("미리 띄워 봤지만 켜지지 않는다")
        return snapshot(port, paths)
    finally:
        p.kill()
        p.wait()
        shutil.rmtree(data, ignore_errors=True)  # 문의 내용이 든 사본을 남기지 않는다


# ── 올리기와 되돌리기 ──────────────────────────────────────

def put(src):
    # ⛔ --checksum을 빼지 말 것. npm이 푼 파일은 시각이 모두 1985년이라, 크기까지 같으면 바뀐 파일을 건너뛴다
    sh("rsync", "-a", "--checksum", "--delete", "--exclude=/data", src + "/", APP + "/")


def restart():
    before = live()["pid"]
    p = subprocess.run(["pm2", "restart", C["pm2_name"]], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if p.returncode:
        raise RuntimeError("pm2 재시작 실패(rc=%d)" % p.returncode)
    now = live()
    if now["pid"] == before or not wait_up(now["port"], lambda: live()["status"] in ("online", "launching"), C["start_wait_sec"]):
        raise RuntimeError("다시 켠 뒤 답이 없다")
    time.sleep(2)
    if live()["pid"] != now["pid"]:
        raise RuntimeError("켜졌다가 다시 죽는다")
    return now


def through_nginx():
    p = subprocess.run(["curl", "-s", "-o", "/dev/null", "-m", "20", "-w", "%{http_code}", "--resolve", HOST + ":443:127.0.0.1", C["site"] + "/"],
                       stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, encoding="utf-8")
    return p.stdout


def history():
    base = os.path.join(STORE, "backups")
    out = []
    for n in sorted(os.listdir(base)) if os.path.isdir(base) else []:
        text = read(os.path.join(base, n, "info.json"))
        if text:
            out.append(dict(json.loads(text), dir=os.path.join(base, n)))
    return out


def mark(b, state):
    b["state"] = state
    write(os.path.join(b["dir"], "info.json"), json.dumps({k: v for k, v in b.items() if k != "dir"}, ensure_ascii=False))


def restore(b):
    """코드만 직전으로. DB는 그대로 둔다(마이그레이션은 더하기만 하므로 옛 코드도 돈다)."""
    put(os.path.join(b["dir"], "code"))
    restart()
    mark(b, "rolled_back")


def prune():
    old = history()[:-C["keep_backups"]]
    for b in old:
        shutil.rmtree(b["dir"])


def deploy(sha, args):
    allow = {a[8:] for a in args if a.startswith("--allow=")}
    drop = {a[7:] for a in args if a.startswith("--drop=")}
    if [a for a in args if not a.startswith(("--allow=", "--drop="))]:
        raise Stop("모르는 인자가 있다. 쓰는 법은 scripts/cloud_deploy.sh")
    if not room():
        raise Stop("서버의 메모리나 디스크가 모자라 시작하지 않는다")
    with Hold("홈페이지 배포 " + sha[:7]):
        if any(b["state"] == "installing" for b in history()):
            raise Stop("앞 배포가 올리는 도중에 끊겼다. 먼저 rollback을 한다")
        now = live()
        if now["status"] != "online":
            raise Stop("운영이 켜져 있지 않다(%s). 비교할 기준이 없어 배포하지 않는다" % now["status"])
        new = build(now["node"])
        write(os.path.join(new, MARK), sha + "\n")
        add, diff, gone = changed(new)
        say("바뀌는 파일: 더함 %d · 고침 %d · 지움 %d" % (len(add), len(diff), len(gone)))
        stray = [p for p in orphans(new) if p not in drop]
        if stray:
            show("운영에만 있는 파일이 지워지게 된다:", stray)
            raise Stop("저장소에 넣거나, 지워도 되면 --drop=<파일>을 준다")
        olds = redirects(APP)
        before = snapshot(now["port"], olds)
        paths = set(before) | set(redirects(new))
        bad, note = compare(before, rehearse(new, now["node"], paths), allow)
        show("달라지는 것", note)
        if bad:
            show("미리 띄운 것에서 문제:", bad)
            raise Stop("운영은 바꾸지 않았다")
        say("미리 띄워 봄: 주소 %d개 확인, 문제 없음" % len(before))

        count = rows()
        stamp = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
        b = {"dir": os.path.join(STORE, "backups", stamp), "from": read(os.path.join(APP, MARK)), "to": sha, "state": "prepared"}
        os.makedirs(b["dir"], mode=0o700)
        copy_db(os.path.join(b["dir"], "ohitech.db"))
        sh("rsync", "-a", "--exclude=/data", APP + "/", os.path.join(b["dir"], "code") + "/")
        say("백업: " + b["dir"])
        try:
            mark(b, "installing")
            put(new)
            port = restart()["port"]
            bad, _ = compare(before, snapshot(port, paths), allow)
            after = rows()
            bad += ["%s 줄이 줄었음(%d → %d)" % (t, n, after.get(t, 0)) for t, n in count.items() if after.get(t, 0) < n]
            web = through_nginx()
            if web != "200":
                bad.append("바깥 주소가 열리지 않음(%s)" % web)
            if bad:
                show("올린 뒤 문제:", bad)
                raise RuntimeError("올린 뒤 검사에서 떨어졌다")
            mark(b, "live")
        except BaseException as e:
            signal.signal(signal.SIGTERM, signal.SIG_IGN)
            say("실패: %s" % e)
            try:
                restore(b)
            except BaseException as e2:
                say("⛔ 되돌리지도 못했을 수 있다: %s — 지금 사이트를 직접 보고, rollback을 한다" % e2)
                return 1
            bad, _ = compare(before, snapshot(live()["port"], paths))
            show("되돌린 뒤에도 남은 문제:", bad)
            say("올리기 전으로 이미 되돌렸다. rollback을 또 하지 말 것" if not bad else "⛔ 사람이 봐야 한다")
            return 1
        prune()
        say("배포 됨: %s · 주소 %d개 · 문의함 등 줄 수 그대로" % (sha[:7], len(before)))
    return 0


def rollback(args):
    if args:
        raise Stop("rollback은 인자를 받지 않는다")
    with Hold("홈페이지 되돌리기"):
        done = [b for b in history() if b["state"] in ("live", "installing")]
        if not done:
            raise Stop("되돌릴 배포가 없다")
        b = done[-1]
        here = read(os.path.join(APP, MARK))
        if b["state"] == "live" and here != b["to"]:
            raise Stop("그 뒤에 다른 길(맥)로 올린 것이 있다. 되돌리면 그것이 사라져 멈춘다")
        count = rows()
        try:
            restore(b)
        except (RuntimeError, Stop) as e:
            say("⛔ 파일은 되돌렸지만 사이트가 켜지지 않았을 수 있다: %s" % e)
            return 1
        snap = snapshot(live()["port"], redirects(APP))
        bad = ["%s (%s)" % (p, d["status"]) for p, d in snap.items() if d["status"] == 0 or d["status"] >= 500]
        bad += ["%s 줄이 줄었음" % t for t, n in rows().items() if n < count[t]]
        web = through_nginx()
        if web != "200":
            bad.append("바깥 주소가 열리지 않음(%s)" % web)
        show("되돌린 뒤 문제:", bad)
        say("되돌림: %s → %s · 문의함은 그대로" % (b["to"][:7], b["from"][:7] or "맥에서 올린 판"))
    return 1 if bad else 0


def check(sha, args):
    if args not in ([], ["build"]):
        raise Stop("check가 받는 인자는 build뿐이다")
    ok = room()
    now = live()
    say("운영: %s · 포트 %d · node %s" % (now["status"], now["port"], sh(now["node"], "-v").strip() if now["node"] else "?"))
    say(sh("bash", LOCK, "status").strip() if os.path.exists(LOCK) else "⚠ 배포 순서 잠금이 없다: " + LOCK)
    say("줄 수: " + " · ".join("%s %d" % x for x in rows().items()))
    for b in history():
        say("백업 %s: %s → %s · %s" % (os.path.basename(b["dir"]), b["from"][:7] or "맥에서 올린 판", b["to"][:7], b["state"]))
        ok = ok and b["state"] != "installing"
    before = snapshot(now["port"], redirects(APP))
    bad = ["%s (%s)" % (p, d["status"]) for p, d in before.items() if d["status"] == 0 or d["status"] >= 400]
    bad += [p + " 검색을 막는 표시(noindex)" for p in site_urls(before["/sitemap.xml"].get("body", "")) if before.get(p, {}).get("noindex")]
    web = through_nginx()
    if web != "200":
        bad.append("바깥 주소가 열리지 않음(%s)" % web)
    show("운영의 문제:", bad)
    if not bad:
        say("주소 %d개 모두 정상 · 바깥 주소 %s" % (len(before), web))
    here = read(os.path.join(APP, MARK))
    if here:
        if here != sha:
            say("운영은 %s. 배포하면 바뀌는 것:\n%s" % (here[:7], sh("git", "-c", "core.quotepath=off", "diff", "--stat=150", here, sha, cwd=ROOT).rstrip()))
        else:
            say("운영은 이 커밋이다: " + sha[:7])
    else:
        say("운영이 어느 커밋인지 모른다(맥에서 올림). 견주려면 check -- build")
    if args:
        if not ok:
            raise Stop("서버 여유가 모자라거나 끊긴 배포가 있어 빌드하지 않는다")
        with Hold("홈페이지 빌드 시험(운영은 그대로)"):
            new = build(now["node"])
            add, diff, gone = changed(new)
            show("더해질 파일", add)
            show("고쳐질 파일", diff)
            show("지워질 파일", gone)
            show("⚠ 그 가운데 서버에 직접 넣은 것으로 보이는 파일", orphans(new))
            if not add + diff + gone:
                say("운영 파일과 모두 같다")
            hurt, note = compare(before, rehearse(new, now["node"], set(before) | set(redirects(new))))
            show("달라지는 것", note)
            show("미리 띄운 것에서 문제:", hurt)
            if not hurt:
                say("미리 띄워 봄: 주소 %d개 확인, 문제 없음" % len(before))
            bad += hurt
    return 1 if bad or not ok else 0


def main(argv):
    if len(argv) < 2 or argv[0] not in ("check", "deploy", "rollback") or not re.fullmatch(r"[0-9a-f]{40}", argv[1]):
        say("쓰는 법은 scripts/cloud_deploy.sh")
        return 2

    # 창구가 멈추라고 하면(TERM) 예외로 바꿔, 띄운 것·문의 사본·잠금을 정리하고 올리던 것은 되돌린다
    def term(*_):
        signal.signal(signal.SIGTERM, signal.SIG_IGN)
        raise RuntimeError("창구가 멈추라고 했다")
    signal.signal(signal.SIGTERM, term)
    try:
        return {"check": lambda: check(argv[1], argv[2:]), "deploy": lambda: deploy(argv[1], argv[2:]), "rollback": lambda: rollback(argv[2:])}[argv[0]]()
    except Stop as e:
        say("멈춤: %s" % e)
        return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
