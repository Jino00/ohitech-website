# REVIEW type-scale 1R — PR #42 (fix/type-scale-unify, 433e8b6)

- 리뷰 시각: 2026-12-10 12:08 KST
- 리뷰어: 적대 리뷰 서브에이전트(Opus 5.5) — 구현 기와 다른 기
- 미완주 여부: 완주(모든 단계 실행). INCONCLUSIVE 아님.

## 판정: PASS (Important 0)

## 범위
`git diff origin/main...HEAD` — src/app/globals.css(+31), src/components/Header.tsx(3줄), src/app/products/grandhitek/_ui/BrandNav.tsx(2줄).
`grep -rn "<h1\|<h2" src` 전수: h1 10건, h2 65건(JSX) + 문자열 템플릿 h2 1건(insights/[category]/[slug]/page.tsx:101 마크다운 렌더) + 메일 HTML h2 1건(src/lib/mailer.ts:48, globals.css 무관). admin 아래 h1/h2 0건, /laohi 경로는 src에 없음.

## 선택자 검토
- `[class*="text-2xl"]` 등 부분문자열: `rounded-2xl`·`max-w-2xl`류는 `text-` 접두가 없어 오탐 없음. `text-2xl`은 `text-xl` 부분문자열을 포함하지 않으므로 `:not([class*="text-xl"])`가 `text-2xl md:text-3xl` h2를 잘못 빼지 않음 — 실측 확인(아래 26/32px).
- `text-xl md:text-2xl`(Grand Hitek CTA 띠, Shell.tsx:116): 굵기 800, 크기 제외 → 실측 20px(375)/24px(1280), 800. 의도대로.
- `text-4xl md:text-6xl`(제품 섹션 히어로 5건): 굵기 800, 크기 제외 → 36px/60px. 의도대로.
- 카드급 작은 h2(text-lg, text-base, text-xl 단독): 실측 18px/700, 16px/700 — 규칙에 안 걸림. 의도대로. (`text-xl font-black` 단독 h2는 LaserSection 1499·1532 — weight 규칙 목록에 text-xl 없으므로 미적용, .font-black→800만 적용)
- 특이도: `h3[class]`(0,1,1) > `.font-black`(0,1,0) → h3 font-black = 700 실측. h1/h2 규칙(0,1,1)과 .font-black 모두 800이라 충돌 결과 동일. 모두 unlayered라 Tailwind v4 utilities 레이어를 이김 — 실측으로 확인.
- 반응형 순서: h1 기본 32 → @640 40 → @768 48 (min-width 오름차순, 같은 특이도·뒤 규칙 우선) 실측 375=32, 700=40, 1280=48. h2 기본 26 → @768 32 실측 375/700=26, 1280=32.

## 라이브 실측 (개발 서버 `npx next dev -p 3931`, 워크트리, headless chromium, 12개 경로 × 375/700/1280)
명령: `node /private/tmp/claude-501/s/270360588944/scratchpad/m/measure.cjs` (결과 after.txt)
- h1(히어로 제외): 375=32px/800, 700=40px/800, 1280=48px/800 — /about /contact /products /products/semiconductor-parts /products/semiconductor-parts/esc /products/thermal-management /insights /insights/semiconductor-parts /insights/semiconductor-parts/esc /products/grandhitek /products/grandhitek/about 전부 일치.
- 홈 히어로 h1(text-7xl): 375=48, 700=60, 1280=72 / 800 — 크기 제외·굵기 800 의도대로.
- 섹션 h2(text-2xl md:text-3xl / text-3xl sm:text-4xl / text-2xl md:text-[28px]): 375·700=26px/800, 1280=32px/800.
- h3 전부 700, th 전부 700, .font-black 비제목 요소(SPAN/DIV/DT) 전부 800.
- 헤더 윗 메뉴 16px/700, 견적요청 14px/700.
- Grand Hitek 서브메뉴 14px/600, 견적·선정 문의 14px/700 (/products/grandhitek, 1280).

## Important
없음.

## Pre-existing / Nit (처분 제안)
1. [Nit/설계 메모] 제품 섹션 페이지에서 h2 히어로(text-6xl, 의도적 제외)가 1280에서 60px로 페이지 h1(48px)보다 큼 — 위계 역전. 관측: /products/semiconductor-parts/esc, /products/thermal-management 1280 = H1 48px, H2 60px. «별도 승인 대기» 항목과 같은 건이므로 이월.
2. [Nit] 인사이트 글 본문 마크다운 h2(`src/app/insights/[category]/[slug]/page.tsx:101`, 문자열 `class="text-2xl font-bold"`)도 섹션 제목 규칙에 걸려 24px/700 → 26/32px/800. 관측: /insights/semiconductor-parts/esc 6건 1280=32px/800. JSX grep(`className=`)으로는 안 보이는 위치. 의도 범위에 넣을지 판정만 필요(채택/기각).
3. [Nit] h1 규칙이 페이지별 `tracking-tight`(-0.025em)·`leading-[1.1]`(about:332)·`leading-[1.18]`(grandhitek Shell:79)·`leading-tight`를 덮어 letter-spacing -0.02em, line-height 1.2로 강제. 의도된 통일이면 무방.
4. [Nit] 640~767px에서 `sm:text-4xl` h2가 기존 36px → 26px로 줄어듦(h2 규칙에 sm 단계 없음). 승인값(모바일 26/데스크톱 32)대로라 결함 아님.
5. [Nit] 부분문자열 판별의 미래 취약성: 섹션 h2에 `sm:text-xl` 같은 클래스가 붙으면 크기 규칙에서 조용히 빠지고, 다른 h1에 `lg:text-7xl`이 붙으면 히어로로 오인돼 제외됨. 현재 오탐 0건(전수 grep·실측). 장기적으로는 data 속성/전용 클래스 권장.
6. [Nit] `.font-black` 재정의는 변형 클래스(`md:font-black` 등)엔 안 걸림 — 현재 사용처 0건(grep).
7. [정보] h3에 `font-medium`/`font-semibold`를 지정한 곳 13건, th 21건이 700으로 올라감 — 승인값(h3·th 700) 범위 내.
8. [Pre-existing] 워크트리 `next-env.d.ts` 수정(M)은 리뷰 시작 전부터 존재(dev/build 산출물), PR 커밋 대상 아님 — 커밋하지 말 것.

## 변이 주입
- 변이: globals.css에서 `h1:not([class*="text-7xl"])` 크기 규칙 3개(기본·640·768) 제거 = «사용자에게 닿는 마지막 표면»(렌더 크기) 절단.
- 실측(1280): /about h1 48px → **60px**, /products/grandhitek h1 48px → **44px**. 기대값 48과 불일치 → **변이 사망(검출됨)**.
- 원복 후 재실측: 둘 다 48px/800 복귀. `git status -s src` = 빈 출력(깨끗).

## 빌드
`npx next build` (개발 서버 종료 후) — EXIT=0, 오류·경고 0건(grep error|warn). 로그 /private/tmp/claude-501/s/270360588944/scratchpad/build.log.

## 재현 명령
```
cd /Users/jino/.claude-worktrees/ohitech-website/type-scale
npx next dev -p 3931 &
node /private/tmp/claude-501/s/270360588944/scratchpad/m/measure.cjs   # 12경로×3폭 computed 크기·굵기
node /private/tmp/claude-501/s/270360588944/scratchpad/m/one.cjs       # h1·Grand Hitek 서브메뉴/CTA
```
(playwright 1.66 + 기존 chromium_headless_shell-1234 executablePath 지정)
