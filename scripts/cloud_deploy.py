"""회사 홈페이지를 서버에서 빌드해 올린다. 쓰는 법은 cloud_deploy.sh, 정해 둔 값은 cloud_deploy.json.

지키는 것
- 문의함(standalone/data)은 올릴 때도 되돌릴 때도 건드리지 않는다. 올리기 전에 DB 사본을 따로 남긴다.
- 운영에 손대기 전에, 올릴 것을 DB 사본과 함께 다른 포트에 띄워 모든 주소를 지금 운영과 비교한다.
- pm2 정보에는 비밀값이 있다. 화면에 찍지 않는다. 재시작에 --update-env를 쓰지 않는다(비밀값이 지워진다).
- standalone/.env*도 건드리지 않는다. 2026-12-10에 배포가 이 파일을 지워 비밀값을 잃은 적이 있다.
- 어느 커밋이 올라가 있는지는 standalone/.deployed-commit에 적는다. 맥의 deploy.sh로 올리면 이 파일이 사라져 «모름»이 된다.
  올리거나 되돌리는 동안에는 «busy»라고 적는다. 도중에 끊긴 것과, 그 뒤 맥에서 새로 올린 것을 가르는 표시다.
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
MARK, BUSY = ".deployed-commit", "busy"
KEEP = ("--exclude=/data", "--exclude=/.env*", "--exclude=/" + MARK)  # 올릴 때도 되돌릴 때도 그대로 두는 것
DB = os.path.join(APP, "data/ohitech.db")


class Stop(Exception):
    """운영을 바꾸지 않고 멈춘다."""


def say(*a):
    print(*a, flush=True)


def sh(*cmd, **kw):
    p = subprocess.run(cmd, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, encoding="utf-8", errors="replace", **kw)
    if p.returncode:
        raise Stop("%s 실패(rc=%d)\n%s" % (" ".join(cmd[-3:]), p.returncode, p.stdout[-3000:]))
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


def rows(path=DB):
    """문의함 등의 줄 수. 내용은 읽지 않는다. 없는 표는 뺀다."""
    db = None
    try:
        db = sqlite3.connect("file:%s?mode=ro" % path, uri=True, timeout=20)
        have = {r[0] for r in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
        return {t: db.execute('SELECT COUNT(*) FROM "%s"' % t).fetchone()[0] for t in C["tables_never_shrink"] if t in have}
    except sqlite3.Error as e:
        raise Stop("문의함을 읽지 못했다: %s" % e)
    finally:
        if db:
            db.close()


def shrunk(before, after):
    return ["%s 줄이 줄었음(%d → %d)" % (t, n, after.get(t, 0)) for t, n in before.items() if after.get(t, 0) < n]


def copy_db(to):
    os.makedirs(os.path.dirname(to), mode=0o700, exist_ok=True)
    os.close(os.open(to, os.O_CREAT | os.O_WRONLY, 0o600))
    a, b = sqlite3.connect("file:%s?mode=ro" % DB, uri=True, timeout=20), sqlite3.connect(to)
    try:
        a.backup(b)
        ok = b.execute("PRAGMA quick_check").fetchone()[0]
    except sqlite3.Error as e:
        ok = str(e)
    finally:
        a.close()
        b.close()
    if ok != "ok":
        raise Stop("DB 사본이 온전하지 않다: " + ok)


def disk_mb():
    return shutil.disk_usage(APP).free // 1024 ** 2


def room():
    with open("/proc/meminfo") as f:
        mem = int(re.search(r"MemAvailable:\s+(\d+)", f.read()).group(1)) // 1024
    disk = disk_mb()
    say("서버 여유: 메모리 %dMB(필요 %d) · 디스크 %dMB(필요 %d)" % (mem, C["need_memory_mb"], disk, C["need_disk_mb"]))
    return mem >= C["need_memory_mb"] and disk >= C["need_disk_mb"]


class Hold:
    """서버의 배포 순서 잠금. AI office 배포나 맥의 배포와 겹치지 않게 한다.

    이름에 작업 번호를 넣지 않는다. 작업이 강제로 끝나 잠금이 남아도 다음 작업이 이어받아 되돌릴 수 있다.
    같은 프로젝트의 작업이 하나씩만 도는 것은 창구가 지킨다."""
    who = "클라우드-회사홈페이지"

    def __init__(self, what):
        self.what = what

    @classmethod
    def mine(cls):
        return "잡힘 — %s ·" % cls.who in sh("bash", LOCK, "status")

    def __enter__(self):
        if not os.path.exists(LOCK):
            raise Stop("배포 순서 잠금이 없다: " + LOCK)
        try:
            say(sh("bash", LOCK, "hold", self.who, self.what).strip())
        except BaseException:
            if self.mine():  # 잡힌 직후에 멈추라는 말을 들었다
                self.__exit__(Stop)
            raise

    def __exit__(self, kind, *_):
        try:
            say(sh("bash", LOCK, "release", self.who, "실패" if kind else "끝").strip())
        except Stop as e:
            say("⚠ 잠금을 풀지 못했다. 사람이 풀어야 한다: %s" % e)


# ── 화면 비교 ──────────────────────────────────────────────

def get(port, path):
    c = http.client.HTTPConnection("127.0.0.1", port, timeout=10)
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


def hidden(text):
    """robots 메타나 X-Robots-Tag가 검색을 막는가. none은 noindex와 같은 뜻이다."""
    return any(re.fullmatch(r"((?!max-)[\w-]+:\s*)?(noindex|none)", t.strip()) for t in re.sub(r"(?<!:)\s+", ",", text.lower().strip()).split(","))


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
    d["noindex"] = any(map(hidden, [header] + [m.get("content", "") for m in metas if m.get("name", "").lower() in ("robots", "googlebot", "yeti", "bingbot")]))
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
    ex = concurrent.futures.ThreadPoolExecutor(4)
    try:
        out = dict(zip(sorted(paths), ex.map(lambda p: look(port, p), sorted(paths))))
        more = sorted({u for d in out.values() for u in d.get("images", [])} | {d["to"] for d in out.values() if d["to"].startswith("/")} - set(out))
        out.update(zip(more, ex.map(lambda p: look(port, p), more)))
    finally:
        ex.shutdown(cancel_futures=True)  # 멈추라는 말을 들으면 남은 주소를 기다리지 않는다
    return out


def robots_block(text, bot, path):
    """robots.txt가 이 로봇에게 이 주소를 막는가(RFC 9309: 가장 긴 규칙이 이기고, 같으면 허용)."""
    groups, names, open_ = {}, [], False
    for line in text.lstrip("\ufeff").splitlines():
        key, _, val = line.split("#")[0].partition(":")
        key, val = key.strip().lower(), val.strip()
        if key == "user-agent":
            val = val.split("/")[0].strip().lower()  # Googlebot/2.1 → googlebot
            names = names + [val] if open_ else [val]
            open_ = True
            for n in names:
                groups.setdefault(n, [])
        elif key in ("allow", "disallow"):
            open_ = False
            for n in names if val else []:
                groups[n].append((len(val), key == "allow", val))
    best = (0, True)
    for size, ok, val in groups.get(bot.lower(), groups.get("*", [])):
        if re.match(re.escape(val).replace(r"\*", ".*").replace(r"\$", "$"), path):
            best = max(best, (size, ok))
    return not best[1]


def allowed(path, allow):
    """--allow=/about은 /about?lang=en 같은 언어 판도 함께 허락한다(창구는 인자에 ?를 받지 않는다)."""
    return path.split("?")[0] in allow


def shaky(snap, allow=()):
    """비교 기준으로 쓸 수 없는 까닭. 기준이 깨져 있으면 검사가 비어도 «문제 없음»이 된다."""
    out = [p + " (%s)" % snap[p]["status"] for p in ("/", "/robots.txt", "/sitemap.xml") if snap[p]["status"] != 200 and not (p == "/" and p in allow)]
    if not site_urls(snap["/sitemap.xml"].get("body", "")):
        out.append("사이트맵에 주소가 없음")
    return out + ["%s (%s)" % (p, d["status"]) for p, d in snap.items() if not allowed(p, allow) and (d["status"] == 0 or d["status"] >= 500)]


def solid(snap, allow):
    weak = shaky(snap, allow) + ([] if "/" in allow or through_nginx() == "200" else ["바깥 주소가 열리지 않음"])
    if weak:
        show("지금 운영에 문제가 있어 비교 기준으로 쓸 수 없다:", weak)
        raise Stop("운영은 바꾸지 않았다")


def compare(old, new, allow=()):
    """(막을 것, 알릴 것)"""
    bad, note = [], []

    def err(p, e):
        line = "%s %s" % (p, e)
        if allowed(p, allow):
            note.append(line + " — 허락함")
        elif line not in bad:
            bad.append(line)

    for p, a in old.items():
        b = new.get(p, {"status": 0, "to": "열어 보지 않음"})
        if a["status"] == 200 and b["status"] != 200:
            if b["status"] in (301, 308) and new.get(b["to"], {}).get("status") == 200:
                note.append("%s → %s로 넘어감" % (p, b["to"]))
            else:
                err(p, "열리지 않음(%s %s)" % (b["status"], b["to"]))
        elif a["status"] in (301, 302, 307, 308) and (b["status"], b["to"]) != (a["status"], a["to"]):
            end = b if b["status"] == 200 else new.get(b["to"], {})
            if end.get("status") != 200:
                err(p, "옛 주소가 넘어가지 않음(%s %s)" % (b["status"], b["to"]))
            else:
                note.append("%s 넘기는 곳: %s %s → %s %s" % (p, a["status"], a["to"], b["status"], b["to"]))
        if a["status"] == b["status"] == 200 and "title" in a:
            if "title" not in b:
                err(p, "html이 아니게 됨")
                continue
            if b["noindex"] and not a["noindex"]:
                err(p, "검색을 막는 표시(noindex)가 생김")
            if a["canonical"] and a["canonical"] != b["canonical"]:
                err(p, "대표 주소(canonical)가 바뀜(%s → %s)" % (a["canonical"], b["canonical"] or "없음"))
            elif a["canonical"] != b["canonical"]:
                note.append("%s 대표 주소가 새로 생김: %s" % (p, b["canonical"]))
            if set(a["owner"]) - set(b["owner"]):
                err(p, "검색엔진 소유 확인 표시가 사라짐")
            if a["title"] != b["title"]:
                note.append("%s 제목: %s → %s" % (p, a["title"], b["title"]))

    x, y = (set(site_urls(s["/sitemap.xml"].get("body", ""))) for s in (old, new))
    if not y:
        err("/sitemap.xml", "사이트맵이 비었음")
    for p in sorted(x - y):
        err(p, "사이트맵에서 빠짐")
    note += ["사이트맵에 더해짐: " + p for p in sorted(y - x)]
    ra, rb = (s["/robots.txt"].get("body", "") for s in (old, new))
    for p in sorted(y | {"/", "/_next/static/x.js", "/images/x.jpg"}):  # 뒤의 둘은 구글이 화면을 그릴 때 쓰는 것
        if new.get(p, {}).get("noindex") and not old.get(p, {}).get("noindex"):
            err(p, "검색을 막는 표시(noindex)가 생김")
        shut = [bot for bot in C["bots"] if robots_block(rb, bot, p) and not robots_block(ra, bot, p)]
        if shut:
            err(p, "robots.txt가 막음(%s)" % ", ".join(shut))
    for p, b in new.items():
        if p not in old and (b["status"] == 0 or b["status"] >= 400):
            err(p, "새 주소가 열리지 않음(%s)" % b["status"])
    return bad, note


def redirects(folder):
    """next.config의 옛 주소. 끝의 «/:path*»는 예시 낱말로 채운다."""
    text = read(os.path.join(folder, ".next/routes-manifest.json"))
    paths = [re.sub(r"/:\w+[*+]?$", "/deploy-check", r["source"]) for r in json.loads(text).get("redirects", []) if not r.get("internal")] if text else []
    show("확인하지 못하는 옛 주소 규칙", [p for p in paths if not re.fullmatch(r"/[\w./-]*", p)])
    return [p for p in paths if re.fullmatch(r"/[\w./-]*", p)]


# ── 빌드와 파일 비교 ───────────────────────────────────────

def first_to_die(*cmd):
    """메모리가 모자라면 이 명령이 먼저 끝나게 한다. 같은 서버의 AI office와 운영 홈페이지를 지킨다."""
    return ("sh", "-c", 'echo 1000 > /proc/self/oom_score_adj; exec "$@"', "sh") + cmd


def build(node):
    if os.environ.get("OHI_BUILT"):  # 시험에서만
        return os.environ["OHI_BUILT"]
    env = dict(os.environ, PATH=os.path.dirname(node) + ":" + os.environ["PATH"], NEXT_TELEMETRY_DISABLED="1", CI="1",
               npm_config_cache=os.path.join(os.environ.get("GATE_CACHE") or os.path.join(ROOT, ".npm-cache"), "npm"))
    t = time.time()
    # 운영과 같은 node로 짓는다. 그래야 better-sqlite3 바이너리가 맞는다
    sh(*first_to_die("nice", "-n", "15", "npm", "ci", "--no-audit", "--no-fund"), cwd=ROOT, env=env)
    sh(*first_to_die("nice", "-n", "15", "npm", "run", "build"), cwd=ROOT, env=env)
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
    """운영에만 있고 그 커밋에는 없던 파일. 누군가 서버에 직접 넣은 것이라 지우면 안 될 수 있다. 이름만 본다."""
    top = set(os.listdir(APP)) - set(os.listdir(new)) - {"data", MARK, MARK + ".tmp", ".DS_Store"}
    gone = [p for p in changed(new)[2] if p.startswith("public/")] + sorted(n for n in top if not n.startswith(".env"))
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
    data, p = os.path.join(new, "data"), None
    copy = os.path.join(data, "ohitech.db")
    env = {k: os.environ[k] for k in ("HOME", "PATH", "LANG", "GATE_JOB") if k in os.environ}
    try:
        shutil.rmtree(data, ignore_errors=True)
        copy_db(copy)
        had = rows(copy)
        with socket.socket() as s:
            s.bind(("127.0.0.1", 0))
            port = s.getsockname()[1]
        p = subprocess.Popen(first_to_die(node, "server.js"), cwd=new, env=dict(env, PORT=str(port), HOSTNAME="127.0.0.1"),
                             stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if not wait_up(port, lambda: p.poll() is None, C["start_wait_sec"]):
            raise Stop("미리 띄워 봤지만 켜지지 않는다")
        snap = snapshot(port, paths)
        lost = shrunk(had, rows(copy))
        if lost:
            raise Stop("새 판을 켜면 문의함이 줄어든다: " + " · ".join(lost))
        return snap
    finally:
        if p:
            p.kill()
            p.wait()
        shutil.rmtree(data, ignore_errors=True)  # 문의 내용이 든 사본을 남기지 않는다


# ── 올리기와 되돌리기 ──────────────────────────────────────

def put(src):
    # ⛔ --checksum을 빼지 말 것. npm이 푼 파일은 시각이 모두 1985년이라, 크기까지 같으면 바뀐 파일을 건너뛴다
    sh("rsync", "-a", "--checksum", "--delete", *KEEP, src + "/", APP + "/")


def restart():
    before = live()["pid"]
    p = subprocess.run(["pm2", "restart", C["pm2_name"]], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if p.returncode:
        raise RuntimeError("pm2 재시작 실패(rc=%d)" % p.returncode)
    now = live()
    if now["pid"] == before or not wait_up(now["port"], lambda: live()["status"] in ("online", "launching"), C["start_wait_sec"]):
        raise RuntimeError("다시 켠 뒤 답이 없다")
    time.sleep(2)
    then = live()
    if then["pid"] != now["pid"] or then["status"] != "online":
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


def set_mark(text):
    path = os.path.join(APP, MARK)
    if text:
        write(path, text + "\n")
    elif os.path.exists(path):
        os.remove(path)


def restore(b):
    """코드만 직전으로. DB는 그대로 둔다(마이그레이션은 더하기만 하므로 옛 코드도 돈다). 도중에 끊기면 다시 할 수 있다."""
    set_mark(BUSY)
    mark(b, "installing")
    put(os.path.join(b["dir"], "code"))
    restart()
    set_mark(b["from"])
    mark(b, "rolled_back")


def cut_short():
    """올리거나 되돌리다 끊긴 배포. 그 뒤 맥에서 새로 올렸으면 끝난 일로 본다."""
    b = next((b for b in reversed(history()) if b["state"] == "installing"), None)
    return b if b and read(os.path.join(APP, MARK)) == BUSY else None


def prune():
    """성공한 배포의 백업은 정한 수만, 실패한 것은 마지막 하나만 남긴다. 만들다 만 것은 지운다."""
    base, h = os.path.join(STORE, "backups"), history()
    keep = [b for b in h if b["state"] == "live"][-C["keep_backups"]:] + [b for b in h if b["state"] in ("installing", "rolled_back")][-1:]
    for n in os.listdir(base) if os.path.isdir(base) else []:
        path = os.path.join(base, n)
        if re.fullmatch(r"\d{8}T\d{6}Z", n) and path not in [b["dir"] for b in keep]:
            shutil.rmtree(path)


def deploy(sha, args):
    allow = {a[8:] for a in args if a.startswith("--allow=")}
    drop = {a[7:] for a in args if a.startswith("--drop=")}
    if [a for a in args if not a.startswith(("--allow=", "--drop="))]:
        raise Stop("모르는 인자가 있다. 쓰는 법은 scripts/cloud_deploy.sh")
    if not room():
        raise Stop("서버의 메모리나 디스크가 모자라 시작하지 않는다")
    with Hold("홈페이지 배포 " + sha[:7]):
        if cut_short():
            raise Stop("앞 배포가 올리는 도중에 끊겼다. 먼저 rollback을 한다")
        for old in history():  # 끊긴 뒤 맥에서 새로 올려 끝난 일. 남겨 두면 다음에 끊겼을 때 엉뚱한 판으로 되돌린다
            if old["state"] == "installing":
                mark(old, "rolled_back")
        now = live()
        if now["status"] != "online":
            raise Stop("운영이 켜져 있지 않다(%s). 비교할 기준이 없어 배포하지 않는다" % now["status"])
        prune()
        olds = redirects(APP)
        before = snapshot(now["port"], olds)
        solid(before, allow)
        new = build(now["node"])
        add, diff, gone = changed(new)
        say("바뀌는 파일: 더함 %d · 고침 %d · 지움 %d" % (len(add), len(diff), len(gone)))
        stray = [p for p in orphans(new) if p not in drop]
        if stray:
            show("운영에만 있는 파일이 지워지게 된다:", stray)
            raise Stop("저장소에 넣거나, 지워도 되면 --drop=<파일>을 준다")
        before = snapshot(now["port"], olds)  # 빌드하는 사이 바뀐 것까지 담는다
        solid(before, allow)
        paths = set(before) | set(redirects(new))
        bad, note = compare(before, rehearse(new, now["node"], paths), allow)
        show("달라지는 것", note)
        if bad:
            show("미리 띄운 것에서 문제:", bad)
            raise Stop("운영은 바꾸지 않았다")
        say("미리 띄워 봄: 주소 %d개 확인, 문제 없음" % len(before))

        if disk_mb() < C["need_disk_after_build_mb"]:
            raise Stop("빌드한 뒤 디스크가 %dMB뿐이다. 문의 저장까지 막힐 수 있어 올리지 않는다" % disk_mb())
        stamp = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
        here = read(os.path.join(APP, MARK))
        b = {"dir": os.path.join(STORE, "backups", stamp), "from": here if here != BUSY else "", "to": sha, "state": "prepared"}
        os.makedirs(b["dir"], mode=0o700)
        try:
            copy_db(os.path.join(b["dir"], "ohitech.db"))
            sh("rsync", "-a", *KEEP, APP + "/", os.path.join(b["dir"], "code") + "/")
        except BaseException:
            shutil.rmtree(b["dir"], ignore_errors=True)
            raise
        count = rows()
        say("백업: " + b["dir"])
        try:
            mark(b, "installing")
            set_mark(BUSY)
            put(new)
            port = restart()["port"]
            bad, _ = compare(before, snapshot(port, paths), allow)
            bad += shrunk(count, rows())
            web = through_nginx()
            if web != "200":
                bad.append("바깥 주소가 열리지 않음(%s)" % web)
            if bad:
                show("올린 뒤 문제:", bad)
                raise RuntimeError("올린 뒤 검사에서 떨어졌다")
            signal.signal(signal.SIGTERM, signal.SIG_IGN)  # 다 올렸다. 여기서부터는 멈추라고 해도 끝을 맺는다
            mark(b, "live")
            set_mark(sha)
        except BaseException as e:
            signal.signal(signal.SIGTERM, signal.SIG_IGN)
            say("실패: %s" % e)
            try:
                restore(b)
            except BaseException as e2:
                say("⛔ 되돌리지도 못했을 수 있다: %s — 지금 사이트를 직접 보고 check를 한다. 끊겼다고 나오면 rollback" % e2)
                return 1
            try:
                bad, _ = compare(before, snapshot(live()["port"], paths))
                if through_nginx() != "200":
                    bad.append("바깥 주소가 열리지 않음")
                lost = shrunk(count, rows())
            except Exception as e3:
                bad, lost = ["되돌린 뒤 확인하지 못함: %s" % e3], []
            if lost:
                bad += lost + ["되돌리기는 문의함을 되살리지 않는다. 올리기 직전 사본: %s/ohitech.db" % b["dir"]]
            show("코드는 되돌렸지만 남은 문제:", bad)
            say("올리기 전으로 이미 되돌렸다. rollback을 또 하지 말 것" if not bad else "⛔ 코드는 이미 되돌렸다. rollback을 또 하지 말고 사람이 봐야 한다")
            return 1
        try:
            prune()
        except OSError as e:
            say("⚠ 옛 백업을 지우지 못했다: %s" % e)
        say("배포 됨: %s · 주소 %d개 · 문의함 등 줄 수 그대로" % (sha[:7], len(before)))
    return 0


def rollback(args):
    if args:
        raise Stop("rollback은 인자를 받지 않는다")
    with Hold("홈페이지 되돌리기"):
        b, here = cut_short(), read(os.path.join(APP, MARK))
        if not b:
            b = next((b for b in reversed(history()) if b["state"] == "live"), None)
            if not b:
                raise Stop("되돌릴 배포가 없다")
            if here not in (b["to"], BUSY):
                raise Stop("그 뒤에 다른 길(맥)로 올린 것이 있다. 되돌리면 그것이 사라져 멈춘다")
        count = rows()
        try:
            restore(b)
        except (RuntimeError, Stop) as e:
            say("⛔ 끝까지 되돌리지 못했다: %s — 까닭을 보고 rollback을 다시 할 수 있다" % e)
            return 1
        snap = snapshot(live()["port"], redirects(APP))
        bad = ["%s (%s)" % (p, d["status"]) for p, d in snap.items() if d["status"] == 0 or d["status"] >= 500]
        bad += shrunk(count, rows())
        web = through_nginx()
        if web != "200":
            bad.append("바깥 주소가 열리지 않음(%s)" % web)
        show("되돌린 뒤 문제:", bad)
        say("되돌림: %s → %s · 문의함은 그대로" % (b["to"][:7], b["from"][:7] or "맥에서 올린 판"))
    return 1 if bad else 0


def check(sha, args):
    if args not in ([], ["build"]):
        raise Stop("check가 받는 인자는 build뿐이다")
    ok = roomy = room()
    now = live()
    say("운영: %s · 포트 %d · node %s" % (now["status"], now["port"], sh(now["node"], "-v").strip() if now["node"] else "?"))
    say(sh("bash", LOCK, "status").strip() if os.path.exists(LOCK) else "⚠ 배포 순서 잠금이 없다: " + LOCK)
    say("줄 수: " + " · ".join("%s %d" % x for x in rows().items()))
    for b in history():
        say("백업 %s: %s → %s · %s" % (os.path.basename(b["dir"]), b["from"][:7] or "맥에서 올린 판", b["to"][:7], b["state"]))
    cut = cut_short()
    if cut:
        say("⛔ 올리거나 되돌리다 끊겼다: %s. 먼저 rollback을 한다(남은 잠금도 풀린다)" % cut["to"][:7])
        ok = False
    elif os.path.exists(LOCK) and Hold.mine():  # 창구가 이 프로젝트의 작업을 하나씩만 돌리니, 지금 도는 배포는 없다
        say("⚠ 앞 작업이 강제로 끝나 잠금만 남았다. AI office 배포도 막힌다. 운영은 온전하니 rollback을 하지 말 것. check -- build가 잠금을 푼다")
        ok = False
    before = snapshot(now["port"], redirects(APP))
    bad = shaky(before)
    bad += ["%s (%s)" % (p, d["status"]) for p, d in before.items() if 400 <= d["status"] < 500]
    bad += [p + " 검색을 막는 표시(noindex)" for p in site_urls(before["/sitemap.xml"].get("body", "")) if before.get(p, {}).get("noindex")]
    web = through_nginx()
    if web != "200":
        bad.append("바깥 주소가 열리지 않음(%s)" % web)
    show("운영의 문제:", bad)
    if not bad:
        say("주소 %d개 모두 정상 · 바깥 주소 %s" % (len(before), web))
    here = read(os.path.join(APP, MARK))
    if here and here != BUSY:
        if here != sha:
            say("운영은 %s. 배포하면 바뀌는 것:\n%s" % (here[:7], sh("git", "-c", "core.quotepath=off", "diff", "--stat=150", here, sha, cwd=ROOT).rstrip()))
        else:
            say("운영은 이 커밋이다: " + sha[:7])
    else:
        say("운영이 어느 커밋인지 모른다(맥에서 올림). 견주려면 check -- build")
    if args:
        if cut or bad or not roomy:
            raise Stop("운영에 문제가 있거나 서버 여유가 모자라 빌드하지 않는다")
        with Hold("홈페이지 빌드 시험(운영은 그대로)"):
            ok = True  # 남은 잠금이 있었다면 지금 이어받았다. 여유와 끊긴 배포는 위에서 보았다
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
    except Exception as e:
        at = e.__traceback__
        while at.tb_next:
            at = at.tb_next
        say("멈춤(생각하지 못한 오류): %s: %s · %s:%d" % (type(e).__name__, e, os.path.basename(at.tb_frame.f_code.co_filename), at.tb_lineno))
        return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
