PASS — Important 0 (완주: 재현·변이 주입 2건·빌드 모두 실행)

# 적대 리뷰 1R — PR #45 fix/mobile-overflow-menu

- 대상: https://github.com/Jino00/ohitech-website/pull/45 (HEAD 5a6a5a4, base origin/main 467b520)
- 리뷰어: 다른 기(서브에이전트, Opus) — 구현 세션과 별개
- 워크트리: /Users/jino/.claude-worktrees/ohitech-website/mobile-fix
- 관측 시각: 2026-12-10 12:37~12:39 KST
- 등급: /code-review 기준 Important / Pre-existing / Nit

## 판정
**PASS (Important 0)**

## 변경 범위 (git diff origin/main...HEAD)
- src/app/products/ProductList.tsx:900-901 — EV 단독 렌더(`activeCategory === "ev-charging" && !search`)를 `<div className="px-4 sm:px-6 lg:px-8">`로 감쌈
- src/app/products/ProductList.tsx:934 — Thermal 단독 렌더를 같은 래퍼로 감쌈
- src/components/Header.tsx:123 — 모바일 메뉴 항목 `text-gray-700` → `text-base font-bold text-gray-900`

## 코드 검토 결과
- 래퍼는 두 early-return 분기(ProductList.tsx:875 `ev-charging && !search`, 그리고 thermal 동일 분기) 안에만 있다. 다른 렌더 경로(renderContent의 ESC/Wafer/RPS 분기 838-844, 패딩 컨테이너 `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` 940행 안)는 손대지 않았다 → 이중 패딩 없음.
- 래퍼의 px 값이 섹션 루트의 `-mx-4 sm:-mx-6 lg:-mx-8`과 브레이크포인트별로 정확히 대칭 → 섹션이 뷰포트 0~전폭으로 full-bleed 유지(실측 아래).
- EVSection/ThermalSection은 ProductList 외 사용처 없음(`grep -rn EVSection|ThermalSection src`) → 다른 호출부 영향 없음.
- 모바일 메뉴: 클래스 변경만. 높이 48px 유지(터치 타깃 변화 없음), 가로 넘침 없음, hover 색 그대로.

## 재현 (Important 판정 근거)
명령:
```
cd /Users/jino/.claude-worktrees/ohitech-website/mobile-fix && npx next dev -p 3932
# Playwright(1.64.1, chrome-headless-shell-1234)로 뷰포트 390/768/1440, networkidle 후
# document.scrollingElement.scrollWidth vs clientWidth
```
스크립트: /private/tmp/claude-501/s/270360588944/scratchpad/measure.cjs (리뷰어 임시 파일)

PR 상태 실측(12:37 KST) — 전부 scrollW == clientW:
| 경로 | 390 | 768 | 1440 |
|---|---|---|---|
| /products/ev-charging | 390/390 ok | 768/768 ok | 1440/1440 ok |
| /products/thermal-management | 390/390 ok | 768/768 ok | 1440/1440 ok |
| /products | 390/390 ok | 768/768 ok | 1440/1440 ok |
| /products/semiconductor-parts | 390/390 ok | 768/768 ok | 1440/1440 ok |
| /products/semiconductor-parts/esc (ESCSection) | 390/390 ok | 768/768 ok | 1440/1440 ok |
| /products/semiconductor-parts/wafer-carrier (WaferSection) | 390/390 ok | 768/768 ok | 1440/1440 ok |
| /products/semiconductor-parts/rps-repair (RPSSection) | 390/390 ok | 768/768 ok | 1440/1440 ok |
| /products/ev-charging?lang=en | 390/390 ok | 768/768 ok | 1440/1440 ok |

추가 스윕(12:38 KST) — /, /about, /contact, /products/grandhitek, /products/semiconductor-parts/oring, /insights: 3폭 모두 ok.

보조 측정(-mx 섹션 루트 getBoundingClientRect, html/body overflow-x):
- html·body overflow-x = visible (넘침을 숨겨서 통과한 것이 아님)
- 390 ev-charging / thermal: 섹션 left 0, width 390 / 1440: left 0, width 1440 (full-bleed 유지)
- 1440 esc: left 80, width 1280 (패딩 컨테이너 안 — 넘침 아님)

모바일 메뉴(390x844, 햄버거 클릭 후 `header div.md:hidden.py-4 a` computed style), 경로 / 와 /products/ev-charging:
- 5항목(홈·회사소개·제품/솔루션·인사이트·문의하기) 모두 font-size 16px, font-weight 700, color lab(8.11897 0.811279 -12.254)(gray-900), 높이 48px, 메뉴 연 상태 scrollW 390

## 변이 주입
1. «마지막 표면» 끊기 — ProductList.tsx 두 래퍼 div 제거(`<EVSection/>`·`<ThermalSection/>` 맨 렌더로):
   - 390: ev 406/390 OVERFLOW, thermal 406/390 OVERFLOW
   - 768: ev 792/768 OVERFLOW, thermal 792/768 OVERFLOW
   - 1440: ev 1472/1440 OVERFLOW, thermal 1472/1440 OVERFLOW
   → **사망(측정이 변이를 잡음)**. `git checkout -- src/app/products/ProductList.tsx`로 원복.
2. Header.tsx `font-bold` 제거:
   - 5항목 font-weight 700 → 400으로 관측
   → **사망(측정이 변이를 잡음)**. `git checkout -- src/components/Header.tsx`로 원복.
- 원복 후 `git status -s src` → 출력 없음(깨끗).

## 빌드
`npx next build` → EXIT=0 (12:39 KST). 빌드가 next-env.d.ts의 import 경로(.next/dev/types → .next/types)를 바꿔서 `git checkout -- next-env.d.ts`로 원복, 최종 `git status -s` 깨끗.

## Important
없음.

## Pre-existing
- P1. src/app/products/ProductList.tsx:851-859 — renderContent의 `thermal-management`·`ev-charging` 분기는 도달 불가 코드. `!search`이면 875·906행대 early-return이 먼저 잡고, `search`가 있으면 renderContent 첫 `if (search)` 분기가 잡는다. 이번 PR과 무관, 처분: 이월(정리 시 삭제 후보).
- P2. src/app/products/TecoSection.tsx·LaserSection.tsx — 루트가 `-mx-4 sm:-mx-6 lg:-mx-8`인데 src 어디에서도 import되지 않음(미사용). 현재 도달 경로가 없어 넘침 실측 대상 없음. 나중에 단독 렌더로 되살리면 같은 넘침이 재발할 구조. 처분: 이월(계약상 «안 함» 범위).
- P3. ESC/Wafer/RPS는 패딩 컨테이너 안이라 넘침 없음(실측 위 표). 단 1440에서 ESC 섹션은 1280폭(left 80)으로 EV·Thermal의 전폭 배경과 시각적으로 다름 — 넘침이 아니라 기존 디자인 차이. 처분: 기록만.
- P4. 섹션이 «부모가 px를 준다»는 암묵 계약(-mx 상쇄)에 의존 — 이번 수정도 같은 결합을 호출부에서 맞춘 것. 구조 리팩터는 «안 함» 범위. 처분: 이월.

## Nit
- N1. ProductList.tsx:900 EV 래퍼에만 설명 주석이 있고 934 Thermal 래퍼엔 없음 — 일관성 정도. 처분: 기각 가능(동작 무관).

## 미완주 여부
완주. 재현·변이 2건·빌드 모두 실행. 개발 서버(3932) 종료 확인 후 빌드 실행.
