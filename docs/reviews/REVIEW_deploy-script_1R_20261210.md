# 적대 리뷰 1R — PR #46 scripts/deploy.sh (2026-12-10 KST)

완주 여부: 완주 (INCONCLUSIVE 아님). 단 pm2 명령은 금지 조건이라 실행하지 못했다 — 해당 부분은 🧠 추론 표시.
리뷰어: Sonnet 5.5. /code-review 등급(Important / Pre-existing / Nit) 기준 수동 검토 + 실측.

## 판정: FAIL (Important 1건)

## Important

1. scripts/deploy.sh 51행 — 배포 마지막 원격 명령의 종료 코드가 `df` 의 것이라, `pm2 restart` 가 실패해도(앱 미기동) 스크립트가 `deploy: 끝` 을 찍고 exit 0 으로 끝난다.
   - 51행: `pm2 restart ohitech >/dev/null && sleep 3 && pm2 describe ... | grep -m1 ... ; df -h / | tail -1`
   - `;` 뒤의 `df | tail` 이 마지막이라 원격 셸 종료 코드 = tail 의 0. `&&` 앞 단계가 실패해도 `;` 로 이어져 df 가 돌고 0.
   - 재현(로컬 sh 시뮬레이션): `sh -c 'false && sleep 3 && true ; echo df'; echo rc=$?` → `df` 출력, rc=0.
   - 상태 줄도 단정하지 않는다: `grep -m1 '^. status'` 는 `online` 인지 검사하지 않고 그냥 출력만 한다. 또 `^. ` 의 `.` 은 박스문자 `│`(3바이트)를 한 글자로 잡으려면 UTF-8 로캘이 필요하다 — 비대화 ssh 로캘이 C 이면 상태 줄이 아예 안 나올 수 있다(🧠 pm2 실행 금지로 미실측).
   - 영향: 배포가 실패했는데 «끝»으로 보이고, 위 §5 규칙의 «라이브 증거»를 스크립트 스스로 흐린다. 수정 방향: `;` 를 분리해 restart 실패는 그대로 exit≠0, 상태는 `pm2 describe ohitech | grep -q online` 같이 단정(또는 `pm2 jlist`), df 는 별도.

## Pre-existing / Nit

- (Nit) 같은 초(UTC 14자리 동일)에 두 번 돌면 `cp -a standalone standalone-deploy.bak-$TS` 가 이미 있는 디렉터리 **안으로** 복사해 `standalone-deploy.bak-$TS/standalone/` 중첩이 생긴다. 서버에서 재현: 같은 $TS 로 cp 두 번 → 해당 백업 안에 `data server.js standalone sub` 가 나옴(`standalone` 중첩 확인). 되돌리기 안내(`cp -a standalone-deploy.bak-<시각> standalone`)대로 하면 어긋난 레이아웃이 된다. 사람 손 실행이라 확률 매우 낮음. `cp -a` 앞에 `[ ! -e ... ]` 가드 또는 `cp -a standalone/. dir` 면 해소.
- (Nit) 서버 시계가 뒤로 가면(NTP 스텝·수동 수정) 이름순 정렬이 시간순이 아니게 된다 — 서버 /tmp 시험 C: 미래 날짜(99991231000000) 백업이 이미 있을 때 새로 만든 백업이 «마지막이 아니라서» 지워지고 미래 날짜 백업만 남음. 지우는 대상은 여전히 deploy.bak 패턴 안이라 다른 백업은 안전. 「방금 것 1개 유지」 의도와는 어긋남. 정렬 대신 `ls -1dt`(mtime) 또는 방금 만든 이름을 변수로 들고 «그 이름 제외 나머지 삭제»가 더 직접적.
- (Nit) 정리가 cp **성공 후**라서 백업 순간에 옛 백업 + 새 백업 + standalone 이 동시에 있어야 한다(~2×175MB). 서버 df 실측(2026-12-10 KST 12:57경): 여유 4.3G, 96% → 지금은 충분하나 더 차면 cp 가 디스크 풀로 실패 → `set -e` 로 중단되고 부분 복사 디렉터리가 deploy.bak 이름으로 남는다(다음 성공 실행에서 최신이 아니면 정리됨 — 시험 E에서 빈/부분 디렉터리 옛 이름은 정상 정리됨). 이 경우 rsync 까지 가지 않으므로 안전 방향. 부분 디렉터리 남는 것만 인지.
- (Nit) 22행 `SSH="ssh -i $DEPLOY_KEY"` 후 43~51행에서 `$SSH` 를 인용 없이 단어 분리 → 공백 포함 DEPLOY_KEY 는 깨진다(sh 시뮬레이션: `DEPLOY_KEY="/a b/k"` → `set -- $SSH` 인자 4개). 기본값(`$HOME/.ssh/...`)은 공백 없어 무영향. `rsync -e "$SSH"` 도 동일. 36행 `cd '$DEPLOY_APP/.next'` 는 DEPLOY_APP 에 작은따옴표가 있으면 깨짐(비현실적). 문서화하거나 ssh 옵션을 `-i` 대신 `~/.ssh/config` 로.
- (Nit) 백업은 `data/ohitech.db` 를 포함해 `cp -a` 한다. 실행 중 SQLite 를 파일 복사하면 쓰기 도중 불일치 스냅샷 가능(WAL 사용 시 -wal 파일 포함 여부). 메모(project_deploy_path.md)의 «cp data/ohitech.db data/ohitech.backup-…» 권장과는 별개 문제. Pre-existing 성격(이전에도 통째 cp 백업) — 이월.
- (Nit) 39행 `head -n -1` 은 GNU 전용. 서버 실측 `head (GNU coreutils) 8.32`, 로그인 셸 `/bin/bash` → 현재 OK. macOS 로컬에서 같은 원격 명령을 돌리는 일은 없지만, 다른 서버로 옮기면 BSD head 가 `illegal line count` 로 실패하고 파이프 마지막이 xargs 라 **조용히 정리 안 됨**(안전 방향, 파일은 안 지움).
- (Nit) 로컬 `rsync` 는 macOS openrsync(protocol 29) 로 확인됨 — 사용된 옵션(-az --delete --exclude -e)은 호환. 실제 rsync 는 금지 조건이라 미실행.
- (Nit, 설계 확인) 배포 대상이 «빌드한 저장소 루트»인지(git 상태·origin/main 일치)는 검사하지 않고 문구로만 안내(52행). 중첩 워크트리 빌드는 server.js 경로 검사(25행)가 걸러준다 — 로컬 시험으로 확인.

## 항목별 대조 (요청 사항)

- rsync 제외 규칙: 메모(project_deploy_path.md)와 **동일** — `--exclude="node_modules/better-sqlite3/build"`, `--exclude="/data"`, `-az --delete`, 소스 `.next/standalone/` → 대상 `$DEPLOY_HOST:$DEPLOY_APP/.next/standalone/`, 기본 경로 `/home/ubuntu/ohitech/ohitech-website`(옛 틀린 경로 아님). 일치.
- 정리 명령이 다른 백업·standalone 을 지울 수 있는 경로: 패턴이 `standalone-deploy.bak-*`(리터럴 접두) 이라 standalone 본체·next/typescale/mobilefix 백업은 지우지 못함(서버 시험 A~F 로 실측). 빈 glob: cp 성공 뒤라 최소 1개 존재(방금 것) — 단 B 에서 cp 실패 시 `set -eu` 로 즉시 중단되어 정리 자체가 실행되지 않음(실측). 공백: 이름은 스크립트가 만든 숫자라 해당 없음. xargs `rm -rf --` 로 `-` 시작 이름도 안전.
- set -eu 하 ssh 실패: 2) 단계 ssh 실패 시 로컬 `set -e` 로 즉시 종료 → rsync 로 안 넘어감(시험 B rc=1). rsync 실패도 동일하게 중단되나 이 경우 서버 standalone 이 반쯤 갱신된 상태로 남고 pm2 는 이전 프로세스 그대로 — 되돌리기 안내는 주석 16행에만 있고 실패 시 출력되지 않음(Nit).
- 로컬 사전 검사: 실측 OK.

## 시험 결과

### 로컬 (2026-12-10 KST)
- `sh -n scripts/deploy.sh` → rc=0. `bash -n` rc=0. (shellcheck 없음 — 미실행)
- `env -u DEPLOY_HOST sh scripts/deploy.sh` → `DEPLOY_HOST 가 필요합니다…` rc=1.
- 빌드 산출 없는 빈 폴더에서 실행 → `.next/standalone/server.js 가 없습니다…` rc=1.
- server.js 만 있고 public/.next/static 없는 폴더 → `public/ 또는 .next/static 이 standalone 에 없습니다…` rc=1.

### 서버 (mktemp -d /tmp/deploytest.* 안에서만; /home/ubuntu/ohitech 는 df·ls 읽기 외 접촉 없음; pm2·전체 스크립트·rsync 미실행)
스크립트 35~40행을 sed 로 그대로 떼어 DEPLOY_APP=<임시폴더>/app 로 실행. 임시 구성: standalone(server.js, data/ohitech.db, sub/) + standalone-next/typescale/mobilefix.bak-* + 옛 standalone-deploy.bak-2020010{1,2}000000.
- 초기: deploy.bak 2개 → run1 후 deploy.bak 1개(방금 것)만, next/typescale/mobilefix 백업 3개와 standalone(data/ohitech.db 포함) 전부 보존. run2, run3 도 동일(항상 1개).
- A (deploy.bak 0개 상태 첫 실행): 백업 1개 생성, 다른 백업 보존, rc=0.
- B (standalone 없음 → cp 실패): `cp: cannot stat 'standalone'` rc=1, **정리 미실행** — 기존 deploy.bak-20261210035816 그대로 남음. 다른 백업 보존. (요구된 엣지 확인)
- C (미래 날짜 백업 존재): 방금 만든 백업이 지워지고 미래 날짜 것만 남음 → Nit(시계 역전).
- D (같은 초 충돌): `standalone-deploy.bak-<TS>` 안에 `standalone` 중첩 생성 → Nit.
- E (빈/부분 옛 deploy.bak 존재): 정상 정리.
- 임시 폴더 삭제 확인: `ls /tmp/deploytest.*` → No such file. 서버 df 96% 전후 동일(4.3G 여유) .

### 변이 주입 (원본 파일은 수정하지 않음 — 시험용 사본 /private/tmp/claude-501/s/270360588944/scratchpad/step2_mut.sh)
- 변이: 39행 `ls -1d standalone-deploy.bak-*` → `ls -1d standalone*.bak-*` (패턴 확대).
- 시험 F: 임시 폴더에서 실행 → next·mobilefix·방금 만든 deploy 백업까지 전부 삭제되고 typescale 하나만 남음(+ `ls: cannot access standalone-deploy.bak-*`, 에코가 빈 값) → **변이 사망(시험이 잡음)** — «사용자에게 닿는 마지막 표면» = 실행 뒤 `ls .next` 의 남는 백업 목록이 원본과 다르다.
- 참고: 이 시험은 수동 시험이라 저장소에 자동 회귀 테스트는 없음(PR 에 테스트 파일 없음). 표면(남는 백업 목록)을 단정하는 자동 시험을 두려면 로컬에서 `DEPLOY_HOST` 대신 로컬 디렉터리로 돌릴 수 있게 정리 부분을 함수로 빼야 한다 — 부채로 이월, 이번 PR 범위 밖.

## 처분 제안
- Important 1건(51행 종료 코드·상태 단정) 수정 후 2R 은 수정 diff 만 보고 해소 여부 판정.
- Nit 는 채택/기각/이월 처분(시계 역전·같은 초 충돌은 기각 또는 이월 권장, DEPLOY_KEY 공백은 문서화).
