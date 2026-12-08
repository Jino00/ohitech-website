# REVIEW 1R — PR #40 fix/grandhitek-distributor-keywords (2026-12-08 12:01 KST)

판정: **PASS (Important=0)** · 미완주 없음(로컬 standalone 127.0.0.1:3011 응답 200, 이 브랜치 빌드임을 새 ctaBandTitle 문구로 확인)

대상 커밋: 1b9f693 (origin/main...HEAD, 8파일 +11/-14)

## 지적
- Important: 0건
- Nit 1: `NavCopy.brandTop`/`brandBottom`(site.ts:64-65, 4개 언어 값 92·118·144·170행)이 이제 src 어디에서도 읽히지 않음(grep 결과 정의·값만 남음). 죽은 필드이며 값에 «한국 공식 총판» 문구가 남아 있어 나중에 누가 다시 쓰면 문구가 되살아날 수 있음. 처분 제안: 필드 삭제 또는 이월.
- Pre-existing: 범위 밖으로 지정된 항목(본문 «공식 총판» 문장·_seo.ts:76 JSON-LD alternateName·zh keywords)은 그대로 남아 있음 — 의도대로.

## 정적 확인
- `grep -rn "brandTop\|brandBottom" src` → site.ts 정의·값만, 사용처 0 → 제거로 깨지는 곳 없음.
- `grep -rn "集成一体机\|通嘉科技\|北京通嘉" src` → keywords 필드 잔존은 zh 블록뿐(home.ts:196 zh, dry.ts:141 zh). legacy.ts에는 keywords 필드 없음. _seo.ts `ghMetadata`는 `copy.keywords`를 locale별 copy에서 그대로 씀(폴백 경로 없음).

## 라이브(로컬 빌드) 확인 — 명령
```
for l in ko en ja zh; do for p in "" /integrated-system /about /dry-vacuum-pump /molecular-pump /abatement /chiller /technology /industries; do
 curl -s "http://127.0.0.1:3011/products/grandhitek$p?lang=$l" > f.html
 # data-gh-cta <section> 추출 → 없으면 NOCTA, «공식 총판|official distributor|Official Korea Distributor|总代理|総代理店|官方» 있으면 CTA_BAD
 # <meta name="keywords"> 추출 → 없으면 NOKW, 集成一体机/通嘉科技/北京通嘉 있으면 KW_HAS
done; done
```
관측(12:01 KST):
- ko/en/ja × 8쪽(홈·integrated-system·about·dry-vacuum-pump·molecular-pump·abatement·chiller·technology) 전부 200, `KW_OK CTA_OK`. 띠 문구 예: ko «Grand Hitek 장비 도입은 OHI Tech에 문의하세요», en «…through OHI Tech», ja «…OHI Techへご相談ください».
- zh × 8쪽: `CTA_OK`(«请联系 OHI Tech»), keywords에 중국어 유지(KW_HAS) — 의도대로.
- /industries는 308(리다이렉트)이라 제외. industries/{semiconductor,display,solar,battery} ko/en/ja: keywords 실재, 중국어 0.

## 변이 주입(추론 — 파일 미수정)
- (a) Shell.tsx 눈썹 줄 `{n.brandTop} {n.brandBottom}` 복원 → data-gh-cta 섹션 텍스트에 «한국 공식 총판 OHI Tech» / «Official Korea Distributor OHI Tech» / «韓国公式総代理店 OHI Tech»가 들어감 → 검사어 «공식 총판»·«Official Korea Distributor»·«総代理店»에 걸려 CTA_BAD → **사망(kill)**.
- (b) data-gh-cta 띠 렌더 자체 제거(마지막 표면 끊기) → 정규식 미매치 → `NOCTA`로 출력되어 CTA_OK와 구분됨(공허 통과 아님) → **사망(kill)**.
- (c) keywords 배선 제거(`ghMetadata`의 `keywords: copy.keywords` 삭제) → `NOKW`로 구분 → **사망(kill)**.
- 한계: 검사어 목록이 «總代理»(번체)·«distributor» 단독 등 변형은 안 잡음 — 현재 변이 대상 문구에는 해당 없음.
