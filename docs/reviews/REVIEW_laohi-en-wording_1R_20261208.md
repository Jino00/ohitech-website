# 적대 리뷰 1R — PR #39 laohi-en-wording (KST 2026-12-08)

판정: **PASS** (Important 0)

## 실행 증거
- 남은 supplier/manufacturer(data-ko·주석 제외, 8개 html 전수): index.html 레이저 그림 «not a specific manufacturer’s product» 1문구뿐 (grep 결과 2줄 = 같은 문장의 매치 표시 2회).
- data-ko 값: 8개 파일 모두 origin/main 대비 값 목록 완전 동일 (index 211·technology 164·procedure 101·clinics 77·product 73·evidence 62·distributors 56·resources 56 — 전부 SAME). `git diff --stat`: 8파일 38줄 ±38 (html만).
- HTMLParser 파싱: parse ok. `python3 -m http.server 8771 -d public/laohi` → evidence.html HTTP 200.
- 한계 표기: «study design not disclosed · not peer-reviewed»(3곳×2), «design not disclosed, not peer-reviewed»(meta), 쪽 번호(p.30·19·27) 모두 유지.
- 변이: evidence.html 임시 복사본(스크래치)에서 «LaOhi product test data»를 «Manufacturer (supplier) data»로 되돌림 → 같은 검사가 hits 2 로 잡음(원본 0). 검사 유효.

## 지적
Important: 없음.

Pre-existing(처분: 기록만)
- data-en 속성의 `&nbsp;` 와 본문 글자(공백) 불일치 20건 — 이번 PR 이전부터 있는 패턴, 의미 영향 없음.

Nit
1. «What product testing reports» / «LaOhi product testing reports +17%…»: 출처는 소개서(p.30)인데 «testing reports»로 쓰면 시험이 독립 수행된 듯 읽힐 수 있음. 한계 표기(설계 미공개)가 바로 옆에 있어 Important 아님. 한국어판 «제품 시험» 과 일치.
2. «Product deck data» 칩(trait)은 «LaOhi product deck» 으로 쓰면 출처 주체가 더 분명(선택).
3. «as soon as the study report is released» 는 주어(누가 공개)가 사라짐 — 문법·사실 문제 없음.

## 처분 (구현 세션, 12-08 11:58 KST)
- Nit 1·2·3 기각: 한국어 판(#37)과 같은 표현 원칙(«제품 시험»·«제품 소개서 자료»·«시험 보고서가 공개되는 대로»), 바로 옆 한계 표기 동반.
- Pre-existing &nbsp; 차이 20건: 이월(화면 영향 없음).
