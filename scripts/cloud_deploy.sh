#!/usr/bin/env bash
# 회사 홈페이지 배포 — 배포 창구가 서버에서 부른다(인자: 동작, 커밋, 그 밖). 하는 일은 cloud_deploy.py에 있다.
#   check                      운영 상태와, 마지막 배포 뒤 무엇이 바뀌었는지. 바꾸는 것이 없다
#   check -- build             서버에서 빌드해 운영 파일과 비교하고, 다른 포트에 잠깐 띄워 본다. 운영은 그대로다
#   deploy [-- 인자…]          빌드 → 미리 띄워 검사 → 백업 → 올리기 → 검사. 실패하면 스스로 되돌린다
#       --allow=/주소          그 주소의 검색 노출이 달라지는 것(삭제, noindex 등)을 허락한다
#       --drop=파일            운영의 public에만 있는 그 파일을 지워도 된다고 허락한다
#   rollback                   마지막 배포를 되돌린다. 문의함(DB)은 건드리지 않는다
set -euo pipefail
export PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PYTHONIOENCODING=utf-8
exec python3 "$(dirname "$0")/cloud_deploy.py" "$@"
