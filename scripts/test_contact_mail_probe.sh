#!/bin/bash
# contact_mail_probe.py 마른 시험(가짜 로그·--dry·--no-pm2) — 운영 무관. 각 경우 «DM 건수»를 단언한다.
S=${TMPDIR:-/tmp}
P=${PROBE:-$(cd "$(dirname "$0")" && pwd)/contact_mail_probe.py}
T=$(mktemp -d "$S/probe-t.XXXX")
L=$T/ohitech-error.log
FAIL=0
R() { python3 -B "$P" --mode watch --dry --no-pm2 --log "$L" --state "$T/s.json"; }
expect() {  # expect <설명> <기대 실패 건수 또는 0> [기대 문자열]
  out=$(R); n=$(printf '%s\n' "$out" | grep -o '실패 [0-9]*건' | head -1 | grep -o '[0-9]*'); n=${n:-0}
  ok=1; [ "$n" = "$2" ] || ok=0
  if [ -n "$3" ] && ! printf '%s' "$out" | grep -q -- "$3"; then ok=0; fi
  if [ $ok = 1 ]; then echo "PASS $1 (건수 $n)"; else echo "FAIL $1 — 기대 $2 ${3:+«$3»} / 실제 $n"; printf '%s\n' "$out" | sed 's/^/    /'; FAIL=1; fi
}
# copytruncate 흉내: 사본 만들고 원본을 비움(inode 그대로)
rotate() { cp -p "$L" "$T/ohitech-error__$1.log"; touch "$T/ohitech-error__$1.log"; : > "$L"; }

echo "old Failed to send email notification: x" > "$L"
expect "1 초기화(지난 줄 무시)" 0
printf 'noise\nFailed to send email notification: Error: 530 A\n' >> "$L"
expect "2 새 실패 1건" 1 "530 A"
expect "3 변화 없음" 0
printf 'Contact API error: db\nFailed to send email notification: par' >> "$L"
expect "4 덜 쓰인 줄 제외" 1 "Contact API error"
printf 'tial B\n' >> "$L"
expect "5 이어진 줄" 1 "partial B"
sleep 1
printf 'Failed to send email notification: C before rotate\n' >> "$L"
rotate 2026-12-11_00-00-00
printf 'Failed to send email notification: D after rotate\n' >> "$L"
expect "6 copytruncate 회전: 사본 C + 새 D" 2 "C before rotate"
expect "7 변화 없음" 0
sleep 1
printf 'Failed to send email notification: E1\n' >> "$L"
rotate 2026-12-12_00-00-00
expect "8 회전 후 새 파일 빈 채로: 사본 E1" 1 "E1"
sleep 1
# 9: 회전 뒤 같은 첫 바이트로 다시 자라도 사본 시각으로 회전 감지
printf 'Failed to send email notification: E2 same-head\n' >> "$L"
expect "9a 준비" 1 "E2"
sleep 1
printf 'Failed to send email notification: E3 lost?\n' >> "$L"
rotate 2026-12-13_00-00-00
printf 'Failed to send email notification: E2 same-head\nFailed to send email notification: E3 lost?\nFailed to send email notification: E4 new\n' >> "$L"
expect "9b 같은 첫 바이트로 재성장: 사본 E3 + 새 3줄" 4 "E3 lost"
# 10: 상태 파일 손상
echo 'null' > "$T/s.json"
expect "10 상태 파일 null → 초기화" 0
echo '[]' > "$T/s.json"
expect "11 상태 파일 [] → 초기화" 0
# 12: 사본이 없어진 회전 → 유실 알림
printf 'Failed to send email notification: F\n' >> "$L"
expect "12a 준비" 1 "F"
sleep 1
: > "$L"; touch "$T/dummy"
printf 'x\n' >> "$L"
out=$(R); if printf '%s' "$out" | grep -q "옛 오류 로그를 못 찾아"; then echo "PASS 12 사본 없는 회전 → 유실 알림"; else echo "FAIL 12"; printf '%s\n' "$out"; FAIL=1; fi
# 13: --dry + 기본 state → 저장 안 함
out=$(python3 -B "$P" --mode watch --dry --no-pm2 --log "$L"); printf '%s' "$out" | grep -q "상태 저장 안 함" && echo "PASS 13 dry 기본 상태 무저장" || { echo "FAIL 13"; FAIL=1; }
python3 -B "$P" --test-dm --dry | grep -q "시험 DM: OK" && echo "PASS 14 test-dm dry" || { echo "FAIL 14"; FAIL=1; }
[ $FAIL = 0 ] && echo "ALL PASS" || echo "SOME FAIL"
exit $FAIL
