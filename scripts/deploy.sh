#!/bin/sh
# 운영 배포: 서버 백업(직전 1개만 유지) → rsync → pm2 재시작.
#
# 사용: npm run build 를 끝낸 뒤, 그 저장소(본 저장소 루트 또는 origin/main 을 받은
#       깨끗한 워크트리) 루트에서 `sh scripts/deploy.sh`.
#
# 접속 정보는 환경변수로 받는다(셸에서 export — .env 는 다른 비밀값이 섞여 있어 읽지 않는다):
#   DEPLOY_HOST  예) ubuntu@<서버 IP>
#   DEPLOY_KEY   ssh 키 경로 (기본 ~/.ssh/oracle_vm.pem)
#   DEPLOY_APP   서버 앱 경로 (기본 /home/ubuntu/ohitech/ohitech-website)
#
# 백업: 서버에 `.next/standalone-deploy.bak-<UTC시각>` 을 만들고, 이 스크립트가 만든
#       같은 이름 패턴의 백업은 방금 것 1개만 남긴다. 다른 이름의 옛 백업
#       (standalone-next.bak-*, standalone-*fix.bak-* 등)은 건드리지 않는다.
#       175MB 안팎 백업이 배포마다 쌓여 디스크를 채운 일(2026-12-10, 96%)에 대한 조치.
# 되돌리기: ssh 후 `cd $DEPLOY_APP/.next && rsync -a --checksum --delete --exclude=/data --exclude="/.env*" standalone-deploy.bak-<시각>/ standalone/ && pm2 restart ohitech`
#   ⛔ `rm -rf standalone`으로 되돌리지 말 것. 문의함(standalone/data)이 함께 지워져 배포 뒤에 온 문의를 잃는다.
#
# 맥 없이 올리는 길은 scripts/cloud_deploy.sh(배포 창구가 부른다). 둘은 같은 잠금을 쓴다.
set -eu

: "${DEPLOY_HOST:?DEPLOY_HOST 가 필요합니다 (예: ubuntu@<서버 IP>)}"
DEPLOY_KEY="${DEPLOY_KEY:-$HOME/.ssh/oracle_vm.pem}"
DEPLOY_APP="${DEPLOY_APP:-/home/ubuntu/ohitech/ohitech-website}"
ssh_() { ssh -i "$DEPLOY_KEY" "$@"; }

# 1) 평평한 standalone 인지 확인 (중첩 구조면 rsync 경로가 어긋난다)
if [ ! -f .next/standalone/server.js ]; then
  echo "deploy: .next/standalone/server.js 가 없습니다 — 저장소 루트에서 npm run build 를 먼저 하세요" >&2
  exit 1
fi
if [ ! -d .next/standalone/public ] || [ ! -d .next/standalone/.next/static ]; then
  echo "deploy: public/ 또는 .next/static 이 standalone 에 없습니다 — npm run build(postbuild 포함)로 빌드하세요" >&2
  exit 1
fi

# 서버의 배포 순서 잠금을 잡는다. 창구(cloud_deploy.sh)나 AI office 배포와 겹치지 않는다
# 이미 다른 이름으로 잡고 부르는 것이면 DEPLOY_WHO에 그 이름을 준다(그때는 풀지 않는다)
LOCK="${DEPLOY_LOCK:-$HOME/.claude/scripts/vm_lock.sh}"
WHO="${DEPLOY_WHO:-맥-회사홈페이지-$$}"
LOCK_SAYS=$(bash "$LOCK" status)
case "$LOCK_SAYS" in
  *"잡힘 — $WHO ·"*) ;;
  *)
    bash "$LOCK" hold "$WHO" "홈페이지 배포"
    trap 'bash "$LOCK" release "$WHO" "끝"' EXIT
    trap 'exit 130' INT TERM HUP
    ;;
esac

# 2) 서버 백업 + 이 스크립트가 만든 백업은 직전 1개만 유지 (원격 bash, 실패 시 여기서 중단)
ssh_ "$DEPLOY_HOST" bash -s -- "$DEPLOY_APP" <<'REMOTE'
set -eu
cd "$1/.next"
TS=$(date -u +%Y%m%d%H%M%S)
BAK="standalone-deploy.bak-$TS"
if [ -e "$BAK" ]; then echo "deploy: $BAK 이 이미 있습니다 — 1초 뒤 다시 실행하세요" >&2; exit 1; fi
cp -a standalone "$BAK"
# 방금 만든 것만 남기고 같은 패턴의 옛 백업 삭제 (다른 이름의 백업은 대상 아님)
for d in standalone-deploy.bak-*; do
  [ "$d" = "$BAK" ] || rm -rf -- "$d"
done
echo "deploy: 백업 $(ls -1d standalone-deploy.bak-*)"
REMOTE

# 3) 배포 — /data(운영 DB)와 서버용 better-sqlite3 바이너리, .env는 절대 덮거나 지우지 않는다
rsync -az --delete \
  --exclude="node_modules/better-sqlite3/build" \
  --exclude="/data" \
  --exclude="/.env*" \
  -e "ssh -i '$DEPLOY_KEY'" \
  .next/standalone/ \
  "$DEPLOY_HOST:$DEPLOY_APP/.next/standalone/"

# 4) 재시작 (DB 마이그레이션은 getDb 초기화에서 실행) — online 이 아니면 exit 1
ssh_ "$DEPLOY_HOST" bash -s <<'REMOTE'
set -eu
pm2 restart ohitech >/dev/null
sleep 3
df -h / | tail -1
pm2 jlist | python3 -c 'import json,sys
st=[p["pm2_env"]["status"] for p in json.load(sys.stdin) if p["name"]=="ohitech"]
print("deploy: pm2 ohitech", st)
sys.exit(0 if st and all(s=="online" for s in st) else 1)'
REMOTE
echo "deploy: 끝 — 라이브 확인 후 git 상태(origin/main 과 일치)도 확인하세요"
