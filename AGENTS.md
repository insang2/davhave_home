# DAVHAVE (`davhave.com`) 작업 기억 및 연속 작업 가이드

Cloudflare Workers(`cold-mode-4364`) + D1(`davhave-content`) + R2(`davhave-media`) + Static Assets(`./public`) 기반 운영.
배포: `npx wrangler deploy` (프로덕션 URL: `https://davhave.com`, `https://cold-mode-4364.insang2.workers.dev`).

---

## 1. 포트폴리오 & SEO 백링크 아키텍처 (현재 상태)

### 등록된 라이브 클라이언트 사이트 (DoFollow `rel="noopener"`, `nofollow` 금지)
1. **상속증여센터 (`sangsokbest.com`)** — slug: `sangsokbest`
   - 운영: 세무법인 BHL 강남지점 김인화 대표세무사
   - 기술: Astro SSG, Cloudflare Edge CDN, 366+ 정적 페이지, 상속세·증여세 간이 계산기(`/library/tax-calculator/`), 상속 사례 272선(`/cases/`), 상증세법 조문 검색(`/law/`), `llms.txt` GEO, JSON-LD, 동의 우선(Opt-in) GA4·GTM·Clarity
   - 커버: `public/images/portfolio-sangsokbest.jpg`
   - 내부 페이지 15개 링크 수록
2. **법인세무센터 (`biznbest.com`)** — slug: `biznbest`
   - 운영: 세무법인 BHL 강남지점
   - 기술: Cloudflare Edge SSR(`data-ssr`), 프레임워크리스 ES Modules, 법인세법 예규·판례 원문 DB 9,773건(`/library`), 12대·36개 세부 업종별 가이드(`/industries`), 9대 상황별·13종 서류 가이드(`/guide`), 사업용 계산기 4종(`/tools`), 고객사 전용 업무 포털(`/login`), 샤딩 Sitemap Index(9,869+ URLs)
   - 커버: `public/images/portfolio-biznbest.jpg`
   - 내부 페이지 20개 링크 수록
3. **일공삼택스 (`tax103.com`)** — slug: `tax103`
   - 운영: 권지현 대표세무사 (강남·역삼 개인·법인·창업·외국인 세무)
   - 기술: Cloudflare Edge CDN + Supabase, 1,817+ 페이지(9개 샤딩 Sitemap), 12종 세무 계산기·진단 도구(`/tools/`), 450종 업종별 경비율 DB(`/expense-rate/`), 237개 세부 업종 가이드(`/target/`), 10대 세법 전문(`/tax-law/`), 4개 국어 i18n(`ko/en/ja/zh`), Strict CSP·HSTS
   - 커버: `/media/blog/1785066092622-tax103-cover.jpg`, 내부 페이지 15개 링크 수록
4. **자체 스튜디오 프로젝트 4종 (전용 1200×630 커버·기술 상세·FAQ·내부 링크 완비)**:
   - `daily-positive` (`public/images/portfolio-daily-positive.jpg`), `smart-assistant` (`public/images/portfolio-smart-assistant.jpg`), `community-hub` (`public/images/portfolio-community-hub.jpg`), `learning-path` (`public/images/portfolio-learning-path.jpg`)

### 백링크 노출 지점 (신규 클라이언트 추가 시 반드시 동기화할 7개 파일)
1. `src/lib/projects.js` — 마스터 데이터 (`anchorLabel`, `quickLinks`, `editorialParagraphs`, `highlights`, `techDetails`, `features`, `internalPages`, `faqs`)
2. `src/lib/portfolio-render.js` — `/portfolio` 허브(카드 딥링크 + 하단 디렉토리 + `CollectionPage/ItemList` JSON-LD) 및 `/portfolio/:slug` 상세(문맥형 본문 백링크 + 기술 상세 + 내부 페이지 카드 + FAQ + 형제 교차 링크 + `@graph` JSON-LD)
3. `src/lib/content-links.js` — `/content` 콘텐츠 링크 허브 (`contentHub` 배열)
4. `src/lib/projects-hub-render.js` — `/projects` 허브 카드 및 `ItemList` JSON-LD
5. `src/lib/education-render.js` — **실제 홈(`/`) 렌더러 (`isMainPage: true`)**. 주의: `src/worker.js`에서 `/`는 `public/index.html`이 아니라 `renderEducationHub(counts, { isMainPage: true })`로 렌더링됨! (`public/index.html`도 함께 동기화 유지)
6. `src/lib/render.js` — 전역 Footer `"파트너 사이트"` 컬럼 및 `STUDIO_NAV` (`/content` 포함)
7. `src/lib/sitemap.js` & `src/lib/llms.js` — 동적 `/sitemap.xml` (`lastmod` 갱신, `/content`·`/portfolio/*` `priority: 0.9`) 및 `/llms.txt` 딥링크 반영

### 백링크 SEO 원칙
- 외부 클라이언트 백링크는 반드시 `target="_blank" rel="noopener"` (DoFollow 유지, `nofollow`/`ugc`/`sponsored` 미부착).
- 단순 URL 나열 대신 문맥형 본문(`editorialParagraphs`) + 검색 의도 기반 키워드 앵커 텍스트 사용.
- 신규 SEO 페이지/라우트 추가 시 해시(`/#section`) 대신 전용 경로 생성 및 `sitemap.js` 반영.

---

## 2. 기타 운영 기능 현황 (기억 사항)

- **KCT / DAV 파트너 영역 (`/projects/kct/*`)**:
  - 브랜드 일괄 치환 완료 (`한국건설트레이딩`·`DOWSIL` → `DAvHAvE`, `다우실` → `데브`, `KCT` → `DAV`, `이준환` → `DavE`, 사업자번호/이메일 비공개, 주소 파라과이 아순시온).
  - 접근 차단(HTTP 403): `src/lib/kct-blocked-render.js`에서 `/projects/kct` 및 하위 경로 차단 중.
  - 비밀 우회 접속: ID `islee` / PW `dldlstkd2` (`?u=islee&p=dldlstkd2`, `/projects/kct/unlock`, 403 페이지 자물쇠 3회 클릭 또는 `Alt+L`, 해제 `/projects/kct/lock`).
  - 보안 게이트: `src/lib/kct-security-gate.js` (12초 60fps 클라이언트 프로그레스바 + "보안접속 이동중").
- **국세청 사업자조회 · OPEN DART API**:
  - 모듈: `src/lib/kct-partner/business-lookup.js`
  - 엔드포인트: `/api/lookup/{nts,dart,integrated,validate-biz}` (및 `/api/kct/lookup/*`, `/api/partner/sales/lookup/*`)
  - 실시간 키 미등록 시 사전 인덱스/시뮬레이션 자동 폴백 (`wrangler secret put NTS_API_KEY`, `OPENDART_API_KEY`로 라이브 전환).
- **메일 포워딩 & 문의**: `dev@davhave.com`, `edu@davhave.com`, `contact@davhave.com` (모두 `insang2@gmail.com` 포워딩).
- **블로그 삭제 완료**: `architectural-silicone-sealant-20-products-guide` D1 삭제 완료.

---

## 3. 향후 이어서 진행할 추천 작업 (Next Backlog)

1. **신규 포트폴리오 사이트 추가 / 기존 사례 고도화**: 위 7개 파일 체크리스트 따라 일괄 추가 + `public/images/portfolio-<slug>.jpg` (1200×630) 생성.
2. **블로그·교육 콘텐츠 내 문맥형 백링크 연계**: 세무/웹개발/Astro/Cloudflare Workers 관련 블로그 글 작성 시 `sangsokbest.com`, `biznbest.com`, `tax103.com` 구축 사례를 자연스럽게 인용·링크.
3. **검색엔진 색인 촉진**: Google Search Console / Naver Search Advisor 사이트맵 재제출 및 `src/lib/indexnow.js` 활용한 변경 URL 즉시 Ping.
4. **실시간 공공 API 키 등록**: `NTS_API_KEY`, `OPENDART_API_KEY` 시크릿 등록 시 국세청·DART 라이브 조회 즉시 활성화.
