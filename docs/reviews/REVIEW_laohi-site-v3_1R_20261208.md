# 적대 리뷰 1R — PR #33 laohi 정적 8쪽 (2026-12-08 KST)
미완주 아님(전 항목 완주).

## 판정: PASS (Important 0)

## 1. 링크·자산 (크롤, 로컬 http.server 상위 루트)
- 8쪽 전체 href/src/poster 상대 경로: 폴더 안에 전부 존재, 누락 0. 응답 4xx 0.
- 쪽 내 #앵커: 대상 누락 0. 쪽 간 resources.html#contact-clinic/dist/data 는 id가 아니라 site.js pickFromHash가 처리 — resources.html#contact-dist 로 열면 라디오 t-dist 선택 확인.
- canonical 8개 = sitemap 8주소 일치(쪽은 .html, 홈 /laohi/). og 6개씩. 각 쪽에 gate·gate-yes·burger·menu 존재.

## 2. 문구(교체 전 운영 판 대조, KO·EN)
- 새 수치 0: 쪽별 새 문장에서 교체 전 판에 없던 숫자 추출 결과 없음. 새 주장성 문구(two business days·KOL·10분·2주 간격·기존 레이저 사용)는 전부 교체 전 판에 있는 문구의 재배열.
- 금지선: 최초/유일/최고/보장/수술에 준/만족도/40 MPa/경쟁 제품명 grep 0건. 「전후」는 «3일차 전후»(부기 시점)뿐이라 전후 사진 아님. +17·+24·+43–61%는 index·evidence 의 «제조사 자료» 상자 안에서만, 출처·미심사 꼬리표 동반. AI 개념 이미지 표기 존재.

## 3. 게이트·언어·문의 (playwright, 390폭)
- 첫 방문 게이트 표시 → 확인 후 product.html 이동 시 미표시(sessionStorage 유지). ?nogate 건너뜀 확인.
- KO 선택 후 clinics.html 에서 lang=ko, EN 선택 후 evidence.html 에서 lang=en (localStorage 유지).
- 문의: 필수 3칸(name·org·email) 채워 제출 → mailto:jino.kim@ohitech.co.kr?subject=[LaOhi inquiry] …&body=Type/Name/… 로 이동 시도, #done 표시.

## 4. 390폭·콘솔
- 8쪽 모두 scrollWidth=390=innerWidth, 넘침 요소 0.
- 콘솔 오류·pageerror 0, 4xx 0 (유일한 requestfailed는 mailto: 이동 자체 — 정상).

## 5. 변이 주입(사본 임시 폴더, 원본 무변경)
- 변이 A: index.html 에서 assets/site.js <script> 줄 삭제 → **사망(검출됨)**: 게이트 미표시(의료인 확인 창 우회), 언어 전환 불가, 햄버거 메뉴 안 열림. 즉 화면 동작이 site.js 에 단독 의존함이 실증됨(의도된 설계, 결함 아님).
- 변이 B: assets/site.css 링크 삭제 → **사망(검출됨)**: 가로 폭 1032px로 깨짐, 스타일 전무.
- 두 변이 모두 «생존» 없음 = 사용자 표면 연결 확인.

## 지적
### Important: 없음
### Pre-existing / Nit
- Nit 1: JS 비활성·로드 실패 시 의료인 확인 창이 우회됨(콘텐츠가 그대로 노출). 광고 규제 관점에서 수용 여부는 소관 판단 — 교체 전 판도 동일 구조로 추정(🧠, 교체 전 판 index 단일 JS).
- Nit 2: 게이트는 JS 말미에서 띄워 첫 페인트에 본문이 잠깐 보일 수 있음(재현: 느린 네트워크 🧠, 미실측).
- Nit 3: site.js 주석 "same logic as the live index.html"·"../index-v1.html" 는 운영 노출 파일에 내부 경로 언급 — 무해하나 정리 권장.
- Nit 4: 쪽 canonical 이 .html 포함 — nginx가 확장자 없는 주소도 내주면 중복 색인 가능, 본 PR 범위 밖.

판정: PASS
