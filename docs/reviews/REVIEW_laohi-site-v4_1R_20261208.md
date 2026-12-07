# 적대 리뷰 1R — LaOhi 사이트 v4 (PR #34, 커밋 9e9087a) — 2026-12-08 KST

검토 방식: 워크트리 public/laohi/를 임시 폴더로 복사(원본 무변경) → python http.server(127.0.0.1:8765, 상위=루트) → 정적 크롤 + Playwright(390 폭, ko/en, 게이트·폼·콘솔) + 변이 주입 2건.

## Important

**I-1. 검색 결과 요약(meta description)에 효과 숫자가 나가는데 각주가 불완전하다.**
- evidence.html 7행 `<meta name="description">`: "+17% dermal thickness, +24% type I collagen, +43–61% microvasculature; manufacturer data, design not disclosed" — «동료 심사 전(not peer-reviewed)» 이 빠져 있다. 합의된 각주는 3요소(제조사 자료 · 시험 설계 미공개 · 동료 심사 전)이고 «모든 노출 자리»에 붙기로 했다. 구글 검색 결과 스니펫이 곧 공개 노출 자리다.
- 재현: `grep -n 'name="description"' public/laohi/evidence.html | grep '+17'` → 7행 1건, `peer` 문자열 없음. (ko `og:description`은 «동료 심사 전» 포함 — 영문 meta만 누락.)
- 수정: 영문 meta에 "not peer-reviewed" 추가하거나 숫자를 meta에서 뺀다.

(그 밖의 숫자 노출 자리는 모두 통과 — 아래 3번 참조.)

## Pre-existing

- P-1. 사이트 여러 곳이 공급사 덱을 «product introduction (August 2026), p. 30» 등으로 인용하는데 덱 1쪽에 «Medical Device Strictly Confidential» 표기가 있다. v3(a1d23b8)에도 이미 evidence.html에서 인용(`p.&nbsp;30` 1건) — v4가 index·procedure 등에 인용을 늘렸다(deck p.19·27·30 총 +3자리). 공개 인용이 공급사 허락 범위인지 확인 필요(코드 문제 아님, 사실 확인 항목).
- P-2. JS가 실패/차단되면 게이트가 열린 채(fail-open)로 노출된다(아래 변이 2 참조). 게이트가 `<noscript>` 없이 JS 전용 — v3 설계와 동일.

## Nit

- N-1. 공개 HTML에 작업 메모성 주석이 남아 있다(커밋 메시지는 «내부 작업 주석 제거»라 했음).
  - 한국어 내부 메모: index.html 114행, clinics.html 64행 `<!-- 기존 페이지(교육·시작 파라미터) -->`
  - 영어 작업 주석: 전 8쪽 `<!-- Professional gate (reused from the live page; ?nogate skips) -->`, `Footer: text identical to the live page`, index.html `7. Evidence (literature cards, reused from v3 home)`, `11. Contact (form logic reused from the live page)` 등. `?nogate` 우회법을 주석이 알려 준다(사실상 JS에 이미 있으니 보안 영향 없음).
  - assets/site.js 20행, site.css 6행: `ported from ../index-v1.html` — 내부 상대경로(v3에서 이월, 이번 PR이 안 만짐).
  - `/Users`, 덱·매핑 파일명, Glam 등 내부 절대경로·공급사 상표명은 **없음**(grep 0건).
- N-2. index.html·clinics.html의 «Request a clinic demo» 계열 버튼은 `#contact` + data-pick, 하위 쪽은 `resources.html#contact-*` — 후자는 id가 아니라 JS(pickFromHash)가 처리. 정상 동작(resources에서 #contact-data → t-data 선택 확인)이나 JS 꺼지면 앵커가 안 간다. v3 설계 이월.

## 확인 항목별 결과

1. **링크·자산·앵커 크롤**: 8쪽 297개 href/src/poster 점검 → 파일 누락 0, 쪽 간 #앵커(evidence#results, #ref-7·8·9·11, technology#s1 등) 깨짐 0, 중복 id 0. `resources.html#contact-clinic|dist|data` 36건은 id가 없지만 site.js의 pickFromHash가 처리하는 의도된 해시(실측 동작 확인). sitemap.xml 8쪽 전부 존재. 외부 링크는 pubmed 11건·ohitech canonical·jsdelivr(Pretendard) 뿐. **깨짐 0.**
2. **근거 대조(slides.txt / v3)**: +17%·+24%·+43–61%(슬라이드 30, 덱 원문 «Clinically verified efficacy» 아래) 일치, 쪽수 «p. 30» 일치. 절개·봉합 없음(3·12쪽), 약 10분(20쪽), 홍조 24시간·3일차(27쪽), 3–4회·2주 간격·3~3.5J/cm²·3~4mm·눈물고랑 4주 간격 3회(19쪽), 4작용(30쪽), 안와중격→지방 전방이동→subcision(17·18쪽), 장비 «대부분의 피부과에 있는 장비»(11쪽), 회복 최소(30쪽) 모두 덱에 있음. 충격파 문헌 4줄(Knobloch·Serizawa·Wang·Oliveira Modena)은 v3 technology.html에 이미 있던 문구 재사용(a1d23b8 확인). **덱·v3에 없는 새 수치·주장: 못 찾음.** 금지어(만족·80%·최초·유일·최고·수술 대체·40 MPa·4배·셀루티·시장 규모·전후 사진) grep 0건. 주의: 홈 «Release the pull, let the fat settle back.»는 제목이 인과 단정처럼 읽히나 바로 아래 «The supplier explains…»로 한정됨(통과).
3. **효과 숫자 각주**: 숫자 노출 자리 = index #results 3칸 · evidence #results 3칸 · distributors·resources 요약줄 각 1 = 8곳 + evidence 106행 본문(기존, 출처 aside 있음). 각 칸에 «제조사(공급사) 자료 · 시험 설계 미공개 · 동료 심사 전» 3요소 각주가 ko·en 모두 붙음(DOM 실측: 13px, 색 #6e6e6e on #f4f4f3, 숨김 없음). 누락은 **meta description 1건(I-1)**.
4. **게이트·언어·폼·폭·콘솔**: 8쪽 모두 첫 방문 게이트 표시, 확인 클릭 → 닫힘·sessionStorage 저장. ko/en 전환·?lang=ko 정상. 문의 폼 제출 → mailto:jino.kim@ohitech.co.kr 조립(site.js 소스 확인, 제출 후 #done 표시). 390 폭: 16쪽 조합(8쪽×ko/en) 모두 scrollWidth 386 ≤ 390, 가로 넘침 요소 0(표·캔버스 제외 필터 후). 콘솔 오류·경고 0(resources·index).
5. **내부 주석·경로**: N-1 참조. 절대경로·내부 파일명 노출 없음, 한국어 내부 메모 2곳 + 영어 작업 주석 다수 + ../index-v1.html 2곳.

## 변이 주입 (임시 복사본 root/laohi_m, 원본 무변경)

- **변이 1 — 마지막 표면 끊기**: index.html 홈 +17% 칸의 `<p class="fn">` 각주 요소 삭제(각주 3→2). 이 저장소엔 각주 검사기가 **없다**(scripts/에 laohi 검사 없음) → 임시 검사(`+숫자 블록마다 class="fn" 존재`, 스크래치패드 fncheck.py)를 작성해 돌림: 원본 rc=0, 변이본 `NO FN index 17` rc=1 → **변이 사망(검사가 잡음)**. 단 상시 검사기는 없으므로 CI 보장이 아님(권고: 위 스크립트를 scripts/에 편입).
- **변이 2 — 게이트 끊기**: evidence.html에서 `<script src="assets/site.js">` 줄 제거 → 브라우저 실측: 게이트 `display:none`(show 클래스 없음), 언어 토글 불능 → **게이트 사망(fail-open)**, 어떤 자동 검사도 없어 PR 단계에서 못 잡음. 현재 파일 8쪽 전부에 script 줄이 있음(원본 정상)은 확인.

## 판정: FAIL

(Important 1건 — evidence.html 영문 meta description 각주 불완전. 나머지는 PASS 수준. 수정 후 2R은 수정 diff 해소 여부만 보면 됨.)
