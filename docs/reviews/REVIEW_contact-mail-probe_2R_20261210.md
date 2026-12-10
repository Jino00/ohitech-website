# 적대 리뷰 2R — PR #47 (수정 c4e6ef9) — 1R 지적 «해소 여부만» (2026-12-10 KST, 13:15 관측)

완주: 예(INCONCLUSIVE 아님). 새 지적 없음(2R 규칙). 운영 접속·실제 DM·SMTP·커밋 없음, 스텁/--dry만.

## 판정: PASS (1R Important I-1 해소)

## 항목별 해소 여부
| 1R 항목 | 처분 | 결과 | 근거(관측) |
|---|---|---|---|
| I-1 copytruncate 유실 | 수리 | **해소** | 재현 `python3 review-tmp/r2.py`(probe_new.py = c4e6ef9 사본). 케이스 A: 사본에만 남은 `LOST-before-truncate` + 새 `after` = «실패 2건» DM(1R은 0건). 케이스 A2(비운 뒤 재성장): `HEAD-SKIPPED`·`tail` 2건 모두 잡힘 + 사본 없음 «유실 가능» 경고 DM 1통을 별도로(1R은 HEAD 줄 유실). |
| P-1 jlist 안내 문구 | 채택 | **해소** | `python3 review-tmp/pm2test_new.py` → `pm2_env -> parsed`(1R: None/JSONDecodeError). |
| P-2 상태 파일 겹침 | 채택 | **해소(코드 확인)** | check 모드는 `path += ".check"`로 파일 분리. 동시 실행 재현은 안 함. |
| N-1 --dry 상태 | 채택 | **해소** | 기본 --state + --dry: 로그 `DRY — 상태 저장 안 함`, 상태 파일 미생성(`ls -A` = 로그만). 명시 --state 주면 저장(의도). |
| N-3 상태 파일 null/[] | 채택 | **해소** | 재현 C: null·[]·깨진 JSON·빈 파일 모두 rc 0(1R: 크래시). 시험 10·11도 PASS. |
| N-4 필수 키·465 | 채택 | **해소(코드 확인)** | SMTP_KEYS=(USER, PASS), HOST/PORT 기본값, 465는 SMTP_SSL. 실제 접속은 안 해 실동작 미시험. |
| N-7 sentinel 건수 | 채택 | **해소** | 시험 12: 사본 없는 회전 → 유실 알림 별도, 건수에 합산 안 함. |
| N-2, N-5, N-6, N-8 | 기각 | 기각 근거 수용(근거 1줄씩 있음) | — |
| M5·M7 | 이월 | 이월 수용 | — |

## 실행 명령
`bash /private/tmp/claude-501/s/175276839852/scratchpad/wt-probe/scripts/test_contact_mail_probe.sh` → 14경우(1·2·…·9a·9b·10·11·12a·12·13·14) 전부 PASS, 마지막 `ALL PASS`. copytruncate 시험(6·8·9b)이 이제 mv가 아니라 실제 방식.

## 비고(새 지적 아님, 참고 관측)
- repro.py의 케이스 E(inode 키 조작)·D(명시 --state dry)는 새 상태 형식(inode 키 없음)이라 더 이상 해당 안 됨(E는 스크립트 IndexError로 종료 — 시험 스크립트 쪽 문제, 코드 결함 아님).
- 워크트리에 untracked `scripts/__pycache__/`가 남아 있음(커밋 전에 지울 것).
