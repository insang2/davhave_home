// 메인페이지(/) 전용 렌더러. 읽는 순서: 무엇을 만드는 곳 → 만든 것 → 서비스 → 기술 스택 → 교육·블로그 → 문의.
// public/index.html 은 이 결과의 스냅샷(레슨 수 제외)이다. 이 파일을 고치면 다시 생성한다.
import { renderGuide } from "./guide-render.js";
import { HOME_GUIDE } from "./guide-pages.js";
import { escapeHtml, head, navBar, renderFooter } from "./render.js";
import { projects } from "./projects.js";
import { SERVICES_DATA } from "./services-data.js";
import { STACK_DATA } from "./stack-data.js";

const TITLE = "DAVHAVE — 모바일 앱·웹 서비스·AI 기능 개발 스튜디오";
const DESCRIPTION = "DAVHAVE는 Oscar Lee가 운영하는 개발 스튜디오입니다. 모바일 앱, 웹 서비스, AI 기능을 설계해 구축·운영하고, 그 과정에서 쌓은 지식을 교육 레슨과 블로그로 공개합니다.";

const JSON_LD = { "@context": "https://schema.org", "@graph": [
  { "@type": "Organization", "@id": "https://davhave.com/#org", name: "DAVHAVE", url: "https://davhave.com/", logo: "https://davhave.com/apple-touch-icon.png" },
  { "@type": "WebSite", "@id": "https://davhave.com/#website", name: "DAVHAVE", url: "https://davhave.com/", inLanguage: "ko", publisher: { "@id": "https://davhave.com/#org" } },
] };

// 조회수가 늘어나는 글 주소는 넣지 않는다. 허브 페이지만 마우스를 올렸을 때 미리 받아 둔다.
const SPECULATION = { prefetch: [{ source: "list", eagerness: "moderate",
  urls: ["/projects", "/portfolio", "/services", "/stack", "/education", "/blog"] }] };

const HOME_STYLE = `
  .home{padding-top:48px;}
  .home .in{max-width:1068px;margin:0 auto;padding:0 22px;}
  .home section{padding:clamp(64px,9vw,128px) 0;}
  .home h2{font-size:clamp(2rem,1.4rem + 2.6vw,3.25rem);line-height:1.12;letter-spacing:-.025em;text-wrap:balance;}
  .sec-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 32px;margin-bottom:clamp(28px,4vw,48px);}
  .sec-head p{color:var(--muted);max-width:34em;margin-top:12px;}
  .more{display:inline-flex;gap:20px;flex-wrap:wrap;}
  .more a,.txt-link{display:inline-block;padding:4px 0;}
  .more a:hover,.txt-link:hover{text-decoration:underline;text-underline-offset:4px;}

  .home section.intro{padding:clamp(56px,9vw,128px) 0 clamp(48px,7vw,96px);}
  .intro .in{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:40px 64px;align-items:end;}
  .intro h1{font-size:clamp(2.5rem,1.1rem + 5.4vw,5rem);line-height:1.08;letter-spacing:-.035em;margin:0 0 28px;}
  .intro .lead{font-size:clamp(1.0625rem,.95rem + .5vw,1.375rem);line-height:1.6;max-width:32em;}
  .pills{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px;}
  .pill{font-size:17px;line-height:1;padding:14px 22px;border-radius:var(--pill);border:1px solid var(--accent);color:var(--accent);}
  .pill.fill{background:var(--accent);border-color:var(--accent);color:#fff;}
  .pill:hover{background:#005bb5;border-color:#005bb5;color:#fff;}
  .index{list-style:none;border-top:2px solid var(--text);}
  .index li{border-bottom:1px solid var(--border-strong);}
  .index a{display:flex;justify-content:space-between;gap:16px;padding:15px 0;color:var(--text);font-weight:600;}
  .index span{font-weight:400;color:var(--muted);font-size:15px;text-align:right;}
  .index a:hover{color:var(--accent);}

  .work{background:var(--surface);}
  .work-list{container-type:inline-size;display:grid;grid-template-columns:minmax(0,1fr);gap:16px;}
  .case{container-type:inline-size;max-width:none;width:100%;margin:0;background:#fff;border-radius:var(--radius);overflow:hidden;}
  .case-in{display:grid;grid-template-columns:minmax(0,1fr);height:100%;align-content:start;}
  .case-shot{display:block;overflow:hidden;background:#0d1830;}
  .case-shot img{display:block;width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;}
  .case-body{display:flex;flex-direction:column;gap:12px;padding:clamp(22px,5cqi,40px);}
  .case h3{font-size:clamp(1.25rem,1rem + 2.4cqi,1.75rem);line-height:1.3;letter-spacing:-.015em;}
  .case h3 a{color:var(--text);}
  .case h3,.case p{margin:0;}
  .case p{font-size:15px;line-height:1.7;color:#424245;}
  .case p a{text-decoration:underline;text-underline-offset:3px;}
  .case-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 16px;margin-top:auto;padding-top:8px;font-size:14px;font-weight:600;}
  @container (min-width:720px){.case-in{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);align-content:stretch;}.case-shot{display:flex;align-items:center;}}
  .pair{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;}
  @container (min-width:680px){.pair{grid-template-columns:1fr 1fr;}}
  .others{margin-top:40px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;list-style:none;}
  .others li:first-child{width:100%;font-weight:600;}
  .others a{display:block;background:#fff;border-radius:var(--pill);padding:9px 18px;font-size:15px;color:var(--text);}
  .others a:hover{color:var(--accent);}

  .rows{list-style:none;border-top:2px solid var(--text);}
  .rows li{border-bottom:1px solid var(--border-strong);container-type:inline-size;}
  .rows a{display:grid;gap:6px 32px;padding:26px 0;color:var(--text);}
  .rows h3{font-size:clamp(1.2rem,1rem + .9vw,1.6rem);line-height:1.35;letter-spacing:-.015em;}
  .rows p{color:var(--muted);font-size:16px;line-height:1.65;}
  @container (min-width:680px){.rows a{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:baseline;}}
  .rows:has(a:hover) a:not(:hover) h3{color:var(--muted);}
  .rows a:hover h3{color:var(--accent);}

  .stack-band{background:#000;color:#f5f5f7;}
  .stack-band .sec-head p{color:#a1a1a6;}
  .stack-band a{color:#f5f5f7;}
  .stack-band .more a{color:#2997ff;}
  .stack-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(140px,100%),1fr));gap:32px 16px;}
  .stack-cols h3{font-size:14px;font-weight:600;color:#a1a1a6;border-bottom:1px solid #424245;padding-bottom:12px;margin-bottom:8px;}
  .stack-cols ul{list-style:none;}
  .stack-cols a{display:block;padding:7px 0;font-size:clamp(1.05rem,.95rem + .6vw,1.4rem);font-weight:600;line-height:1.35;}
  .stack-cols a:hover{color:#2997ff;}

  .ai-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:12px;margin-bottom:56px;list-style:none;}
  .ai-row a{display:block;height:100%;padding:28px;border-radius:var(--radius);background:var(--surface);color:var(--text);}
  .ai-row strong{display:block;font-size:21px;margin-bottom:6px;}
  .ai-row span{color:var(--muted);font-size:15px;line-height:1.55;display:block;}
  .ai-row li:first-child a{background:#000;color:#f5f5f7;}
  .ai-row li:first-child span{color:#a1a1a6;}
  .cur-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;margin-bottom:16px;}
  .cur-head h3{font-size:clamp(1.35rem,1.1rem + 1vw,1.75rem);}
  .cur-head input{font:inherit;font-size:16px;width:min(100%,320px);padding:11px 18px;border:1px solid #86868b;border-radius:var(--pill);background:#fff;color:var(--text);}
  .cur{container-type:inline-size;}
  .cur ul{list-style:none;display:grid;column-gap:32px;border-top:2px solid var(--text);}
  @container (min-width:560px){.cur ul{grid-template-columns:1fr 1fr;}}
  @container (min-width:900px){.cur ul{grid-template-columns:1fr 1fr 1fr;}}
  .cur li{border-bottom:1px solid var(--border-strong);}
  .cur li[hidden]{display:none;}
  .cur a{display:block;height:100%;padding:18px 0;color:var(--text);}
  .cur b{display:flex;justify-content:space-between;gap:12px;font-size:18px;}
  .cur b small{font-size:14px;font-weight:400;color:var(--muted);white-space:nowrap;}
  .cur span{display:block;font-size:14px;line-height:1.55;color:var(--muted);margin-top:4px;}
  .cur a:hover b{color:var(--accent);}
  .cur .none{display:none;padding:24px 0;color:var(--muted);}
  .cur ul:not(:has(li:not([hidden])))+.none{display:block;}
  .blog{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px;margin-top:56px;padding:clamp(28px,4vw,48px);border-radius:var(--radius);background:var(--surface);}
  .blog h3{font-size:clamp(1.35rem,1.1rem + 1vw,1.75rem);margin-bottom:6px;}
  .blog p{color:var(--muted);max-width:34em;}

  .home section.about{padding:0 0 clamp(48px,7vw,96px);}
  .home .guide{max-width:760px;margin:0 auto;padding:0 22px;}
  .home .guide h2{font-size:1.375rem;letter-spacing:-.01em;margin:2.6rem 0 .8rem;}
  .home .guide p,.home .guide li{font-size:1rem;}
  .contact{background:var(--surface);}
  .mails{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:12px;list-style:none;}
  .mails a{display:flex;flex-direction:column;gap:10px;height:100%;padding:30px;border-radius:var(--radius);background:#fff;color:var(--text);}
  .mails h3{font-size:19px;line-height:1.4;}
  .mails p{color:var(--muted);font-size:15px;line-height:1.6;}
  .mails span{margin-top:auto;padding-top:8px;color:var(--accent);overflow-wrap:anywhere;}
  .mails a:hover span{text-decoration:underline;}

  @media(max-width:860px){.intro .in{grid-template-columns:1fr;}}
  .cv{content-visibility:auto;contain-intrinsic-size:auto 900px;}
  @media(prefers-reduced-motion:no-preference){
    .case-shot img,.ai-row a,.mails a{transition:transform .35s cubic-bezier(.2,.7,.2,1);}
    .case-shot:hover img{transform:scale(1.035);}
    .ai-row a:hover,.mails a:hover{transform:translateY(-3px);}
    /* 스크롤 연동: 위치·크기만 움직이고 투명도는 건드리지 않아, 미지원 브라우저에서도 그대로 보인다 */
    @supports (animation-timeline:view()){
      .case{animation:rise linear both;animation-timeline:view();animation-range:entry 0% entry 60%;}
      .stack-cols>div{animation:rise linear both;animation-timeline:view();animation-range:entry 0% cover 30%;}
      .progress{position:fixed;top:48px;left:0;right:0;height:2px;z-index:101;background:var(--accent-fill);transform-origin:left;animation:grow linear both;animation-timeline:scroll(root);}
    }
    @keyframes rise{from{transform:translateY(48px) scale(.97);}to{transform:none;}}
    @keyframes grow{from{transform:scaleX(0);}to{transform:scaleX(1);}}
  }
`;

// 라이브 클라이언트 3곳. 본문 링크는 각 사이트의 핵심 페이지(DoFollow 문맥 링크)다.
const ext = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
const CASES = [
  {
    slug: "sangsokbest", url: "https://sangsokbest.com/", name: "상속증여센터", domain: "sangsokbest.com",
    body: `세무법인 BHL 강남지점의 ${ext("https://sangsokbest.com/", "상속세·증여세 전문 상담 플랫폼")}. Astro SSG 기반 366+ 페이지와 ${ext("https://sangsokbest.com/library/tax-calculator/", "상속세·증여세 간이 계산기")}, ${ext("https://sangsokbest.com/cases/", "상속 사례 272선")}, ${ext("https://sangsokbest.com/law/", "상증세법 조문 검색")}을 제공합니다.`,
    detail: "기술·아키텍처 상세 →", side: ext("https://sangsokbest.com/inheritance-tax/", "상속세 가이드 ↗"),
  },
  {
    slug: "biznbest", url: "https://biznbest.com/", name: "법인세무센터", domain: "biznbest.com",
    body: `세무법인 BHL 강남지점의 ${ext("https://biznbest.com/", "법인 기장·세무조정 전문 플랫폼")}. Edge SSR 기반 ${ext("https://biznbest.com/library", "법인세법 예규·판례·세제지원 원문 9,773건")}, ${ext("https://biznbest.com/tools", "사업용 세무 계산기 4종")}, ${ext("https://biznbest.com/industries", "36개 업종별 법인 세무 가이드")} 및 고객사 포털을 통합했습니다.`,
    detail: "기술·아키텍처 상세 →", side: ext("https://biznbest.com/services", "법인 서비스 안내 ↗"),
  },
  {
    slug: "tax103", url: "https://tax103.com/", name: "일공삼택스", domain: "tax103.com",
    body: `권지현 세무사의 ${ext("https://tax103.com/", "개인·법인·창업 세무 전문 사이트")}. ${ext("https://tax103.com/tools/calculator", "세금 계산기")}, ${ext("https://tax103.com/tools/diagnosis", "업종별 세무 진단")}, ${ext("https://tax103.com/tax-law/", "세법 조문 검색")}과 카카오톡 실시간 상담을 지원합니다.`,
    detail: "개발 사례 상세 →", side: ext("https://tax103.com/reservation", "상담 예약 ↗"),
  },
];

const CONTACTS = [
  ["dev@davhave.com", "소프트웨어 &amp; AI 개발 문의", "웹·모바일 플랫폼 구축, 엣지 인프라, B2B 엔지니어링 계산기, AI 에이전트 외주 개발 및 협업"],
  ["edu@davhave.com", "기업·대학·개인 코딩 교육 문의", "AI 프롬프트 실무, Python, Java, C언어, CS 전산 이론, 맞춤형 사내 임직원 부트캠프 출강"],
  ["contact@davhave.com", "일반 문의 &amp; 비즈니스 제휴", "DAVHAVE 플랫폼 서비스 이용, 파트너십 제안, 기고 및 기타 일반 문의"],
];

const STACK_GROUPS = [["Mobile", "모바일"], ["Web", "웹"], ["AI", "AI"], ["Infra", "인프라"]];

const secHead = (title, text, links) => `
      <div class="sec-head">
        <div><h2>${title}</h2><p>${text}</p></div>
        <div class="more">${links.map(([href, label]) => `<a href="${href}">${label} →</a>`).join("")}</div>
      </div>`;

function caseCard(c) {
  const cover = projects.find((p) => p.slug === c.slug)?.coverImage;
  const [w, h] = c.slug === "tax103" ? [1376, 868] : [1200, 630];
  return `
        <article class="case"><div class="case-in">
          <a class="case-shot" href="/portfolio/${c.slug}" tabindex="-1"><img src="${cover}" alt="${c.name} 개발 사례 화면" width="${w}" height="${h}" loading="lazy" decoding="async"></a>
          <div class="case-body">
            <h3>${ext(c.url, `${c.name} (${c.domain}) ↗`)}</h3>
            <p>${c.body}</p>
            <div class="case-foot"><a href="/portfolio/${c.slug}">${c.detail}</a>${c.side}</div>
          </div>
        </div></article>`;
}

export function renderHome({ counts = {}, categories, aiSubcategories }) {
  const total = Object.values(counts).reduce((sum, c) => sum + (Number(c) || 0), 0);
  const [lead, ...rest] = CASES.map(caseCard);
  const others = projects.filter((p) => !CASES.some((c) => c.slug === p.slug));

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({ title: TITLE, description: DESCRIPTION, canonical: "https://davhave.com/", ogType: "website", extraJsonLd: JSON_LD })}<style>${HOME_STYLE}</style>
<script type="speculationrules">${JSON.stringify(SPECULATION)}</script></head>
<body>
  ${navBar("mailto:dev@davhave.com", "개발 문의")}
  <div class="progress" aria-hidden="true"></div>
  <main class="hub home">
    <section class="intro"><div class="in">
      <div>
        <h1>모바일 앱, 웹 서비스, AI 기능을 만드는 개발 스튜디오</h1>
        <p class="lead">DAVHAVE는 Oscar Lee가 운영합니다. 소프트웨어를 설계해 구축·운영하고, 그 과정에서 쌓은 지식을 교육 레슨과 블로그로 공개합니다.</p>
        <div class="pills">
          <a class="pill fill" href="/portfolio">만든 것 보기</a>
          <a class="pill" href="mailto:dev@davhave.com">개발 문의하기</a>
        </div>
      </div>
      <nav aria-label="DAVHAVE 둘러보기"><ul class="index">
        <li><a href="/projects">프로젝트<span>제품·공학 도구</span></a></li>
        <li><a href="/services">서비스<span>맡길 수 있는 일</span></a></li>
        <li><a href="/stack">기술 스택<span>쓰는 도구</span></a></li>
        <li><a href="/education">교육<span>${total ? `레슨 ${total}개` : "개발 커리큘럼"}</span></a></li>
        <li><a href="/blog">블로그<span>작업 기록</span></a></li>
      </ul></nav>
    </div></section>

    <section class="work" aria-labelledby="work-h"><div class="in">
      ${secHead('<span id="work-h">만든 것</span>', "설계·구축해 운영 중인 웹 플랫폼과 핵심 도구로 바로 이동할 수 있습니다.",
        [["/portfolio", "전체 포트폴리오"], ["/projects", "Projects"], ["/content", "콘텐츠 링크 허브"]])}
      <div class="work-list">${lead}
        <div class="pair">${rest.join("")}</div>
      </div>
      <ul class="others">
        <li>다른 작업</li>
        ${others.map((p) => `<li><a href="${p.slug === "kconstrade" ? "/projects" : `/portfolio/${p.slug}`}">${escapeHtml(p.clientName.split(" — ")[0])}</a></li>`).join("")}
      </ul>
    </div></section>

    <section aria-labelledby="svc-h"><div class="in">
      ${secHead('<span id="svc-h">서비스</span>', "기획 단계의 상담부터 구축과 구조 개선까지 맡깁니다.", [["/services", "서비스 전체 안내"]])}
      <ul class="rows">${Object.values(SERVICES_DATA).map((s) => `
        <li><a href="/services/${s.slug}"><h3>${escapeHtml(s.subTitle)}</h3><p>${escapeHtml(s.summary)}</p></a></li>`).join("")}
      </ul>
    </div></section>

    <section class="stack-band" aria-labelledby="stack-h"><div class="in">
      ${secHead('<span id="stack-h">기술 스택</span>', "작업에 쓰는 도구입니다. 이름을 누르면 각 기술의 설명 페이지로 이동합니다.", [["/stack", "스택 전체"], ["/philosophy", "개발 철학"]])}
      <div class="stack-cols">${STACK_GROUPS.map(([key, label]) => `
        <div><h3>${label}</h3><ul>${Object.values(STACK_DATA).filter((s) => s.category === key)
          .map((s) => `<li><a href="/stack/${s.slug}">${escapeHtml(s.name)}</a></li>`).join("")}</ul></div>`).join("")}
      </div>
    </div></section>

    <section class="cv" aria-labelledby="edu-h"><div class="in">
      ${secHead('<span id="edu-h">교육과 블로그</span>', `12개 과목의 커리큘럼${total ? `, 레슨 ${total}개` : ""}를 입문·핵심·실전 순서로 읽을 수 있습니다.`, [["/education", "전체 커리큘럼"]])}
      <ul class="ai-row">${Object.entries(aiSubcategories).map(([key, sub]) => `
        <li><a href="/education/ai/${key}"><strong>${escapeHtml(sub.label)}</strong><span>${escapeHtml(sub.desc)}</span></a></li>`).join("")}
      </ul>
      <div class="cur">
        <div class="cur-head">
          <h3>과목별 커리큘럼</h3>
          <input type="search" id="subject-filter" aria-label="과목 검색" placeholder="과목 검색 (예: 파이썬, DB)" hidden />
        </div>
        <ul>${Object.entries(categories).map(([key, cat]) => `
          <li><a href="/education/${key}"><b>${escapeHtml(cat.label)}${counts[key] ? `<small>${counts[key]}개 레슨</small>` : ""}</b><span>${escapeHtml(cat.desc)}</span></a></li>`).join("")}
        </ul>
        <p class="none" role="status">일치하는 과목이 없습니다. 다른 이름으로 검색해 보세요.</p>
      </div>
      <div class="blog">
        <div><h3>블로그</h3><p>작업하면서 정리한 판단 기준과 문제 해결 과정을 글로 남깁니다.</p></div>
        <div class="more"><a href="/blog">블로그 글 읽기 →</a><a href="/rss.xml">RSS →</a></div>
      </div>
    </div></section>

    <section class="about cv" aria-label="DAVHAVE 안내">${renderGuide(HOME_GUIDE)}</section>

    <section class="contact" aria-labelledby="contact-h"><div class="in">
      <div class="sec-head"><div><h2 id="contact-h">프로젝트 개발 및 교육 문의</h2><p>수신된 메일은 확인 후 검토하여 회신드립니다.</p></div></div>
      <ul class="mails">${CONTACTS.map(([mail, label, text]) => `
        <li><a href="mailto:${mail}"><h3>${label}</h3><p>${text}</p><span>${mail}</span></a></li>`).join("")}
      </ul>
    </div></section>
  </main>
  ${renderFooter()}
  <script>
    (function () {
      var input = document.getElementById('subject-filter');
      var items = document.querySelectorAll('.cur li');
      input.hidden = false;
      input.addEventListener('input', function () {
        var q = input.value.toLowerCase().trim();
        items.forEach(function (li) { li.hidden = q !== '' && li.textContent.toLowerCase().indexOf(q) === -1; });
      });
    })();
  </script>
</body>
</html>`;
}
