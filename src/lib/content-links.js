// 사이트별 링크 허브 데이터. 새 사이트를 추가하려면 이 배열에 항목을 하나 더 넣으면 된다.
// projectSlug는 projects.js의 slug와 일치해야 하며, 사이트명·URL·포트폴리오 링크는 거기서 가져온다.
export const contentHub = [
  {
    projectSlug: "sangsokbest",
    intro:
      "상속증여센터(sangsokbest.com)는 세무법인 BHL 강남지점 김인화 대표세무사가 운영하는 상속·증여 특화 플랫폼입니다. " +
      "Astro SSG와 Cloudflare Edge CDN 기반으로 366개 이상의 페이지, 간이 계산기, 272선 사례, 상증세법 조문 검색을 제공합니다.",
    groups: [
      {
        label: "상속·증여 핵심 허브 & 계산기",
        links: [
          {
            href: "https://sangsokbest.com/inheritance-tax/",
            anchor: "상속세 가이드 허브",
            description: "상속세 계산 구조, 일괄·배우자공제, 신고기한, 상속등기 및 가업상속 총정리.",
          },
          {
            href: "https://sangsokbest.com/gift-tax/",
            anchor: "증여세 가이드 허브",
            description: "관계별 증여재산공제, 10년 합산, 혼인·출산 공제 및 증여세 신고 절차.",
          },
          {
            href: "https://sangsokbest.com/library/tax-calculator/",
            anchor: "상속세·증여세 간이 계산기",
            description: "현행 세율(10~50%)과 주요 공제를 반영해 예상 세액을 즉시 계산해보는 도구.",
          },
        ],
      },
      {
        label: "법령 · 사례 · 자료실",
        links: [
          {
            href: "https://sangsokbest.com/cases/",
            anchor: "상속 사례 272선 검색",
            description: "상속포기·한정승인·유언·유류분·세금 등 272건의 상황별 상속 사례 아카이브.",
          },
          {
            href: "https://sangsokbest.com/law/",
            anchor: "상속세 및 증여세법 조문 검색·해설",
            description: "상증세법 조문 원문 검색, 장별 목차 및 세무사 해설 가이드.",
          },
          {
            href: "https://sangsokbest.com/blog/",
            anchor: "세무사 칼럼 (35편+)",
            description: "사망 후 기한별 타임라인, 예금 인출 주의사항, 국세청 팩트체크 등 전문 칼럼.",
          },
          {
            href: "https://sangsokbest.com/library/",
            anchor: "상속·증여 자료실 & 체크리스트",
            description: "상담 전 준비 체크리스트와 상속·증여세 신고 필요 서류 안내.",
          },
        ],
      },
      {
        label: "센터 소개 · 수수료 · 상담",
        links: [
          {
            href: "https://sangsokbest.com/about/tax-accountant/",
            anchor: "김인화 대표세무사 프로필",
            description: "세무법인 BHL 강남지점 김인화 대표세무사 약력 및 저서 소개.",
          },
          {
            href: "https://sangsokbest.com/fees/",
            anchor: "수수료 안내",
            description: "상속세·증여세 신고 대리 및 절세 컨설팅 보수 기준.",
          },
          {
            href: "https://sangsokbest.com/contact/",
            anchor: "상속·증여 상담 문의",
            description: "온라인 문의, 카카오톡 채널 및 대표전화(1600-8434) 상담 연결.",
          },
        ],
      },
    ],
  },
  {
    projectSlug: "biznbest",
    intro:
      "법인세무센터(biznbest.com)는 세무법인 BHL 강남지점의 법인 설립·법인전환·월 기장·결산·세무조정 전문 플랫폼입니다. " +
      "9,773건의 법인세법 예규·판례·세제지원 원문 자료실, 36개 세부 업종별 가이드, 사업용 계산기 4종, 고객사 전용 업무 포털을 제공합니다.",
    groups: [
      {
        label: "법인 세무 서비스 & 고객사 포털",
        links: [
          {
            href: "https://biznbest.com/services",
            anchor: "법인 세무 5대 핵심 서비스",
            description: "법인설립, 법인전환, 월 기장·결산, 세무조정·법인세 신고, 세무 컨설팅 안내.",
          },
          {
            href: "https://biznbest.com/login",
            anchor: "고객사 전용 업무 포털",
            description: "기장 고객사 로그인 후 진행현황 확인 및 세무자료 송수신 지원.",
          },
          {
            href: "https://biznbest.com/pricing",
            anchor: "요금·보수 산정 기준",
            description: "법인 기장·세무조정 업무 유형별 보수 구성 및 견적 안내.",
          },
        ],
      },
      {
        label: "사업용 세무 계산기 4종",
        links: [
          {
            href: "https://biznbest.com/tools/startup",
            anchor: "창업감면 계산기",
            description: "창업중소기업 세액감면 적용 비율 및 예상 절세액 산출.",
          },
          {
            href: "https://biznbest.com/tools/vat",
            anchor: "간이·일반과세 비교 계산기",
            description: "과세유형별 부가가치세 부담 비교 도구.",
          },
          {
            href: "https://biznbest.com/tools/income",
            anchor: "소득세 예상세액 계산기",
            description: "과세표준 구간별 예상 소득세 및 실효세율 계산.",
          },
          {
            href: "https://biznbest.com/tools/car",
            anchor: "업무용 승용차 비용처리 계산기",
            description: "법인 차량 감가상각 및 운행기록부 기준 비용 인정 한도 시뮬레이션.",
          },
        ],
      },
      {
        label: "원문 자료실 · 업종별 · 상황별 가이드",
        links: [
          {
            href: "https://biznbest.com/library",
            anchor: "원문 자료실 (법인세법 예규·판례 9,773건+)",
            description: "법인세법 예규·판례 원문과 중소기업 세제·세정지원 제도 데이터베이스.",
          },
          {
            href: "https://biznbest.com/industries",
            anchor: "12대·36개 세부 업종별 법인 세무",
            description: "IT/SW·제조·건설·유통·물류·의료 등 업종별 특화 세무 안내.",
          },
          {
            href: "https://biznbest.com/guide",
            anchor: "9대 경영 상황별 세무 가이드",
            description: "법인 설립·전환·대출심사·투자유치·세무소명 등 상황별 대응 안내.",
          },
          {
            href: "https://biznbest.com/guide/documents",
            anchor: "재무·세무 필수 서류 13종 가이드",
            description: "재무상태표·손익계산서·법인세 세무조정계산서 등 13종 핵심 서류 해설.",
          },
        ],
      },
    ],
  },
  {
    projectSlug: "tax103",
    intro:
      "일공삼택스(tax103.com)는 서울 강남구 테헤란로에서 권지현 대표세무사가 운영하는 개인·법인·창업·외국인 세무 전문 플랫폼입니다. " +
      "Cloudflare Edge CDN과 Supabase 기반으로 1,817+ SEO 페이지, 12종 세무 계산기·진단 도구, 450종 업종별 경비율 DB, 10대 세법 전문 및 4개 국어(한·영·일·중) i18n을 제공합니다.",
    groups: [
      {
        label: "세무 도구 (12종)",
        links: [
          {
            href: "https://tax103.com/tools/",
            anchor: "세무 계산기·진단 도구 전체 허브",
            description: "종합소득세·부가세·청년창업감면·증여·상속·양도세 계산기와 업종 진단·경비 판정 등 12종 도구 모음.",
          },
          {
            href: "https://tax103.com/tools/calculator",
            anchor: "세금 계산기로 예상 세액 확인하기",
            description:
              "종합소득세·부가세 등 항목별로 예상 세액을 바로 계산해볼 수 있는 도구. 신고 전 대략적인 부담을 가늠할 때 유용합니다.",
          },
          {
            href: "https://tax103.com/tools/youth-startup-calculator",
            anchor: "청년 창업중소기업 세액감면 계산기",
            description: "창업 지역·연령·업종 조건에 따른 50~100% 세액감면 예상 혜택을 계산하는 도구.",
          },
          {
            href: "https://tax103.com/tools/diagnosis",
            anchor: "업종별 세무 진단",
            description: "업종을 입력하면 놓치기 쉬운 절세 포인트와 필요한 신고 항목을 짚어주는 진단 도구.",
          },
          {
            href: "https://tax103.com/tools/expense-check",
            anchor: "경비 인정 여부 검색",
            description: "특정 지출이 세무상 경비로 인정되는지 항목별로 검색해볼 수 있는 페이지.",
          },
          {
            href: "https://tax103.com/tools/freelancer-vs-business",
            anchor: "프리랜서 vs 사업자등록 비교",
            description: "3.3% 프리랜서로 남을지 사업자등록을 할지 고민될 때 세부담을 비교해주는 페이지.",
          },
          {
            href: "https://tax103.com/tools/deadline-calendar",
            anchor: "신고기한 D-Day 캘린더",
            description: "부가세·종소세 등 주요 신고기한을 놓치지 않도록 정리한 캘린더.",
          },
        ],
      },
      {
        label: "경비율 DB · 고객 유형별 안내 (237개 세부 업종)",
        links: [
          {
            href: "https://tax103.com/expense-rate/",
            anchor: "업종별 단순·기준경비율 450종 DB",
            description: "450개 업종코드별 귀속연도 단순경비율과 기준경비율을 조회하는 데이터베이스.",
          },
          {
            href: "https://tax103.com/target/",
            anchor: "고객 유형·세부 업종별 맞춤 세무 허브",
            description: "음식점·카페·소매·IT/개발자·스타트업 등 237개 업종별 맞춤 세무 안내.",
          },
          {
            href: "https://tax103.com/target/startup",
            anchor: "신규·청년 창업자를 위한 절세 설계",
            description: "창업 초기 단계에서 챙겨야 할 세무 신고와 절세 전략을 정리한 안내 페이지.",
          },
          {
            href: "https://tax103.com/target/it-developer",
            anchor: "IT·소프트웨어 개발자 세무 안내",
            description: "연구개발 세액공제, 스톡옵션 과세 등 개발자 특화 세무 이슈를 다룹니다.",
          },
          {
            href: "https://tax103.com/en",
            anchor: "English Tax Guide for Foreigners in Korea",
            description: "국내 거주 외국인 근로자·사업자를 위한 영문 세무 안내 및 거주자·단일세율 판정.",
          },
        ],
      },
      {
        label: "세법 전문 · 블로그 · FAQ",
        links: [
          {
            href: "https://tax103.com/tax-law/",
            anchor: "10대 세법 전문 아카이브",
            description: "부가세법·소득세법·법인세법·국세기본법·상증세법·조특법 등 핵심 세법 전문 검색.",
          },
          {
            href: "https://tax103.com/blog",
            anchor: "일공삼택스 세무 블로그 (456편+)",
            description: "개정 세법, 업종별 절세 전략 등을 다루는 대규모 세무 콘텐츠 아카이브.",
          },
          {
            href: "https://tax103.com/faq",
            anchor: "자주 묻는 질문 (207건+)",
            description: "기장 대행, 신고 절차, 수수료 등 상담 전 자주 나오는 질문 모음.",
          },
          {
            href: "https://tax103.com/cases",
            anchor: "실제 절세 상담 사례",
            description: "업종·상황별로 실제 상담을 통해 세액을 줄인 사례 모음.",
          },
        ],
      },
      {
        label: "사무소 정보 · 보수 · 예약",
        links: [
          {
            href: "https://tax103.com/services/pricing",
            anchor: "세무 기장·신고 수수료 안내",
            description: "개인·법인 규모별 투명한 세무 보수 기준.",
          },
          {
            href: "https://tax103.com/about",
            anchor: "권지현 세무사 프로필 및 사무소 소개",
            description: "일공삼택스를 운영하는 권지현 대표세무사의 이력과 사무소 소개.",
          },
          {
            href: "https://tax103.com/reservation",
            anchor: "초회 무료 상담 예약하기",
            description: "전화나 방문 없이 온라인으로 상담 일정을 잡을 수 있는 예약 페이지.",
          },
        ],
      },
    ],
  },
];
