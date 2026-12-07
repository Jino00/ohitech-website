# 계약 — Grand Hitek 브랜드 홈 (/products/grandhitek) · 2026-12-07

목표이름: 그랜드하이텍 브랜드홈 목표
크기: L (여러 파일·4개 언어·주소 이동·SEO) · 폭발 반경: 공개 사이트 검색 노출

## ① 목표
- Jino 원문 12-07 21:00: «웹사이트 주소는 …/products/vacuum-pump 가 아니고 …/products/grandhitek 으로 바꾸고, 여기로 들어갔을때 https://www.grandhitek.com.cn/ 처럼 홈페이지 구조를 가는건 어때? … 한 페이지에 쭉 내리는게 아니고 … 진짜 홈페이지처럼»
- 21:10: «내용이 부실하면 검색사이트에서 검색이 안될수도 있으니까, 충분히 검색되도록 제조사 홈페이지에서 부족한 내용은 가져오면 어떨까?» · 21:07 «이미지가 필요하면 제조사 홈페이지에서 가져와도 돼» · 21:11 «구현을 시작하자»
- 승인된 시안: `docs/mockups/grandhitek-hub/sitemap.png`·`after_hub-home.png` (12-07 21:09 전달)

**이번에 안 하는 것**: 인사이트 글 본문 수정(오버홀 문구 포함 — Jino 12-07 «놔둬») — 단 인사이트의 관련 제품 링크(`relatedProductPath`)는 새 주소로 바꾼다 · 펌프 유지보수(运维)·재생 코팅 페이지 · 뉴스 · 다른 제품 카테고리(RPS·EV·열관리) 변경 · 사이트 공통 헤더·푸터 디자인 변경 · DB 스키마 변경

## ② 판단기준
- 항상 사실(모델명·사양·공정·원리)은 제조사 자료에서, 문장은 우리가 새로 쓴다 — 왜냐하면 복붙은 중복 콘텐츠로 검색에서 밀리고(특히 en.grandhitek.com.cn과 같은 영어 문장).
- 항상 숫자는 두 출처(홈페이지·회사소개서/PDF)가 일치하거나 단일 출처면 그 출처 그대로만 — 왜냐하면 12-04 자료 버전 간 수치 불일치 다수.
- 항상 쪽마다 우리만의 구성 1개 이상(선정표·비교표·FAQ·원화 환산) — 왜냐하면 얇은/중복 페이지는 색인·AI 인용에서 밀린다.
- 항상 화면마다 «한국 공식 총판 OHI Tech» + 문의 버튼 — 왜냐하면 한국 창구는 OHI Tech, 제조사 사이트 흉내로 보이면 안 된다.
- 항상 기존 콘텐츠를 버리지 않고 하위 페이지로 옮긴다 — 왜냐하면 지금 페이지가 이미 색인돼 있다(10-22 GSC).
- 항상 주소 이동은 한 번에 최종 주소로(체인 금지) — 왜냐하면 이동이 겹치면 검색 신호가 샌다.
- 항상 언어 상태(?lang=)는 브랜드 메뉴까지 따라간다 — 왜냐하면 Next.js layout은 내비게이션 때 search params를 다시 읽지 않는다(공식 문서) → 메뉴는 클라이언트 컴포넌트(useSearchParams) 또는 쪽이 locale 전달.
- 항상 쪽마다 대표 검색어 1개, 홈과 하위 쪽이 같은 검색어를 다투지 않게 — 홈은 옛 title 머리 검색어(«드라이 진공 펌프 | Grand Hitek 한국 총판»)를 잇는다.

## ③ 금지선
- Product 타입 JSON-LD 금지(메모리 project-no-product-schema) — ItemList/ListItem + Organization만.
- 오버홀·수리·보증·24시간 대응을 우리 약속으로 쓰지 않음 · Edwards 특허분쟁 언급 금지 · Grand Hitek 직통 연락처 금지 · 경쟁사 비교·점유율엔 출처 문구.
- 제조사 사이트 디자인 복제 금지(구조만 참고, 우리 사이트 토큰 사용).
- 사이트맵↔noindex 정합 유지 · `git add -A` 금지 · force-push 금지 · 배포는 Jino 전·후 승인 뒤.

## ④ 합격기준 (라이브 증거)
- [ ] www.ohitech.co.kr/products/grandhitek 가 ko·en·zh·ja(?lang=) 모두 200, 화면 위 Grand Hitek 전용 메뉴의 항목 각각이 하위 페이지로 이동하고, **언어 전환 뒤 메뉴 글과 메뉴 링크의 `?lang=`이 따라온다**(Playwright 클릭 관측)
- [ ] 하위 페이지 전부(⑤ 목록) 4개 언어 모두 200, **`<main>` 고유 본문(공통 메뉴·푸터·문의 띠 제외)을 4개 언어 각각 측정해 ≥1,500자(ko 기준 글자 수, en은 단어 ≥ 400)** — 미달 쪽은 독립 쪽으로 열지 않고 상위 쪽 구획으로 접는다
- [ ] 쪽마다 «우리만의 구성» 1개 이상(선정표·비교표·FAQ·원화 환산) — 쪽별 체크: 홈 [ ] 드라이 [ ] 통합 [ ] 분자 [ ] 산업 4 [ ] 기술 [ ] 소개 [ ] (배가스·칠러는 Jino 승인 시)
- [ ] 제조사 문장 복붙 0: en·zh 본문을 제조사 en/zh 원문과 8어절(zh 15자) 연속 일치 검사 → 0건
- [ ] `/products/vacuum-pump`·`/products/semiconductor-parts/dry-vacuum-pump`·`/products?category=vacuum-pump` → `/products/grandhitek` **1홉**(?lang 유지) — `curl -sI` 관측
- [ ] 전 쪽 HTML·sitemap·llms.txt·JSON-LD에 `/products/vacuum-pump` 0(인사이트 `/insights/.../dry-vacuum-pump`는 별개) · canonical·hreflang 자기 주소 · JSON-LD Product 0 · `#series-*`·Grand Hitek `@id` 새 주소 · FAQ 질문은 한 쪽에만
- [ ] 제품/솔루션 탭·홈 카테고리 카드·/products 목록·인사이트 관련 제품 링크가 새 주소(slug→주소 대응 함수 한 곳)
- [ ] 배포 후 GSC 새 주소 색인 요청 + IndexNow 실행 기록 · `src/lib/seo-audit/runAudit.ts` 점검 대상 새 주소
- [ ] 결과 귀환: 배포 전 옛 주소 28일 노출·클릭·상위 검색어를 `docs/seo/grandhitek-baseline_20261207.md`에 저장 → 배포 뒤 14·28일 새 주소 색인 수·노출 대조 1줄(감시 등록)

## ⑤ 실행
`for p in "" /dry-vacuum-pump /integrated-system /molecular-pump /industries/semiconductor /industries/display /industries/solar /industries/battery /technology /about; do for l in ko en zh ja; do printf "%s %s " "$p" $l; curl -s -o /dev/null -w '%{http_code}\n' "https://www.ohitech.co.kr/products/grandhitek$p?lang=$l"; done; done; curl -sI https://www.ohitech.co.kr/products/vacuum-pump | grep -i -E '^(HTTP|location)'`

## ⑥ 항목
- 라우트: `src/app/products/grandhitek/` (layout = 브랜드 메뉴, page = 홈, 하위 [slug] 또는 정적 폴더) — 기존 `[category]` 보다 우선
- 콘텐츠: `GrandhitekSection.tsx`(4,605줄)의 데이터·문구를 쪽별 모듈로 분할 + 제조사 홈페이지 보강 문구(4개 언어)
- 분자 펌프 보강(내용 목록 content-inventory.md 기준)
- 이미지: 제조사 홈페이지에서 필요 시 받아 `public/images/products/grandhitek/`에 webp로
- SEO: 쪽별 메타·canonical·hreflang·ItemList JSON-LD·FAQ JSON-LD · sitemap · llms.txt · next.config 리다이렉트
- 링크 갱신: slug→주소 대응 함수 한 곳(`src/app/page.tsx:266·290`, `src/app/products/page.tsx:102~104` 포함)으로 제품 탭·홈 카드·/products·ProductList·인사이트 relatedProductPath
- SEO 대응표: 쪽별 대표 검색어·title·H1 (홈 = 옛 title 머리 검색어 계승, 구획 요약 글 + 하위 링크)
- LED(옛 쪽 다섯째 산업): 분자 펌프 쪽 적용 분야 구획으로(판단기준 5)
- 산업 4쪽은 쪽마다 고유 공정·권장 시리즈 표가 설 때만 독립 쪽, 아니면 «적용 산업» 한 쪽
- 배가스 처리(GLS)·칠러(GLC): **Jino 승인 시에만** 단독 쪽, 아니면 통합 시스템 쪽 구획 — 구현 순서 맨 뒤
- 빌드 기준: origin/main(226338c 이후) 워크트리 — 로컬 main은 2커밋 뒤라 그대로 빌드 금지
손: 코드(위 항목) · 배선(next.config 리다이렉트·sitemap·탭/카드 링크) · 권한(GSC·네이버 서치어드바이저 색인 요청과 28일 성과 내보내기 — 지금까지 Jino 수동, 접근 안 되면 Jino 손) · 켜기(배포 = build→rsync→pm2→라이브 확인→git push, 메모리 project_deploy_path) · 데이터(DB 스키마 변경 없음, 카테고리 slug `vacuum-pump`는 DB에 그대로 두고 링크만 새 주소)

## ⑦ 예산
구현 Opus 서브에이전트(워크트리) 1~2기 · 내용 목록 Sonnet 1기 · 적대 리뷰 Opus 1기(다른 기) · 완료 QA Sonnet 1기. 이 세션 ctx 380k 전 HANDOFF.

## ⑧ 종료 조건
적대 리뷰(PR 경계, Important=0) → Jino 실제 화면 전·후 승인 → 배포 → 완료 QA 1회(L 종결). 이유: 공개 사이트 구조·주소 변경이라 코드 옳음과 목적 달성을 둘 다 판정해야 함.

## 승인
- 진오 승인 2026-12-07 21:25 KST — 조건부(위험 ①~⑤ + 정정 줄 반영 후 착수, 21:30 반영). Jino 칸 1: 배가스·칠러 단독 공개 여부.
- Jino 2026-12-07 21:28 KST «단독 페이지로 공개» — 배가스 처리(GLS)·칠러(GLC) 단독 쪽(/abatement·/chiller) 승인, ④ 쪽별 체크·⑤ 실행 루프에 포함.
