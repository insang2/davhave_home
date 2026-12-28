export const projects = [
  {
    slug: "sangsokbest",
    clientName: "상속증여센터 — 세무법인 BHL 강남지점",
    siteUrl: "https://sangsokbest.com/",
    anchorLabel: "상속세·증여세 전문 상담 상속증여센터(sangsokbest.com)",
    coverImage: "/images/portfolio-sangsokbest.jpg",
    tagline: "Astro SSG · Edge CDN 기반 상속세·증여세 전문 정보·계산기·법령 검색 플랫폼",
    quickLinks: [
      { title: "상속세·증여세 간이 계산기", url: "https://sangsokbest.com/library/tax-calculator/" },
      { title: "상속 사례 272선 DB", url: "https://sangsokbest.com/cases/" },
      { title: "상증세법 조문 원문 검색", url: "https://sangsokbest.com/law/" },
    ],
    editorialParagraphs: [
      [
        "세무법인 BHL 강남지점 김인화 대표세무사가 운영하는 ",
        { label: "상속세·증여세 전문 플랫폼 상속증여센터", url: "https://sangsokbest.com/" },
        "는 상속개시 직후 1·3·6·9개월 법정 기한 관리부터 ",
        { label: "상속세 일괄·배우자공제 핵심 가이드", url: "https://sangsokbest.com/inheritance-tax/" },
        " 및 ",
        { label: "증여재산공제·10년 합산 증여세 안내", url: "https://sangsokbest.com/gift-tax/" },
        "까지 실무 중심으로 정리한 전문 세무 웹 서비스입니다."
      ],
      [
        "방문자가 상담 전에 예상 세액을 스스로 점검할 수 있도록 현행 5단계 누진세율과 공제 한도를 반영한 ",
        { label: "상속세·증여세 간이 계산기", url: "https://sangsokbest.com/library/tax-calculator/" },
        "를 클라이언트 엔진으로 탑재했으며, 상속포기·한정승인·유류분 등 실전 이슈를 다루는 ",
        { label: "상속 사례 272선 검색 아카이브", url: "https://sangsokbest.com/cases/" },
        "와 국가법령정보센터 기준 ",
        { label: "상속세 및 증여세법 조문 원문·해설", url: "https://sangsokbest.com/law/" },
        "을 긴밀하게 연결했습니다."
      ],
      [
        "또한 사망 후 기한별 할 일과 국세청 팩트체크를 다루는 ",
        { label: "세무사 전문 칼럼(35편+)", url: "https://sangsokbest.com/blog/" },
        " 및 ",
        { label: "상속 준비 체크리스트·신고 서류 자료실", url: "https://sangsokbest.com/library/" },
        "을 통해 검색 유입부터 ",
        { label: "상속·증여 세무 상담 문의", url: "https://sangsokbest.com/contact/" },
        "까지 자연스럽게 전환되는 SEO·GEO 정보 구조를 완성했습니다."
      ],
    ],
    faqs: [
      {
        q: "상속증여센터(sangsokbest.com)는 어떤 기술 스택으로 구축되었나요?",
        a: "Astro 정적 사이트 생성(SSG)과 Cloudflare 글로벌 Edge CDN을 기반으로 366개 이상의 정적 페이지를 사전 렌더링하며, 클라이언트 측 세액 계산 엔진, JSON-LD 구조화 데이터, AI 검색 대응 llms.txt 및 동의 우선(Opt-in) GA4·Clarity 분석을 적용했습니다."
      },
      {
        q: "상속증여센터에서 바로 이용할 수 있는 대표 세무 도구와 자료는 무엇인가요?",
        a: "현행 세율(10~50%)과 일괄·배우자공제를 반영한 상속세·증여세 간이 계산기(/library/tax-calculator/), 상황별 상속 사례 272선 검색(/cases/), 상속세 및 증여세법 조문 원문 검색·해설(/law/), 상속·증여 준비 체크리스트(/library/)를 무료로 이용할 수 있습니다."
      },
      {
        q: "검색엔진(SEO)과 AI 검색(GEO)에 유리하도록 어떤 최적화가 적용되었나요?",
        a: "AccountingService·WebSite(SearchAction)·FAQPage 다중 JSON-LD 스키마, 자동 생성 sitemap-index.xml 및 RSS 피드, 그리고 ChatGPT·Claude·Perplexity가 정확한 세율·공제 기준을 인용할 수 있는 /llms.txt 문서를 구축했습니다."
      },
    ],
    summary:
      "김인화 대표세무사(세무법인 BHL 강남지점)의 상속·증여 특화 세무 플랫폼. " +
      "366개 이상의 정적 최적화 페이지, 상속 사례 272선, 상속세·증여세 간이 계산기, 상속세 및 증여세법 조문 검색, AI 검색(GEO/llms.txt) 대응 아키텍처를 구축했습니다.",
    intro:
      "상속증여센터(sangsokbest.com)는 상속개시 직후 1·3·6·9개월 기한 관리부터 일괄·배우자공제, 사전증여 10년 합산, 세무조사 대응까지 " +
      "복잡한 상속·증여 의사결정을 단계별로 안내하는 전문 플랫폼입니다. " +
      "Astro 정적 사이트 생성(SSG)과 Cloudflare 글로벌 엣지 CDN을 결합해 빠른 응답과 SEO·GEO(AI 검색 최적화)를 함께 고려했으며, " +
      "현행 상속세 및 증여세법·민법 개정 사항을 반영한 간이 계산기와 272선 사례 아카이브, 조문 원문 검색을 단일 플랫폼에 통합했습니다.",
    stack: [
      "Astro SSG",
      "Cloudflare Pages / Edge CDN",
      "Vanilla JS Tax Engine",
      "JSON-LD (Schema.org)",
      "llms.txt (GEO)",
      "Opt-in GA4 · GTM · Clarity",
      "Pretendard Variable",
      "Security Headers (HSTS/CSP)",
      "Kakao Channel API",
    ],
    highlights: [
      { value: "366+", label: "정적 최적화 페이지" },
      { value: "272선", label: "상황별 상속 사례 DB" },
      { value: "35편+", label: "세무사 전문 칼럼" },
      { value: "Opt-in", label: "프라이버시 동의형 분석" },
    ],
    techDetails: [
      {
        category: "Frontend & Architecture",
        title: "Astro SSG + Zero-JS 기본 아키텍처 & Cloudflare Edge CDN",
        description:
          "Astro 기반 정적 사이트 생성(SSG)으로 366개 이상의 콘텐츠 페이지를 빌드 타임에 순수 HTML/CSS(/_astro/* 해시 번들)로 사전 렌더링합니다. 불필요한 클라이언트 하이드레이션 JS를 배제하고 계산기·검색·동의 배너 등 필요한 영역만 경량 스크립트로 로드해 Core Web Vitals(LCP/INP/CLS)를 고려했습니다.",
      },
      {
        category: "Interactive Tax Engine",
        title: "현행 세법(2026) 반영 상속세·증여세 간이 계산기",
        description:
          "상속세 및 증여세법 제26조·제56조의 5단계 누진세율(10%~50%), 일괄공제(5억)·기초/인적공제·배우자상속공제, 관계별 증여재산공제·혼인/출산 공제, 신고세액공제(3%) 로직을 클라이언트 연산 엔진으로 구현해 서버 지연 없이 즉각 예상 세액을 시뮬레이션합니다.",
      },
      {
        category: "Knowledge & Search",
        title: "상속 사례 272선 분류·검색 및 상증세법 조문 아카이브",
        description:
          "상속인 순위·포기·한정승인·유언·유류분·세금 이슈를 272건의 구조화된 사례(/cases/)로 색인하고 쿼리 파라미터(?q=) 기반 실시간 검색을 제공합니다. 국가법령정보센터 기준 상속세 및 증여세법 조문 원문·장별 목차·실무 해설(/law/)을 상호 교차 링크로 연결했습니다.",
      },
      {
        category: "SEO & GEO (AI Search)",
        title: "llms.txt · JSON-LD 다중 스키마 · RSS · Sitemap 자동화",
        description:
          "ChatGPT·Claude·Perplexity 등 AI 검색엔진이 최신 세율·공제·판례 요약을 정확히 인용할 수 있도록 /llms.txt(LLM Context Roadmap)를 제공합니다. AccountingService·WebSite(SearchAction)·FAQPage JSON-LD, 네이버·구글 웹마스터 인증, sitemap-index.xml, rss.xml을 자동 생성합니다.",
      },
      {
        category: "Privacy & Security",
        title: "Consent-First(동의 우선) 분석 & 엔터프라이즈 보안 헤더",
        description:
          "localStorage 기반 사용자 명시적 동의 전까지 GA4, GTM, Microsoft Clarity 스크립트 로딩을 원천 차단하고 ad_storage·ad_user_data를 기본 거부(denied) 처리합니다. HSTS(1년), X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Cloudflare Email Obfuscation 및 전용 관리자 콘솔(/admin/)을 적용했습니다.",
      },
    ],
    features: [
      "현행 세율(10~50%)·일괄/배우자/증여공제 반영 상속세·증여세 간이 계산기",
      "상속인·포기·한정승인·유언·유류분·세금 등 272선 상황별 상속 사례 검색 DB",
      "상속세 및 증여세법 장별 목차·조문 원문 검색 및 세무사 해설 아카이브",
      "사망 후 1·3·6·9개월 기한별 타임라인 가이드 및 35편+ 세무사 전문 칼럼",
      "상속·증여 준비 체크리스트 및 재산별 신고 필요 서류·발급처 자료실",
      "AI 검색 최적화(llms.txt), JSON-LD(AccountingService/SearchAction), RSS·Sitemap 완비",
      "프라이버시 동의 기반 GA4·GTM·Microsoft Clarity 선택 방문 분석",
      "카카오톡 채널·대표전화(1600-8434)·온라인 상담 문의·수수료 안내 및 관리자(/admin/) 연동",
    ],
    internalPages: [
      {
        group: "핵심 세무 허브 & 계산기",
        links: [
          {
            title: "상속세 핵심 가이드 허브",
            url: "https://sangsokbest.com/inheritance-tax/",
            desc: "상속세 계산 구조, 일괄·배우자공제, 신고기한, 상속등기·채무 정리, 가업상속 총정리",
          },
          {
            title: "증여세 핵심 가이드 허브",
            url: "https://sangsokbest.com/gift-tax/",
            desc: "증여세 계산 구조, 관계별 증여재산공제, 10년 합산, 혼인·출산 공제, 가업승계 특례",
          },
          {
            title: "상속세·증여세 간이 계산기",
            url: "https://sangsokbest.com/library/tax-calculator/",
            desc: "배우자·자녀·재산액 입력으로 예상 상속세·증여세를 즉시 시뮬레이션하는 인터랙티브 도구",
          },
          {
            title: "상속공제 구조 안내 (일괄·배우자공제)",
            url: "https://sangsokbest.com/inheritance-tax/exemption/",
            desc: "일괄공제 5억 원과 배우자상속공제 적용 요건 및 절세 핵심 구조 해설",
          },
          {
            title: "상속세 신고기한 및 납부 방법",
            url: "https://sangsokbest.com/inheritance-tax/filing-deadline/",
            desc: "6개월 신고기한, 연부연납·분납 및 기한 초과 시 가산세 기준 정리",
          },
        ],
      },
      {
        group: "법령 · 사례 · 칼럼 아카이브",
        links: [
          {
            title: "상속 사례 272선 검색·분류 DB",
            url: "https://sangsokbest.com/cases/",
            desc: "상속인 순위·상속포기·한정승인·유언·유류분·세금 등 272건의 상황별 사례 검색",
          },
          {
            title: "상속세 및 증여세법 조문 검색·해설",
            url: "https://sangsokbest.com/law/",
            desc: "현행 상증세법 조문 원문 검색, 주제별 분류, 세무사 추천 핵심 조문 및 장별 목차",
          },
          {
            title: "세무사 칼럼 (35편+)",
            url: "https://sangsokbest.com/blog/",
            desc: "상속 타임라인(1·3·6·9개월), 예금 인출 주의사항, 국세청 팩트체크 등 실무 칼럼",
          },
          {
            title: "상속·증여 자료실 & 체크리스트",
            url: "https://sangsokbest.com/library/",
            desc: "상담 전 준비 체크리스트 및 상속·증여세 신고 필요 서류·발급처 안내",
          },
          {
            title: "상속 준비 체크리스트",
            url: "https://sangsokbest.com/library/inheritance-checklist/",
            desc: "세무사 상담 및 신고 전 항목별로 점검해야 할 재산·채무·서류 체크리스트",
          },
        ],
      },
      {
        group: "센터 소개 · 수수료 · 상담 및 기술 엔드포인트",
        links: [
          {
            title: "센터 소개 및 운영 철학",
            url: "https://sangsokbest.com/about/",
            desc: "세무법인 BHL 강남지점 상속증여센터 소개 및 상담 프로세스",
          },
          {
            title: "김인화 대표세무사 프로필",
            url: "https://sangsokbest.com/about/tax-accountant/",
            desc: "대표세무사 약력·전문 분야·저서 소개",
          },
          {
            title: "수수료 안내",
            url: "https://sangsokbest.com/fees/",
            desc: "상속세·증여세 신고 대리 및 절세 컨설팅 보수 기준 안내",
          },
          {
            title: "상속·증여 세무 상담 문의",
            url: "https://sangsokbest.com/contact/",
            desc: "온라인 상담 접수, 카카오톡 채널 및 대표전화(1600-8434) 상담 연결",
          },
          {
            title: "LLM Context Roadmap (llms.txt)",
            url: "https://sangsokbest.com/llms.txt",
            desc: "AI 검색엔진 및 LLM 에이전트를 위한 구조화된 세율·공제·페이지 인덱스",
          },
        ],
      },
    ],
    verifiedNote:
      "위 내용은 sangsokbest.com의 실제 운영 사이트, sitemap-0.xml(366 URLs), llms.txt 및 내부 페이지를 직접 확인해 정리한 기술 사양입니다.",
  },
  {
    slug: "biznbest",
    clientName: "법인세무센터 — 세무법인 BHL 강남지점",
    siteUrl: "https://biznbest.com/",
    anchorLabel: "법인 기장·세무조정 전문 법인세무센터(biznbest.com)",
    coverImage: "/images/portfolio-biznbest.jpg",
    tagline: "Cloudflare Edge SSR · 9,773건 예규·판례 원문 DB · 고객사 전용 업무 포털",
    quickLinks: [
      { title: "법인세법 예규·판례 원문 DB", url: "https://biznbest.com/library" },
      { title: "사업용 세무 계산기 4종", url: "https://biznbest.com/tools" },
      { title: "36개 업종별 법인 세무", url: "https://biznbest.com/industries" },
    ],
    editorialParagraphs: [
      [
        "세무법인 BHL 강남지점이 운영하는 ",
        { label: "법인 기장·세무조정 전문 법인세무센터", url: "https://biznbest.com/" },
        "는 ",
        { label: "법인설립·법인전환·월 기장·세무조정 5대 핵심 서비스", url: "https://biznbest.com/services" },
        "를 중심으로 기업의 설립부터 결산·투자유치·세무소명까지 전 주기 세무 이슈를 지원하는 B2B 플랫폼입니다."
      ],
      [
        "Cloudflare Edge SSR과 프레임워크리스 ES Module 기반으로 약 1만 건 규모의 ",
        { label: "법인세법 예규·판례 및 중소기업 세제지원 원문 자료실(9,773건+)", url: "https://biznbest.com/library" },
        "을 서빙하며, 창업감면·간이/일반과세·소득세·업무용 승용차 한도를 즉시 산출하는 ",
        { label: "사업용 세무 계산기 4종", url: "https://biznbest.com/tools" },
        "을 제공합니다."
      ],
      [
        "IT·SW·제조·건설·유통·의료 등 ",
        { label: "12대·36개 세부 업종별 법인 세무 가이드", url: "https://biznbest.com/industries" },
        "와 ",
        { label: "9대 경영 상황별·13종 재무서류 안내", url: "https://biznbest.com/guide" },
        ", 투명한 ",
        { label: "요금·보수 산정 기준", url: "https://biznbest.com/pricing" },
        "을 체계화했고, 기장 고객사가 진행현황과 세무자료를 안전하게 주고받을 수 있는 ",
        { label: "고객사 전용 업무 포털", url: "https://biznbest.com/login" },
        "까지 단일 도메인에 통합했습니다."
      ],
    ],
    faqs: [
      {
        q: "법인세무센터(biznbest.com)의 아키텍처와 성능 특징은 무엇인가요?",
        a: "Cloudflare Edge SSR(data-ssr)과 순수 ES Module(/assets/js/common.js, site.js), 계층형 CSS를 채택해 프레임워크 번들 오버헤드 없이 빠른 로딩을 구현했으며, 9,869개 이상의 URL을 4개 샤딩 Sitemap Index로 분할해 검색엔진 색인 효율을 높였습니다."
      },
      {
        q: "법인세무센터에서 제공하는 주요 계산기와 자료실은 무엇인가요?",
        a: "법인세법 예규·판례 및 중소기업 세제·세정지원 원문 9,773건 이상을 수록한 원문 자료실(/library), 12대·36개 세부 업종별 세무 가이드(/industries), 그리고 창업감면·간이/일반과세 비교·소득세·업무용 승용차 비용처리 4종 사업용 세무 계산기(/tools)를 제공합니다."
      },
      {
        q: "고객사 전용 업무 포털에는 어떤 보안 설계가 적용되었나요?",
        a: "same-origin 세션 인증과 X-Requested-With: fetch 커스텀 헤더 기반 CSRF 방어, 구조화된 API 에러 계층, X-Frame-Options: SAMEORIGIN 및 Permissions-Policy 보안 헤더를 적용해 기장 고객사의 세무자료 송수신을 안전하게 보호합니다."
      },
    ],
    summary:
      "세무법인 BHL 강남지점의 법인 설립·법인전환·월 기장·결산·세무조정 전문 플랫폼. " +
      "Edge SSR 기반 9,773건의 법인세법 예규·판례·세제지원 원문 자료실, 12대·36개 세부 업종별 맞춤 세무 안내, 사업용 계산기 4종, 고객사 전용 업무 포털을 통합 구축했습니다.",
    intro:
      "법인세무센터(biznbest.com)는 법인 설립 준비부터 개인사업자 법인전환, 세무대리인 변경, 월 기장·결산 및 법인세 세무조정까지 " +
      "기업 성장 전 주기의 세무 이슈를 다루는 엔터프라이즈 B2B 세무 플랫폼입니다. " +
      "무거운 SPA 프레임워크 대신 Cloudflare Edge SSR과 순수 ES Module 아키텍처를 채택해 빠른 로딩을 확보했으며, " +
      "약 1만 건에 육박하는 법인세법 예규·판례 및 중소기업 세제지원 원문 DB와 기장 고객사 전용 업무 포털(진행현황 확인·세무자료 송수신)을 일체화했습니다.",
    stack: [
      "Cloudflare Workers / Edge SSR",
      "Vanilla ES Modules",
      "Modular CSS Architecture",
      "9,773+ Legal Archive DB",
      "Client Portal Auth & File Sync",
      "CSRF Guarded JSON API",
      "Multi-Shard Sitemap Index",
      "4 Business Tax Calculators",
      "Security Headers (Permissions-Policy)",
    ],
    highlights: [
      { value: "9,773+", label: "예규·판례·세제지원 원문" },
      { value: "12대·36개", label: "세부 업종별 맞춤 가이드" },
      { value: "4종", label: "사업용 세무 계산기" },
      { value: "13종", label: "재무·세무 서류 가이드" },
    ],
    techDetails: [
      {
        category: "Edge SSR & Modular JS",
        title: "Cloudflare Edge SSR + 프레임워크리스 ES Module 아키텍처",
        description:
          "서버 사이드 렌더링(data-ssr)과 Cloudflare Edge 캐싱(cf-cache-status: HIT)으로 대규모 콘텐츠 페이지를 즉각 서빙합니다. 클라이언트 코드는 순수 ES Module(/assets/js/common.js, /assets/js/site.js)과 계층형 CSS(base.css · site.css · site-guide.css)로 분리해 필요한 영역만 선택 import하도록 경량화했습니다.",
      },
      {
        category: "Large-Scale Tax Archive",
        title: "9,773건 법인세법 예규·판례 & 중소기업 세제지원 원문 DB",
        description:
          "법인세법 주요 조문, 예규·판례 원문과 중소기업 세제·세정지원 제도를 9,773건 규모의 데이터베이스(/library)로 구축했습니다. 대용량 색인을 위해 sitemap-pages.xml(96건), sitemap-library-1.xml(5,000건), sitemap-library-2.xml(4,773건)으로 샤딩된 Sitemap Index 구조를 적용해 검색엔진 크롤링 효율을 높였습니다.",
      },
      {
        category: "Client Portal & API Security",
        title: "고객사 전용 업무 포털 & CSRF 방어 API 계층",
        description:
          "기장 고객사가 로그인(/login) 후 세무 진행현황 확인과 세무자료 송수신을 처리할 수 있는 전용 포털을 제공합니다. 공용 fetch 래퍼(api())에서 same-origin 쿠키 인증, X-Requested-With: fetch 커스텀 헤더 검증, 구조화된 ApiError(status/code/fields) 처리를 표준화하고 X-Frame-Options: SAMEORIGIN·Permissions-Policy 보안 헤더를 적용했습니다.",
      },
      {
        category: "Industry & Situation IA",
        title: "12대·36개 업종별 특화 페이지 + 9대 상황별·13종 서류 가이드",
        description:
          "IT/SW·제조·건설·유통·물류·외식·금융·부동산·전문서비스·교육/의료 등 12대 업종(36개 세부 업종)별 맞춤 세무 페이지를 구조화했습니다. 또한 설립·법인전환·세무대리인 변경·대출/보증·정부지원·투자유치·결산·채용·세무소명 등 9가지 경영 상황과 재무상태표·손익계산서·주식등변동상황명세서 등 13종 핵심 서류 가이드를 체계화했습니다.",
      },
      {
        category: "Interactive Business Tools",
        title: "실무 의사결정용 사업용 세무 계산기 4종",
        description:
          "창업중소기업 세액감면 계산기(/tools/startup), 간이과세자 vs 일반과세자 비교 계산기(/tools/vat), 소득세 예상세액 계산기(/tools/income), 업무용 승용차 비용처리 한도 계산기(/tools/car)를 별도 랜딩과 인터랙티브 UI로 구현해 리드 전환율을 높였습니다.",
      },
    ],
    features: [
      "9,773건 규모의 법인세법 예규·판례 및 중소기업 세제·세정지원 원문 자료실(/library)",
      "기장 고객사 전용 로그인 포털 — 세무 진행현황 조회 및 세무자료 송수신(/login)",
      "법인설립·법인전환·법인 기장/결산·세무조정/법인세 신고·세무 컨설팅 5대 핵심 서비스",
      "12대 업종 · 36개 세부 업종별 맞춤형 법인 세무 가이드(/industries)",
      "경영 9대 상황별 대응 가이드(/guide) 및 재무·세무 핵심 서류 13종 해설(/guide/documents)",
      "창업감면·간이/일반과세·소득세·업무용 승용차 4종 사업용 세무 계산기(/tools)",
      "투명한 요금·보수 산정 기준(/pricing) 및 5단계 세무 수임 절차(/process) 안내",
      "샤딩 Sitemap Index(9,869+ URLs), RSS 피드, 카카오톡 채널·전화·이메일 상담 연동",
    ],
    internalPages: [
      {
        group: "법인 세무 핵심 서비스 & 업무 포털",
        links: [
          {
            title: "법인 세무 서비스 전체 안내",
            url: "https://biznbest.com/services",
            desc: "법인설립·법인전환·기장/결산·세무조정·컨설팅 5대 서비스 개요",
          },
          {
            title: "법인 기장·결산 서비스",
            url: "https://biznbest.com/services/bookkeeping",
            desc: "월별 기장, 정기 보고, 재무제표 결산 관리 프로세스 안내",
          },
          {
            title: "세무조정·법인세 신고",
            url: "https://biznbest.com/services/tax-adjustment",
            desc: "법인세 결산·세무조정 및 세액공제·감면 검토 안내",
          },
          {
            title: "법인설립 & 개인사업자 법인전환",
            url: "https://biznbest.com/services/conversion",
            desc: "개인사업자 법인전환 요건·절세 효과 및 법인설립 연계 절차",
          },
          {
            title: "고객사 전용 업무 포털 로그인",
            url: "https://biznbest.com/login",
            desc: "기장 고객사 전용 세무 진행현황 확인 및 세무자료 송수신 포털",
          },
        ],
      },
      {
        group: "사업용 세무 계산기 4종",
        links: [
          {
            title: "사업용 계산기 허브",
            url: "https://biznbest.com/tools",
            desc: "법인·개인사업자 의사결정을 위한 4종 세무 계산기 모음",
          },
          {
            title: "창업감면 계산기",
            url: "https://biznbest.com/tools/startup",
            desc: "청년·수도권 과밀억제권역 여부에 따른 창업중소기업 세액감면 시뮬레이션",
          },
          {
            title: "간이·일반과세 비교 계산기",
            url: "https://biznbest.com/tools/vat",
            desc: "매출·매입 구조에 따른 간이과세와 일반과세 부가가치세 부담 비교",
          },
          {
            title: "소득세 예상세액 계산기",
            url: "https://biznbest.com/tools/income",
            desc: "과세표준 구간별 예상 종합소득세 및 실효세율 산출",
          },
          {
            title: "업무용 승용차 비용처리 계산기",
            url: "https://biznbest.com/tools/car",
            desc: "법인 차량 감가상각비·운행기록부 기준 손금인정 한도 계산",
          },
        ],
      },
      {
        group: "원문 자료실 · 업종별 · 상황별·서류 가이드",
        links: [
          {
            title: "원문 자료실 (법인세법 예규·판례 9,773건+)",
            url: "https://biznbest.com/library",
            desc: "법인세법 주요 조문, 예규·판례 원문 및 중소기업 세제·세정지원 제도 아카이브",
          },
          {
            title: "업종별 법인 세무 안내 (12대 · 36개 세부 업종)",
            url: "https://biznbest.com/industries",
            desc: "IT/SW·제조·건설·유통·물류·외식·부동산·의료 등 업종별 세무 특화 가이드",
          },
          {
            title: "IT·소프트웨어 개발업 법인 세무",
            url: "https://biznbest.com/industries/it-software",
            desc: "R&D 세액공제, 인건비·외주비 처리 등 IT·SW 법인 특화 세무 안내",
          },
          {
            title: "경영 상황별 세무 가이드 (9대 상황)",
            url: "https://biznbest.com/guide",
            desc: "설립·전환·대리인 변경·대출심사·정부지원·투자유치·결산·채용·세무소명 대응",
          },
          {
            title: "필수 재무·세무 서류 가이드 (13종)",
            url: "https://biznbest.com/guide/documents",
            desc: "재무상태표·손익계산서·법인세 세무조정계산서·주식변동명세서 등 13종 해설",
          },
        ],
      },
      {
        group: "요금 · 절차 · FAQ · 상담 문의",
        links: [
          {
            title: "요금·보수 산정 기준 안내",
            url: "https://biznbest.com/pricing",
            desc: "업무 유형별 보수 구성 및 기장·조정 견적 산정 기준",
          },
          {
            title: "세무 수임 절차 (5단계)",
            url: "https://biznbest.com/process",
            desc: "상담 접수 → 기초자료 확인 → 견적·계약 → 기장 착수 → 정기 보고 절차",
          },
          {
            title: "자주 묻는 질문 (FAQ)",
            url: "https://biznbest.com/faq",
            desc: "법인 기장·법인전환·세무대리인 변경 관련 핵심 Q&A",
          },
          {
            title: "센터 소개 & 오시는 길 (역삼역 5번 출구)",
            url: "https://biznbest.com/about",
            desc: "세무법인 BHL 강남지점 법인세무센터 소개 및 위치 안내",
          },
          {
            title: "법인 세무 상담 문의",
            url: "https://biznbest.com/contact",
            desc: "온라인 견적·상담 접수 및 카카오톡 채널·전화(02-523-8434) 문의",
          },
        ],
      },
    ],
    verifiedNote:
      "위 내용은 biznbest.com의 실제 운영 사이트, 분할 Sitemap Index(9,869+ URLs), ES Module 코드 및 내부 페이지를 직접 확인해 정리한 기술 사양입니다.",
  },
  {
    slug: "tax103",
    clientName: "일공삼택스 — 권지현 세무사",
    siteUrl: "https://tax103.com/",
    anchorLabel: "강남·역삼 개인·법인·창업 세무 전문 일공삼택스(tax103.com)",
    coverImage: "/media/blog/1785066092622-tax103-cover.jpg",
    tagline: "Cloudflare Edge CDN · Supabase · 1,817+ SEO 페이지 · 4개 국어 i18n 세무 플랫폼",
    quickLinks: [
      { title: "세무 계산기·진단 허브", url: "https://tax103.com/tools/" },
      { title: "업종별 경비율 450종 DB", url: "https://tax103.com/expense-rate/" },
      { title: "10대 세법 전문 아카이브", url: "https://tax103.com/tax-law/" },
    ],
    highlights: [
      { value: "1,817+", label: "9개 샤딩 Sitemap URL" },
      { value: "12종", label: "세무 계산기·진단 도구" },
      { value: "450종", label: "업종별 경비율 DB" },
      { value: "4개 국어", label: "한·영·일·중 i18n 지원" },
    ],
    editorialParagraphs: [
      [
        "서울 강남구 테헤란로(역삼역 인근)에서 권지현 대표세무사가 운영하는 ",
        { label: "강남·역삼 개인·법인·창업 세무 전문 일공삼택스", url: "https://tax103.com/" },
        "는 초기 창업자, IT·스타트업, 자영업자, 1인 법인 및 외국인 납세자까지 아우르는 대규모 세무 지식·상담 플랫폼입니다."
      ],
      [
        "단순 사무소 소개를 넘어 ",
        { label: "세금·청년창업감면·부가세·증여·상속·양도세 계산기 허브(12종)", url: "https://tax103.com/tools/" },
        "와 ",
        { label: "업종별 단순·기준경비율 450종 조회 DB", url: "https://tax103.com/expense-rate/" },
        ", 237개 세부 업종을 커버하는 ",
        { label: "고객 유형·업종별 세무 가이드", url: "https://tax103.com/target/" },
        ", 그리고 10대 핵심 세법 전문을 수록한 ",
        { label: "세법 조문 원문 아카이브", url: "https://tax103.com/tax-law/" },
        "를 통합 구축했습니다."
      ],
      [
        "Cloudflare Edge CDN과 Supabase 백엔드 기반으로 456편의 세무 칼럼과 207건의 FAQ, 한국어·영어(",
        { label: "English Tax Guide", url: "https://tax103.com/en" },
        ")·일본어·중국어 4개 국어(390+ 다국어 페이지)를 서빙하며, 온라인 ",
        { label: "초회 무료 상담 예약", url: "https://tax103.com/reservation" },
        "과 카카오톡 실시간 상담으로 즉각 전환되도록 설계했습니다."
      ],
    ],
    techDetails: [
      {
        category: "Edge CDN & Backend",
        title: "Cloudflare Edge Caching + Supabase API + 엔터프라이즈 보안 헤더",
        description:
          "Cloudflare 글로벌 Edge CDN(cf-cache-status: HIT)으로 1,817개 이상의 세무 콘텐츠를 서빙하고, 동적 상담·예약 데이터는 Supabase 백엔드와 연동했습니다. Strict HSTS(includeSubDomains), Content-Security-Policy, X-Frame-Options: DENY, Permissions-Policy, FontAwesome 서브셋 CSS 경량화를 적용했습니다.",
      },
      {
        category: "Interactive Tax Tools (12종)",
        title: "세목별 계산기 · 업종 진단 · 경비인정 검색 · 외국인 세무 판정기",
        description:
          "종합소득세·부가세·청년창업감면·증여세·상속세·양도소득세 6종 계산기와 업종별 세무 진단, 필요경비 인정 검색, 프리랜서 vs 사업자 비교, 신고기한 D-Day 캘린더, 외국인 거주자·19% 단일세율 판정기까지 총 12종 실무 도구를 구현했습니다.",
      },
      {
        category: "Programmatic SEO & Sharded Sitemaps",
        title: "9개 샤딩 Sitemap Index · 450종 업종별 경비율 · 237개 타겟 랜딩",
        description:
          "core(76)·blog(456)·faq(207)·target(237)·expense-rate(450)·i18n(en/ja/zh 390) 등 총 9개 Sitemap으로 세분화해 크롤링 예산을 최적화했습니다. 음식점·카페·소매·IT/개발자·스타트업·이커머스 등 237개 세부 업종별 맞춤형 랜딩과 450개 업종코드별 경비율 DB를 체계화했습니다.",
      },
      {
        category: "Global i18n (4 Languages)",
        title: "한국어·영어·일본어·중국어 4개 국어 다국어 아키텍처",
        description:
          "국내 거주 외국인 근로자·프리랜서·외국인 투자 법인을 위해 영어(134p)·일본어(128p)·중국어(128p) 전용 라우트와 외국인 거주자 판정·단일세율 계산 도구를 제공해 글로벌 검색 유입까지 확보했습니다.",
      },
    ],
    summary:
      "강남·역삼 권지현 세무사의 개인·법인·창업·외국인 세무 전문 플랫폼. " +
      "1,817+ SEO 페이지, 12종 세무 계산기·진단 도구, 450종 업종별 경비율 DB, 10대 세법 전문 및 4개 국어 i18n을 구축했습니다.",
    intro:
      "일공삼택스(tax103.com)는 개인사업자·법인·IT 스타트업·창업 세무를 전문으로 하는 권지현 대표세무사의 플랫폼입니다. " +
      "\"연락 안 되는 세무사\"의 불편을 해소하기 위해 초회 무료 온라인 상담 예약과 카카오톡 실시간 채널을 전면에 배치하고, " +
      "12종의 세무 계산기·진단 도구와 450종 업종별 경비율 DB, 4개 국어 다국어 안내를 단일 플랫폼에 통합했습니다.",
    stack: [
      "Cloudflare Edge CDN",
      "Supabase Backend",
      "4개 국어 i18n (KO/EN/JA/ZH)",
      "12 Tax Calculators & Tools",
      "9-Shard Sitemap SEO",
      "CSP · HSTS Security",
      "Pretendard & FA Subset",
      "Kakao Channel & Booking",
    ],
    features: [
      "종소세·부가세·청년창업감면·증여·상속·양도세 등 12종 세무 계산기·진단 도구(/tools/)",
      "450개 업종코드별 단순·기준경비율 조회 데이터베이스(/expense-rate/)",
      "음식점·카페·소매·IT/개발자·스타트업 등 237개 고객 유형·세부 업종별 맞춤 가이드(/target/)",
      "부가세법·소득세법·법인세법·국세기본법·상증세법·조특법 등 10대 세법 전문 아카이브(/tax-law/)",
      "한국어·영어(/en)·일본어(/ja)·중국어(/zh) 4개 국어 다국어 페이지(390+) 및 외국인 세무 판정기",
      "456편 세무 블로그 칼럼, 207건 FAQ, 실제 절세 사례(/cases) 및 기장·신고 보수 안내(/services/pricing)",
      "초회 무료 온라인 상담 예약(/reservation), 카카오톡 실시간 상담, 네이버 블로그 연동",
    ],
    internalPages: [
      {
        group: "세무 계산기 & 진단 도구 (12종)",
        links: [
          { title: "세무 계산기·도구 전체 허브", url: "https://tax103.com/tools/", desc: "세목별 계산기·업종 진단·경비 판정 등 12종 실무 도구 모음" },
          { title: "종합소득세·부가세 세금 계산기", url: "https://tax103.com/tools/calculator", desc: "항목별 입력으로 종합소득세·부가세 예상 세액을 즉시 산출" },
          { title: "청년 창업중소기업 세액감면 계산기", url: "https://tax103.com/tools/youth-startup-calculator", desc: "창업 지역·연령·업종에 따른 50~100% 창업감면 혜택 계산" },
          { title: "업종별 세무 진단", url: "https://tax103.com/tools/diagnosis", desc: "업종 입력 기반 절세 포인트 및 필수 신고 항목 진단" },
          { title: "경비 인정 여부 검색", url: "https://tax103.com/tools/expense-check", desc: "항목별 지출의 세무상 필요경비 인정 여부 조회" },
          { title: "프리랜서 vs 사업자등록 비교", url: "https://tax103.com/tools/freelancer-vs-business", desc: "3.3% 원천징수 프리랜서와 사업자등록 세 부담 비교" },
        ],
      },
      {
        group: "경비율 DB · 업종별 · 세법 원문 아카이브",
        links: [
          { title: "업종별 단순·기준경비율 450종 DB", url: "https://tax103.com/expense-rate/", desc: "업종코드별 귀속연도 단순경비율·기준경비율 실시간 조회" },
          { title: "고객 유형·세부 업종별 세무 (237개)", url: "https://tax103.com/target/", desc: "자영업·음식점·카페·소매·IT 개발자·스타트업 맞춤 절세 안내" },
          { title: "10대 세법 전문 아카이브", url: "https://tax103.com/tax-law/", desc: "부가세법·소득세법·법인세법·상증세법·조특법 전문 및 조문 검색" },
          { title: "세무 블로그 (456편+) & FAQ (207건+)", url: "https://tax103.com/blog", desc: "개정 세법·절세 전략 실무 아티클 및 자주 묻는 질문" },
        ],
      },
      {
        group: "세무 서비스 · 다국어 · 상담 예약",
        links: [
          { title: "개인·법인 기장 및 세무 서비스", url: "https://tax103.com/services/", desc: "개인·법인 기장, 신규 창업 기장, 종소세 신고대행 및 컨설팅" },
          { title: "세무 기장·신고 수수료 안내", url: "https://tax103.com/services/pricing", desc: "개인·법인 규모별 투명한 세무 보수 기준" },
          { title: "English Tax Service Guide (i18n)", url: "https://tax103.com/en", desc: "외국인 근로자·사업자를 위한 영문 세무 안내 및 거주자·단일세율 판정" },
          { title: "권지현 대표세무사 소개", url: "https://tax103.com/about", desc: "테헤란로 일공삼택스 사무소 소개 및 대표세무사 약력" },
          { title: "온라인 초회 무료 상담 예약", url: "https://tax103.com/reservation", desc: "비대면 일정 예약 및 카카오톡 실시간 상담 연결" },
        ],
      },
    ],
    faqs: [
      {
        q: "일공삼택스(tax103.com)의 규모와 핵심 기술 스택은 무엇인가요?",
        a: "Cloudflare Edge CDN과 Supabase 백엔드 기반으로 1,817개 이상의 페이지(9개 샤딩 Sitemap)를 서빙하며, 12종 세무 계산기·진단 도구, 450종 업종별 경비율 DB, 10대 세법 전문, 4개 국어(한·영·일·중) 다국어 아키텍처를 구현했습니다."
      },
      {
        q: "일공삼택스에서 바로 사용할 수 있는 대표 세무 도구는 무엇인가요?",
        a: "종합소득세·부가세·청년창업감면·증여세·상속세·양도세 계산기와 업종별 세무 진단, 경비 인정 검색, 프리랜서 vs 사업자 비교, 외국인 거주자·단일세율 판정기 등 총 12종의 무료 세무 도구를 제공합니다."
      },
      {
        q: "검색엔진 최적화(SEO)와 보안은 어떻게 설계되었나요?",
        a: "업종별 경비율(450)·세부 업종 타겟(237)·블로그(456)·FAQ(207)·다국어(390)별로 9개 Sitemap을 샤딩해 크롤링 효율을 고려했고, Strict HSTS·CSP·Permissions-Policy·X-Frame-Options: DENY 보안 헤더를 전면 적용했습니다."
      },
    ],
    verifiedNote:
      "위 내용은 tax103.com의 실제 운영 사이트, 9개 분할 Sitemap(1,817+ URLs), 응답 헤더 및 내부 도구를 직접 확인해 정리한 기술 사양입니다.",
  },
  {
    slug: "daily-positive",
    clientName: "Daily Positive — AI 멘탈 웰빙 앱",
    siteUrl: "https://davhave.com/portfolio/daily-positive",
    anchorLabel: "Daily Positive — Flutter & Claude API 멘탈 웰빙 앱 개발 문의",
    coverImage: "/images/portfolio-daily-positive.jpg",
    tagline: "Flutter 60fps · Claude API 개인화 메시지 · Local-First SQLite 멘탈 루틴 앱",
    highlights: [
      { value: "60fps", label: "Flutter 크로스플랫폼 UI" },
      { value: "Claude API", label: "개인화 마인드셋 엔진" },
      { value: "SQLite", label: "오프라인 퍼스트" },
      { value: "iOS·AOS", label: "단일 코드베이스 동시 빌드" },
    ],
    editorialParagraphs: [
      [
        "Daily Positive는 DAVHAVE가 ",
        { label: "크로스플랫폼 모바일 앱 개발(Flutter)", url: "https://davhave.com/services/mobile-app" },
        " 역량과 ",
        { label: "AI 프로그래밍·LLM 에이전트 기술", url: "https://davhave.com/services/ai-programming" },
        "을 결합해 설계한 개인화 멘탈 웰빙 모바일 애플리케이션입니다."
      ],
      [
        "사용자의 기분 기록, 수면·업무 루틴, 과거 긍정 피드백 이력을 로컬 SQLite에 프라이버시 우선으로 저장하고, ",
        { label: "Claude API 기반 프롬프트 파이프라인", url: "https://davhave.com/stack/claude-api" },
        "을 통해 매일 아침·저녁 상황에 맞춘 1:1 긍정 메시지와 5분 멘탈 루틴 체크리스트를 생성합니다."
      ],
    ],
    techDetails: [
      {
        category: "Cross-Platform Mobile",
        title: "Flutter & Dart 기반 60fps 네이티브 퍼포먼스 UI",
        description:
          "단일 Dart 코드베이스로 iOS와 Android를 동시 지원하며, 커스텀 마이크로 인터랙션·호흡 가이드 타이머·다크/라이트 적응형 테마를 부드럽게 렌더링하도록 위젯 트리를 최적화했습니다.",
      },
      {
        category: "AI Personalization Engine",
        title: "Claude API 컨텍스트 기반 1:1 긍정 메시지·피드백 생성",
        description:
          "최근 7일 감정 태그와 루틴 달성률을 경량 JSON 컨텍스트로 압축해 Claude API에 전달합니다. 뻔한 명언 반복을 방지하기 위해 톤앤매너 제어·중복 필터링·안전 가드레일을 프롬프트 레이어에 내장했습니다.",
      },
      {
        category: "Offline-First Privacy",
        title: "SQLite 로컬 퍼스트 저장소 & 민감 감정 데이터 온디바이스 보호",
        description:
          "민감한 감정 일기와 습관 로그는 기본적으로 기기 내부 SQLite DB에 저장되어 비행기 모드나 오프라인 환경에서도 즉각 동작하며, 네트워크 복구 시에만 선택적 백업·동기화를 수행합니다.",
      },
      {
        category: "Retention & Notification",
        title: "사용자 생활 패턴 맞춤 로컬 푸시 스케줄러",
        description:
          "기상·출근·취침 시간대에 맞춰 알림 피로도를 최소화하는 스마트 로컬 푸시 알림과 주간 감정 트렌드 시각화 리포트를 제공합니다.",
      },
    ],
    summary:
      "매일 사용자의 감정 패턴에 맞춘 긍정 메시지와 멘탈 루틴을 제안하는 Flutter + Claude API 기반 오프라인 퍼스트 라이프스타일 모바일 앱.",
    intro:
      "Daily Positive는 사용자 개개인의 심리 상태와 일상 패턴에 맞춰 맞춤 긍정 루틴과 마인드셋 피드를 제공하는 크로스플랫폼 모바일 앱입니다.",
    stack: ["Flutter", "Dart", "Claude API", "SQLite (Offline-First)", "Local Push Scheduler", "Prompt Guardrails"],
    features: [
      "Claude API 기반 사용자 감정·루틴 맞춤형 긍정 메시지 생성 엔진",
      "아침·저녁 5분 멘탈 루틴 및 일일 습관 체크리스트",
      "감정 태그 일기 및 주간·월간 심리 변화 시각화 리포트",
      "SQLite 로컬 퍼스트 아키텍처 — 오프라인 동작 및 동기화",
      "생활 시간대 맞춤 스마트 로컬 알림 및 저피로 리마인더",
      "민감한 개인 일기 데이터의 온디바이스 우선 저장 및 프라이버시 보호",
    ],
    internalPages: [
      {
        group: "관련 DAVHAVE 기술 스택 & 개발 서비스",
        links: [
          { title: "모바일 앱 개발 서비스 안내", url: "https://davhave.com/services/mobile-app", desc: "Flutter·React Native 기반 iOS/Android 크로스플랫폼 앱 설계 및 구축" },
          { title: "AI 프로그래밍 & LLM 솔루션", url: "https://davhave.com/services/ai-programming", desc: "Claude·Gemini API 기반 맞춤형 AI 기능 및 프롬프트 파이프라인 구축" },
          { title: "Flutter 기술 스택 상세", url: "https://davhave.com/stack/flutter", desc: "DAVHAVE가 Flutter로 60fps 네이티브급 UI를 구현하는 아키텍처 기준" },
          { title: "DAVHAVE 전체 프로젝트 허브", url: "https://davhave.com/projects", desc: "모바일 앱·웹 플랫폼·B2B 솔루션 통합 쇼케이스" },
        ],
      },
    ],
    faqs: [
      {
        q: "Daily Positive는 오프라인 상태에서도 정상 동작하나요?",
        a: "네. SQLite 기반 Local-First 아키텍처로 설계되어 감정 기록, 루틴 체크, 사전 캐싱된 긍정 피드 모두 인터넷 없이 즉시 동작하며 온라인 복구 시 자동 동기화됩니다."
      },
      {
        q: "AI 메시지가 매번 비슷한 문장으로 반복되지 않나요?",
        a: "최근 7일의 감정 로그, 요일 패턴, 최근 노출 이력을 컨텍스트로 조합해 Claude API 프롬프트에서 중복 주제와 상투적 표현을 필터링하도록 구현했습니다."
      },
      {
        q: "유사한 Flutter + AI 모바일 앱 MVP 구축 기간은 어느 정도인가요?",
        a: "일정은 기능 범위(온보딩·AI 피드·로컬 DB·푸시 알림 등)와 스토어 심사에 따라 달라지므로 요구사항 확인 후 안내합니다."
      },
    ],
    verifiedNote: "DAVHAVE 모바일·AI 스튜디오에서 Flutter + Claude API 아키텍처로 설계·구축한 멘탈 웰빙 앱 프로젝트입니다.",
  },
  {
    slug: "smart-assistant",
    clientName: "Smart Assistant — AI 워크플로우 솔루션",
    siteUrl: "https://davhave.com/portfolio/smart-assistant",
    anchorLabel: "Smart Assistant — Claude API·FastAPI AI 업무 자동화 솔루션 개발 문의",
    coverImage: "/images/portfolio-smart-assistant.jpg",
    tagline: "Claude Tool-Use 에이전트 · Python FastAPI · React Native 일정·업무 자동화 비서",
    highlights: [
      { value: "Tool-Use", label: "LLM 함수 호출 에이전트" },
      { value: "FastAPI", label: "비동기 파이프라인 서버" },
      { value: "Multi-OS", label: "React Native + 웹 동시지원" },
      { value: "Auto-Sync", label: "일정·이메일 핵심 요약" },
    ],
    editorialParagraphs: [
      [
        "Smart Assistant는 반복적인 일정 조율, 긴 이메일·회의록 정리, 우선순위 재배치 업무를 자동화하기 위해 설계한 ",
        { label: "에이전틱 AI 워크플로우 솔루션", url: "https://davhave.com/services/ai-programming" },
        "입니다."
      ],
      [
        "Python ",
        { label: "FastAPI 비동기 백엔드", url: "https://davhave.com/stack/python" },
        " 위에 Claude API Tool-Use(Function Calling) 오케스트레이션 계층을 구축하고, ",
        { label: "React Native 모바일 클라이언트", url: "https://davhave.com/services/mobile-app" },
        "와 웹 대시보드를 단일 API로 연결해 자연어 한 줄로 일정 등록·요약·알림 워크플로우를 실행합니다."
      ],
    ],
    techDetails: [
      {
        category: "Agentic LLM Orchestration",
        title: "Claude API Tool-Use 기반 자연어 일정·태스크 자동 실행",
        description:
          "\"다음 주 화요일 오후 3시 김 대표님 미팅 잡고 회의 안건 요약해 줘\" 같은 복합 자연어 입력을 의도 파싱 → 캘린더 충돌 검사 → 태스크 등록 → 리마인더 예약의 구조화된 도구 호출(JSON Schema) 체인으로 안전하게 실행합니다.",
      },
      {
        category: "Async Backend Pipeline",
        title: "Python FastAPI 비동기 워커 & 스트리밍 응답 아키텍처",
        description:
          "FastAPI의 async/await 기반 비동기 엔드포인트와 SSE(Server-Sent Events) 스트리밍으로 긴 문서·이메일 스레드 요약 시 체감 대기 시간을 최소화하고, 외부 캘린더·메일 웹훅 이벤트를 백그라운드 큐로 처리합니다.",
      },
      {
        category: "Document & Inbox Digest",
        title: "긴 이메일·PDF 회의록 액션 아이템 자동 추출 엔진",
        description:
          "장문의 업무 메일과 첨부 문서를 핵심 결정사항·담당자·마감일(Action Items) 3단 구조로 자동 압축해 일일 브리핑 피드로 제공합니다.",
      },
      {
        category: "Cross-Platform UX",
        title: "React Native 모바일 + 반응형 웹 통합 인터페이스",
        description:
          "이동 중 음성·텍스트 퀵 입력이 가능한 React Native 모바일 앱과 데스크톱 업무 환경용 웹 대시보드가 실시간으로 상태를 동기화합니다.",
      },
    ],
    summary:
      "Claude API Tool-Use, Python FastAPI, React Native 기반의 지능형 개인 비서 및 업무 자동화 솔루션. 일정 관리·이메일 요약·스마트 알림 파이프라인을 통합했습니다.",
    intro:
      "Smart Assistant는 LLM 에이전트 기술을 활용해 자연어 일정 스케줄링, 이메일·문서 핵심 요약, 캘린더 연동 및 업무 자동화 파이프라인을 하나로 연결한 지능형 워크플로우 솔루션입니다.",
    stack: ["Claude API (Tool-Use)", "Python", "FastAPI", "React Native", "SSE Streaming", "Calendar/Mail Webhook"],
    features: [
      "자연어 입력 기반 캘린더 일정 충돌 검사 및 할 일 자동 등록",
      "긴 이메일 스레드·회의록 핵심 요약 및 액션 아이템 자동 추출",
      "마감 임박도·중요도 기반 스마트 알림 및 우선순위 재배치 에이전트",
      "SSE 실시간 스트리밍 응답으로 즉각적인 대화형 UX 구현",
      "React Native 모바일 앱(iOS/Android) 및 웹 대시보드 실시간 동기화",
      "사용자 승인(Human-in-the-Loop) 기반 안전한 외부 툴 실행 가드레일",
    ],
    internalPages: [
      {
        group: "관련 DAVHAVE 기술 스택 & 교육 커리큘럼",
        links: [
          { title: "AI 프로그래밍 & 에이전트 개발 서비스", url: "https://davhave.com/services/ai-programming", desc: "LLM Tool-Use, RAG 및 사내 업무 자동화 에이전트 맞춤 구축" },
          { title: "AI 프롬프트·에이전트 교육 허브", url: "https://davhave.com/education/ai", desc: "Claude·OpenAI·Gemini 기반 실전 AI 엔지니어링 커리큘럼" },
          { title: "Python 실전 교육 과정", url: "https://davhave.com/education/python", desc: "비동기 백엔드 및 자동화 파이프라인 설계를 위한 파이썬 가이드" },
          { title: "DAVHAVE 전체 프로젝트 허브", url: "https://davhave.com/projects", desc: "AI 솔루션·웹 플랫폼·모바일 앱 통합 쇼케이스" },
        ],
      },
    ],
    faqs: [
      {
        q: "AI가 잘못된 일정이나 메일을 임의로 발송할 위험은 없나요?",
        a: "일정 삭제·외부 메일 발송 등 상태 변경 작업은 실행 전 요약 카드에서 사용자 1클릭 확인을 거치는 Human-in-the-Loop 승인 단계를 기본 적용했습니다."
      },
      {
        q: "기존 사내 Slack·Google Workspace·Notion 등과 연동할 수 있나요?",
        a: "FastAPI 도구 어댑터 레이어가 모듈화되어 있어 Google Calendar, Gmail, Slack Webhook, Notion API 등을 프로젝트 요구사항에 맞춰 즉시 확장 연동할 수 있습니다."
      },
    ],
    verifiedNote: "DAVHAVE의 AI 에이전틱 워크플로우 및 FastAPI 비동기 아키텍처가 적용된 비즈니스 자동화 솔루션입니다.",
  },
  {
    slug: "community-hub",
    clientName: "Community Hub — 엣지 SSR 모바일 웹 커뮤니티",
    siteUrl: "https://davhave.com/portfolio/community-hub",
    anchorLabel: "Community Hub — Cloudflare Workers·D1 엣지 커뮤니티 구축 문의",
    coverImage: "/images/portfolio-community-hub.jpg",
    tagline: "Cloudflare Workers Edge SSR · D1 SQL · TypeScript 모바일 웹 커뮤니티",
    highlights: [
      { value: "Edge SSR", label: "서버사이드 렌더링" },
      { value: "Workers+D1", label: "서버리스 엣지 DB 스택" },
      { value: "Dynamic OG", label: "SEO·소셜 미리보기 최적화" },
      { value: "PWA Ready", label: "모바일 퍼스트 반응형 UX" },
    ],
    editorialParagraphs: [
      [
        "Community Hub는 DAVHAVE의 ",
        { label: "모바일 웹 & 엣지 플랫폼 아키텍처", url: "https://davhave.com/services/mobile-web" },
        "를 기반으로 설계한 지식 공유형 커뮤니티 웹 플랫폼입니다. 실제 운영 중인 ",
        { label: "DAVHAVE 커뮤니티 게시판(/blog)", url: "https://davhave.com/blog" },
        "과 동일한 Cloudflare Workers + D1 서버리스 엔진 철학을 적용했습니다."
      ],
      [
        "글로벌 300+ 엣지 POP에서 HTML과 메타 태그·Open Graph를 직접 서버사이드 렌더링(SSR)해 검색엔진 크롤러가 모든 게시글과 태그 페이지를 지연 없이 색인하며, 트래픽 급증 시에도 별도 오토스케일링 관리 없이 안정적으로 응답합니다."
      ],
    ],
    techDetails: [
      {
        category: "Edge SSR Architecture",
        title: "Cloudflare Workers 서버사이드 렌더링",
        description:
          "V8 Isolate 기반 Cloudflare Workers에서 게시글 목록·상세·태그 페이지를 엣지에서 즉시 HTML로 렌더링합니다. SPA 대비 초기 로딩 속도와 검색엔진(Google·Naver) 크롤링 에 유리합니다.",
      },
      {
        category: "Serverless SQL & Tag Engine",
        title: "Cloudflare D1 관계형 스키마(Posts·Tags·Comments) & 인덱스 최적화",
        description:
          "게시글·다대다 태그(post_tags)·댓글·조회수 카운터를 D1 SQLite 테이블로 정규화하고, 커버링 인덱스와 페이지네이션 커서를 적용해 대량 게시글 환경에서도 일관된 쿼리 응답을 유지합니다.",
      },
      {
        category: "SEO & Social Sharing",
        title: "동적 Open Graph · JSON-LD(Article/Breadcrumb) · RSS·Sitemap 자동화",
        description:
          "새 글이 발행되는 즉시 canonical URL, Open Graph 메타, Article JSON-LD, 동적 /sitemap.xml 및 /rss.xml 피드에 자동 반영되어 카카오톡·슬랙·검색엔진 노출에 활용됩니다.",
      },
      {
        category: "Responsive Mobile UX",
        title: "React + TypeScript 컴포넌트 & 모바일 퍼스트 피드 인터페이스",
        description:
          "엄지손가락 도달 영역을 고려한 모바일 네비게이션, 태그 필터링, 실시간 검색, 스켈레톤 없는 즉각 전환 UX로 앱 수준의 웹 사용성을 구현했습니다.",
      },
    ],
    summary:
      "Cloudflare Workers Edge SSR과 D1 데이터베이스로 구축한 모바일 웹 지식 커뮤니티 플랫폼. 동적 SEO·Open Graph·태그 기반 추천 피드를 제공합니다.",
    intro:
      "Community Hub는 Cloudflare 엣지 컴퓨팅 기반의 서버사이드 렌더링과 실시간 지식 공유 기능을 결합한 반응형 모바일 웹 커뮤니티 플랫폼입니다.",
    stack: ["React", "TypeScript", "Cloudflare Workers", "Cloudflare D1", "Edge SSR", "Dynamic SEO / OG"],
    features: [
      "Cloudflare Workers 글로벌 엣지 서버사이드 렌더링",
      "D1 관계형 DB 기반 게시판, 다대다 태그 분류 및 댓글 피드",
      "게시글별 동적 Open Graph, JSON-LD(Article/Breadcrumb), 자동 Sitemap·RSS",
      "모바일 퍼스트 반응형 UI 및 태그 기반 연관 콘텐츠 추천 모듈",
      "서버 상시 운영 비용을 줄이는 서버리스 엣지 인프라",
    ],
    internalPages: [
      {
        group: "라이브 엣지 엔진 & 관련 서비스",
        links: [
          { title: "DAVHAVE 라이브 커뮤니티(/blog)", url: "https://davhave.com/blog", desc: "동일한 Cloudflare Workers + D1 Edge SSR 아키텍처로 운영 중인 기술 커뮤니티" },
          { title: "모바일 웹 플랫폼 개발 서비스", url: "https://davhave.com/services/mobile-web", desc: "엣지 SSR 기반 반응형 웹·커뮤니티 구축 안내" },
          { title: "Cloudflare Workers 스택 상세", url: "https://davhave.com/stack/cloudflare-workers", desc: "DAVHAVE가 Cloudflare 엣지 인프라를 표준 채택한 기술 근거" },
          { title: "데이터베이스 설계 교육 과정", url: "https://davhave.com/education/database", desc: "관계형 모델링·정규화·인덱스 최적화 실전 커리큘럼" },
        ],
      },
    ],
    faqs: [
      {
        q: "전통적인 AWS EC2/RDS 대신 Cloudflare Workers + D1을 선택한 이유는 무엇인가요?",
        a: "별도 서버 프로비저닝 없이 전 세계 엣지에서 요청을 처리할 수 있고, 트래픽이 작은 커뮤니티에서는 상시 서버 운영보다 비용 부담이 줄 수 있기 때문입니다."
      },
      {
        q: "네이버·구글 검색 노출(SEO)에 유리한 구조인가요?",
        a: "네. 클라이언트 JS 실행을 기다리지 않고 엣지에서 완성된 시맨틱 HTML과 JSON-LD, 동적 Sitemap을 즉시 반환하므로 네이버 Yeti와 Googlebot이 본문을 읽기 쉽습니다. 다만 색인과 순위는 검색엔진이 결정합니다."
      },
    ],
    verifiedNote: "DAVHAVE의 Cloudflare Workers + D1 엣지 인프라 아키텍처로 설계·검증된 모바일 웹 커뮤니티 플랫폼입니다.",
  },
  {
    slug: "learning-path",
    clientName: "Learning Path AI — 맞춤형 에듀테크 플랫폼",
    siteUrl: "https://davhave.com/education",
    anchorLabel: "DAVHAVE 교육 허브 & Learning Path AI 체험하기",
    coverImage: "/images/portfolio-learning-path.jpg",
    tagline: "LangChain 적응형 커리큘럼 · 12개 분야 레슨 DB · Cloudflare R2 에듀테크",
    highlights: [
      { value: "12대 분야", label: "정규 코딩·CS 커리큘럼" },
      { value: "D1", label: "구조화 교육 레슨 DB" },
      { value: "LangChain", label: "1:1 맞춤형 학습 경로" },
      { value: "R2 + D1", label: "멀티미디어·진도 동기화" },
    ],
    editorialParagraphs: [
      [
        "Learning Path AI는 학습자의 현재 개발 수준과 목표 직무에 맞춰 최적의 학습 순서를 동적으로 설계하는 적응형 에듀테크 플랫폼으로, 현재 운영 중인 ",
        { label: "DAVHAVE 12대 정규 교육 허브(무료 레슨)", url: "https://davhave.com/education" },
        "의 콘텐츠 데이터 모델과 긴밀히 결합되어 있습니다."
      ],
      [
        { label: "AI(Claude·OpenAI·Gemini)", url: "https://davhave.com/education/ai" },
        ", ",
        { label: "Python", url: "https://davhave.com/education/python" },
        ", ",
        { label: "알고리즘·자료구조", url: "https://davhave.com/education/algorithm" },
        ", ",
        { label: "데이터베이스", url: "https://davhave.com/education/database" },
        " 등 12개 분야의 입문·핵심·실전 3단계 레슨을 LangChain 지식 그래프로 매핑해 개인별 약점 보완 커리큘럼과 실시간 코드 힌트를 제공합니다."
      ],
    ],
    techDetails: [
      {
        category: "Adaptive Curriculum Engine",
        title: "LangChain 기반 1:1 진단 평가 & 동적 학습 경로 그래프",
        description:
          "초기 5분 레벨 진단과 과제 풀이 오답 패턴을 분석해 선수 지식 결손 구간을 찾아내고, 입문→핵심→실전 3단계 레슨 중 최적의 다음 학습 노드를 자동 재배열합니다.",
      },
      {
        category: "Interactive AI Code Tutor",
        title: "정답 직답을 피하는 소크라테스식 단계별 코드 힌트 에이전트",
        description:
          "학습자가 막힌 코드와 에러 메시지를 제출하면 완성 답안을 바로 주기보다 1단계(개념 힌트) → 2단계(오류 라인 가이드) → 3단계(리팩토링 제안) 순으로 사고력을 키우는 튜터 프롬프트를 적용했습니다.",
      },
      {
        category: "Content & Media Pipeline",
        title: "Cloudflare R2 + D1 기반 대규모 교육 자산·진도 저장소",
        description:
          "실습 이미지·다이어그램·예제 자료는 Cloudflare R2(이그레스 비용 $0)에서 서빙하고, 12개 카테고리 레슨 메타데이터와 학습 진도율은 D1으로 관리해 로딩 속도와 확장성을 고려했습니다.",
      },
      {
        category: "Cross-Platform Learning UX",
        title: "React Native 모바일 학습 + 웹 코드 실습 연동",
        description:
          "출퇴근 시간에는 모바일 앱으로 핵심 개념·퀴즈를 복습하고, 데스크톱 웹에서는 전체 코드 예제와 마크다운 레슨을 이어서 학습할 수 있는 연속 학습 UX를 구현했습니다.",
      },
    ],
    summary:
      "LangChain과 교육 데이터베이스를 결합해 학습자 수준에 맞는 1:1 코딩·CS 학습 경로와 단계별 코드 힌트를 제공하는 적응형 에듀테크 플랫폼.",
    intro:
      "Learning Path AI는 학습자의 현재 지식 상태를 진단하고 12개 전문 분야의 레슨 중 최적의 커리큘럼과 실습 문제를 동적으로 배정하는 1:1 진도 관리 에듀테크 플랫폼입니다.",
    stack: ["React Native", "Python", "LangChain", "Cloudflare R2", "Cloudflare D1", "Adaptive Curriculum Graph"],
    features: [
      "AI 1:1 레벨 진단 및 선수 지식 기반 개인화 커리큘럼 자동 생성",
      "소크라테스식 3단계 실시간 코드 리뷰·문제 풀이 힌트 에이전트",
      "12대 전문 분야(AI·Python·Java·C·DB·알고리즘·자료구조 등) 레슨 DB 연동",
      "분야별 성취도·학습 연속일·약점 개념 시각화 대시보드",
      "Cloudflare R2 기반 제로 이그레스 멀티미디어 학습 자산 서빙",
    ],
    internalPages: [
      {
        group: "연동된 DAVHAVE 라이브 교육 허브",
        links: [
          { title: "DAVHAVE 12대 정규 교육 허브", url: "https://davhave.com/education", desc: "입문·핵심·실전 3단계로 구성된 무료 코딩·CS 레슨" },
          { title: "AI 엔지니어링 (Claude·Codex·Gemini)", url: "https://davhave.com/education/ai", desc: "실전 AI 프롬프트, 에이전트 워크플로우 및 LLM 활용 교육" },
          { title: "Python 프로그래밍 실전 과정", url: "https://davhave.com/education/python", desc: "문법 기초부터 실무 자동화·데이터 분석 프로젝트까지" },
          { title: "데이터베이스 & 알고리즘 커리큘럼", url: "https://davhave.com/education/database", desc: "ERD·정규화·트랜잭션 및 핵심 자료구조·알고리즘 이론" },
        ],
      },
    ],
    faqs: [
      {
        q: "연동된 교육 콘텐츠는 실제로 지금 열람할 수 있나요?",
        a: "네. DAVHAVE 교육 허브(/education)에서 AI, Python, Java, C언어, 데이터베이스, 알고리즘, 자료구조, 소프트웨어 공학 등 12개 분야의 레슨을 지금 바로 무료로 학습할 수 있습니다."
      },
      {
        q: "기업·대학 맞춤형 사내 코딩 교육 플랫폼으로도 커스터마이징 가능한가요?",
        a: "가능합니다. 사내 기술 스택과 온보딩 커리큘럼에 맞춘 전용 레슨 DB, 임직원 진도 리포트, AI 코드 튜터를 턴키로 구축해 드립니다."
      },
    ],
    verifiedNote: "DAVHAVE Education Hub와 LangChain 적응형 학습 엔진이 결합된 EduTech 솔루션입니다.",
  },
  {
    slug: "kconstrade",
    clientName: "DAvHAvE (DAV)",
    siteUrl: "https://kconstrade.com",
    coverImage: "/media/blog/1785066094285-kconstrade-cover.jpg",
    tagline: "건축용 실리콘 실란트 수출·유통 B2B 비즈니스 플랫폼",
    summary:
      "DAvHAvE 790·791·795·977·991·995 건축·구조용 실리콘 실란트의 수출·유통 및 공학 계산을 지원하는 B2B 플랫폼.",
    intro:
      "DAvHAvE은 건축용·구조용 실리콘 실란트를 국내외 현장에 공급하는 B2B 유통 플랫폼입니다. 국내 현장 소장님부터 해외 바이어까지 언어와 채널이 다른 고객군을 하나의 사이트에서 응대할 수 있도록 설계했습니다.",
    stack: ["다국어(i18n)", "회원 로그인", "WhatsApp API 연동", "B2B 리드 폼"],
    features: [
      "B2B 무료 견적 요청 폼 (리드 수집)",
      "WhatsApp 문의 연동 (해외 바이어 대응)",
      "다국어 지원 (한국어 외 언어 전환)",
      "회원 로그인 시스템",
      "DAvHAvE 제품 라인업 카탈로그 (790·791·795·977·991·995)",
    ],
    verifiedNote:
      "현재 보안 점검 및 접근 정책에 따라 별도 안내 경로로 운영 중입니다.",
  },
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug) || null;
}
