# 적대 리뷰 1R — PR #43 laohi 문의 /api/contact (커밋 b8d069f, 원천 b6d1cc1)
완주: 예 (INCONCLUSIVE 아님). 관측 2026-12-10 KST 오후.

## 판정: PASS (Important 0)

## Important
없음. 재현된 결함 없음.

## 재현·관측 (page.route 가로채기, window.open 차단, mail.google.com abort — 실제 네트워크 전송 0)
정적 서버 127.0.0.1:8794 (wt-web12/public), `node formshot.js http://127.0.0.1:8794/laohi <lang> <ok|500|neterr> out.png`
- 4언어 x ok: posts=1(이중 requestSubmit 2회에도), done=block, opens=0, btn disabled, pageerror 0
- 4언어 x 500 / neterr: done=none, #fail에 언어별 문구 + «Gmail 열기» 링크(href mail.google.com/...to=jino.kim%40ohitech.co.kr), 버튼 재활성(btn=false), opens=0
- zh-tw: 200이지만 HTML 본문 → 실패 경로(fail=block). 응답 무한 대기(hang) → 20초 뒤 실패 경로(fail=block, btn 재활성)
- 페이로드: {"type":"laohi-dist"(라디오 dist 선택 시),"company_name","contact_name","email","country","subject":"[LaOhi inquiry] 經銷 — C","message":"…본문…\n\nSite: /laohi/zh-tw/ (zh-Hant-TW)"} — route.ts 필수 4필드 충족, type·쪽 경로·언어 줄 설계 의도대로
- 한글 0건: `grep -rlP '[\x{AC00}-\x{D7A3}]' public/laohi` 결과 없음
- 전 HTML에 site.js?v=20261210c 포함(grep -L 결과 없음). 4개 index.html #done 문구 4언어 확인
- wt-laohi12 site-v5 vs wt-web12/public/laohi: `diff -rq` 차이 0

## 실행 명령 (계약 ⑤)
- `python3 site-v4-src/6_intl.py | tail -1` → 한글 남은 파일: 0건
- check.py zh-tw / zh-cn / es → 각각 오류 0건

## 변이 주입 (사본 review-tmp/pub 에서만, 원본 무수정)
- M1 (마지막 표면 끊기: fetch 호출 제거) → posts=0, done=none, fail=block — 시험이 잡음 (사망)
- M2 (#done 표시 제거) → done=none — 사망
- M3 (이중 제출 잠금 `if(f.dataset.busy)return;` 제거) → formshot posts=2(원본 1) — 사망
- M4 (`r.ok?r.json():null` → `r.json()`) → 생존. 동등 변이: 500+JSON 본문은 success 미충족, 비 JSON은 catch→null로 결과 동일. 실질 결함 아님.

## Pre-existing
- route.ts: 이메일 형식·길이·rate limit 검증 없음, 공개 POST라 스팸 가능(이 PR 이전부터). mailer.ts가 사용자 입력을 HTML에 이스케이프 없이 삽입하는지 미확인(본 PR 범위 밖, 확인 필요 시 이월).
- mailer 알림 본문이 한국어 — 내부 수신용이라 해외 노출 아님.

## Nit
- 성공 후 버튼은 disabled지만 f.dataset.busy는 지워져 프로그램적 requestSubmit()으로는 재제출 가능(실사용 Enter는 disabled 기본 버튼이라 막힘). 성공 후 폼을 잠그면 더 견고.
- 성공 후에도 입력값이 남아 있음(재방문 시 혼동 가능) — 취향.
- 20초 타임아웃은 서버 이메일 발송이 비차단이라 충분.
