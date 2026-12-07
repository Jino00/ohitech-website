# 적대 리뷰 1R — laohi-public (PR #30, 커밋 5a5929c) — 2026-12-08 00:4x KST

미완주 아님(INCONCLUSIVE 아님). 판정: PASS (Important 0)

## 확인 1 — public/laohi 참조 경로 완결성
- 명령: `grep -oE '\b(src|href|poster)="[^"]*"' public/laohi/index.html` → 로컬 상대경로는 9개뿐:
  img/kit-laser.jpg, kit-patch-photo.jpg, kit-tstick-photo.jpg, procedure-poster.jpg, step-1~4.png, media/laohi-procedure.mp4
- 전부 public/laohi 안에 존재(빠진 파일 0). CSS `url(`은 SVG `clip-path="url(#…)"` 내부 참조뿐(파일 아님). JS는 파일 경로를 만들지 않음(fetch/new Image/.src= 없음).
- 외부 의존 2: `cdn.jsdelivr.net` Pretendard CSS, pubmed 링크(참고문헌). 공개 시 외부 CDN 의존(Nit).
- 로컬 모의(/laohi/ 아래 사본, python http.server 포트 48765): 페이지 200(281481B), 이미지 8·영상 1 모두 200, 크기 일치.

## 확인 2 — nginx 블록
운영 `/etc/nginx/sites-enabled/ohitech` 첫 server(www.ohitech.co.kr _) 읽음. location은 `/_next/static/`, `/images/`, `/favicon.ico`, `/`(proxy). nginx 1.18.0.
- `location = /laohi` 정확 일치 → 301. `location /laohi/` 접두사가 `/`보다 길어 우선. 기존 경로 가로채기 없음. `/laohiX`는 접두사 불일치라 Next로 감.
- alias 끝 슬래시: location `/laohi/`와 alias 모두 슬래시로 끝남 → 정상. `index index.html;` 정상.
- Next 라우트 충돌: src/app에 laohi 없음, next.config.ts rewrites/redirects에 laohi 없음, src/middleware.ts는 nginx가 먼저 받으므로 무관. 충돌 0.
- 서버 경로: standalone/public 존재(ubuntu 소유, 상위 디렉터리 +x) — 권한 문제 예상 없음. standalone/public/laohi는 아직 없음(배포 전, 정상). 되돌리기 백업 `/etc/nginx/ohitech.bak-20261208-laohi`도 아직 없음(배포 시 만들 것).
- HSTS: 현재 HSTS는 next.config.ts headers(Next 응답)에만 있고 nginx에는 add_header 없음. 정적 location도 같은 상태(/images/ 와 동일). 홈을 한 번 방문한 브라우저는 이미 HSTS 보유. /laohi/ 직접 첫 방문자는 HTTPS 응답에서 HSTS를 못 받음 → Nit.

## 확인 3 — 공개 폴더 혼입
`git show --stat HEAD` 11파일: DEPLOY 문서 1 + public/laohi 10(index.html, img 8, mp4 1). 원본·흐림 전 영상·내부 자료·키 없음. 비밀 패턴 grep(sk-/api key/password/secret/AKIA) 0건. 이미지 EXIF: kit-laser.jpg는 Exif 헤더 있음(direntries=1, 방향 정도), 위치정보 아님. 연락처로 jino.kim@ohitech.co.kr(회사 주소)만 노출 — 의도된 것.

## 확인 4 — 문의 양식
index.html L957: submit → preventDefault → reportValidity → FormData로 body 조립(Type/Name/Clinic/E-mail/Country/Laser/Message) → `window.location.href='mailto:jino.kim@ohitech.co.kr?subject=…&body=…'`(encodeURIComponent 적용) → 완료 문구 표시. 서버 전송 없음, 메일 클라이언트가 열려야 함. 주소 일치.
- 한계(Nit): 메일 앱 없는 PC·웹메일 사용자는 아무 일도 안 일어나는데 "done" 문구는 표시됨. 직접 메일 주소 링크(mailto 2곳)가 보조 경로로 있음.

## 변이 주입 결과
- 재현 스크립트: 스크래치패드 `sim/t.py` (python3 -I).
- 변이 A(마지막 표면 단절: 끝 슬래시 없는 `/laohi`로 열기): 상대경로 `img/step-1.png`가 `http://h/img/step-1.png`로 풀리고 해당 URL → **404**. 즉 사진 전부 깨짐 = 301 `/laohi → /laohi/`가 필수임을 확인. 판정: **변이 사망**(깨짐 검출됨 — 301 블록이 이를 막는 것이 맞음).
- 변이 B(파일 삭제: step-2.png 제거): `/laohi/img/step-2.png` → **404**, index.html은 여전히 참조(1곳) → 화면에서 그림 2 b칸 사진이 뜨지 않음. 판정: **변이 사망**(검출 가능). 원본 워크트리는 건드리지 않음(/tmp 사본에서만).
- 변이 C(정상 대조): 사본 /laohi/ 9개 자원 전부 200 → 기준선 생존.

## 지적
### Important
없음.

### Pre-existing
- P1. `/laohi` 301에 쿼리가 안 따라감: `return 301 /laohi/;` 는 `?lang=ko`·`?nogate`를 버림. 페이지가 `?lang=`을 읽으므로 `/laohi?lang=ko` 공유 링크는 언어 지정 소실. (이번 PR이 만든 새 동작이라 엄밀히는 신규 Nit에 가까움 — 아래 N1.)
- P2. 운영 deploy 정본 절차가 문서화돼 있지 않음(DEPLOY_GUIDE.md는 scp 일반 안내, standalone 재생성 시 public 복사 여부 불명). 빌드로 `.next/standalone`을 다시 만들면 수동 복사한 `standalone/public/laohi/`가 사라질 수 있음. DEPLOY_laohi.md가 이미 "다음 전체 빌드 때 확인" 주의 1줄 있음 → 이월.

### Nit
- N1. `location = /laohi { return 301 /laohi/$is_args$args; }` 로 쿼리 보존 권장.
- N2. `/laohi/존재안함` 은 Next가 아니라 nginx 기본 404(사이트 404 페이지와 모양 다름). `try_files $uri $uri/ =404;` 를 쓰든 현재대로 둬도 무방.
- N3. 정적 location에 보안 헤더(HSTS 등) 없음. 필요하면 `add_header Strict-Transport-Security "max-age=63072000; includeSubDomains" always;` 를 location 안에(add_header 상속 규칙 때문에 location에 직접).
- N4. Pretendard를 cdn.jsdelivr.net에서 로드(외부 의존). 자체 호스팅이 안정적이나 필수 아님.
- N5. 페이지에 robots noindex 없음·의료인 게이트는 클라이언트 JS뿐(검색 노출 가능). 공개 지시가 «공개»이므로 의도 확인용 메모.
- N6. mp4 5.8MB, png 4장 약 4MB: `expires 1h` 정도면 OK. 대용량 시 `mp4;` 블록은 불필요(range 요청은 기본 지원).

## 재현 명령
- `git -C ~/.claude-worktrees/ohitech-website/laohi-public show --stat HEAD`
- `grep -oE '\b(src|href|poster)="[^"]*"' public/laohi/index.html | sort -u`
- `ssh os.ohitech.co.kr cat /etc/nginx/sites-enabled/ohitech`
- `python3 -I /private/tmp/claude-501/s/149885114053/scratchpad/sim/t.py`

판정: PASS
