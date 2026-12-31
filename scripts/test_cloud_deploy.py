"""python3 scripts/test_cloud_deploy.py — 가짜 pm2와 작은 node 서버로 배포와 되돌리기를 실제로 돌려 본다. 운영에 닿지 않는다."""
import concurrent.futures
import json
import os
import shutil
import signal
import sqlite3
import socket
import subprocess
import sys
import tempfile
import time
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
SHA = subprocess.run(["git", "rev-parse", "HEAD"], cwd=HERE, stdout=subprocess.PIPE, encoding="utf-8").stdout.strip()
SERVER = """
const http = require("http"), fs = require("fs");
const s = JSON.parse(fs.readFileSync("site.json"));
const real = !process.env.HOSTNAME;
if (s.crash || (s.crashLive && real) || (process.env.LEAK && !real)) process.exit(1);
if (s.dieSoon && real) setTimeout(() => process.exit(1), 1200);
if (s.erase === "always" || (s.erase && real)) require("child_process").execFileSync("python3", ["-c",
  "import sqlite3; d = sqlite3.connect('data/ohitech.db'); d.execute('DELETE FROM inquiries'); d.commit()"]);
http.createServer((q, r) => {
  const live = !process.env.HOSTNAME, p = q.url;
  const d = (live && s.liveOnly && s.liveOnly[p]) || s.pages[p];
  if (!d) { r.writeHead(404); return r.end(); }
  if (d.to) { r.writeHead(308, {Location: d.to}); return r.end(); }
  r.writeHead(d.status || 200); r.end(d.body);
}).listen(+process.env.PORT, "127.0.0.1");
"""
PM2 = """#!%s
import json, os, signal, subprocess, sys, time
T = %r
f = T + "/pm2.json"
st = json.load(open(f))
def alive(p):
    try:
        return open("/proc/%%d/stat" %% p).read().rpartition(")")[2].split()[0] != "Z"
    except OSError:
        return False
if sys.argv[1] == "restart":
    assert "--update-env" not in sys.argv
    if alive(st["pid"]):
        os.kill(st["pid"], signal.SIGKILL)
        while alive(st["pid"]): time.sleep(.02)
    if os.path.exists(T + "/pm2fail"): sys.exit(1)
    env = {"PORT": str(st["port"]), "PATH": os.environ["PATH"]}
    st["pid"] = subprocess.Popen(["node", "server.js"], cwd=T + "/app", env=env, start_new_session=True, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).pid
    json.dump(st, open(f, "w"))
else:
    print(json.dumps([{"name": "ohitech", "pid": st["pid"], "pm2_env": {"status": "online" if alive(st["pid"]) else "errored", "pm_exec_path": T + "/app/server.js", "PORT": st["port"], "SMTP_PASS": "비밀"}}]))
"""


CURL = """#!/bin/sh
# web502가 있으면 새 판(v2)일 때, still502가 있으면 그 뒤로 계속 502
cd "%s"
if [ -e web502 ] && [ "$(cat app/.next/BUILD_ID)" = v2 ]; then [ ! -e sticky ] || touch still502; printf 502
elif [ -e still502 ]; then printf 502; else printf 200; fi
"""
# 진짜 잠금(vm_lock.sh)과 같은 말로 답한다: 이름이 같으면 또 잡을 수 있고, 남의 것이면 1
LOCK = """B="%s/busy"
case "$1" in
  status) [ -e "$B" ] && echo "⛔ 잡힘 — $(cat "$B") · 무엇" || echo "✅ 비어 있음";;
  hold) [ ! -e "$B" ] || [ "$(cat "$B")" = "$2" ] || { echo "⛔ 이미 잡힘"; exit 1; }; printf %%s "$2" > "$B"; [ ! -e "$B.slow" ] || sleep 5; echo 잡음;;
  release) rm "$B"; echo 풂;;
esac
"""


def page(title="제목", robots="index, follow", canonical="https://www.ohitech.co.kr/", owner=True):
    return {"body": '<!DOCTYPE html><html><head><title>%s</title><meta name="robots" content="%s"/><link rel="canonical" href="%s"/>%s</head></html>'
            % (title, robots, canonical, '<meta name="naver-site-verification" content="x"/><img src="/_next/image?u"/>' if owner else "")}


def sitemap(*paths):
    return {"body": "<urlset>" + "".join("<loc>https://www.ohitech.co.kr%s</loc>" % p for p in paths) + "</urlset>"}


def site(**over):
    s = {"pages": {"/": page(), "/about?lang=en": page("About"), "/_next/image?u": {"body": "그림"}, "/about": page("회사"), "/old": {"to": "/about"}, "/x/deploy-check": {"to": "/about"}, "/robots.txt": {"body": "User-agent: *\nAllow: /\n"},
                   "/sitemap.xml": sitemap("/", "/about", "/about?lang=en")}}
    s["pages"].update(over)
    return s


class T(unittest.TestCase):
    def setUp(self):
        self.t = tempfile.mkdtemp()
        self.addCleanup(shutil.rmtree, self.t)
        self.app = os.path.join(self.t, "app")
        with socket.socket() as s:
            s.bind(("127.0.0.1", 0))
            self.port = s.getsockname()[1]
        os.makedirs(self.t + "/bin")
        for name, text in (("pm2", PM2 % (sys.executable, self.t)), ("curl", CURL % self.t)):
            with open(self.t + "/bin/" + name, "w") as f:
                f.write(text)
            os.chmod(self.t + "/bin/" + name, 0o755)
        with open(self.t + "/lock.sh", "w") as f:
            f.write(LOCK % self.t)
        self.conf = {"app": self.app, "backups": self.t + "/store", "lock": self.t + "/lock.sh", "pm2_name": "ohitech", "site": "https://www.ohitech.co.kr",
                     "need_memory_mb": 1, "need_disk_mb": 1, "keep_backups": 2, "start_wait_sec": 4, "more_paths": ["/robots.txt", "/sitemap.xml"],
                     "need_disk_after_build_mb": 1, "tables_never_shrink": ["inquiries", "laohi_inquiries"], "bots": ["Googlebot", "Yeti", "*"]}
        self.tree(self.app, site(), "v1")
        os.makedirs(self.app + "/data")
        self.sql("CREATE TABLE inquiries(x)", "INSERT INTO inquiries VALUES(1)")
        with open(self.t + "/pm2.json", "w") as f:
            json.dump({"pid": 999999999, "port": self.port}, f)
        self.env = dict(os.environ, PATH=self.t + "/bin:" + os.environ["PATH"], OHI_CONFIG=self.t + "/conf.json", OHI_BUILT=self.t + "/new")
        subprocess.run(["pm2", "restart", "ohitech"], env=self.env, check=True)
        self.addCleanup(self.kill)
        time.sleep(.3)

    def kill(self):
        with open(self.t + "/pm2.json") as f:
            try:
                os.kill(json.load(f)["pid"], signal.SIGKILL)
            except OSError:
                pass

    def sql(self, *q):
        db = sqlite3.connect(self.app + "/data/ohitech.db")
        for x in q:
            db.execute(x)
        db.commit()
        n = db.execute("SELECT COUNT(*) FROM inquiries").fetchone()[0]
        db.close()
        return n

    def tree(self, to, s, ver, public=("a.txt",)):
        shutil.rmtree(to, ignore_errors=True)
        put = {"server.js": SERVER, "site.json": json.dumps(s), ".next/BUILD_ID": ver, ".next/static/%s/m.js" % ver: "", ".next/server/x.js": ver,
               ".next/routes-manifest.json": json.dumps({"redirects": [{"source": "/old"}, {"source": "/x/:p*"}]}), "node_modules/m/package.json": ver}
        put.update({"public/" + p: p for p in public})
        for p, text in put.items():
            os.makedirs(os.path.dirname(os.path.join(to, p)), exist_ok=True)
            with open(os.path.join(to, p), "w") as f:
                f.write(text)
        os.utime(to + "/node_modules/m/package.json", (499162500, 499162500))  # npm이 푼 파일의 시각

    def run_(self, *a, **env):
        with open(self.t + "/conf.json", "w") as f:
            json.dump(self.conf, f)
        p = subprocess.run(["bash", HERE + "/cloud_deploy.sh", a[0], SHA, *a[1:]], env=dict(self.env, **env), stdout=subprocess.PIPE, stderr=subprocess.STDOUT, encoding="utf-8")
        self.assertNotIn("비밀", p.stdout)
        self.assertNotIn("Traceback", p.stdout)
        self.assertFalse(os.path.exists(self.t + "/busy") and "busy" not in env, "잠금이 남았다")
        self.assertFalse(os.path.exists(self.t + "/new/data"), "문의 사본이 남았다")
        return p.returncode, p.stdout

    def ver(self):
        """켜져 있고, 파일이 어느 판인가"""
        import urllib.request
        with urllib.request.urlopen("http://127.0.0.1:%d/robots.txt" % self.port, timeout=5) as r:
            assert r.status == 200
        out = set()
        for p in (".next/BUILD_ID", ".next/server/x.js", "node_modules/m/package.json"):
            with open(os.path.join(self.app, p)) as f:
                out.add(f.read())
        return "+".join(sorted(out))

    def test_deploy_then_rollback_keeps_new_inquiries(self):
        self.tree(self.t + "/new", site(**{"/": page("새 제목")}), "v2")
        rc, out = self.run_("deploy")
        self.assertEqual((rc, self.ver()), (0, "v2"), out)
        self.assertIn("/ 제목: 제목 → 새 제목", out)
        self.assertIn("이 커밋이다", self.run_("check")[1])
        self.assertEqual(self.sql("INSERT INTO inquiries VALUES(2)"), 2)   # 배포한 뒤 들어온 문의
        rc, out = self.run_("rollback")
        self.assertEqual((rc, self.ver(), self.sql()), (0, "v1", 2), out)
        self.assertIn("되돌릴 배포가 없다", self.run_("rollback")[1])

    def test_check_changes_nothing(self):
        self.tree(self.t + "/new", site(), "v2", ("a.txt", "b.txt"))
        for a in ((), ("build",)):
            rc, out = self.run_("check", *a)
            self.assertEqual((rc, self.ver()), (0, "v1"), out)
        self.assertIn("public/b.txt", out)
        self.assertFalse(os.path.exists(self.t + "/store"))

    def test_bad_build_never_reaches_live(self):
        for over, word in ((dict(crash=1), "켜지지 않는다"),
                           (site(**{"/": page(robots="noindex")}), "noindex"),
                           (site(**{"/about": {"status": 500, "body": ""}}), "/about 열리지 않음"),
                           (site(**{"/about": page(canonical="")}), "canonical"),
                           (site(**{"/about": page("회사", canonical="https://www.ohitech.co.kr/other")}), "canonical"),
                           (site(**{"/": page(robots="none")}), "noindex"),
                           (site(**{"/robots.txt": {"body": "User-agent: *\nDisallow: /*\n"}}), "robots.txt가 막음"),
                           (site(**{"/robots.txt": {"body": "User-agent: *\nDisallow: / # x\n"}}), "robots.txt가 막음"),
                           (site(**{"/robots.txt": {"body": "User-agent: *\nAllow: /\nDisallow: /about\n"}}), "/about robots.txt가 막음(Googlebot, Yeti, *)"),
                           (site(**{"/robots.txt": {"body": "User-agent: *\nAllow: /\nUser-agent: Yeti\nDisallow: /\n"}}), "robots.txt가 막음(Yeti)"),
                           (site(**{"/x/deploy-check": {"status": 404, "body": ""}}), "/x/deploy-check 옛 주소"),
                           (site(**{"/sitemap.xml": sitemap("/")}), "/about 사이트맵에서 빠짐"),
                           (site(**{"/robots.txt": {"body": "User-agent: *\nDisallow: /_next/\n"}}), "/_next/static/x.js robots.txt가 막음"),
                           (site(**{"/robots.txt": {"body": "\ufeffUser-agent: Googlebot/2.1\nDisallow: /\n"}}), "robots.txt가 막음(Googlebot)"),
                           (site(**{"/": page(robots="noindex nofollow")}), "noindex"),
                           (site(**{"/_next/image?u": {"status": 500, "body": ""}}), "/_next/image?u 열리지 않음"),
                           (dict(site(), erase="always"), "문의함이 줄어든다"),
                           (site(**{"/": page(owner=False)}), "소유 확인"),
                           (site(**{"/robots.txt": {"body": "User-agent: *\nDisallow: /\n"}}), "robots.txt가 막음"),
                           (site(**{"/sitemap.xml": {"body": ""}}), "비었음"),
                           (site(**{"/old": {"status": 404, "body": ""}}), "넘어가지 않음"),
                           (site(**{"/sitemap.xml": sitemap("/", "/about", "/new")}), "/new 새 주소가 열리지")):
            with self.subTest(word):
                self.tree(self.t + "/new", over, "v2")
                rc, out = self.run_("deploy")
                self.assertEqual((rc, self.ver()), (1, "v1"), out)
                self.assertIn(word, out)
                self.assertFalse(os.path.exists(self.t + "/store/backups"))

    def test_allowed_page_removal(self):
        self.tree(self.t + "/new", site(**{"/about": {"status": 404, "body": ""}, "/about?lang=en": {"status": 404, "body": ""}, "/old": {"to": "/"}, "/x/deploy-check": {"to": "/"}, "/sitemap.xml": sitemap("/")}), "v2")
        self.assertEqual(self.run_("deploy")[0], 1)
        rc, out = self.run_("deploy", "--allow=/about")
        self.assertEqual((rc, self.ver()), (0, "v2"), out)
        self.assertIn("/old 넘기는 곳: 308 /about → 308 /", out)

    def test_failure_after_install_restores_itself(self):
        for name, s, word in (("켜지지 않음", dict(site(), crashLive=1), "답이 없다"),
                              ("켜졌다가 죽음", dict(site(), dieSoon=1), "다시 죽는다"),
                              ("운영에서만 오류", dict(site(), liveOnly={"/about": {"status": 500, "body": ""}}), "/about 열리지 않음"),
                              ("바깥 주소", site(), "바깥 주소가 열리지 않음(502)")):
            with self.subTest(name):
                self.tree(self.t + "/new", s, "v2")
                if name == "바깥 주소":
                    open(self.t + "/web502", "w").close()
                rc, out = self.run_("deploy")
                self.assertEqual((rc, self.ver(), self.sql()), (1, "v1", 1), out)
                self.assertIn(word, out)
                self.assertIn("이미 되돌렸다", out)
                self.assertIn("되돌릴 배포가 없다", self.run_("rollback")[1])

    def test_stopped_by_gate_restores(self):
        self.tree(self.t + "/new", dict(site(), crashLive=1), "v2")
        self.conf["start_wait_sec"] = 30
        with open(self.t + "/bin/pm2") as f:
            text = f.read()
        with open(self.t + "/bin/pm2", "w") as f:   # 올린 판을 켜는 데 오래 걸린다
            f.write(text.replace('    env = {"PORT"', '    if open(T + "/app/.next/BUILD_ID").read() == "v2": open(T + "/slow", "w"); time.sleep(20)\n    env = {"PORT"'))
        p = self.start("deploy")
        self.until(lambda: os.path.exists(self.t + "/slow"))
        os.killpg(p.pid, signal.SIGTERM)
        out = p.communicate(timeout=40)[0]
        self.assertEqual((p.returncode, self.ver()), (1, "v1"), out)
        self.assertFalse(os.path.exists(self.t + "/busy"))

    def start(self, *a):
        with open(self.t + "/conf.json", "w") as f:
            json.dump(self.conf, f)
        return subprocess.Popen(["bash", HERE + "/cloud_deploy.sh", a[0], SHA, *a[1:]], env=self.env, stdout=subprocess.PIPE,
                                stderr=subprocess.STDOUT, encoding="utf-8", start_new_session=True)

    def until(self, there):
        for _ in range(300):
            if there():
                return
            time.sleep(.05)
        self.fail("기다리던 것이 오지 않았다")

    def test_killed_half_way_is_taken_over(self):
        """강제로 끝나면 잠금과 반쯤 올린 판이 남는다. 다음 작업이 이어받아 되돌린다."""
        self.tree(self.t + "/new", dict(site(), crashLive=1), "v2")
        self.conf["start_wait_sec"] = 30
        with open(self.t + "/bin/pm2") as f:
            text = f.read()
        slow = text.replace('    env = {"PORT"', '    open(T + "/slow", "w"); time.sleep(20)\n    env = {"PORT"')
        with open(self.t + "/bin/pm2", "w") as f:
            f.write(slow)
        p = self.start("deploy")
        self.until(lambda: os.path.exists(self.t + "/slow"))
        os.killpg(p.pid, signal.SIGKILL)
        p.communicate()
        with open(self.t + "/bin/pm2", "w") as f:
            f.write(text)
        self.assertTrue(os.path.exists(self.t + "/busy"))
        shutil.copytree(self.app, self.t + "/half")
        rc, out = self.run_("check", busy="1")
        self.assertEqual(rc, 1)
        self.assertIn("먼저 rollback", out)
        self.assertIn("먼저 rollback", self.run_("deploy")[1])
        rc, out = self.run_("rollback")
        self.assertEqual((rc, self.ver(), self.sql()), (0, "v1", 1), out)

    def test_leftover_lock_alone_does_not_ask_for_rollback(self):
        """빌드하다 끊기면 잠금만 남는다. 이때 rollback을 시키면 멀쩡한 운영이 한 판 뒤로 간다."""
        self.tree(self.t + "/new", site(), "v2")
        self.assertEqual(self.run_("deploy")[0], 0)
        with open(self.t + "/busy", "w") as f:
            f.write("클라우드-회사홈페이지")
        rc, out = self.run_("check", busy="1")
        self.assertEqual(rc, 1)
        self.assertIn("rollback을 하지 말 것", out)
        self.assertEqual(self.run_("check", "build")[0], 0)   # 잠금이 풀렸는지는 run_이 본다
        self.assertEqual(self.ver(), "v2")

    def test_mac_deploy_after_cut_is_not_overwritten(self):
        self.tree(self.t + "/new", site(), "v2")
        open(self.t + "/web502", "w").close()
        self.assertEqual(self.run_("deploy")[0], 1)
        info = self.t + "/store/backups/" + os.listdir(self.t + "/store/backups")[0] + "/info.json"
        with open(info) as f:
            d = dict(json.load(f), state="installing")
        with open(info, "w") as f:
            json.dump(d, f)
        self.assertEqual(self.run_("rollback")[0], 1)   # busy 표시가 없다 = 그 뒤 맥에서 올렸다
        os.remove(self.t + "/web502")
        self.assertEqual(self.run_("deploy")[0], 0)
        with open(info) as f:
            self.assertEqual(json.load(f)["state"], "rolled_back")

    def test_stopped_while_taking_the_lock(self):
        self.tree(self.t + "/new", site(), "v2")
        open(self.t + "/busy.slow", "w").close()
        p = self.start("deploy")
        self.until(lambda: os.path.exists(self.t + "/busy") and os.path.getsize(self.t + "/busy"))
        os.killpg(p.pid, signal.SIGTERM)
        p.communicate(timeout=20)
        self.assertFalse(os.path.exists(self.t + "/busy"))

    def test_failed_rollback_can_be_repeated(self):
        self.tree(self.t + "/new", site(), "v2")
        self.assertEqual(self.run_("deploy")[0], 0)
        open(self.t + "/pm2fail", "w").close()
        rc, out = self.run_("rollback")
        self.assertEqual(rc, 1)
        self.assertIn("다시 할 수 있다", out)
        os.remove(self.t + "/pm2fail")
        self.assertIn("먼저 rollback", self.run_("deploy")[1])   # 반쯤 되돌린 것 위에 올리지 않는다
        rc, out = self.run_("rollback")
        self.assertEqual((rc, self.ver()), (0, "v1"), out)

    def test_says_so_when_it_could_not_restore(self):
        self.tree(self.t + "/new", site(), "v2")
        open(self.t + "/pm2fail", "w").close()
        rc, out = self.run_("deploy")
        self.assertEqual(rc, 1)
        self.assertIn("되돌리지도 못했을 수 있다", out)
        self.assertIn("먼저 rollback", self.run_("deploy")[1])
        self.assertNotIn("이미 되돌렸다", out)

    def test_outside_still_broken_after_restore(self):
        self.tree(self.t + "/new", site(), "v2")
        for f in ("web502", "sticky"):
            open(self.t + "/" + f, "w").close()
        rc, out = self.run_("deploy")
        self.assertEqual((rc, self.ver()), (1, "v1"))
        self.assertIn("사람이 봐야 한다", out)
        self.assertNotIn("올리기 전으로 이미 되돌렸다", out)
        self.assertIn("비교 기준으로 쓸 수 없다", self.run_("deploy")[1])   # 바깥이 이미 깨져 있으면 시작하지 않는다

    def test_lost_inquiries_are_reported_with_the_copy(self):
        self.tree(self.t + "/new", dict(site(), erase="live"), "v2")
        rc, out = self.run_("deploy")
        self.assertEqual((rc, self.ver()), (1, "v1"), out)
        self.assertIn("줄이 줄었음(1 → 0)", out)
        self.assertNotIn("올리기 전으로 이미 되돌렸다", out)
        copy = self.t + "/store/backups/" + os.listdir(self.t + "/store/backups")[0] + "/ohitech.db"
        self.assertIn(copy, out)
        self.assertEqual(os.stat(copy).st_mode & 0o777, 0o600)
        self.assertEqual(sqlite3.connect(copy).execute("SELECT COUNT(*) FROM inquiries").fetchone()[0], 1)

    def test_broken_copy_is_not_left_behind(self):
        self.tree(self.t + "/new", site(), "v2")
        self.sql("CREATE TABLE big(x)", "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<3000) INSERT INTO big SELECT hex(randomblob(50)) FROM n")
        with open(self.app + "/data/ohitech.db", "r+b") as f:
            f.seek(4096 * 20)
            f.write(b"\xff" * 4096)
        rc, out = self.run_("check", "build")   # new/data가 없는지는 run_이 본다
        self.assertEqual(rc, 1, out)
        self.assertIn("온전하지 않다", out)

    def test_env_file_stays(self):
        with open(self.app + "/.env", "w") as f:
            f.write("SEO_AUDIT_TOKEN=x")
        self.tree(self.t + "/new", site(), "v2")
        self.assertEqual(self.run_("deploy", LEAK="1")[0], 0)   # LEAK: 창구의 환경값이 미리 띄운 것에 새면 켜지지 않는다
        self.assertTrue(os.path.exists(self.app + "/.env"))
        self.assertEqual(self.run_("rollback")[0], 0)
        self.assertTrue(os.path.exists(self.app + "/.env"))

    def test_shaky_baseline_stops(self):
        new = site(**{"/about": page("회사", robots="noindex")})
        self.tree(self.t + "/new", new, "v2")
        for path, bad in (("/sitemap.xml", {"status": 500, "body": ""}), ("/sitemap.xml", sitemap()), ("/about", {"status": 500, "body": ""})):
            with self.subTest(path):
                self.tree(self.t + "/x", dict(site(**{path: bad})), "v1")
                shutil.copy(self.t + "/x/site.json", self.app + "/site.json")
                subprocess.run(["pm2", "restart", "ohitech"], env=self.env, check=True)
                time.sleep(.4)
                rc, out = self.run_("deploy")
                self.assertEqual((rc, self.ver()), (1, "v1"), out)
                self.assertIn("비교 기준으로 쓸 수 없다", out)
                self.assertEqual(self.run_("check")[0], 1)

    def test_new_page_must_be_indexable(self):
        self.tree(self.t + "/new", site(**{"/new": page(robots="noindex"), "/sitemap.xml": sitemap("/", "/about", "/new")}), "v2")
        self.assertIn("/new 검색을 막는", self.run_("deploy")[1])

    def test_other_app_is_not_touched(self):
        self.tree(self.t + "/new", site(), "v2")
        self.conf["app"] = self.t + "/other"
        shutil.copytree(self.app, self.t + "/other")
        self.assertIn("예상과 다르다", self.run_("deploy")[1])

    def test_mac_script_shares_the_lock(self):
        os.makedirs(self.t + "/repo/.next")
        shutil.copytree(self.app, self.t + "/repo/.next/standalone")
        log = 'echo "$(basename $0) $(cat "%s/busy" 2>/dev/null)" >> "%s/log"; cat >/dev/null\n' % (self.t, self.t)
        for n in ("ssh", "rsync"):
            with open(self.t + "/bin/" + n, "w") as f:
                f.write("#!/bin/sh\n" + (log if n == "ssh" else log.replace("; cat >/dev/null", "")))
            os.chmod(self.t + "/bin/" + n, 0o755)

        def mac(**env):
            return subprocess.run(["sh", HERE + "/deploy.sh"], cwd=self.t + "/repo", stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                                  env=dict(self.env, DEPLOY_HOST="x", DEPLOY_LOCK=self.t + "/lock.sh", **env), encoding="utf-8")
        p = mac()
        self.assertEqual(p.returncode, 0, p.stdout)
        with open(self.t + "/log") as f:
            lines = f.read().split("\n")[:-1]
        self.assertEqual([x.split("-")[0] for x in lines], ["ssh 맥", "rsync 맥", "ssh 맥"])
        self.assertFalse(os.path.exists(self.t + "/busy"))
        with open(self.t + "/busy", "w") as f:
            f.write("총괄")
        self.assertNotEqual(mac().returncode, 0)
        with open(self.t + "/log") as f:
            self.assertEqual(len(f.read().split("\n")[:-1]), 3)   # 남이 잡고 있으면 서버에 닿지 않는다
        self.assertEqual(mac(DEPLOY_WHO="총괄").returncode, 0)
        self.assertTrue(os.path.exists(self.t + "/busy"))   # 부른 쪽이 잡은 것은 풀지 않는다

    def test_refuses_when_mac_deployed_later(self):
        self.tree(self.t + "/new", site(), "v2")
        self.assertEqual(self.run_("deploy")[0], 0)
        os.remove(self.app + "/.deployed-commit")
        rc, out = self.run_("rollback")
        self.assertEqual((rc, self.ver()), (1, "v2"))
        self.assertIn("다른 길", out)

    def test_server_only_public_file_is_not_lost(self):
        with open(self.app + "/public/google1.html", "w") as f:
            f.write("x")
        self.tree(self.t + "/new", site(), "v2")
        rc, out = self.run_("deploy")
        self.assertEqual((rc, self.ver()), (1, "v1"))
        self.assertIn("public/google1.html", out)
        with open(self.app + "/손으로.txt", "w") as f:
            f.write("x")
        self.assertIn("손으로.txt", self.run_("deploy", "--drop=public/google1.html")[1])
        self.assertEqual(self.run_("deploy", "--drop=public/google1.html", "--drop=손으로.txt")[0], 0)

    def test_lock_room_and_words(self):
        self.tree(self.t + "/new", site(), "v2")
        with open(self.t + "/busy", "w") as f:
            f.write("AI office")
        self.assertEqual(self.run_("deploy", busy="1")[0], 1)
        self.assertTrue(os.path.exists(self.t + "/busy"))   # 남의 잠금은 풀지 않는다
        os.remove(self.t + "/busy")
        self.assertEqual(self.run_("deploy", "--force")[0], 1)
        self.conf["need_disk_mb"] = 10 ** 9
        self.assertIn("모자라", self.run_("deploy")[1])
        self.conf.update(need_disk_mb=1, need_disk_after_build_mb=10 ** 9)
        self.assertIn("빌드한 뒤 디스크", self.run_("deploy")[1])
        self.assertEqual(self.ver(), "v1")

    def test_keeps_two_backups(self):
        for v in ("v2", "v3", "v4"):
            self.tree(self.t + "/new", site(), v)
            self.assertEqual(self.run_("deploy")[0], 0)
            time.sleep(1)
        self.assertEqual(len(os.listdir(self.t + "/store/backups")), 2)
        os.makedirs(self.t + "/store/backups/20260101T000000Z")   # 만들다 만 백업
        self.tree(self.t + "/new", dict(site(), crashLive=1), "v5")
        for _ in range(3):   # 실패가 이어져도 성공한 배포의 백업은 밀려나지 않는다
            self.assertEqual(self.run_("deploy")[0], 1)
            time.sleep(1)
        self.assertLessEqual(len(os.listdir(self.t + "/store/backups")), 4)
        self.assertEqual(self.run_("rollback")[0], 0)
        self.assertEqual(self.ver(), "v3")


if __name__ == "__main__":
    names = sys.argv[1:] or unittest.TestLoader().getTestCaseNames(T)
    with concurrent.futures.ThreadPoolExecutor(8) as ex:   # 서로 폴더와 포트가 달라 함께 돌린다
        done = list(ex.map(lambda n: unittest.TextTestRunner(stream=open(os.devnull, "w")).run(T(n)), names))
    for n, r in zip(names, done):
        print("통과" if r.wasSuccessful() else "실패", n)
        for _, text in r.failures + r.errors:
            print(text)
    sys.exit(not all(r.wasSuccessful() for r in done))
