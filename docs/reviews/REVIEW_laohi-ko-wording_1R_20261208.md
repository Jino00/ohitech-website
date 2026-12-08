# 적대 리뷰 1R — PR #37 laohi 한국어 문구 (fix/laohi-boyu, 8e2e985)
검토 시각: 2026-12-08 10:23~10:30 KST / 기준 origin/main c1e6c94 / 리뷰어: Sonnet 5.5 (구현자와 다른 기)

## 판정: PASS (Important = 0)

## 1. code-review 스킬(high)
- 스킬이 **다른 저장소(sites/laohi, AI Program 저장소)의 diff**를 잡아 결과를 채택하지 않음. 지적(og:image 환자 얼굴, 색인 노출, 프로토콜 불일치 등)은 이 PR(public/laohi)과 무관 → 이월 대상 아님, 기각.
- 이 PR 대상 직접 리뷰로 대체(아래).

## 2. 재현 (명령 → 관측)
- `git diff origin/main...HEAD --stat` → public/laohi/*.html 8개, 40+/40−.
- `git diff origin/main --word-diff=porcelain -- public/laohi | grep -E '^[-+][^-+]'` → 바뀐 단어 전수: 가진→보유 중인, 제조사/공급사→제품 소개서·제품 시험에서 보고된·LaOhi 등. 전부 data-ko 값 또는 og:description 안.
- 파이썬 비교(HEAD vs origin/main, 8쪽 모두): data-en 목록 동일 True, `<svg>` 블록 동일 True, data-ko 개수 동일(77/56/62/211/101/73/56/164), data-ko 값·og:description을 지운 나머지 문서 전체 동일 True. → 영어·수치·SVG·구조 변화 0.
- `grep -c 공급사 public/laohi/*.html` → 8개 모두 0.
- 한계 표기: «동료 심사» 개수 전후 동일(distributors 1·evidence 5·index 3·resources 1), «시험 설계» 동일. 각주 문구 «LaOhi 제품 시험 자료 · 시험 설계 미공개 · 동료 심사 전» 3개 쪽(index·evidence·distributors·resources 4쪽)에 존재. evidence 출처 줄 «시험 설계·대상 수·측정 방법은 공개되지 않았으며, 동료 심사를 거친 결과가 아닙니다.» 유지.
- 캡션: «개념도이며 실제 비율이 아닙니다. 작용 설명은 제품 소개서의 설명이며 LaOhi 임상 자료가 아닙니다…» index·technology 유지. 레이저 일반 그림 «특정 제조사 제품이 아닌 일반 형태» 2곳 유지(의도대로).
- 금지어: 새 «전후 사진·만족도·최상급·수술에 준함·타사 비교·40 MPa» 추가 0 (매칭된 «3일차 전후»는 기존 부기 시기 문구, KOL·임상 교육 자료는 기존 교육 문구).
- 새 수치·새 효능 주장 0: +17%·+24%·+43–61% 그대로, 문구는 «제품 시험에서 보고된 변화»·«제품 소개서는 … 보고합니다».

## 3. 변이 주입 (복사본 메모리상, 원본 무변경; 스크립트 scratchpad/mut.py)
| 변이 | 검사 결과 |
|---|---|
| base | PASS |
| mut1 index 각주 «· 동료 심사 전» 삭제(표면 끊기) | FAIL(각주 누락) 잡음 |
| mut2 data-ko «보유 중인 레이저로…» 를 빈 값으로 | FAIL(빈 data-ko, 보유 중인 누락) 잡음 |
| mut3 evidence 에 «공급사는» 재도입 | FAIL(공급사) 잡음 |

## 4. 실행 (python http.server 8812 + playwright chrome, 종료함)
| 쪽 | 콘솔 오류 | KO 화면 «공급사» | «보유 중인 레이저로» | «제품 시험에서 보고된» | «동료 심사 전» | EN 전환 |
|---|---|---|---|---|---|---|
| index | 0 | 0 | 있음 | 있음 | 있음 | h1 «Under-eye fat, dark circles, tear trough. No incision…», 한글 0자 |
| evidence | 0 | 0 | 해당 문구 없는 쪽 | 있음 | 있음 | h1 «What the shockwave literature reports», 한글 0자 |
| clinics | 0 | 0 | 있음 | 해당 문구 없는 쪽 | 해당 없음 | h1 «Use the Q-switched Nd:YAG you already own.», 한글 0자 |

## 5. 분류
- Important: 없음.
- Pre-existing: 없음 확인(이 PR 범위).
- Nit (채택 불필요·기록):
  1. «LaOhi 제품 시험 자료»는 LaOhi가 시험한 것처럼 읽힐 수 있으나 계약의 의도된 문구이며 «시험 설계 미공개·동료 심사 전»이 같이 붙어 한계가 유지됨.
  2. distributors «시험 보고서가 공개되는 대로 원자료를 보내 드립니다»는 주어가 사라져 약속 주체가 모호 — 의미 변화는 없음(기각 가능).
  3. 스킬이 타 저장소 diff를 잡은 점은 PR과 무관한 도구 이슈.
