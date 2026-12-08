# 적대 리뷰 1R — PR #36 feat/laohi-figs (KST 2026-12-08 10:06~10:20)

## 판정: PASS (Important = 0)

## /code-review 결과
스킬(high)이 이 PR이 아니라 AI Program 저장소(sites/laohi 등)의 diff를 검토해 PR 범위와 무관한 결과를 냈다. 그 결과는 채택하지 않았고, PR diff(origin/main...HEAD, 커밋 8c3fcb8)를 직접 검토했다.

## 발견
- Important: 없음.
- Nit 1: 홈과 technology 모두 페이지가 약 9배로 커졌다(index 50,874 B → 483,069 B, technology 251,238 B → 683,433 B). #why의 SVG 3개가 각각 약 143~148 KB(경로 약 200개)이기 때문이다. 외부 이미지와 data URI는 없다. 기능 결함은 아니고 모바일 로딩 부담이다. 이월(채택 안 함).
- Nit 2: SVG aria-label이 영어 고정이라 KO 전환에도 안 바뀐다. 시각 라벨만 data-ko로 바뀐다. 이월.
- Nit 3: technology.html에는 효과 숫자 각주 문자열이 원래(origin/main)부터 0건이다. 이번 PR이 없앤 게 아니라 pre-existing이다. index.html은 전후 3건으로 유지된다.

## 재현 검사와 관측 (KST 10:06~10:20)
- `git diff origin/main --stat`: public/laohi/index.html과 technology.html 2개 파일, 각 1줄 변경.
- 3칸 외 변화: #why 섹션의 SVG를 제거한 뒤 비교하면 두 파일 모두 동일하다. #why 앞뒤 전체도 동일하고, SVG 수는 전 3개 후 3개다.
- id 중복: `grep -o 'id="[^"]*"' technology.html | sort | uniq -d` 결과 0건, index.html도 0건. SVG 내부 id는 w1-~w3- 접두 11개씩이고 an- 참조는 0건이다. url(#..) 미해결 참조도 0건.
- 금지어 grep(40 MPa, 수술에 준, 만족도, 최고, 세계 최, 전후, before/after): 0건.
- 각주 «제조사(공급사) 자료 · 시험 설계 미공개 · 동료 심사 전»: index 3건 유지. «개념도이며» 캡션은 index와 technology 각 1건 유지.
- 라벨: 3칸 모두 data-en과 data-ko가 같은 개수(3/3, 5/5, 3/3). 2번 칸에만 패치와 1064 nm가 있다.

## 실행 명령 (http.server 8811 + playwright chrome, 종료 후 포트 해제 확인)
- index.html과 technology.html 모두 콘솔·페이지 오류 0, requestfailed 0.
- #why svg 3개 렌더, 각 371x232(>0).
- 사이트 기본 언어가 KO이고 게이트 모달이 클릭을 가로채서 버튼 클릭은 JS click으로 했다. EN은 «Orbital septum» 등, KO는 «안와격막 / 안와 지방 / 섬유 격막 / 패치» 표시로, `안와격막` 확인(두 페이지 true).
- 스크린샷으로 라벨 겹침이 없고 3칸 의미(팽팽한 섬유 격막, 패치와 압력파, 느슨한 섬유 격막)가 맞는 것을 확인했다.

## 변이 주입 (복사본 ~/.claude-worktrees/_rv, 원본 무수정)
- 변이 A: technology의 w1-clip을 기존 an-clip으로 바꿔 id 중복을 유발 → `uniq -d`가 `id="an-clip"`을 잡았다(검사가 잡음).
- 변이 B(마지막 표면 절단): index #why의 3번째 SVG를 삭제 → svg 수 3→2로 검사에서 감지됨. 원본은 3/3.

## 종료
Important 0 → PASS. Nit 1~2는 이월(근거: 기능·계약 무관), Nit 3은 pre-existing.
