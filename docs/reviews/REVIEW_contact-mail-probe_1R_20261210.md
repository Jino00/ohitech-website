# 적대 리뷰 1R — PR #47 scripts/contact_mail_probe.py (2026-12-10 KST)

완주 여부: 완주 (INCONCLUSIVE 아님). 운영 서버·실제 Slack·실제 SMTP 접촉 없음. 모든 실행은 --dry 또는 post_slack 스텁, 상태/로그는 scratchpad/review-tmp/ 아래.

## 판정: FAIL (Important 1건)

## Important

### I-1. pm2-logrotate는 «이름 바꾸기»가 아니라 «복사 후 비우기(copytruncate)» — 회전 순간 줄 유실, 회전 분기는 실제로는 안 탄다
- 근거(직접 관측, 2026-12-10 KST): github.com/keymetrics/pm2-logrotate master `app.js` 121~142행 — 회전 이름 `ohitech-error__<시각>.log`을 새로 만들어 createReadStream→createWriteStream으로 복사하고, 끝나면 `fs.truncate(file)`. 원본 파일은 같은 inode로 남는다. 따라서 PR이 설계한 «inode 바뀜 → 옛 파일 나머지 읽기» 분기는 운영에서 발동하지 않고 «같은 inode, size < offset → 0부터»만 탄다. (로컬 시험 probe_test.sh 6번은 `mv`로 회전을 흉내 내서 이 경로를 못 본다.)
- 재현(로컬, 가짜 로그): `cd /private/tmp/claude-501/s/175276839852/scratchpad/review-tmp && python3 repro.py probe_orig.py`
  - A: 마지막 스캔 뒤·회전 전에 쓰인 `Failed to send email notification: LOST-before-truncate` 줄이 복사본(e__...log)으로만 가고 원본은 비워짐 → 출력 `A copytruncate hits: []` — DM 0통, 문의 알림 누락이 다시 조용히 발생(회전 직전 최대 10분 창 + 복사~truncate 사이에 쓰인 줄).
  - A2: 비운 뒤 다음 스캔 때 파일이 이전 offset 이상으로 다시 자라 있으면 offset에서 이어 읽어 앞부분(줄 중간부터)을 건너뜀 → `HEAD-SKIPPED` 줄 유실, `tail`만 잡힘.
- 영향: 계약 «메일 실패하면 Jino가 바로 앎»의 정확히 회전 경계에서 구멍. 하루 1회 창이고 확률은 낮으나 설계 근거(rename)가 사실과 달라 »회전 경계 줄 유실 0« 주장이 거짓.
- 수리 방향(구현은 작성자 몫): copytruncate를 전제로 ①마지막 offset 이후 구간이 사라질 걸 대비해 `회전 사본(__*.log)`의 최신 파일에서 offset 이후를 먼저 읽고(size<offset 감지 시 최신 `__*.log`/`.gz` 사본의 offset 이후 → 원본 0부터), ②size>=offset이어도 첫 N바이트 지문(해시)을 상태에 두어 «다른 파일 내용»을 감지. 또는 하루 회전에 의존하지 않고 시간 기준 스캔(회전 직전 00:00 직전 실행 보강). 시험은 mv 대신 copy+truncate로 교체.

## Pre-existing / 설계 한계 (Important 아님 — 재현은 했으나 PR 변경 전부터가 아니라 신규 코드의 약점이라 «Nit 이상»으로 별도 표시)

### P-1. (재현됨) pm2 jlist 앞에 안내 문구가 붙으면 json.loads 실패 → 가짜 «ohitech 프로세스 못 찾음» DM
- 재현: `python3 review-tmp/pm2test.py` (fakebin/pm2가 `>>>> In-memory PM2 is out-of-date` 두 줄 + JSON 출력) → `pm2 jlist 실패: JSONDecodeError`, `pm2_env -> None`. 실제 pm2는 버전 불일치 시 이런 줄을 stdout에 낸다(🧠 기억 기반). 처리: 첫 `[`부터 파싱. 6시간마다 오경보가 되고, 정작 SMTP_* 소실은 그 동안 판정 못 함 → Important 가까운 Nit. 운영에서 한 번이라도 뜨면 승격.
### P-2. (재현됨) 같은 상태 파일을 watch(10분)와 check(00:00 UTC)가 동시에 읽고 덮어씀(락 없음)
- 00:00에 둘이 같이 뜨면 나중에 저장한 쪽이 offset/last_dm을 되돌려 «중복 DM» 가능(유실은 아님). 상태 키 분리 또는 flock.

## Nit

- N-1. `--dry`도 상태를 저장(offset 전진·last_dm 기록). 재현: repro.py D — dry로 한 번 돌리면 그 줄이 «처리됨»이 돼 실제 회차에선 `0 sent`. 서버에서 기본 --state로 `--dry` 확인 한 번 돌리면 실제 알림이 6시간 억제되거나 줄이 삼켜짐. dry면 save_state 생략 권장.
- N-2. `Contact API error` 패턴은 봇이 깨진 JSON을 POST하기만 해도 매칭(route.ts 38행 console.error는 request.json() 실패도 잡음) → 재현 repro.py F: DM 1통. 10분마다 최대 1통의 잡음 가능. 실패 줄만 DM 하려면 패턴을 `Failed to send email notification`으로 줄이고 Contact API error는 별도 사유(6시간 억제)로.
- N-3. state가 `null`/`[]`이면 AttributeError로 매 회차 크래시(재현 repro.py C) — 아무도 모르게 감시가 영구 정지. load_state에서 dict 아니면 {} 처리 + 감시 자체의 «마지막 정상 회차» 심장박동(check 모드가 하루 1통 «정상» 또는 상태 파일 mtime 점검) 없음 → 크론이 죽어도 조용(감시의 감시 없음).
- N-4. mailer.ts는 SMTP_HOST·PORT·FROM 미설정 시 기본값(smtp.gmail.com·587·USER)으로 동작하는데 probe는 5개 전부 필수 → HOST/PORT/FROM만 비어도 «빠졌습니다» DM(오경보). 반대로 mailer는 port 465=SSL인데 probe는 STARTTLS 고정이라 465이면 로그인 시험이 매일 실패 DM. 운영값이 587+5개 전부일 때만 맞음.
- N-5. 첫 실행/상태 소실/로그가 지워졌다 다시 생긴 경우 «지금 끝부터» 시작이라 그 사이 실패는 영원히 안 봄(의도된 설계, 문서에 명시되어 있으나 상태 파일 손상=무음 초기화).
- N-6. post_slack이 httpx·dotenv(서버 시스템 python에 있어야 함)에 의존, import 실패는 «예외: ModuleNotFoundError»만 남기고 False → DM 영구 불발. 배포 시 `--test-dm`(비-dry) 1회로 확인 필수(PR 설명에 순서로 못 박기), 또는 urllib로 의존 제거.
- N-7. 옛 로그 못 찾음 sentinel `(옛 로그 확인 불가)`가 «실패 N건»에 합산돼 건수가 부풀려짐(관측 repro.py E).
- N-8. 6시간 억제 사유가 복구 때 안 지워짐 → 복구→재소실이 6시간 안이면 둘째는 억제. 영구 누락은 아님(6시간 뒤 다시 알림, 관측: 억제는 last_dm 시각만 기준).

## 확인한 것(결함 아님)
- 비밀값: SMTP_PASS는 s.password에만 쓰고 출력·예외 로그에 안 실음. 예외는 `type + smtp_code + smtp_error 첫 줄 150자`만(서버 응답문, 비밀 아님). pm2 env는 SMTP_ 키 이름만 검사. SLACK 토큰은 헤더로만 쓰고 로그 안 함. 로그 줄 인용(`hits[:3]`, 200자)은 nodemailer 오류 객체라 비밀 가능성 낮음(문의자 PII 포함 가능은 N-2 참조).
- `auth("PLAIN", s.auth_plain)`: s.user/s.password 설정 후 호출 — 표준 API 사용으로 맞음(실제 접속은 안 해 시험하지 않음).
- DM 실패 시 offset 되돌림: repro.py B1/B2 — 실패 회차 뒤 다음 회차에 다시 1통 발송(작동).
- 덜 쓰인 줄(개행 없음)은 다음 회차로 미룸 — probe_test.sh 4·5번 통과.
- 중복: rename 회전은 test 6에서 C+D 각 1건, 7에서 0건(중복 없음). 단 이는 운영 방식이 아님(I-1).
- cron 환경: PATH에 /usr/local/bin:/usr/bin:/bin 보강, pm2는 `sudo npm install -g`(DEPLOY_GUIDE.md 32행)라 /usr/bin·/usr/local/bin — 보강 범위 안. nvm 설치면 못 찾음(🧠 서버 미접속이라 확인 못 함).

## 실행 명령 출력 요약
- `bash /private/tmp/claude-501/s/175276839852/scratchpad/probe_test.sh` → 7경우 모두 기대대로(초기화 / 1건 / 0건 / Contact API 1건 / partial B 1건 / 회전 C+D 2건 / 0건), `COMPILE_OK`, `--test-dm --dry` OK. 단 이 스크립트는 단언이 없고 출력을 사람이 눈으로 비교하는 방식이며 mv 회전만 흉내(I-1 못 잡음).
- 추가 재현: review-tmp/repro.py (A·A2·B·C·D·E·F), review-tmp/pm2test.py.

## 변이 주입 결과 (사본 mut_*.py, 시험 = probe_test.sh 출력 diff를 기준(baseline) 대비)
| 변이 | 내용 | 결과 |
|---|---|---|
| M1 | **마지막 표면 끊기**: watch의 post_slack 호출 제거(`if not post_slack(...)`→`if False`) | 사망(DM 줄 사라져 diff) |
| M2 | PATTERNS 매칭 제거(`("zzzz",)`) | 사망 |
| M3 | 덜 쓰인 줄 자르기 제거(`cut=len(data)`) | 사망 |
| M4 | 회전 시 옛 파일 읽기 제거 | 사망 |
| M8 | 첫 실행 offset을 0으로(과거 줄 재알림) | 사망 |
| M5 | DM 실패 시 offset 되돌림 제거 | **생존**(probe_test.sh는 DM 실패를 안 만듦) — repro.py B2에서만 사망(`retry sent 0`) |
| M6 | auth("PLAIN") → login() | **생존**(SMTP 경로 시험 없음) |
| M7 | 6시간 억제 제거 | **생존** |
※ 사망 판정은 «사람이 출력 비교»이지 시험이 스스로 실패하지는 않음(단언 없음). M5~M7은 시험 보강 필요.

## 처분 요청
- I-1 수리(또는 copytruncate 전제로 시험·설계 교체) 후 2R. P-1은 작은 수정(첫 `[`부터 파싱)이라 같이 권장. 나머지는 채택/기각(근거 1줄)/이월 처분.
