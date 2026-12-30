#!/usr/bin/env python3
"""LaOhi 문의함(laohi_inquiries) → Jino Slack DM + 우리 CRM «LaOhi 해외 유통» 건 등록.

왜: LaOhi 문의를 오하이테크 문의함에서 떼어 냈다(Jino 2026-12-30 14:55 «따로 받게 해»).
오하이테크 문의는 AI office 동기화가 DM 을 보내지만 LaOhi 표는 읽지 않으므로 여기서 알린다.
알림 메일(mailer.ts)과는 별개라 메일이 실패해도 DM 은 간다.

한 회차(cron 10분마다): dm_at 이 빈 문의 → DM 1통 → dm_at 기록 · case_id 가 빈 문의 → 건 등록 → case_id 기록.
둘 다 실패하면 빈 채로 두어 다음 회차에 다시 한다. 건 제목에 문의 번호가 있어 같은 문의를 두 번 세우지 않는다.
공개 양식이라 스팸이 몰릴 수 있어 건 등록은 회차마다 --max-cases 건까지만 한다(DM 은 한 통에 묶는다).
고객에게는 아무것도 보내지 않는다. HubSpot 도 부르지 않는다. 비밀값은 출력하지 않는다.

  python3 scripts/laohi_inquiry_notify.py --db <ohitech.db> --dry     # 보내지도 쓰지도 않고 할 일만 출력
되돌리기: crontab 에서 laohi_inquiry_notify 줄 삭제.
"""
from __future__ import annotations

import argparse
import json
import os
import sqlite3
import sys
import urllib.error
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from contact_mail_probe import log as _log, post_slack  # noqa: E402

DEFAULT_DB = "/home/ubuntu/ohitech/ohitech-website/.next/standalone/data/ohitech.db"
DEFAULT_API = "http://127.0.0.1:8004/v1/project-list"
ITEM_NAME = "LaOhi 해외 유통"
TYPES = {"laohi-clinic": "병원 문의", "laohi-dist": "유통 문의", "laohi-data": "자료 요청"}


def log(msg: str) -> None:
    _log("[laohi] " + msg)


def esc(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def who(r: sqlite3.Row) -> str:
    return (r["company_name"] or "").strip() or r["contact_name"].strip()


def case_title(r: sqlite3.Row) -> str:
    kind = TYPES.get(r["type"], "일반 문의")
    return f"LaOhi 홈페이지 문의 #{r['id']} — {who(r)[:60]}({(r['country'] or '나라 미기재')[:30]}) {kind}"


def dm_text(rows: list[sqlite3.Row]) -> str:
    out = [f"📩 LaOhi 홈페이지 문의 {len(rows)}건"]
    for r in rows[:10]:
        out.append(f"• #{r['id']} {TYPES.get(r['type'], '일반 문의')} — {esc(who(r)[:60])} / {esc(r['contact_name'][:40])} "
                   f"/ {esc((r['country'] or '-')[:30])} / {esc(r['email'][:80])}\n  {esc(r['message'][:200])}")
    if len(rows) > 10:
        out.append(f"외 {len(rows) - 10}건")
    out.append(f"답장은 초안까지만 만들고 발송은 Jino가 합니다. 기록: CRM «{ITEM_NAME}»")
    return "\n".join(out)


def call(api: str, method: str, path: str, body: dict | None = None):
    req = urllib.request.Request(api + path, method=method, headers={"Content-Type": "application/json"},
                                 data=None if body is None else json.dumps(body).encode())
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.load(resp)


def register(api: str, r: sqlite3.Row, item_id: int, existing: dict[str, int]) -> int:
    title = case_title(r)
    prefix = title[:60]  # 번호 + 이름 — DB 를 되돌려 번호가 다시 쓰여도 다른 문의의 건에 붙지 않게
    for t, cid in existing.items():  # 지난 회차가 등록만 하고 번호를 못 적었을 때
        if t.startswith(prefix):
            return cid
    body = {"title": title, "item_id": item_id, "case_kind": "신규 inquiry", "created_by": "LaOhi 홈페이지 문의",
            "todos": [f"{who(r)[:60]} 답장 초안 만들기(발송은 Jino)"]}
    # 회사 칸은 비운다 — 누구나 적을 수 있는 이름이 확인 없이 거래처가 되거나(기존 거래처에 붙거나),
    # CRM 이 이름을 거절(400·409)해 등록이 막히지 않게. 회사명은 제목에 있고, 확인한 사람이 잇는다.
    made = call(api, "POST", "/create", body)
    cid = int(made["case_id"])
    try:
        for tid in made.get("todo_ids") or []:
            call(api, "PATCH", f"/{cid}/todos/{tid}", {"brief": f"{r['contact_name']} · {r['email']} · {r['message'][:300]}"})
    except (OSError, ValueError) as exc:
        log(f"#{r['id']} 할 일 요약 실패(건은 등록됨): {type(exc).__name__}")
    return cid


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--db", default=DEFAULT_DB)
    ap.add_argument("--api", default=DEFAULT_API)
    ap.add_argument("--max-cases", type=int, default=10)
    ap.add_argument("--dry", action="store_true")
    a = ap.parse_args()
    if not os.path.isfile(a.db):
        log(f"DB 없음: {a.db}")
        return 1
    conn = sqlite3.connect(a.db, timeout=30)
    conn.row_factory = sqlite3.Row
    try:
        rows = conn.execute("SELECT * FROM laohi_inquiries WHERE dm_at IS NULL OR case_id IS NULL ORDER BY id").fetchall()
    except sqlite3.OperationalError as exc:
        log(f"문의함을 읽지 못함: {exc}")
        return 1
    new, todo = [r for r in rows if r["dm_at"] is None], [r for r in rows if r["case_id"] is None]
    log(f"알릴 문의 {len(new)}건 · 등록할 문의 {len(todo)}건")
    rc = 0
    if new:
        if a.dry:
            log("DRY DM ▼\n" + dm_text(new))
        elif post_slack(dm_text(new), False):
            conn.executemany("UPDATE laohi_inquiries SET dm_at = datetime('now') WHERE id = ?", [(r["id"],) for r in new])
            conn.commit()
        else:
            rc = 1
    if todo and a.dry:
        for r in todo[:a.max_cases]:
            log("DRY 건 ▼ " + case_title(r))
    elif todo:
        try:
            items = {i["name"]: i["item_id"] for i in call(a.api, "GET", "/create/options")["items"]}
            existing = {p["title"]: p["case_id"] for p in call(a.api, "GET", "")["projects"]}
            done = 0
            for r in todo:
                if done >= a.max_cases:
                    break
                try:
                    cid = register(a.api, r, items[ITEM_NAME], existing)
                except urllib.error.HTTPError as exc:  # 이 문의만 거절됨 — 뒤 문의는 계속
                    log(f"#{r['id']} 건 등록 거절 — 다음 회차에 다시: {exc.code}")
                    rc = 1
                    continue
                conn.execute("UPDATE laohi_inquiries SET case_id = ? WHERE id = ?", (cid, r["id"]))
                conn.commit()
                done += 1
                log(f"#{r['id']} → 건 {cid}")
        except (OSError, ValueError, KeyError) as exc:
            log(f"건 등록 실패 — 다음 회차에 다시: {type(exc).__name__} {exc}")
            rc = 1
    conn.close()
    return rc


if __name__ == "__main__":
    sys.exit(main())
