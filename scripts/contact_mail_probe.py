#!/usr/bin/env python3
"""홈페이지 문의 알림 메일 감시 — 실패하면 Jino에게 Slack DM.

왜(라이브 증거, 2026-12-10 KST): 10-20 ~ 12-10 사이 홈페이지 문의 8건의 알림 메일이
발송되지 않았는데 아무도 몰랐다. 원인 = 운영 pm2 ohitech 프로세스에서 SMTP_* 환경값이 사라짐
+ src/app/api/contact/route.ts 는 메일이 실패해도 방문자에게 success:true 를 주고,
실패는 ~/.pm2/logs/ohitech-error.log 에 «Failed to send email notification» 한 줄만 남김.
(Jino 12-10 13:05 «네, 붙여줘»)

두 가지를 본다.
  --mode watch (cron 10분마다)
      ① 오류 로그에서 새 «Failed to send email notification»·«Contact API error» 줄 → DM
         pm2-logrotate 는 매일 00:00 UTC 에 «복사 후 비우기»(copytruncate)로 회전한다 — 원본 inode 그대로,
         사본 ohitech-error__YYYY-MM-DD_HH-mm-ss.log(.gz). 실측: 운영 ohitech-error.log 생성 시각 2026-03-30.
         → 상태 파일에 offset + 첫 바이트 지문을 두고, 파일이 줄었거나 지문이 달라지면 회전으로 보고
           지문이 같은 사본의 offset 뒤 + 지금 파일 처음부터 읽는다.
      ② pm2 ohitech 환경값에 SMTP_USER·SMTP_PASS 가 있는지(이름만 본다) → 없으면 DM
         (mailer.ts 는 HOST·PORT·FROM 에 기본값이 있어 없어도 된다)
  --mode check (cron 매일 00:00 UTC = 09:00 KST)
      ② + Gmail SMTP 로그인만 시험(메일은 보내지 않음) → 실패면 DM
      ⚠ smtplib login() 은 PLAIN 535 뒤 LOGIN 으로 재시도해 «Connection unexpectedly closed» 로
        진짜 오류를 가린다 → auth("PLAIN") 한 번만 쓴다. 포트 465 는 mailer.ts 처럼 SSL.
  --test-dm  «[시험]» DM 1통 (연결 확인용)

같은 사유(설정 누락·로그인 실패) DM 은 6시간에 1번. 로그의 새 실패 줄은 회차마다 1통(놓친 문의 = 매번 알려야 함).
DM 을 못 보냈으면 읽은 자리를 되돌려 다음 회차에 다시 알린다. --dry 는 기본 상태 파일을 건드리지 않는다.
비밀값(SMTP_PASS·SLACK_BOT_TOKEN)은 출력·로그에 절대 쓰지 않는다. 성공도 한 줄 남긴다.
Slack DM 방식은 /home/ubuntu/ai-office/scripts/higgsfield_vm_probe.py 의 post_slack 과 같다.

되돌리기: crontab 에서 contact_mail_probe 두 줄 삭제. 이 스크립트는 상태 파일·로그 출력·Slack DM 외에 쓰지 않는다.

  python3 scripts/contact_mail_probe.py --mode watch --dry --no-pm2 --log /tmp/x.log --state /tmp/s.json
"""
from __future__ import annotations

import argparse
import glob
import gzip
import hashlib
import json
import os
import smtplib
import subprocess
import sys
import time
from datetime import datetime, timedelta, timezone

KST = timezone(timedelta(hours=9))
PATTERNS = ("Failed to send email notification", "Contact API error")
SMTP_KEYS = ("SMTP_USER", "SMTP_PASS")
HEAD_LEN = 256
THROTTLE_SEC = 6 * 3600
AI_OFFICE_ENV = "/home/ubuntu/ai-office/backend/.env"
PM2_APP = "ohitech"
DEFAULT_STATE = os.path.expanduser("~/.local/state/contact_mail_probe.json")


def now_kst() -> str:
    return datetime.now(KST).strftime("%Y-%m-%d %H:%M:%S KST")


def log(msg: str) -> None:
    print(f"[contact-mail-probe] {now_kst()} {msg}", flush=True)


# ── Slack ──────────────────────────────────────────────────────────────
def post_slack(text: str, dry: bool) -> bool:
    if dry:
        log("DRY DM ▼\n" + text)
        return True
    try:
        from dotenv import load_dotenv  # noqa: PLC0415

        load_dotenv(AI_OFFICE_ENV, override=False)
    except Exception:  # noqa: BLE001
        pass
    token = os.environ.get("SLACK_BOT_TOKEN", "")
    channel = os.environ.get("JINO_SLACK_USER_ID", "")
    if not token or not channel:
        log("Slack 미설정(SLACK_BOT_TOKEN/JINO_SLACK_USER_ID) — DM 못 보냄")
        return False
    try:
        import httpx  # noqa: PLC0415

        resp = httpx.post("https://slack.com/api/chat.postMessage",
                          headers={"Authorization": f"Bearer {token}"},
                          json={"channel": channel, "text": text}, timeout=15.0)
        body = resp.json()
        if not body.get("ok"):
            log(f"Slack 전송 실패: {str(body.get('error'))[:100]}")
        return bool(body.get("ok"))
    except Exception as exc:  # noqa: BLE001
        log(f"Slack 전송 예외: {type(exc).__name__}")
        return False


# ── 상태 ───────────────────────────────────────────────────────────────
def load_state(path: str) -> dict:
    try:
        with open(path) as f:
            st = json.load(f)
        return st if isinstance(st, dict) else {}
    except (OSError, ValueError):
        return {}


def save_state(path: str, st: dict) -> None:
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w") as f:
        json.dump(st, f)
    os.replace(tmp, path)


def throttled_dm(st: dict, reason: str, text: str, dry: bool) -> None:
    last = st.setdefault("last_dm", {}).get(reason, 0)
    if time.time() - last < THROTTLE_SEC:
        log(f"DM 생략(같은 사유 6시간 안): {reason}")
        return
    if post_slack(text, dry):
        st["last_dm"][reason] = time.time()


# ── ① 로그 감시 ────────────────────────────────────────────────────────
def _read_all(path: str) -> bytes:
    with (gzip.open(path, "rb") if path.endswith(".gz") else open(path, "rb")) as f:
        return f.read()


def fingerprint(data: bytes, n: int) -> str:
    return hashlib.sha256(data[:n]).hexdigest()


def rotated_copies(log_path: str) -> list[str]:
    base, ext = os.path.splitext(log_path)
    cands = glob.glob(base + "__*" + ext) + glob.glob(base + "__*" + ext + ".gz")
    return sorted(cands, key=os.path.getmtime, reverse=True)


def find_rotated(log_path: str, fp: str, n: int, since: float) -> bytes | None:
    # 지난 회차 뒤에 생긴 사본 중 첫 바이트 지문이 같은 것(가장 오래된 것부터 = 지난 회차 직후 회전분)
    for p in sorted((c for c in rotated_copies(log_path) if os.path.getmtime(c) >= since), key=os.path.getmtime):
        try:
            data = _read_all(p)
        except OSError:
            continue
        if len(data) >= n and fingerprint(data, n) == fp:
            return data
    return None


def lines_of(data: bytes) -> list[str]:
    return data.decode("utf-8", errors="replace").splitlines()


def scan_log(log_path: str, st: dict) -> tuple[list[str], bool]:
    """(새 실패 줄, 회전된 옛 로그를 못 찾아 일부를 못 봤는지)"""
    try:
        cur = _read_all(log_path)
    except OSError:
        log(f"로그 파일 없음: {log_path}")
        return [], False
    lw = st.get("log")
    if not isinstance(lw, dict) or "offset" not in lw:  # 첫 실행: 지금 끝부터 본다(지난 실패는 이미 처리됨)
        n = min(HEAD_LEN, len(cur))
        st["log"] = {"offset": len(cur), "head_len": n, "head": fingerprint(cur, n), "t": time.time()}
        log(f"초기화: {log_path} offset={len(cur)}")
        return [], False
    off, n, fp = int(lw["offset"]), int(lw.get("head_len", 0)), str(lw.get("head", ""))
    since = float(lw.get("t", 0))
    lines: list[str] = []
    lost = False
    newer_copy = any(os.path.getmtime(c) >= since for c in rotated_copies(log_path)) if since else False
    if len(cur) < off or fingerprint(cur, n) != fp or newer_copy:  # 회전(복사 후 비우기)
        old = find_rotated(log_path, fp, n, since)
        if old is not None:
            lines += lines_of(old[off:])  # 사본은 더 안 자란다 — 끝까지
        elif off > 0:
            lost = True
            log("회전된 옛 로그를 못 찾음 — 그 사이 줄은 확인 못 함")
        off = 0
    rest = cur[off:]
    cut = rest.rfind(b"\n") + 1  # 끝이 줄바꿈이 아니면 덜 쓰인 줄 — 다음 회차에
    lines += lines_of(rest[:cut])
    off += cut
    n2 = min(HEAD_LEN, max(off, 1)) if off else 0
    st["log"] = {"offset": off, "head_len": n2, "head": fingerprint(cur, n2), "t": time.time()}
    return [ln for ln in lines if any(p in ln for p in PATTERNS)], lost


# ── ② 설정·로그인 ──────────────────────────────────────────────────────
def pm2_env() -> dict | None:
    envp = dict(os.environ, PATH="/usr/local/bin:/usr/bin:/bin:" + os.environ.get("PATH", ""))
    try:
        out = subprocess.run(["pm2", "jlist"], capture_output=True, text=True, timeout=60, env=envp).stdout
        for p in json.loads(out[out.find("["):]):  # 앞에 안내 문구가 붙어도
            if p.get("name") == PM2_APP:
                return p.get("pm2_env", {})
    except Exception as exc:  # noqa: BLE001
        log(f"pm2 jlist 실패: {type(exc).__name__}")
    return None


def smtp_login(env: dict) -> str | None:
    """None = 성공, 문자열 = 실패 사유(비밀값 없음)."""
    try:
        host, port = env.get("SMTP_HOST") or "smtp.gmail.com", int(env.get("SMTP_PORT") or 587)
        if port == 465:  # mailer.ts 와 같게: 465 는 SSL, 그 밖은 STARTTLS
            s = smtplib.SMTP_SSL(host, port, timeout=30)
        else:
            s = smtplib.SMTP(host, port, timeout=30)
            s.starttls()
        s.ehlo()
        s.user, s.password = env["SMTP_USER"], env["SMTP_PASS"]
        s.auth("PLAIN", s.auth_plain)
        s.quit()
        return None
    except Exception as exc:  # noqa: BLE001
        code = getattr(exc, "smtp_code", "")
        err = getattr(exc, "smtp_error", b"") or str(exc).encode()
        if isinstance(err, bytes):
            err = err.decode(errors="replace")
        return f"{type(exc).__name__} {code} {err.splitlines()[0][:150] if err else ''}".strip()


def check_config(st: dict, dry: bool, login: bool) -> None:
    env = pm2_env()
    if env is None:
        throttled_dm(st, "pm2", "⚠️ [홈페이지 문의 메일 감시] pm2에서 ohitech 사이트 프로세스를 못 찾았습니다. "
                     "사이트가 내려갔거나 이름이 바뀌었을 수 있어요.", dry)
        return
    missing = [k for k in SMTP_KEYS if not env.get(k)]
    if missing:
        log(f"SMTP 설정 누락: {missing}")
        throttled_dm(st, "missing", "⚠️ [홈페이지 문의 메일 감시] 사이트의 메일 설정이 빠졌습니다 "
                     f"({', '.join(missing)}). 지금 들어오는 문의는 알림 메일이 가지 않아요(문의는 /admin에 저장됨). "
                     "되살리기: 전역 sites/laohi/deploy/set_smtp.sh", dry)
        return
    log(f"SMTP 설정 있음({sum(1 for k in env if str(k).startswith('SMTP_'))}개) · 상태 {env.get('status')}")
    if not login:
        return
    why = smtp_login(env)
    if why:
        log(f"SMTP 로그인 실패: {why}")
        throttled_dm(st, "login", f"⚠️ [홈페이지 문의 메일 감시] Gmail 로그인 실패 — {why}. "
                     "앱 비밀번호가 지워졌거나 바뀌었을 수 있어요. 되살리기: 전역 sites/laohi/deploy/set_smtp.sh", dry)
    else:
        log("SMTP 로그인 확인: OK (메일은 보내지 않음)")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=("watch", "check"), default="watch")
    ap.add_argument("--dry", action="store_true", help="DM 대신 출력. --state 를 따로 주지 않으면 상태도 저장 안 함")
    ap.add_argument("--log", default=os.path.expanduser("~/.pm2/logs/ohitech-error.log"))
    ap.add_argument("--state", default=None)
    ap.add_argument("--no-pm2", action="store_true", help="설정 확인 건너뜀(시험용)")
    ap.add_argument("--test-dm", action="store_true")
    a = ap.parse_args()

    if a.test_dm:
        ok = post_slack("✅ [시험] 홈페이지 문의 메일 감시 연결 확인 — 앞으로 문의 알림 메일이 실패하면 이 DM으로 알려 드립니다.", a.dry)
        log(f"시험 DM: {'OK' if ok else '실패'}")
        return 0 if ok else 1

    save = not (a.dry and a.state is None)
    path = a.state or DEFAULT_STATE
    if a.mode == "check":  # watch 와 같은 시각(00:00 UTC)에 돌아도 상태 파일이 겹치지 않게
        path += ".check"
    st = load_state(path)
    if a.mode == "watch":
        prev = st.get("log")
        hits, lost = scan_log(a.log, st)
        if lost:
            post_slack("⚠️ [홈페이지 문의 메일 감시] 회전된 옛 오류 로그를 못 찾아 그 사이 실패 여부를 확인하지 못했습니다. "
                       "ohitech.co.kr/admin 문의 목록을 확인하세요.", a.dry)
        if hits:
            sample = "\n".join("• " + h[:200] for h in hits[:3])
            text = (f"🚨 [홈페이지 문의 메일 감시] 문의 알림 메일 실패 {len(hits)}건 — 알림이 안 간 문의가 있습니다. "
                    f"ohitech.co.kr/admin 문의 목록을 확인하세요.\n{sample}")
            log(f"새 실패 줄 {len(hits)}건 → DM")
            if not post_slack(text, a.dry) and prev:
                st["log"] = prev  # DM 못 보냈으면 읽은 자리를 되돌려 다음 회차에 다시 알림
        else:
            log("새 실패 줄 0건")
        if not a.no_pm2:
            check_config(st, a.dry, login=False)
    else:
        check_config(st, a.dry, login=True)
    if save:
        save_state(path, st)
    else:
        log("DRY — 상태 저장 안 함")
    return 0


if __name__ == "__main__":
    sys.exit(main())
