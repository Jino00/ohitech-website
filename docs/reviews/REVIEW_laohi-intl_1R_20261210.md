# 적대 리뷰 1R — Jino00/ohitech-website PR #41 (feat/laohi-intl, d7499a0)

- 리뷰 시각: 2026-12-10 11:35~11:59 KST · 리뷰어: 구현과 다른 기(읽기·로컬 실행만, push·머지·배포·서버 접속 없음)
- 대상: public/laohi/ (나라 선택 첫 화면 + en·zh-tw·zh-cn·es 4개 판 32쪽 + 옛 주소 8쪽 넘김 + sitemap)
- 의도: Jino 12-08 23:06 · 12-09 07:33 원문(첫 화면에서 나라 선택 → 그 언어로 보여 줌), 한국 노출 금지, 유보 문구 유지, 효능·허가 주장 추가 금지

## 판정: **PASS (Important 0)**

## 1. 실행 명령 (계약 «실행:» 대용 — 실제로 돌림)
| 명령 | 관측 (11:4x KST) |
|---|---|
| `python3 6_intl.py <scratchpad>/rv-out` | `한글 남은 파일: 0건` |
| `diff -r -x img -x media public/laohi rv-out` | 차이 0 (`DIFF_SAME`) — 결과물이 생성기 출력과 같음 |
| `python3 i18n/check.py zh-tw / zh-cn / es` | 각 `오류 0건` (키·빈 값·태그·숫자·한글). `check.py en`은 407건인데, en.json이 원천(값이 빈 키)이라 해당 없음 |
| `grep -P '[가-힣ㄱ-ㆎ]'` (html·js·css·xml 전체) | 0줄 |

## 2. 재현 검사 (python3 -m http.server 8799, Playwright Chrome)
- **쪽별 오류(shot.js, 1440×900)**: 언어 판 32쪽 모두 `errors: []`. 선택 화면 `/`에서는 `404 /cc`만 나옴(설계상 nginx 국가 코드가 아직 없어서 생기는 것이고, 이때는 브라우저 언어로 추천함). 옛 주소 `product.html`에서 404 1건이 나오는데, 아이콘 링크가 없어 `/favicon.ico`를 찾는 것으로 추정(아래 Nit 4).
- **모바일(375×812)**: `?choose`, zh-tw/index, es/technology, zh-cn/evidence에서 scrollWidth가 375로, 가로로 넘치지 않음. 선택 화면 캡처 `scratchpad/picker-m.png` 정상.
- **내부 링크(href·src·poster, 40개 파일)**: 깨진 링크 0, `/laohi/` 밖으로 나가는 상대경로 0, 없는 앵커 0.
- **동작(behav.js, locale zh-TW)**: 아래가 모두 통과.
  - 첫 방문 때 목록 14개가 보이고, 추천은 Taiwan→zh-tw/
  - 나라 목록에 한국 없음
  - Spain을 누르면 es/(lang=es)로 감
  - 게이트가 뜨고, 「예」를 누르면 닫히며, 같은 세션 안에서는 다시 뜨지 않음
  - 다시 오면 저장된 es/로 감
  - **es 홈의 «나라 바꾸기» 링크(`../?choose`)를 누르면 목록이 다시 보임(저장값이 막지 않음)**
  - Taiwan을 다시 고르면 다음 방문부터 zh-tw/로 감
  - `?choose` 화면의 로고는 선택 화면에 머묾
  - zh-tw 캔버스 이름표가 번역됨(黑色鑽石貼片·表皮·真皮·皮下脂肪·脈衝)
  - 옛 product·evidence·technology.html은 en/ 같은 쪽으로 넘어감
  - 페이지 오류 0
- **브라우저 언어별 추천**: en-US→US, zh-HK→Hong Kong, ko-KR→추천 없이 목록만(한국 미노출 의도와 맞음), pt-BR→추천 없음, es-419·es-AR→«Spain»(Nit 2).
- **mailto**: 코드 읽기로 확인. site.js가 `mailto:jino.kim@ohitech.co.kr?subject=[LaOhi inquiry] <번역된 유형 라벨> — <org>&body=Type/Name/...`를 encodeURIComponent로 만듦. ⚠️ 중지 지시가 오기 전에 behav.js가 zh-tw 양식 제출을 2회 실행했음(8799·8798). 실제로 생성된 href가 위 형식과 일치함을 관측했고, 이때 맥 메일 앱이 열렸을 수 있다. 지시를 받은 뒤로는 제출하지 않았음.
- **영어로 남은 본문**(zh-tw·zh-cn·es): 남은 것은 문헌 인용(저자·학술지명), 회사 주소, «© 2026 OHI Tech. All rights reserved.», 장비명 «Q-switched Nd:YAG · 1064 nm»뿐. alt·aria-label·placeholder 속성에도 영어 문장이 남지 않음.
- **유보·의미 표본 검사**(en.json에서 유보 관련 키 21개 × 3개 언어): not peer-reviewed, study design not disclosed, not to scale, concept image, results vary, IFU·금기, local registration, «cleared indications 확인 중», 나라별 허가 중립 문구가 모두 보존됨. 숫자(+17%·+24%·+43–61%)도 그대로임. 원문에 없는 효능·허가 단어(安全·保證·證實·顯著·批准·aprobado·garantiza 등)가 새로 들어간 곳 0(es «mejora»는 오탐). zh-tw 「下眼瞼脂肪脫垂（眼袋）」는 쉬운 말 풀이를 덧붙인 것이라 주장 추가로 보지 않음.
- **en 판 vs 옛 운영 판(origin/main) 보이는 영문**: 8쪽 모두 유보 단어 11종의 개수가 같음(글자 수 차이 ±6, 머리 링크 차이).

## 3. 변이 주입 (scratchpad/mut 사본, 워크트리 파일은 건드리지 않음)
| 변이 | 잡은 검사 |
|---|---|
| M1 **마지막 표면**: 선택 화면 Taiwan 목록 항목의 `href` 삭제 | behav `re-pick Taiwan` FAIL(?choose에 머묾), `returning` FAIL(저장 경로가 `/null`이 됨), surface.py `FAIL picker TW` |
| M2 **마지막 표면**: site.js `T('Epidermis')` → `('Epidermis')` | behav `canvas labels zh-tw` FAIL(«Epidermis»가 그대로 그려짐), surface.py `T() missing Epidermis` |
| M3 zh-tw/index의 «나라 바꾸기» 링크 제거 | surface.py `zh-tw index.html no region link` |
| M4 zh-tw/evidence의 «未經同儕審查» 1곳 삭제 | `diff -r` 생성기 출력 대조에서 잡음 |

- 자백: behav 1판은 M1을 놓쳤다. `a[data-cc="TW"]`가 추천 링크(코드가 data-cc를 붙임)에 먼저 걸렸기 때문이다. 선택자를 `.clist a[...]`로 고친 2판에서 잡혔다. 또 1판의 region 검사는 es 홈에서만 눌렀기 때문에 M3은 정적 검사(surface.py)로 잡았다.
- linkcheck.py는 M1(href 삭제)을 잡지 못한다. 빈 href·없는 href는 검사 대상에서 빠지기 때문이며, 그래서 surface.py를 보탰다.

## 4. 지적

### Important (0)
없음.

### Pre-existing (0)
없음. (옛 판의 `?lang=ko`·한국어 토글은 이번 PR에서 제거되어 해소됨)

### Nit (처분 제안)
1. **하위 쪽에 «나라 바꾸기» 링크가 없음**: 언어마다 technology·product·procedure·evidence·clinics·distributors 6쪽(합계 24쪽)의 머리에 `a.region`이 없다. 다시 고르려면 로고 → 언어 홈 → «나라 바꾸기»로 2번 눌러야 한다. 길이 막힌 것은 아니어서 Important는 아니다. → 이월 제안: 머리 공통부에 넣기.
2. **추천 나라 이름이 틀림**: es-AR·es-419 브라우저에서 «Spain»이 추천된다(언어 판은 es/로 맞음). `guess`가 언어의 지역 부분(`-ar`)을 M과 대조하지 않아서다. 저장되는 `laohi-country`가 ES가 되지만, 이 값을 읽는 곳은 없음(grep 관측). → 채택 제안(한 줄).
3. **hreflang 코드 불일치**: 선택 화면 index는 `zh-tw`/`zh-cn`, 언어 쪽은 `zh-Hant`/`zh-Hans`. 또 하위 쪽의 x-default(/laohi/)에는 돌아오는 링크가 없다(선택 화면은 홈 4개만 나열). 사용자 화면 영향은 없고 검색 신호만 약해진다. → 이월.
4. **옛 주소 넘김 쪽**: `meta refresh`가 `#해시`를 버리고(옛 `/laohi/#contact` → 선택 화면), `<link rel=icon>`이 없어 favicon 404 1건이 난다. `noindex`와 `canonical`이 함께 있다. → 기각 가능(넘김 전용 쪽이라 영향 작음).
5. `site.js`에 `KO()`(항상 false)와 `var ko`가 죽은 코드로 남아 있다. → 정리 시 제거.

## 5. 산출물 좌표
- 검사 스크립트: `/private/tmp/claude-501/s/693537195958/scratchpad/{linkcheck.py,eng_left.py,surface.py,behav.js,behav2.js,sug.js}` (behav*.js에는 양식 제출 단계가 들어 있으니 다시 돌리지 말 것)
- 생성기 출력: `/private/tmp/claude-501/s/693537195958/scratchpad/rv-out` · 변이 사본: `.../scratchpad/mut`

---

## 추가 — b836202 «mailto → Gmail 작성 창(새 탭)» 포함 재검 (12:0x KST)

판정 유지: **PASS (Important 0)** — 아래 🧠 항목 1건은 미재현이라 Important가 아니며 Jino 판단 거리로 올린다.

### 실행 명령 (최신 6_intl.py, 12:00 수정본)
- `6_intl.py <scratchpad>/rv-out2` → `한글 남은 파일: 0건` · `diff -r -x img -x media public/laohi rv-out2` → **차이 0**
- check.py zh-tw·zh-cn·es 각 0건 · linkcheck 40파일 bad 0 · surface.py 24건(= Nit 1 하위 쪽 «나라 바꾸기» 없음, 변화 없음)
- `mailto:` 남은 파일 0 · Gmail 링크 40곳 모두 `https://mail.google.com/mail/?view=cm&fs=1&to=jino.kim%40ohitech.co.kr` + `target="_blank" rel="noopener"`

### 재현 (window.open 가로채기 — 실제 Gmail·메일 앱 안 엶, 127.0.0.1 밖 요청 전부 차단; `scratchpad/gm.js`)
4개 언어 index에서 `#contact-dist`로 들어가 양식 제출:
- window.open 1회 · target `_blank` · 원래 탭 이동 0 · 완료 문구 표시
- URL 파싱: view=cm · to=jino.kim@ohitech.co.kr · su=`[LaOhi inquiry] <번역 유형 라벨> — Org & Co` · body 줄바꿈·`?&=` 보존(인코딩 정상)
- 필수 칸 비우고 제출 → window.open 0회(reportValidity가 막음)
- 팝업 차단 시 `location.href=gm` 같은 탭 이동 대체 경로 — 코드 읽기로만 확인(미실행)

### 변이 M5 (마지막 표면): site.js의 `window.open(gm,'_blank')…` 호출 제거
- gm.js가 4개 언어 모두 `open# 0`으로 잡음. 이때 완료 문구는 그대로 떠서 «보낸 척» 상태가 된다 — 검사가 없으면 화면만 보고는 못 잡는 변이.

### 지적 추가
- 🧠 **(Jino 판단 거리, 미재현) 중국 본토·비Google 사용자 경로**: Gmail은 중국 본토에서 접속이 막혀 있는 것으로 알려져 있고(📄 일반 지식, 이번에 실측 안 함), Google 계정이 없는 병원·회사 메일 사용자는 로그인 화면을 만난다(🧠 추론, Gmail URL 실제로 안 엶). 선택 목록 China→zh-cn 판의 문의 양식이 이 경로로만 나가므로, 그 사용자에게는 문의 수단이 «주소 글자를 복사» 하나만 남을 수 있다. 완료 문구(«Gmail이 열렸습니다, 전송을 누르세요»)도 그때는 맞지 않는다. 재현 못 했으므로 Important 아님. 처분 제안: Jino 지시(Gmail) 유지 + 완료 문구 옆에 주소 복사/«다른 메일 앱» (mailto) 보조 링크 1개 — Jino 결정.
- Nit 6: `w.opener=null`은 `window.open(…,'_blank')` 뒤라 무해하지만, `'noopener'` 세 번째 인자를 주면 null이 돌아와 대체 경로로 빠지므로 현 방식이 맞다 — 처분 없음(기록만).
