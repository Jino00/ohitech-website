# 적대 리뷰 1R — PR #27 feat/grandhitek-brand-hub (Grand Hitek 브랜드 홈)

- 리뷰 대상: origin/feat/grandhitek-brand-hub @ 2297329 (diff: origin/main...2297329, 71파일 +6673/−1422)
- 리뷰어: 구현자와 다른 기(Opus 5.5, 적대 리뷰 전용 서브에이전트) · 제품 코드 수정 없음
- 작업 폴더: /private/tmp/claude-501/s/315513866694/scratchpad/review27 (git worktree, 종료 후 제거)
- 관측 환경: `npm ci` → `npm run build`(EXIT=0) → standalone `PORT=3927 HOSTNAME=127.0.0.1 node server.js`, DB는 `data/ohitech.db`를 `VACUUM INTO`로 복사한 사본
- 관측 시각: 2026-12-07 22:35 ~ 22:50 KST
- 완주 여부: 완주(아래 «미검사» 1건은 범위 밝힘 — 제조사 원문 복붙 8어절 검사는 제조사 사이트를 받지 않아 하지 않음)

## 판정: FAIL — Important 3건

I1·I2는 이 PR이 새로 만든 코드에서 생겼고 로컬 서버에서 재현했다(각 1줄 수정). I3은 계약 ④ 문면 기준 미달이며 계약 해석에 달려 있다 — 기각하려면 총괄이 근거 1줄을 달 것.

### Important 1 — 산업 쪽 주소에 Object 기본 속성 이름이 오면 404가 아니라 500
- 파일:줄 `src/app/products/grandhitek/industries/[industry]/page.tsx:24` (`const BY_SLUG: Record<string, IndustryKey> = Object.fromEntries(...)`) → 39줄 `const key = BY_SLUG[(await params).industry]; if (!key) return {};`
- 원인: 일반 객체 조회라 `BY_SLUG["constructor"]`가 Object 함수(참)를 돌려줘 `!key` 검사를 통과 → `CONTENT[key][locale]`에서 TypeError.
- 재현: `curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3927/products/grandhitek/industries/constructor`
- 관측(22:47 KST): `/industries/constructor -> 500`, `/industries/toString -> 500`, 대조 `/industries/nope -> 404`
- 고침: `Object.hasOwn(BY_SLUG, slug)` 확인 또는 `Map`/`Object.create(null)`.

### Important 2 — `/products?category=constructor|__proto__|toString`이 엉뚱한 주소로 «영구» 이동(308)
- 파일:줄 `src/lib/categoryPath.ts:15` (`const override = CATEGORY_PATH_OVERRIDE[slug]; if (override) return override;`) ← 요청값이 그대로 들어오는 곳 `src/app/products/page.tsx:103` `categoryPath(categorySlug)` → `permanentRedirect`
- 재현: `curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' 'http://127.0.0.1:3927/products?category=constructor'`
- 관측(22:47 KST):
  - `/products?category=constructor -> 308 http://127.0.0.1:3927/function%20Object()%20{%20[native%20code]%20}`
  - `/products?category=__proto__ -> 308 http://127.0.0.1:3927/[object%20Object]`
  - `/products?category=toString -> 308 http://127.0.0.1:3927/function%20toString()%20{%20[native%20code]%20}`
  - (🧠 main 코드 읽기 기준: 같은 입력은 `/products/constructor`로 307 → 404였을 것 — 직접 재지 않음. 308은 브라우저·검색엔진이 캐시하는 영구 이동이라 이 PR에서 생긴 회귀)
- 고침: `Object.hasOwn(CATEGORY_PATH_OVERRIDE, slug) ? CATEGORY_PATH_OVERRIDE[slug] : …` 또는 `Map`.

### Important 3 — 디스플레이 쪽 zh 본문이 계약 ④ 문턱(≥1,500자) 미달 [계약 해석 의존]
- 계약 ④ 원문: «`<main>` 고유 본문 … 4개 언어 각각 측정해 ≥1,500자(ko 기준 글자 수, en은 단어 ≥ 400) — 미달 쪽은 독립 쪽으로 열지 않고 상위 쪽 구획으로 접는다»
- 대상: `/products/grandhitek/industries/display?lang=zh` (데이터 `src/app/products/grandhitek/_data/i18n/display.zh.ts`)
- 재현: `curl -s 'http://127.0.0.1:3927/products/grandhitek/industries/display?lang=zh' | python3 -c "import re,sys,html; s=sys.stdin.read(); b=re.search(r'<main[\s\S]*?</main>',s).group(0); b=re.sub(r'<(script|style)[\s\S]*?</\1>',' ',b); t=html.unescape(re.sub(r'<[^>]+>',' ',b)); print(len(re.sub(r'\s','',t)))"`
- 관측(22:46 KST): **1,337자**(공백 제외). «공백 포함 1,555»는 태그를 공백으로 바꾼 부산물이라 통과 근거가 못 된다. 같은 쪽 ja 1,714 · ko 1,538(여유 38자) · en 608단어.
- 구현자 해석(PR 본문): «zh·ja 길이는 문턱을 따로 정하지 않아 기록만». 계약 문면 «4개 언어 각각»과 충돌 → 보강(zh 문단 추가)하거나, 총괄이 «ko 기준»을 «ko만 문턱»으로 해석한다는 근거를 남기고 기각.

## Pre-existing (이 PR 이전부터 있던 것 — 처분 대상, 라운드 늘리지 않음)
- P1 드라이 쪽 «반도체 공정용 모델 카탈로그» 표에 타사 대응 기종 열(`Edxx 대응`·`Ebxx 대응`: IXM200·iXH645H·ESR20N·EV-X100N 등)이 있고 «(참고)»만 붙어 있음. 계약 ③ «경쟁사 비교엔 출처 문구»에 비춰 출처 한 줄이 없음. main `GrandhitekSection.tsx:144`부터 같은 데이터(`ed`/`eb`) — 기존 것. 기술 쪽 SGM/iXM 비교에는 «비교 자료 출처: Grand Hitek 회사소개서(2025.12)»가 있음.
- P2 기술 쪽 요약 `costHighlights` «GMR1200 vs SGM1200A: −49% ({a:70000000})» — 표 값 차이는 147,168,000−75,336,000 = 71,832,000 RMB라 «약 139억 원»과 표 차이(약 142.7억 원)가 3억가량 어긋남. main `GrandhitekSection.tsx:1360`부터 같은 값.

## Nit
- N1 `next.config.ts:34` 옛 `/products/vacuum-pump#series-ghc` 같은 앵커 링크는 308 뒤 홈에 그 id가 없어 홈 맨 위에 떨어짐(앵커는 이제 /dry-vacuum-pump에 있음).
- N2 `_data/legacy.ts:76` GHR 카드·JSON-LD에 GHR600N이 있으나 사양표(`specs.ts`)에는 GHR600·GHR700뿐.
- N3 `_seo.ts:62` 산업 쪽 화면 빵부스러기 5단(…› 적용 산업 › 반도체) vs JSON-LD BreadcrumbList 4단 — 어긋남.
- N4 `_ui/BrandNav.tsx:77` `aria-controls="gh-industries"`가 닫혀 있을 때 DOM에 없는 id를 가리킴.
- N5 `_ui/BrandNav.tsx:10` 클라이언트 컴포넌트가 `SLUG` 하나 때문에 대형 `_data/legacy.ts`를 import. 실측(22:54 KST, 정상 재빌드): `.next/static/chunks` 전체에서 `Phecda|COST_RMB|52122000|산출 조건: 12인치` 0건, `/products/grandhitek/technology`가 싣는 청크 9개에서 `Phecda|Y2O3|산출 조건` 0건 — 숨긴 서비스 문구(Y2O3·运维 등)의 클라이언트 유입 없음. 트리 셰이킹에 기대는 구조라 위험만 남음. (참고: `Y2O3|运维|오버홀` 문자열이 든 청크 57475c24271aa832.js는 RPS·열관리 목록(ProductList) 것이며 브랜드 쪽은 싣지 않음 — 이 PR과 무관)
- N6 `src/app/products/_seo.tsx:333` 이제 실행되지 않는 `category === "vacuum-pump"` OG/Twitter 분기 잔존.
- N7 태양광 셀 점유율 시점 표기 불일치: 소개 쪽 «50% 이상, 2022–2023년» vs 홈 FAQ «50%(2023)»·연혁 «2023 … 50% 돌파».
- (옛 N8은 Important 3으로 올림)

## 금지선(계약 ③) 점검 — 48개 HTML(12쪽×4언어) 기준
- JSON-LD 타입 집계: Organization 96 · WebPage 48 · WebSite 48 · BreadcrumbList 48 · ItemList 40 · FAQPage 48 · Question/Answer 144 · ListItem 348 · PostalAddress 48 · QuantitativeValue 48 — **Product 0**. JSON 파싱 실패 0.
- 우리 약속 문구 4개 언어 — ① 본문 텍스트(script 제외): 오버홀|overhaul|大修|オーバーホール 0 · 수리|repair|维修|修理 0 · 보증|warrant|guarantee|保修|质保|保証 0 · 24시간|24h|24小时|24時間|24/7 0. ② 원본 HTML 전체(RSC·JSON-LD script 포함, 22:52 KST 재검사): 오버홀·overhaul·大修·维修·修理·保修·质保·保証·warrant·guarantee·24시간·24小时·24時間·24/7·运维·Y2O3 0 · 수리/repair 0.
- Edwards|爱德华|エドワーズ|에드워드 0. «특허» 문맥은 전부 Grand Hitek 자체 등록 특허 수(270+)·특허번호 — 분쟁 언급 0.
- Grand Hitek 직통 연락처(86229784·61574520·sales@grandhitek.com.cn·科创十五街): 원본 HTML 48개 0 · `src/app/products/grandhitek/**`(i18n zh·ja 포함) 0 · `public/llms.txt` 0 (22:52 KST).
- 불일치표 값(검색 범위 `src/app/products/grandhitek/**` i18n 포함 + llms.txt; `31.5 million|GTP-90D|4,300`은 molecular.ts 주석 «싣지 않음» 1건뿐): GMR200 극한 진공 «—», GHR600 운전 전력 «8 / —»(둘 다 비움), GTP-H80D 중문 모델명 사용(영문 90D 오기 미사용), 등록자본 미사용, Merak 50% 미사용 — 불일치 값 사용 0.
- `/products/vacuum-pump` 문자열: 브랜드 48쪽·`/`·`/products`·`/products/ev-charging`·인사이트 펌프 글·sitemap.xml·llms.txt·rss.xml 모두 0.

## canonical·hreflang·sitemap
- 표본 6쪽(home ko/en, dry zh, battery ja, chiller en, about ko): canonical = 자기 주소(ko는 맨 주소, 그 외 ?lang=), hreflang ko/en/zh/ja/x-default 자기 경로, robots index,follow.
- JSON-LD `@id`: Grand Hitek `…/products/grandhitek#grandhitek` 하나, WebPage `@id` 쪽·언어별 자기 주소.
- FAQ 질문 쪽 간 중복 0(언어별 집계).
- sitemap.xml: 브랜드 12쪽 전부, 옛 vacuum-pump 0.

## 언어 전환 뒤 메뉴 ?lang 유지 — Playwright(Chromium 1234, 1440×900) 클릭 관측 22:46 KST
- ko `/technology` 시작: 메뉴 9개 링크 ?lang 없음(ko 기본)
- 헤더 언어 «English» 클릭 → URL `?lang=en`, 메뉴 글 Home/Dry Pumps/…/About, 링크 전부 `?lang=en`
- 메뉴 «Molecular Pumps» 클릭 → `/molecular-pump?lang=en` 유지
- «Industries» 펼침 → 4개 링크 `?lang=en` · «Solar PV» 클릭 → `/industries/solar?lang=en`, H1 영어
- 다시 «中文» 전환 → 메뉴 글 首页/干式真空泵/…/关于通嘉, 링크 전부 `?lang=zh`
- 판정: 통과

## 계약 ⑤ 실행(www → http://127.0.0.1:3927, abatement·chiller 추가) 22:45 KST
```
(홈)                       ko=200 en=200 zh=200 ja=200
/dry-vacuum-pump          ko=200 en=200 zh=200 ja=200
/integrated-system        ko=200 en=200 zh=200 ja=200
/molecular-pump           ko=200 en=200 zh=200 ja=200
/industries/semiconductor ko=200 en=200 zh=200 ja=200
/industries/display       ko=200 en=200 zh=200 ja=200
/industries/solar         ko=200 en=200 zh=200 ja=200
/industries/battery       ko=200 en=200 zh=200 ja=200
/technology               ko=200 en=200 zh=200 ja=200
/about                    ko=200 en=200 zh=200 ja=200
/abatement                ko=200 en=200 zh=200 ja=200
/chiller                  ko=200 en=200 zh=200 ja=200
/products/vacuum-pump                                 → 308 location: /products/grandhitek
/products/vacuum-pump?lang=en                         → 308 location: /products/grandhitek?lang=en
/products/semiconductor-parts/dry-vacuum-pump?lang=zh → 308 location: /products/grandhitek?lang=zh
/products?category=vacuum-pump&lang=ja                → 308 location: /products/grandhitek?lang=ja
/products/vacuum-pump/x                               → 308 location: /products/grandhitek
```
48/48 = 200, 옛 주소 3종 모두 1홉 308·?lang 유지.

## 회귀 22:48 KST (상태 코드 + 아래 diff 읽기)
`/`·`/?lang=en`·`/products`·`/products?lang=zh`·`/products/semiconductor-parts`(+`/rps-repair`·`/esc`)·`/products/ev-charging`·`/products/thermal-management`·`/insights`·`/insights/semiconductor-parts/dry-vacuum-pump`(ko·ja)·`/contact`(+`category=vacuum-pump`)·`/sitemap.xml`·`/llms.txt`·`/rss.xml` 모두 200. `/products?category=ev-charging&lang=en` → 307 `/products/ev-charging?lang=en`(기존 동작 유지). 홈 카드·인사이트 관련 제품 링크 → `/products/grandhitek`. DB 스키마·시드·마이그레이션 파일 변경 0(diff에 src/db·scripts 없음, DB slug `vacuum-pump` 유지, 문의 폼 category=vacuum-pump 200).
- diff 직접 읽음: `src/app/products/_seo.tsx`는 VACUUM_PUMP_META·VacuumPumpJsonLd·vacuum-pump 이름 항목 삭제뿐(다른 카테고리 메타·JSON-LD 변경 없음, 실행 안 되는 OG 분기 잔존 = N6). `ProductList.tsx`는 GrandhitekSection 렌더 두 곳 삭제 + navigate가 `categoryPath()` 사용(옮긴 카테고리만 router.push 후 반환, 나머지는 기존과 같은 경로 문자열). `src/app/page.tsx` 홈 카드 링크가 모든 카테고리에서 `/products?category=X`(307 경유) → `categoryPath(X)` 직접 주소로 바뀜 — 다른 카테고리 링크 목적지도 바뀌지만 최종 도착지는 같음(경유 1홉 제거). `/contact` 밖 `category=vacuum-pump` 링크는 브랜드 쪽 문의·견적 버튼(`Shell.tsx`·`BrandNav.tsx`, DB slug 유지 의도)뿐.

## 기술 쪽 «대당 연간 비용» 표 산식 검산
- 코드 `technology/page.tsx:23` `per = rmb / 1000 / 5`, 원값 `COST_RMB`(main `GrandhitekSection.tsx:251`부터 같은 값 — 회사소개서 «600급·1200급 펌프 각 1,000대 × 5년, 전력+PCW+N₂»).
- 600급: 52,122,000/5,000 = 10,424.4 · 79,847,400/5,000 = 15,969.5 · 104,244,000/5,000 = 20,848.8 · 차이 10,424 RMB → 화면 zh 10,424 / 15,969 / 20,849 / 10,424 RMB ✓, ko ×198.6 = 약 207만 / 317만 / 414만 / 207만 원 ✓
- 1200급: 75,336,000/5,000 = 15,067.2 · 88,607,400/5,000 = 17,721.5 · 147,168,000/5,000 = 29,433.6 · 차이 14,366.4 → 화면 15,067 / 17,721 / 29,434 / 14,366 RMB ✓, ko 약 299만 / 352만 / 584만 / 285만 원 ✓
- 타당성 교차: GMR600 0.8 kW × 8,760 h × 1 RMB/kWh ≈ 7,008 RMB/년(전력만) < 10,424(전력+PCW+N₂) — 단위·분모 해석 일관.
- 판정: 산식 맞음.

## 본문 길이(<main> 안, script·style 제외; 비-en은 공백 제외 글자, en은 단어) — HTML 저장 22:45~22:46 KST, 측정 22:46 KST
ko: 홈 2,481 · 배가스 2,451 · 소개 2,810 · 칠러 2,362 · 드라이 7,476 · 전지 2,064 · 디스플레이 1,538 · 반도체 3,403 · 태양광 1,915 · 통합 3,359 · 분자 3,382 · 기술 2,714 — 전부 ≥1,500
en(단어): 1,059 · 985 · 1,070 · 923 · 2,292 · 824 · 608 · 1,168 · 705 · 1,350 · 1,258 · 975 — 전부 ≥400
zh 최저 디스플레이 1,337(공백 포함 1,555) · ja 최저 디스플레이 1,714 — Important 3 참조.

## 변이 주입 — 3개 동시 주입 후 재빌드(EXIT=0), 22:48~22:49 KST, 끝나고 `git checkout --`로 되돌림(HEAD 2297329 확인)
| # | 변이 | 끊은 것 | 계약 ⑤ 명령 그대로 | 내 검사 | 결과 |
|---|---|---|---|---|---|
| M1 | `Shell.tsx` `<BrandNav locale={locale} />` → `{null}` | 사용자에게 닿는 마지막 표면(브랜드 메뉴 렌더) | 전부 200·308 → **생존** | `data-brand-nav` 개수 1→0, Playwright 메뉴 항목 0·클릭 타임아웃 | **사망**(내 검사) |
| M2 | `chiller/page.tsx` 본문 `<Blocks …/>` 삭제 | 한 하위 쪽 본문 렌더 | 200 → **생존** | 칠러 본문 ko 2,362→552자, en 923→224단어(문턱 미달) | **사망**(내 검사) |
| M3 | `products/page.tsx` `permanentRedirect(...)` 삭제 | `/products?category=vacuum-pump` 1홉 | ⑤는 `/products/vacuum-pump`만 봐서 **생존** | `/products?category=vacuum-pump&lang=ja` → 307 `/products/vacuum-pump?lang=ja`(2홉) | **사망**(내 검사) |

시사점: 계약 ⑤ `실행:` 한 줄은 상태 코드만 보므로 메뉴 사라짐·본문 사라짐·?category 경로 회귀를 못 잡는다. 완료 QA·배포 뒤 확인에는 ④의 메뉴 클릭 관측·본문 길이·옛 주소 3종 `curl -sI`를 함께 돌려야 한다.

## 미검사(범위 밝힘)
- ④ «제조사 문장 복붙 0»(en 8어절·zh 15자 연속 일치) — 제조사 en/zh 원문을 받지 않아 하지 않음. PR 본문의 «0건» 주장은 📄(미실측).
- 배포 뒤 GSC·IndexNow·성과 기준선(④ 마지막 두 줄)은 배포 전이라 대상 아님.

## 리뷰 중 사고 기록
- `/code-review` 실행(포크) 중 명령 실수로 메인 체크아웃 `/Users/jino/ohitech-website`의 HEAD가 `origin/feat/grandhitek-brand-hub`로 분리됐다가(22:35:57 KST) 곧바로 `git checkout main`으로 복귀. 22:41 KST `git status -sb` 관측: `## main...origin/main [behind 5]`, ` M next-env.d.ts`, 추적 안 된 `.playwright-mcp/`·`docs/contracts/`·`docs/mockups/` 그대로 — 작업 파일 손실 없음.
