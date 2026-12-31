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
if (s.crash || (s.crashLive && !process.env.HOSTNAME)) process.exit(1);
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
    env = {"PORT": str(st["port"]), "PATH": os.environ["PATH"]}
    st["pid"] = subprocess.Popen(["node", "server.js"], cwd=T + "/app", env=env, start_new_session=True, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).pid
    json.dump(st, open(f, "w"))
else:
    print(json.dumps([{"name": "ohitech", "pid": st["pid"], "pm2_env": {"status": "online" if alive(st["pid"]) else "errored", "pm_exec_path": T + "/app/server.js", "PORT": st["port"], "SMTP_PASS": "비밀"}}]))
"""


def page(title="제목", robots="index, follow", canonical="https://www.ohitech.co.kr/", owner=True):
    return {"body": '<!DOCTYPE html><html><head><title>%s</title><meta name="robots" content="%s"/><link rel="canonical" href="%s"/>%s</head></html>'
            % (title, robots, canonical, '<meta name="naver-site-verification" content="x"/>' if owner else "")}


def sitemap(*paths):
    return {"body": "<urlset>" + "".join("<loc>https://www.ohitech.co.kr%s</loc>" % p for p in paths) + "</urlset>"}


def site(**over):
    s = {"pages": {"/": page(), "/about": page("회사"), "/old": {"to": "/about"}, "/robots.txt": {"body": "User-agent: *\nAllow: /\n"},
                   "/sitemap.xml": sitemap("/", "/about")}}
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
        for name, text in (("pm2", PM2 % (sys.executable, self.t)), ("curl", "#!/bin/sh\nprintf ${WEB:-200}\n")):
            with open(self.t + "/bin/" + name, "w") as f:
                f.write(text)
            os.chmod(self.t + "/bin/" + name, 0o755)
        with open(self.t + "/lock.sh", "w") as f:
            f.write('T="%s"\ncase "$1" in hold) [ ! -e "$T/busy" ] || { echo 잡힘; exit 1; }; echo "$2" > "$T/busy";; release) rm "$T/busy";; esac; echo "잠금 $1"\n' % self.t)
        self.conf = {"app": self.app, "backups": self.t + "/store", "lock": self.t + "/lock.sh", "pm2_name": "ohitech", "site": "https://www.ohitech.co.kr",
                     "need_memory_mb": 1, "need_disk_mb": 1, "keep_backups": 2, "start_wait_sec": 4, "more_paths": ["/robots.txt", "/sitemap.xml"],
                     "tables_never_shrink": ["inquiries"]}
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
                           (site(**{"/": page(owner=False)}), "소유 확인"),
                           (site(**{"/robots.txt": {"body": "User-agent: *\nDisallow: /\n"}}), "모두 막음"),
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
        self.tree(self.t + "/new", site(**{"/about": {"status": 404, "body": ""}, "/old": {"to": "/"}, "/sitemap.xml": sitemap("/")}), "v2")
        self.assertEqual(self.run_("deploy")[0], 1)
        rc, out = self.run_("deploy", "--allow=/about")
        self.assertEqual((rc, self.ver()), (0, "v2"), out)

    def test_failure_after_install_restores_itself(self):
        for name, s, env in (("켜지지 않음", dict(site(), crashLive=1), {}),
                             ("운영에서만 오류", dict(site(), liveOnly={"/about": {"status": 500, "body": ""}}), {}),
                             ("바깥 주소", site(), {"WEB": "502"})):
            with self.subTest(name):
                self.tree(self.t + "/new", s, "v2")
                rc, out = self.run_("deploy", **env)
                self.assertEqual((rc, self.ver(), self.sql()), (1, "v1", 1), out)
                self.assertIn("이미 되돌렸다", out)
                self.assertIn("되돌릴 배포가 없다", self.run_("rollback")[1])

    def test_stopped_by_gate_restores(self):
        self.tree(self.t + "/new", dict(site(), crashLive=1), "v2")
        self.conf["start_wait_sec"] = 30
        with open(self.t + "/bin/pm2") as f:
            text = f.read()
        with open(self.t + "/bin/pm2", "w") as f:   # 올린 판을 켜는 데 오래 걸린다
            f.write(text.replace('    env = {"PORT"', '    if open(T + "/app/.next/BUILD_ID").read() == "v2": open(T + "/slow", "w"); time.sleep(20)\n    env = {"PORT"'))
        with open(self.t + "/conf.json", "w") as f:
            json.dump(self.conf, f)
        p = subprocess.Popen(["bash", HERE + "/cloud_deploy.sh", "deploy", SHA], env=self.env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, encoding="utf-8", start_new_session=True)
        for _ in range(200):
            if os.path.exists(self.t + "/slow"):
                break
            time.sleep(.1)
        os.killpg(p.pid, signal.SIGTERM)
        out = p.communicate(timeout=40)[0]
        self.assertEqual((p.returncode, self.ver()), (1, "v1"), out)
        self.assertFalse(os.path.exists(self.t + "/busy"))

    def test_killed_half_way_is_seen_and_rolled_back(self):
        self.tree(self.t + "/new", site(), "v2")
        self.assertEqual(self.run_("deploy")[0], 0)
        d = self.t + "/store/backups/" + os.listdir(self.t + "/store/backups")[0] + "/info.json"
        with open(d) as f:
            info = dict(json.load(f), state="installing")
        with open(d, "w") as f:
            json.dump(info, f)
        self.assertIn("rollback", self.run_("deploy")[1])
        self.assertEqual(self.run_("check")[0], 1)
        rc, out = self.run_("rollback")
        self.assertEqual((rc, self.ver()), (0, "v1"), out)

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
        self.assertEqual(self.run_("deploy", "--drop=public/google1.html")[0], 0)

    def test_lock_room_and_words(self):
        self.tree(self.t + "/new", site(), "v2")
        open(self.t + "/busy", "w").close()
        self.assertEqual(self.run_("deploy", busy="1")[0], 1)
        self.assertTrue(os.path.exists(self.t + "/busy"))   # 남의 잠금은 풀지 않는다
        os.remove(self.t + "/busy")
        self.assertEqual(self.run_("deploy", "--force")[0], 1)
        self.conf["need_disk_mb"] = 10 ** 9
        self.assertIn("모자라", self.run_("deploy")[1])
        self.assertEqual(self.ver(), "v1")

    def test_keeps_two_backups(self):
        for v in ("v2", "v3", "v4"):
            self.tree(self.t + "/new", site(), v)
            self.assertEqual(self.run_("deploy")[0], 0)
            time.sleep(1)
        self.assertEqual(len(os.listdir(self.t + "/store/backups")), 2)
        self.assertEqual(self.run_("rollback")[0], 0)
        self.assertEqual(self.ver(), "v3")


if __name__ == "__main__":
    names = sys.argv[1:] or unittest.TestLoader().getTestCaseNames(T)
    with concurrent.futures.ThreadPoolExecutor(6) as ex:   # 서로 폴더와 포트가 달라 함께 돌린다
        done = list(ex.map(lambda n: unittest.TextTestRunner(stream=open(os.devnull, "w")).run(T(n)), names))
    for n, r in zip(names, done):
        print("통과" if r.wasSuccessful() else "실패", n)
        for _, text in r.failures + r.errors:
            print(text)
    sys.exit(not all(r.wasSuccessful() for r in done))
