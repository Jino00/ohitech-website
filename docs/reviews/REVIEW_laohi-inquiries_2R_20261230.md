# 적대 리뷰 2R — LaOhi 문의 분리 (PR 50)

**판정: PASS (Important 0)** — I-1 해소. 완주.

- 범위: `791eb23..153e1f3` 수정 diff만(`scripts/laohi_inquiry_notify.py`, `scripts/test_laohi_inquiry_notify.py`). I-1 해소 여부와 수정이 만든 회귀만 봄.
- 시각: 2026-12-30 15:23 KST · 1R과 같은 리뷰어(구현과 다른 기) · 운영 접속 0, 코드 수정 0

## I-1 해소 확인

코드: 거절(`HTTPError`)을 문의마다 처리하고 `continue`한다. 상한은 등록에 성공한 건만 센다. 회사 칸을 보내지 않아 1R에서 400/409를 낸 원인 자체가 없어졌다.

실제 AI_office origin/main `c3e2d1472`의 `project_create_harness`를 임시 DB에 띄우고 실제 `main()`을 실행(`python3.11 -B crm_repro2.py`, DM만 가짜). 튜플 = id, 회사명, dm_at 있음, case_id.

```
첫 문의 'ganatech' + 정상 2건 → rc 0 [(1,'ganatech',1,1),(2,'Good One',1,2),(3,'Good Two',1,3)]   (1R: 셋 다 None)
첫 문의 'A'        + 정상 2건 → rc 0 [(1,'A',1,1),(2,'Good One',1,2),(3,'Good Two',1,3)]           (1R: 셋 다 None)
첫 문의 'gmail'    + 정상 2건 → rc 0, 3건 모두 등록
첫 문의 '1'        + 정상 2건 → rc 0, 3건 모두 등록
```

- 다섯 경우 모두 거래처 수 3 → 3, 회사 역할 행 0 → N-1도 해소.
- `case_id`를 지우고 다시 돌려도 건은 3개 그대로(중복 없음). 회사명에 겹친 공백·줄바꿈이 있어도 같음.
- 번호 재사용(«Old Co» #1 → 표 비움 → «New Co» #1): 새 건 2번이 생김 → N-2도 해소.
- 회사 칸을 안 보내므로 실제 CRM에서는 거절이 더 나지 않았다. «거절된 건 뒤로 계속»은 시험 13(가짜 CRM 409)과 아래 변이로 확인했다.

## 변이 주입 (사본)

| 변이 | 결과 |
|---|---|
| R1 거절 시 `continue` → `break` | 사망 (시험 13) |
| R2 건별 `HTTPError` 처리 제거(1R 동작으로 되돌림) | 사망 (시험 13) |
| R3 상한을 `todo[:max_cases]` 자르기로 되돌림 | 사망 (시험 13) |
| R4 중복 방지를 번호만 비교로 되돌림 | 사망 (시험 15) |
| R5 DM을 dry로 전송(1R의 M6, 당시 생존) | 사망 (시험 3) |

## 실행

- `python3 -B scripts/test_laohi_inquiry_notify.py` → 15개 PASS, «전부 통과», rc=0
- `src/`는 바뀌지 않아 `tsc`·`next dev`는 다시 돌리지 않음(1R 결과: 오류 0, 두 표 분리 정상)

## 회귀

수정이 새로 만든 회귀는 찾지 못함.

## 이월·안 본 것

- 이월: N-3(메일 실패 DM의 /admin 안내), N-4(저장 분기·메일 이름 자동 시험 없음)
- 안 봄: 운영 cron·운영 CRM 설정·실제 Slack 전송. 할 일 요약 PATCH 성공 경로(임시 DB에 `action_type` 칸이 없어 실패 경로만 관측 — 건은 등록됨).
