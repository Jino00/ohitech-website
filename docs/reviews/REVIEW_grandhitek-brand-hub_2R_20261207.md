# 적대 리뷰 2R — PR #27 feat/grandhitek-brand-hub

- 범위: `git diff 2297329..fe61665`(커밋 9882491, fe61665)만. 2R 규칙에 따라 1R 지적이 해소됐는지만 판정하고 새 지적은 내지 않는다.
- 리뷰어: 1R과 같은 기(구현자와 다른 기). 제품 코드는 고치지 않았다.
- 환경: worktree `/private/tmp/claude-501/s/315513866694/scratchpad/review27b`(fe61665) → `npm ci` → `npm run build` EXIT=0 → standalone `127.0.0.1:3927`, DB는 `VACUUM INTO`로 만든 사본
- 관측 시각: 2026-12-07 23:00 KST
- 완주 여부: 완주

## 판정: PASS — Important 3건 모두 해소, 남은 Important 0

| 1R 항목 | 수정 | 재현 명령 → 관측(23:00 KST) | 해소 |
|---|---|---|---|
| I1 산업 쪽 500 | `industries/[industry]/page.tsx`: BY_SLUG를 `Map`으로 바꾸고 `.get()`으로 조회 | `curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3927/products/grandhitek/industries/{constructor,toString,__proto__}` → 404·404·404. 대조 `semiconductor` → 200 | 해소 |
| I2 엉뚱한 308 | `categoryPath.ts`: `Object.hasOwn(CATEGORY_PATH_OVERRIDE, slug)`로 조회 | `curl … '/products?category=constructor'` → 307 `/products/constructor`. `__proto__`·`toString`도 같은 식으로 307 `/products/<값>`(1R 지적 전 동작과 같음, 308 없음). `?category=vacuum-pump&lang=ja` → 308 `/products/grandhitek?lang=ja`(1홉). `?category=vacuum-pump` → 308 `/products/grandhitek`. `/products/vacuum-pump` → 308. `/products/semiconductor-parts/dry-vacuum-pump?lang=zh` → 308 `?lang=zh`. `?category=ev-charging` → 307 `/products/ev-charging`(기존 동작 유지) | 해소 |
| I3 디스플레이 zh 본문 미달 | `display.zh.ts`: 문단 «选型时还要看什么» 3개 추가 | `<main>` 본문(script·style 제외), 공백 제외 글자 수: zh **1,662**(1R 1,337) · ko 1,538 · ja 1,714 · en 608단어 | 해소 |
| P2 «−49% 약 139억 원»이 표와 어긋남 | `legacy.ts` costHighlights `{a:52122000}`·`{a:71832000}`, zh «约5,212万元»·«约7,183万元» | 기술 쪽 ko «GMR1200 vs SGM1200A: −49% (약 143억 원)»(표 차이 약 142.7억 원과 일치) · zh «约7,183万元» | 해소 |
| P1 타사 대응 기종 표(Edxx·Ebxx) 출처 문구 | 수정 diff에 해당 변경 없음(diff에서 «출처·대응» 줄을 찾아봐도 사양표 specNote 문구 수정뿐) | — | 미해소(Pre-existing이라 판정에 영향 없음, 이월 대상) |

## 9882491 — 금지선(계약 ③) 위반이 새로 생겼는지만 봄
- 9882491은 Jino 지시(12-07 22:51 «더 유리한 숫자를 쓰자»·«사진은 원본을 다운받아 사용»)를 반영한 커밋이다. 1R의 «불일치 값 사용 0» 점검은 이 지시로 대체되어 판정하지 않는다.
- diff에 추가된 줄(+) 검색: 오버홀·overhaul·大修·维修·修理·보증·warrant·guarantee·保修·质保·保証·24시간·24小时·24時間·24/7·运维·수리·repair·Product 타입·Edwards·爱德华·직통 연락처 모두 0
- 렌더 결과 48개(12쪽×4언어) 모두 200. 원본 HTML 전체(script 포함)에서 `"@type":"Product"` 0. 약속 문구·Edwards·エドワーズ·에드워드·Y2O3·연락처(86229784·61574520·sales@grandhitek·科创十五街)·`/products/vacuum-pump` 모두 0. 수리·repair 0.
- 판정: 금지선 위반이 새로 생기지 않음.

## 정리
3927 서버를 내리고 `git worktree remove`로 리뷰 폴더를 지운다(필요하면 `--force`).
