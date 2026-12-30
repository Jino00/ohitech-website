#!/usr/bin/env python3
"""laohi_inquiry_notify.py 시험 — 가짜 CRM 서버·가짜 DM·임시 DB. 운영 무관."""
import json, os, re, sqlite3, sys, tempfile, threading
from http.server import BaseHTTPRequestHandler, HTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import laohi_inquiry_notify as m  # noqa: E402

DDL = re.search(r"CREATE TABLE IF NOT EXISTS laohi_inquiries \(.*?\n    \);", open(f"{HERE}/../src/db/schema.ts", encoding="utf-8").read(), re.S).group(0)
S = {"cases": [], "patch": 0, "fail": False, "dm": [], "dm_ok": True}


class H(BaseHTTPRequestHandler):
    def _r(self, o, code=200):
        self.send_response(code); self.end_headers(); self.wfile.write(json.dumps(o).encode())
    def do_GET(self):
        self._r({"items": [{"item_id": 21, "name": m.ITEM_NAME}]} if self.path.endswith("options") else {"projects": S["cases"]})
    def do_POST(self):
        b = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        if S["fail"] or "REJECT" in b["title"]: return self._r({}, 409)
        cid = 600 + len(S["cases"]); S["cases"].append({"case_id": cid, **b}); self._r({"case_id": cid, "todo_ids": [1]})
    def do_PATCH(self):
        self.rfile.read(int(self.headers["Content-Length"])); S["patch"] += 1; self._r({})
    def log_message(self, *a): pass


srv = HTTPServer(("127.0.0.1", 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
db = os.path.join(tempfile.mkdtemp(), "t.db"); c = sqlite3.connect(db); c.execute(DDL)
m.post_slack = lambda t, dry: False if dry else (S["dm"].append(t), S["dm_ok"])[1]
def add(co, n="Ada", t="laohi-dist"):
    c.execute("INSERT INTO laohi_inquiries (type,company_name,contact_name,email,country,subject,message) VALUES (?,?,?,?,?,?,?)", (t, co, n, "a@x.com", "TR", "s", "hi <b>")); c.commit()
def run(*x):
    sys.argv = ["x", "--db", db, "--api", f"http://127.0.0.1:{srv.server_port}", *x]; return m.main()
def state(): return c.execute("SELECT id, dm_at IS NOT NULL, case_id FROM laohi_inquiries ORDER BY id").fetchall()
def ok(name, cond):
    print(("PASS " if cond else "FAIL ") + name, "" if cond else (state(), S)); assert cond, name

ok("1 빈 문의함", run() == 0 and not S["dm"] and not S["cases"])
add("Acme")
ok("2 마른 실행은 아무것도 안 씀", run("--dry") == 0 and state() == [(1, 0, None)] and not S["dm"])
ok("3 DM 1통·건 1개", run() == 0 and state() == [(1, 1, 600)] and len(S["dm"]) == 1 and S["patch"] == 1)
ok("4 건 내용", S["cases"][0]["item_id"] == 21 and "#1 — Acme(TR) 유통 문의" in S["cases"][0]["title"] and "company_name" not in S["cases"][0])
ok("5 다시 돌려도 그대로", run() == 0 and len(S["dm"]) == 1 and len(S["cases"]) == 1)
ok("6 DM 글자 이스케이프", "&lt;b&gt;" in S["dm"][0])
add(""); S["fail"] = True
ok("7 CRM 실패 — DM 은 가고 건은 빈 채", run() == 1 and state()[1] == (2, 1, None))
S["fail"] = False
ok("8 다음 회차에 등록(DM 은 다시 안 감)", run() == 0 and state()[1][2] == 601 and len(S["dm"]) == 2)
c.execute("UPDATE laohi_inquiries SET case_id=NULL WHERE id=1"); c.commit()
ok("9 번호를 못 적었던 건은 다시 안 세움", run() == 0 and state()[0][2] == 600 and len(S["cases"]) == 2)
add("Z"); S["dm_ok"] = False
ok("10 DM 실패 — 다음 회차에 다시", run() == 1 and state()[2][1] == 0 and state()[2][2] == 602)
S["dm_ok"] = True; run(); ok("11 DM 재시도", state()[2][1] == 1)
for i in range(4): add(f"S{i}")
run("--max-cases", "2"); ok("12 한 회차 등록 상한", sum(r[2] is None for r in state()) == 2)
run()
n0 = len(S["cases"])
for i in range(3): add(f"REJECT{i}")
add("Good")
ok("13 앞 문의가 거절돼도 뒤 문의는 등록", run("--max-cases", "2") == 1 and state()[-1][2] is not None and len(S["cases"]) == n0 + 1)
ok("14 거절된 문의는 빈 채로 남음", [r[2] for r in state()[-4:-1]] == [None] * 3)
c.execute("DELETE FROM laohi_inquiries WHERE id=1"); c.execute("INSERT INTO laohi_inquiries (id,type,company_name,contact_name,email,country,subject,message) VALUES (1,'laohi-dist','Other','B','b@x.com','GR','s','m')"); c.commit()
run(); ok("15 번호가 다시 쓰인 새 문의는 새 건", state()[0][2] not in (None, 600))
print("전부 통과")
