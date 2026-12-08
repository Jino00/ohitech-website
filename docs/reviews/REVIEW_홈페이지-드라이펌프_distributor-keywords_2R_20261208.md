# REVIEW 2R — PR #40 수정 diff 1b9f693..40b90ed (2026-12-08 12:03 KST)

판정: **PASS (Important=0)** · 미완주 없음(127.0.0.1:3011 응답 200, ko 띠에 복원된 문구가 보여 새 빌드임을 확인)

규칙: 2R이라 수정 diff만 보고 해소 여부만 판정함(새 지적 없음).
정정 기준(Jino «한국은 둬»): ko 띠에 «한국 공식 총판» 있음 · en/zh/ja 띠에 총판·distributor·总代理·総代理店 0 · ko/en/ja keywords 중국어 0.

## diff 요약
- site.ts: ko ctaBandTitle에 «한국 공식 총판» 복원. en·zh·ja는 brandTop을 "" 로 바꿈.
- Shell.tsx: `{n.brandTop && (<p …>{n.brandTop} {n.brandBottom}</p>)}`. brandTop이 빈 문자열이면 작은 글씨 줄을 그리지 않음.

## 해소 판정
- 기준 충족: 해소.
- 1R Nit(brandTop·brandBottom을 읽는 곳이 없음): 해소. Shell.tsx에서 다시 읽고, ko 화면에서 실제로 그려짐(eyebrow=1).

## 라이브 명령
4개 언어 × 9쪽(홈, integrated-system, about, dry-vacuum-pump, molecular-pump, abatement, chiller, technology, industries/display)마다 다음을 실행함.
- `curl "http://127.0.0.1:3011/products/grandhitek$p?lang=$l"`
- `<section data-gh-cta>` 텍스트를 검사:
  - ko: «한국 공식 총판»이 있어야 함.
  - en·zh·ja: «공식 총판, 총판, distributor, Distributor, 总代理, 總代理, 総代理店, 官方»이 하나도 없어야 함.
- 띠 안의 `<p class="text-xs font-bold` 개수를 셈(eyebrow).
- `<meta name="keywords">`에 «集成一体机, 通嘉科技, 北京通嘉»가 있는지 검사.
- 띠가 없으면 NOCTA, keywords 태그가 없으면 NOKW로 따로 출력함. 그래서 띠나 태그가 사라졌을 때 통과로 잘못 나오지 않음.

## 관측 (12:03 KST)
- ko 9쪽: 200 · CTA_OK(«한국 공식 총판» 있음) · eyebrow=1 · KW_OK
- en 9쪽: 200 · CTA_OK · eyebrow=0 · KW_OK
- ja 9쪽: 200 · CTA_OK · eyebrow=0 · KW_OK
- zh 9쪽: 200 · CTA_OK · eyebrow=0 · KW_HAS. zh keywords의 중국어는 의도대로 남김.

## 변이 주입 (파일 미수정, 추론)
### (a) ko brandTop을 "" 로 바꿈
- 텍스트 검사: **생존**. ko ctaBandTitle에도 «한국 공식 총판»이 있어서 CTA_OK가 그대로 나옴.
- eyebrow 개수 검사: **사망**. ko eyebrow가 1에서 0으로 바뀜.
- 종합: 사망. 다만 eyebrow 개수 검사에 의존함.

### (b) Shell.tsx 조건부 렌더를 무조건 렌더로 되돌림
- 이렇게 되면 en·zh·ja 띠 위에 « OHI Tech» 작은 줄이 생김. 이 줄에는 총판·distributor 같은 단어가 없음.
- 텍스트 검사: **생존**.
- eyebrow 개수 검사: **사망**. en·zh·ja eyebrow가 0에서 1로 바뀜.
- 종합: 사망. 다만 eyebrow 개수 검사에 의존함.
- 이 변이는 정정 기준(총판 단어 0)을 어기지는 않음. 대신 화면에 줄 하나가 더 생기는 표면 변화임.

## 남는 점
판정에는 영향 없음. 텍스트 검사만으로는 (a)(b) 변이가 둘 다 생존함. 앞으로 이 띠를 회귀 검사하려면 eyebrow 개수 검사를 함께 돌려야 함.
