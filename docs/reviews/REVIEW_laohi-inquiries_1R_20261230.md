# 적대 리뷰 1R — LaOhi 문의 분리 (PR 50)

**판정: FAIL (Important 1)** — 완주(미완주 항목은 «안 본 것» 절에 따로 적음)

- 대상: Jino00/ohitech-website PR 50 · `feat/laohi-inquiries` · 커밋 `791eb23` (기준 origin/main `2b1babd`)
- 시각: 2026-12-30 15:08 ~ 15:21 KST
- 리뷰어: 구현과 다른 기(Opus 5.6). `/code-review` medium 실행함 → 후보 5건을 아래에서 재현·재등급.
- 환경: 코드 사본에서 실행. 운영 서버·실제 Slack·메일·CRM 호출 0. CRM은 AI_office origin/main `c3e2d1472`의 실제 `project_create_harness`를 임시 DB 위에 띄워 재현.

## Important

### I-1. 문의 한 건이 CRM에서 거절되면 그 뒤 모든 LaOhi 문의의 건 등록이 계속 막힌다
- 위치: `scripts/laohi_inquiry_notify.py:119-131` (`try`가 `for` 전체를 감쌈) + `:78-79` (`company_name` + `new_company=False`)
- 이유: CRM `/create`는 회사명이 기존 거래처의 별칭이면 409, 한 글자·숫자뿐·웹메일 이름(gmail 등)이면 400을 낸다. 같은 입력이면 매번 같은 답이다. 첫 `HTTPError`에서 반복문이 끝나고, 다음 회차도 `ORDER BY id`라 같은 문의에서 다시 멈춘다. 스크립트는 «다음 회차에 다시»로 적지만 저절로 풀리지 않는다.
- 영향: 막힌 뒤의 정상 문의가 모두 `case_id` NULL로 남는다. Slack DM은 정상으로 간다. 그러나 등록 실패를 알리는 DM은 없고 cron 로그에만 남는다. 공개 양식의 «회사» 칸에 «A»나 «1»만 적어도 일어난다.
- 재현 명령: `python3.11 -B crm_repro.py <scratchpad>` — 실제 CRM 하니스를 HTTP로 띄우고 실제 `laohi_inquiry_notify.main()`을 3회차 실행. DM 전송만 가짜.
- 출력(원문 발췌):

```
== B 첫 문의 회사명 «ganatech» + 정상 2건, 3회차      (ganatech = 기존 거래처 «가나테크»의 별칭)
   CRM 409 혹시 «가나테크»인가요? 그 거래처로 넣을지 새 거래처로 만들지 골라 주세요
[laohi] 건 등록 실패 — 다음 회차에 다시: HTTPError HTTP Error 409: Conflict
 회차 1 rc 1 / 회차 2 rc 1 / 회차 3 rc 1   (세 회차 모두 같은 409)
  [(1, 'ganatech', 1, None), (2, 'Good One', 1, None), (3, 'Good Two', 1, None)] cases [(0,)]
== B 첫 문의 회사명 «gmail» … CRM 400 … [(1,'gmail',1,None),(2,'Good One',1,None),(3,'Good Two',1,None)] cases [(0,)]
== B 첫 문의 회사명 «1»     … CRM 400 … [(1,'1',1,None),(2,'Good One',1,None),(3,'Good Two',1,None)] cases [(0,)]
== B 첫 문의 회사명 «A»     … CRM 400 … [(1,'A',1,None),(2,'Good One',1,None),(3,'Good Two',1,None)] cases [(0,)]
```

  (튜플 = id, 회사명, dm_at 있음, case_id)
- 시험이 못 잡는 이유: 가짜 CRM은 전부 실패(500)만 흉내 내고, 한 건만 400/409로 거절하는 경우가 없다.
- 고칠 방향: 예외 처리를 건별로 옮기고, 400/409면 회사 칸을 빼고 다시 등록한다(이름은 제목에 남음). 단순히 건너뛰기만 하면 거절된 문의가 앞자리를 계속 차지한다: `todo[:max_cases]`가 앞 10건만 보므로 거절 10건이 쌓이면 다시 막힌다. 시험에 «첫 건 409 + 뒤 정상 건»을 더한다.

## Pre-existing (막지 않음)

- P-1. `src/lib/mailer.ts:58~` 메일 HTML에 입력값이 이스케이프 없이 들어감 — 지시문에 적힌 범위 밖 항목. 목록에 없는 `laohi-<아무 글>` type도 라벨로 그대로 들어간다.
- P-2. `scripts/deploy.sh:16` 되돌리기 명령이 `standalone` 전체를 백업으로 바꾸므로 `data/`의 문의 DB도 배포 전으로 돌아간다(코드 읽기로 확인, 실행 안 함). N-2의 전제다.

## Nit (막지 않음)

- N-1. `laohi_inquiry_notify.py:78-79` 공개 양식의 회사명이 확인 없이 CRM 거래처가 된다. 재현: «Acme Clinic» → `board_companies`에 새 행, 역할 행 출처 `jino`. «가나테크»(기존 이름) → 그 거래처의 `customer`로 붙고 출처 `jino`. 의도된 «건 생성»의 일부로 볼 수 있어 Nit. I-1을 `company_name`을 아예 안 보내는 쪽으로 고치면 함께 없어진다.
- N-2. `:71-75` 중복 방지가 문의 번호만 비교한다. 재현: 표를 비우고 번호를 1로 되돌린 뒤 «New Co» 문의 → 옛 «#1 — Old Co» 건 번호가 적히고 새 건은 안 생김(rc 0, DM은 감). P-2의 되돌리기 뒤에만 생기는 조건부라 Nit.
- N-3. `scripts/contact_mail_probe.py`의 메일 실패 DM은 «/admin 문의 목록을 확인하세요»라고 한다. LaOhi 문의는 /admin에 없으므로 LaOhi 메일 실패 때는 틀린 안내다. LaOhi DM이 따로 가므로 문의를 놓치지는 않는다. (/admin에 안 보이는 것 자체는 알려진 범위 밖)
- N-4. 저장 분기·메일 이름에 자동 시험이 없다(변이 M7~M9 생존). M6도 생존한다.

## 변이 주입 (사본, `python3 -B scripts/test_laohi_inquiry_notify.py`로 판정)

| 변이 | 결과 |
|---|---|
| M1 DM 전송 호출 제거(성공 처리) — 마지막 표면 | 사망 (시험 3) |
| M2 `dm_at` 기록 제거 | 사망 (시험 3) |
| M3 중복 방지 제거 | 사망 (시험 9) |
| M4 DM 이스케이프 제거 | 사망 (시험 6) |
| M5 건 등록 POST 제거 | 사망 (시험 3) |
| M6 `post_slack(..., True)`로 바꿔 실제 전송 안 함 — 마지막 표면 | **생존** (가짜가 dry 인자를 안 봄) |
| M7 `route.ts` LaOhi 저장 분기 끊기 — 마지막 표면 | **생존** (자동 시험) · 개발 서버 실측으로는 드러남: laohi 0 / inquiries 1 |
| M8 `isLaohiInquiry` 항상 거짓 | **생존** |
| M9 메일 이름을 OHI Tech로 되돌림 | **생존** |

## 실행 결과

- `python3 -B scripts/test_laohi_inquiry_notify.py` → 12개 PASS, «전부 통과», rc=0 (15:18 KST)
- `npx tsc --noEmit` → 오류 0, rc=0 (15:18 KST)
- `next dev -p 3991` + POST (15:19 KST, SMTP는 127.0.0.1:1로 막음): `laohi-clinic·dist·data·general` 4건 → `laohi_inquiries` 4행 · `general`·`quote`·type 없음 3건 → `inquiries` 3행 · 필수 칸 빠짐 → 400. 섞임 0.
- 깨진 문자(`\ud800`)를 넣은 문의도 저장되고 알림 스크립트가 읽음(회차 멈춤 없음).
- 그 DB로 `--dry` → DM 1통 본문·건 제목 5개 출력, rc=0, 쓰기 없음.
- 실제 CRM 하니스에 정상 문의 1건 → 건 1개, `case_id`를 지우고 다시 돌려도 건 1개.
- 실측 중 한 번, M7 복원 1초 뒤 보낸 문의가 `inquiries`로 갔다. 원본 코드로 서버를 새로 띄운 2건과 복원 5초 뒤 1건은 모두 `laohi_inquiries`로 갔다 → 개발 서버 재컴파일 지연으로 보며 결함으로 세지 않음.
- AI office `website_inquiry_read_sa.py`(origin/main)는 `FROM inquiries`만 읽는다 → 표를 나눈 목적은 성립.

## 안 본 것

- 운영 cron 등록, 운영 파이썬 환경, 운영 CRM에 «LaOhi 해외 유통» 아이템이 있는지, CRM 기능 스위치 상태, 실제 Slack 전송.
- 알림 메일 실물(접속을 막아 전송 실패만 관측). 메일 이름 변경은 코드 읽기로만 확인.
- 할 일 요약 PATCH 성공 경로: 재현용 임시 DB에 마이그레이션 294를 넣지 않아 실패 경로(건은 등록됨)만 관측.
