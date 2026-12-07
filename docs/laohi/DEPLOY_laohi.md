# LaOhi B2B 페이지 — /laohi/ 공개 (2026-12-08)

- 원본: 전역 저장소 `sites/laohi/index.html` (+ 참조 파일 9개만 복사: img 8 · media 1). Jino 승인 판(12-07 23:42 «반영해»), 공개 지시 12-07 23:44 «ohitech.co.kr/laohi로 공개해».
- 정적 HTML이라 Next 라우트가 아니라 **nginx가 직접** 내준다(상대경로 `img/`·`media/`가 살도록 끝 슬래시 주소 `/laohi/`로 고정).
- 운영 반영: `public/laohi/` → 서버 `~/ohitech/ohitech-website/.next/standalone/public/laohi/` 복사, nginx `/etc/nginx/sites-enabled/ohitech` 첫 server 블록에 아래 추가.

```nginx
    # LaOhi B2B 정적 페이지 (2026-12-08)
    location = /laohi { return 301 /laohi/$is_args$args; }
    location /laohi/ {
        alias /home/ubuntu/ohitech/ohitech-website/.next/standalone/public/laohi/;
        index index.html;
        expires 1h;
    }
```

- 되돌리기: nginx 백업 `/etc/nginx/ohitech.bak-20261208-laohi`를 되돌려 `sudo nginx -t && sudo systemctl reload nginx`, 폴더 `standalone/public/laohi/` 삭제.
- 다음 전체 빌드 때 `public/laohi/`가 standalone으로 복사되는지 확인(복사 단계가 public 통째면 유지됨).
