# 적대 리뷰 2R — PR #46 scripts/deploy.sh (수정 e072d46, 2026-12-10 KST)

완주 여부: 완주 (INCONCLUSIVE 아님). 2R 규칙: 수정 diff만 보고 1R 지적의 해소 여부만 판정, 새 지적 없음. pm2 실제 실행·전체 스크립트 운영 실행·/home/ubuntu/ohitech 접촉 없음.

## 판정: PASS (Important 해소)

## 항목별

1. Important (51행 restart 실패가 exit 0으로 묻힘) — 해소.
   - 새 4) 블록: 원격 `bash -s` + `set -eu`, `pm2 restart ohitech >/dev/null`(실패 시 즉시 중단), `df`는 판정 앞으로 이동, 마지막 단계가 python 판정이라 종료 코드가 판정 결과.
   - 판정 python(63~66행을 그대로 떼어 로컬 실행), 가짜 `pm2 jlist` 입력:
     - online → rc=0
     - errored → rc=1
     - `[]`(ohitech 없음) → rc=1
     - 쓰레기 입력(JSON 아님) → rc=1
     - (참고) 이름이 다른 프로세스만 online → `[]` 로 rc=1, ohitech online+stopped 혼재 → `all(online)` 거짓이라 rc=1
   - 로컬 set -e 전파: `ssh_() { false; }` 로 바꾼 시뮬레이션에서 `ssh_ ... <<R` 뒤의 `echo "REACHED rsync"` 가 실행되지 않고 rc=1. 실제 스크립트를 접속 불가 호스트(x@127.0.0.1, 더미 빌드 폴더)로 돌리면 2) 단계에서 ssh 실패 → 스크립트 rc=255, 이후 rsync·끝 메시지 미도달.
   - 1R에서 Important 근거였던 grep/로캘 문제는 jlist 판정으로 대체되어 사라짐. (참고: pm2 가 stdout에 JSON 앞 잡음을 찍는 경우는 pm2 실행 금지로 미검증 — 그 경우 rc=1(JSONDecodeError)로 실패 쪽이라 위험 방향은 안전. 새 지적 아님.)
   - `sh -n scripts/deploy.sh` 통과.

2. Nit 같은 초 충돌 — 해소. 서버 `/tmp/deploytest2.*` 에서 2) 블록(heredoc 11줄을 떼어 `bash -s -- <임시경로>`)을 같은 초에 두 번 호출 → 두 번째가 `standalone-deploy.bak-<TS> 이 이미 있습니다 — 1초 뒤 다시 실행하세요` 로 exit 1, 중첩 디렉터리 생성 없음. 이후 초가 바뀌면 정상 성공.

3. Nit 시계 역행 정렬 — 해소. 임시 폴더에 미래 날짜 `standalone-deploy.bak-99991231000000` 과 옛 `…20200101000000` 을 둔 뒤 실행 → 새로 만든 `…20261210040051` 만 남고 두 옛것 삭제. next/typescale/mobilefix 백업 3개와 standalone 보존. (1R 시험 C 에서는 방금 것이 지워졌었음.)

4. Nit DEPLOY_KEY 인용 — 해소. 22행 `ssh_() { ssh -i "$DEPLOY_KEY" "$@"; }` 로 ssh 호출 인용됨(위 접속 불가 시험에서 `DEPLOY_KEY="/no such/key"` 가 단일 인자로 전달되어 `Identity file /no such/key not accessible` 로 정상 해석됨 — 단어 분리 없음). rsync `-e "ssh -i '$DEPLOY_KEY'"` 는 rsync 가 -e 값을 따옴표 인지 분리하므로 공백 키도 동작하는 방식(실제 rsync 는 금지로 미실행 — 🧠).

## 추가 확인 (수정으로 생긴 회귀 여부, 새 지적 아님)
- cp 실패(standalone 없음): rc=1, 기존 deploy.bak 와 다른 백업 그대로, 정리 미실행.
- 2) 블록 보존 대상: next·typescale·mobilefix 백업과 standalone 본체 모두 유지(위 run1·cp 실패 후 `ls`).
- 임시 폴더 삭제 확인: `ls /tmp/deploytest2.*` → No such file.
- 미해소: 없음. 1R 에서 이월한 Nit(SQLite 실행 중 복사·GNU head)는 2R 대상 아님 — 이번 수정으로 `head` 의존은 for 루프로 제거됨.
