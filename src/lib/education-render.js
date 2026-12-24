import { escapeHtml, head, navBar, renderFooter, formatDate, localNav } from "./render.js";

export const CATEGORIES = {
  ai: { label: "AI", desc: "프롬프트 엔지니어링, LLM 연동, 에이전트 개발" },
  python: { label: "Python", desc: "문법부터 실전 프로젝트까지" },
  java: { label: "Java", desc: "문법, 객체지향, 실무 패턴" },
  mobile: { label: "모바일 개발", desc: "Flutter · React Native · Swift · Kotlin" },
  "software-engineering": { label: "소프트웨어 공학", desc: "요구사항 분석부터 설계·테스트·프로젝트 관리까지, SE 핵심 이론" },
  algorithm: { label: "알고리즘", desc: "자료구조 기초부터 정렬·탐색·DP·탐욕법·백트래킹까지, 핵심 알고리즘 및 문제 해결 기법" },
  "data-structure": { label: "자료구조", desc: "선형 자료구조(리스트·스택·큐)부터 트리의 균형(AVL)·해시 테이블·그래프 알고리즘까지, 파이썬 기반 핵심 자료구조의 이론과 실전 코드" },
  "c-basics": { label: "C 언어 기초", desc: "프로그래밍 입문부터 변수·연산자·제어문·함수·포인터·구조체·파일 입출력·동적 메모리 할당까지, 초보자 눈높이에 맞춘 완벽 C 프로그래밍 가이드" },
  "html5-web": { label: "HTML5 웹 프로그래밍", desc: "웹의 기초부터 HTML5 시맨틱 태그·CSS3 스타일링·자바스크립트 DOM 제어·반응형 웹·HTML5 API까지, 웹 개발 입문자를 위한 실전 가이드" },
  arduino: { label: "아두이노", desc: "마이크로컨트롤러 입문부터 전기전자 기본, 센서·모터 제어, 시리얼/무선 통신, 인터럽트 및 실전 프로젝트까지 아두이노 임베디드 완벽 가이드" },
  database: { label: "데이터베이스", desc: "관계형 모델, SQL 쿼리, ERD 설계, 정규화, 인덱스 아키텍처 및 트랜잭션/동시성 제어" },
  marketing: { label: "디지털 마케팅", desc: "검색엔진 최적화(SEO), 콘텐츠 마케팅, AI 프롬프트 마케팅, 퍼포먼스 광고 및 데이터 분석 실전 가이드" },
};

export const AI_SUBCATEGORIES = {
  claude: { label: "Claude 사용법", desc: "Claude API, Claude Code CLI, 프롬프트 엔지니어링, 에이전트 구축 가이드", icon: "⚡" },
  codex: { label: "Codex & OpenAI", desc: "OpenAI Codex, ChatGPT API, 데이터 파싱, AI 임베딩 & RAG 파이프라인", icon: "🧠" },
  gemini: { label: "Gemini & Google AI", desc: "Google Gemini API, Google AI Studio, 긴 컨텍스트·멀티모달 가이드", icon: "💎" }
};

export function classifyAiPost(post) {
  const text = ((post.slug || "") + " " + (post.title || "")).toLowerCase();
  if (text.includes("gemini")) return "gemini";
  if (text.includes("codex")) return "codex";
  return "claude";
}

// 레슨의 정규(canonical) 경로. AI 카테고리는 하위 폴더(/education/ai/{subcat}/{slug})가 정규 URL이며
// /education/ai/{slug}는 301로 여기로 리다이렉트된다. sitemap·rss·llms.txt는 반드시 이 경로를 써야
// 리다이렉트 체인 없이 정규 URL만 색인된다.
export function eduLessonPath(post) {
  if (post.category === "ai") return `/education/ai/${classifyAiPost(post)}/${post.slug}`;
  return `/education/${post.category}/${post.slug}`;
}

const eduNav = (current) =>
  localNav("교육", Object.entries(CATEGORIES).map(([key, cat]) => [`/education/${key}`, cat.label]), current);

const EDU_STYLE = `
  .cat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:12px;margin-top:24px;}
  .cat-card{display:flex;flex-direction:column;background:var(--surface);border-radius:var(--radius);padding:32px 30px;min-height:220px;color:var(--text);}
  .cat-card h3{font-size:21px;line-height:1.3;margin-bottom:8px;}
  .cat-card p{font-size:15px;line-height:1.5;color:var(--muted);margin-bottom:18px;}
  .cat-count{font-size:15px;color:var(--accent);margin-top:auto;}
  .cat-card:hover .cat-count{text-decoration:underline;}
  .breadcrumb{font-size:13px;color:var(--muted);margin-bottom:1rem;}
  .breadcrumb a{color:var(--muted);}
  .breadcrumb a:hover{color:var(--accent);}
  .lesson-nav{display:flex;justify-content:space-between;gap:1rem;margin-top:2.5rem;padding-top:1.5rem;border-top:1px solid var(--border);}
  .lesson-nav a{font-size:15px;max-width:45%;}
  .lesson-nav .dir{display:block;font-size:12px;color:var(--muted);margin-bottom:.2rem;}
  .stage-nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:0 0 48px;}
  .stage-nav a{display:flex;flex-direction:column;gap:4px;background:var(--surface);border-radius:var(--radius);padding:24px;color:var(--text);}
  .stage-nav strong{font-size:19px;}
  .stage-nav span{font-size:14px;color:var(--muted);line-height:1.45;}
  .stage-nav em{font-style:normal;font-size:14px;color:var(--accent);margin-top:8px;}
  .stage{margin-top:48px;scroll-margin-top:112px;}
  .stage h2{font-size:28px;letter-spacing:-.015em;}
  .board-sub{display:block;font-size:14px;font-weight:400;color:var(--muted);line-height:1.5;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  /* 홈·교육 허브: 전폭 타일 구성 */
  .hub{padding-top:48px;}
  .tile{background:var(--surface);text-align:center;padding:clamp(56px,8vw,104px) 22px;}
  .tile h1{font-size:clamp(36px,6.4vw,64px);max-width:14em;margin:0 auto 18px;}
  .tile .lead{font-size:clamp(18px,2.2vw,24px);line-height:1.45;max-width:36em;margin:0 auto;text-wrap:balance;}
  .tile .lead strong{font-weight:600;}
  .pills{display:flex;justify-content:center;flex-wrap:wrap;gap:14px;margin-top:28px;}
  .pill{font-size:17px;line-height:1;padding:13px 22px;border-radius:var(--pill);border:1px solid var(--accent);color:var(--accent);}
  .pill.fill{background:var(--accent-fill);border-color:var(--accent-fill);color:#fff;}
  .pill.fill:hover{background:#0077ed;}
  .promo{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px;}
  .promo .tile{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:clamp(48px,6vw,80px) 24px;}
  .promo h2{font-size:clamp(28px,4vw,40px);letter-spacing:-.02em;line-height:1.2;margin-bottom:10px;}
  .promo p{max-width:30em;line-height:1.5;text-wrap:balance;}
  .promo .wide{grid-column:1/-1;background:#000;color:#f5f5f7;}
  .promo .wide .pill:not(.fill){color:#2997ff;border-color:#2997ff;}
  .shade{background:var(--surface);padding-bottom:88px;scroll-margin-top:100px;}
  .shade .cat-card{background:#fff;}
  .band{max-width:1068px;margin:0 auto;padding:72px 22px 0;}
  .contact{padding-bottom:88px;}
  .band-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px 24px;}
  .band h2{font-size:clamp(28px,4vw,40px);letter-spacing:-.02em;line-height:1.2;}
  .band-head span,.band-head p{font-size:15px;color:var(--muted);}
  .search-box{display:flex;gap:8px;margin:24px 0;}
  .search-box input{flex:1;min-width:0;width:100%;font:inherit;font-size:17px;padding:12px 20px;border:1px solid var(--border-strong);border-radius:var(--pill);background:#fff;color:var(--text);}
  .search-box button{font:inherit;font-size:15px;flex:none;padding:12px 22px;border:0;border-radius:var(--pill);background:var(--accent-fill);color:#fff;cursor:pointer;}
  .search-box form{display:flex;gap:8px;width:100%;}
  .contact .cat-count{overflow-wrap:anywhere;}
  .post-meta{margin:4px 0 24px;font-size:14px;color:var(--muted);}
  @media(max-width:734px){.promo{grid-template-columns:1fr;gap:8px;padding:8px 0;}}
`;

// D1의 "YYYY-MM-DD HH:MM:SS" 문자열에서 날짜만 쓴다
const isoDate = (s) => String(s).slice(0, 10);

export function renderEducationHub(counts, options = {}) {
  const isMainPage = options.isMainPage || false;
  const title = isMainPage ? "DAVHAVE — 실전 AI · 소프트웨어 공학 프로그래밍 교육 플랫폼" : "교육 | DAVHAVE";
  const description = "AI(Claude·OpenAI·Gemini), Python, Java, C언어, 소프트웨어 공학, 알고리즘, 자료구조, 데이터베이스 등 12개 전문 분야의 실전 개발자 학습 콘텐츠.";
  const canonical = isMainPage ? "https://davhave.com/" : "https://davhave.com/education";

  const totalLessons = Object.values(counts || {}).reduce((acc, c) => acc + (Number(c) || 0), 0);

  const cards = Object.entries(CATEGORIES)
    .map(
      ([key, cat]) => `
      <a class="cat-card edu-item-card" href="/education/${key}" data-title="${escapeHtml(cat.label)}" data-desc="${escapeHtml(cat.desc)}">
        <h3>${escapeHtml(cat.label)}</h3>
        <p>${escapeHtml(cat.desc)}</p>
        <span class="cat-count">${counts[key] || 0}개 레슨 수록 ›</span>
      </a>`
    )
    .join("");

  const aiTiles = Object.entries(AI_SUBCATEGORIES).map(([key, sub]) => `
      <div class="tile${key === "claude" ? " wide" : ""}">
        <h2>${escapeHtml(sub.label)}</h2>
        <p>${escapeHtml(sub.desc)}</p>
        <div class="pills"><a class="pill${key === "claude" ? " fill" : ""}" href="/education/ai/${key}">AI 레슨 바로가기</a></div>
      </div>`).join("");

  const heroSection = `
    <header class="tile">
      ${isMainPage ? `
      <h1>실전 소프트웨어 공학 &amp; AI 프로그래밍 아카데미</h1>
      <p class="lead">현업 실무에서 바로 활용할 수 있는 <strong>12대 개발 도메인 전문 커리큘럼</strong>과 <strong>${totalLessons || 350}개 실전 레슨</strong>을 체계적으로 제공합니다.</p>` : `
      <h1>교육</h1>
      <p class="lead">${escapeHtml(description)}</p>`}
      <div class="pills">
        <a class="pill fill" href="#curriculum">커리큘럼 보기</a>
        <a class="pill" href="/education/ai">AI 전체 레슨</a>
      </div>
    </header>`;

  const contacts = [
    ["dev@davhave.com", "소프트웨어 &amp; AI 개발 문의", "웹·모바일 플랫폼 구축, 엣지 인프라, B2B 엔지니어링 계산기, AI 에이전트 외주 개발 및 협업"],
    ["edu@davhave.com", "기업·대학·개인 코딩 교육 문의", "AI 프롬프트 실무, Python, Java, C언어, CS 전산 이론, 맞춤형 사내 임직원 부트캠프 출강"],
    ["contact@davhave.com", "일반 문의 &amp; 비즈니스 제휴", "DAVHAVE 플랫폼 서비스 이용, 파트너십 제안, 기고 및 기타 일반 문의"],
  ].map(([mail, label, text]) => `
        <a class="cat-card" href="mailto:${mail}">
          <h3>${label}</h3>
          <p>${text}</p>
          <span class="cat-count">${mail}</span>
        </a>`).join("");

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({ title, description: isMainPage ? description : "DAVHAVE 교육 커리큘럼 — 12개 과목의 레슨을 입문·핵심·실전 3단계 순서로 학습합니다.", canonical, ogType: "website", extraJsonLd: isMainPage ? { "@context": "https://schema.org", "@graph": [
  { "@type": "Organization", "@id": "https://davhave.com/#org", name: "DAVHAVE", url: "https://davhave.com/", logo: "https://davhave.com/apple-touch-icon.png" },
  { "@type": "WebSite", "@id": "https://davhave.com/#website", name: "DAVHAVE", url: "https://davhave.com/", inLanguage: "ko", publisher: { "@id": "https://davhave.com/#org" } },
] } : undefined })}<style>${EDU_STYLE}</style></head>
<body>
  ${navBar(isMainPage ? "/education" : "/", isMainPage ? "전체 커리큘럼" : "← 홈")}
  ${eduNav("")}
  <main class="hub">
    ${heroSection}

    <section class="promo" aria-label="AI 집중 탐구">
      ${aiTiles}
    </section>

    <section class="shade" id="curriculum"><div class="band">
      <div class="band-head">
        <h2>12대 정규 교육 커리큘럼</h2>
        <span id="edu-card-count">총 12개 카테고리</span>
      </div>
      <div class="search-box">
        <input type="search" id="edu-filter-input" aria-label="커리큘럼 검색" placeholder="과목 검색 (예: 파이썬, 알고리즘, DB)" oninput="filterEduCards(this.value)" />
      </div>
      <div class="cat-grid" id="edu-cards-grid">${cards}</div>
    </div></section>

    ${isMainPage ? `
    <section class="band contact">
      <div class="band-head">
        <h2>프로젝트 개발 및 교육 문의</h2>
        <p>수신된 메일은 전담 엔지니어에게 실시간 전달되어 신속히 검토 및 회신드립니다.</p>
      </div>
      <div class="cat-grid">${contacts}
      </div>
    </section>` : `<div class="band"></div>`}
  </main>
  ${renderFooter()}
  <script>
    function filterEduCards(q) {
      q = (q || '').toLowerCase().trim();
      var cards = document.querySelectorAll('.edu-item-card');
      var visible = 0;
      cards.forEach(function(c) {
        var t = (c.getAttribute('data-title') || '').toLowerCase();
        var d = (c.getAttribute('data-desc') || '').toLowerCase();
        var hit = !q || t.includes(q) || d.includes(q);
        c.style.display = hit ? '' : 'none';
        if (hit) visible++;
      });
      var cntEl = document.getElementById('edu-card-count');
      if (cntEl) cntEl.textContent = q ? visible + '개 카테고리 표시됨' : '총 12개 카테고리';
    }
  </script>
</body>
</html>`;
}

export function renderEducationCategory({ category, subcat = null, posts }) {
  const cat = CATEGORIES[category] || { label: category, desc: "" };
  let displayTitle = cat.label;
  let displayDesc = cat.desc;
  let canonicalUrl = `https://davhave.com/education/${category}`;

  if (category === "ai" && subcat && AI_SUBCATEGORIES[subcat]) {
    const sub = AI_SUBCATEGORIES[subcat];
    displayTitle = `AI — ${sub.label}`;
    displayDesc = sub.desc;
    canonicalUrl = `https://davhave.com/education/ai/${subcat}`;
  }

  let filteredPosts = posts;
  if (category === "ai" && subcat) {
    filteredPosts = posts.filter(p => classifyAiPost(p) === subcat);
  }

  const title = `${displayTitle} | DAVHAVE 교육`;
  const description = displayDesc.length >= 50 ? displayDesc : `${displayDesc.replace(/\.$/, "")}. ${filteredPosts.length}개 레슨을 입문·핵심·실전 3단계 순서로 학습합니다.`;

  let subcatSection = "";
  if (category === "ai") {
    subcatSection = `
      <div style="margin: 1.8rem 0 2.5rem;">
        <h3 style="font-size:1.05rem; color:var(--accent2); margin-bottom:.9rem; font-family:var(--mono);">AI 하위 전문 폴더 (Sub-Directories)</h3>
        <div class="cat-grid" style="margin-top:0; grid-template-columns:repeat(auto-fit,minmax(220px,1fr));">
          ${Object.entries(AI_SUBCATEGORIES).map(([key, sub]) => {
            const isSelected = subcat === key;
            const count = posts.filter(p => classifyAiPost(p) === key).length;
            return `
              <a class="cat-card" href="/education/ai/${key}" style="${isSelected ? 'border-color:var(--accent); background:var(--surface);' : ''}">
                                <h3 style="font-size:1.1rem; margin-bottom:.3rem;">${escapeHtml(sub.label)}</h3>
                <p style="font-size:.82rem; margin-bottom:.8rem;">${escapeHtml(sub.desc)}</p>
                <div class="cat-count">${count}개 레슨 전문 수록 →</div>
              </a>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  const row = (p, i) => {
    const sub = category === "ai" ? classifyAiPost(p) : "";
    return `
        <a class="board-row" href="${eduLessonPath(p)}">
          <span class="board-num">${String(i + 1).padStart(2, "0")}</span>
          <span class="board-title">${sub ? `<span class="tag-inline">${sub.toUpperCase()}</span>` : ""}${escapeHtml(p.title)}${p.excerpt ? `<small class="board-sub">${escapeHtml(p.excerpt)}</small>` : ""}</span>
        </a>`;
  };

  // 레슨 순서(order_index)를 그대로 세 단계로 나눈다.
  const size = Math.ceil(filteredPosts.length / 3);
  const stages = [
    ["입문", "개념과 용어를 잡는 단계"],
    ["핵심", "원리를 이해하고 직접 적용하는 단계"],
    ["실전", "설계·문제 해결·프로젝트 단계"],
  ]
    .map(([name, goal], n) => ({ name, goal, list: filteredPosts.slice(n * size, (n + 1) * size), start: n * size }))
    .filter((st) => st.list.length);

  const items = filteredPosts.length
    ? `<nav class="stage-nav" aria-label="학습 단계">${stages
        .map((st, n) => `<a href="#stage-${n + 1}"><strong>${n + 1}단계 · ${st.name}</strong><span>${st.goal}</span><em>${st.list.length}개 레슨</em></a>`)
        .join("")}</nav>${stages
        .map(
          (st, n) => `
      <section class="stage" id="stage-${n + 1}">
        <h2>${n + 1}단계 · ${st.name}</h2>
        <div class="board">${st.list.map((p, i) => row(p, st.start + i)).join("")}</div>
      </section>`
        )
        .join("")}`
    : `<div class="empty">레슨을 준비 중입니다.</div>`;

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({
    title,
    description,
    canonical: canonicalUrl,
    ogType: "website",
  })}<style>${EDU_STYLE}</style></head>
<body>
  ${navBar("/education", "← 교육 메인")}
  ${eduNav(typeof category === "string" ? `/education/${category}` : "")}
  <main class="wrap">
    <div class="breadcrumb">
      <a href="/education">교육</a> / 
      <a href="/education/${category}">${escapeHtml(cat.label)}</a>
      ${subcat && AI_SUBCATEGORIES[subcat] ? ` / <a href="/education/ai/${subcat}">${escapeHtml(AI_SUBCATEGORIES[subcat].label)}</a>` : ""}
    </div>
    <span class="eyebrow">education & ai</span>
    <h1>${escapeHtml(displayTitle)}</h1>
    <p class="desc">${escapeHtml(description)}</p>

    ${subcatSection}

    <div class="search-box">
      <input type="text" id="searchInput" placeholder="레슨 검색..." />
      <button id="searchBtn">검색</button>
    </div>
    <div id="lessonList">${items}</div>
    <script>
      const searchInput = document.getElementById('searchInput');
      const searchBtn = document.getElementById('searchBtn');
      const lessonList = document.getElementById('lessonList');
      async function search() {
        const q = searchInput.value.trim();
        if (!q) {
          location.reload();
          return;
        }
        const res = await fetch('/api/search?q=' + encodeURIComponent(q) + '&kind=education');
        const data = await res.json();
        if (!data.posts.length) {
          lessonList.innerHTML = '<div class="empty">검색 결과가 없습니다.</div>';
          return;
        }
        function classify(p) {
          const t = ((p.slug || '') + ' ' + (p.title || '')).toLowerCase();
          if (t.includes('gemini')) return 'gemini';
          if (t.includes('codex')) return 'codex';
          return 'claude';
        }
        lessonList.innerHTML = '<div class="board">' + data.posts.map((p, i) => {
          const href = p.category === 'ai' ? '/education/ai/' + classify(p) + '/' + p.slug : '/education/' + p.category + '/' + p.slug;
          return \`
          <a class="board-row" href="\${href}">
            <span class="board-num">\${String(i + 1).padStart(2, '0')}</span>
            <span class="board-title">\${p.title}</span>
          </a>\`;
        }).join('') + '</div>';
      }
      searchBtn.addEventListener('click', search);
      searchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') search(); });
    </script>
  </main>
  ${renderFooter()}
</body>
</html>`;
}

export function renderLesson({ post, prev, next }) {
  const cat = CATEGORIES[post.category] || { label: post.category };
  const subcat = post.category === "ai" ? classifyAiPost(post) : null;
  const url = subcat 
    ? `https://davhave.com/education/ai/${subcat}/${post.slug}`
    : `https://davhave.com/education/${post.category}/${post.slug}`;
  const title = post.seo_title || post.title;
  const description = post.seo_description || post.excerpt || "";
  const crumbs = [
    { "@type": "ListItem", position: 1, name: "교육", item: "https://davhave.com/education" },
    { "@type": "ListItem", position: 2, name: cat.label, item: `https://davhave.com/education/${post.category}` },
  ];
  if (subcat && AI_SUBCATEGORIES[subcat]) {
    crumbs.push({ "@type": "ListItem", position: 3, name: AI_SUBCATEGORIES[subcat].label, item: `https://davhave.com/education/ai/${subcat}` });
  }
  crumbs.push({ "@type": "ListItem", position: crumbs.length + 1, name: post.title, item: url });

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: post.title,
      description,
      url,
      learningResourceType: "lesson",
      about: cat.label,
      provider: { "@type": "Organization", name: "DAVHAVE", url: "https://davhave.com/" },
      author: { "@type": "Person", name: "Oscar Lee", url: "https://davhave.com/" },
      ...(post.published_at ? { datePublished: isoDate(post.published_at) } : {}),
      ...(post.updated_at ? { dateModified: isoDate(post.updated_at) } : {}),
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs },
  ];

  const backUrl = subcat ? `/education/ai/${subcat}` : `/education/${post.category}`;
  const backLabel = subcat && AI_SUBCATEGORIES[subcat] ? AI_SUBCATEGORIES[subcat].label : cat.label;

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({ title, description, canonical: url, ogImage: post.cover_image_url, extraJsonLd: jsonLd })}<style>${EDU_STYLE}</style></head>
<body>
  ${navBar(backUrl, `← ${escapeHtml(backLabel)}`)}
  ${eduNav(`/education/${post.category}`)}
  <main class="wrap">
    <div class="breadcrumb">
      <a href="/education">교육</a> / 
      <a href="/education/${post.category}">${escapeHtml(cat.label)}</a>
      ${subcat && AI_SUBCATEGORIES[subcat] ? ` / <a href="/education/ai/${subcat}">${escapeHtml(AI_SUBCATEGORIES[subcat].label)}</a>` : ""}
    </div>
    <span class="eyebrow">education & ai</span>
    <h1>${escapeHtml(post.title)}</h1>
    <p class="post-meta">작성 Oscar Lee${post.updated_at ? ` · 수정 <time datetime="${isoDate(post.updated_at)}">${isoDate(post.updated_at)}</time>` : ""}</p>
    ${post.cover_image_url ? `<img class="cover" src="${escapeHtml(post.cover_image_url)}" alt="${escapeHtml(post.title)}" />` : ""}
    <div id="toc-placeholder"></div>
    <article id="article-body">${(post.content_html || post.content_md || "").replace(/<h1(\s[^>]*)?>/gi, "<h2$1>").replace(/<\/h1>/gi, "</h2>")}</article>
    
    <div class="cta-card">
      <h3>🎓 DAVHAVE AI & 모바일 개발 마스터링</h3>
      <p>AI 및 마스터 가이드 수강 중 도움이 필요하시거나 사내 AI 교육 및 에이전트 도입 컨설팅이 필요하신가요?</p>
      <a class="cta-btn" href="mailto:useapp.davhave@gmail.com">AI 마스터 문의하기 →</a>
    </div>

    <div class="share-row">
      <span class="share-label">공유하기</span>
      <button class="copy-btn" id="copy-btn">📋 링크 복사</button>
      <button class="native-share-btn" id="native-share-btn" style="display:none;">📱 공유</button>
      <a class="share-x-btn" id="share-x" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(url)}" target="_blank" rel="noopener">𝕏 트위터</a>
      <a class="share-kakao-btn" id="share-kakao" href="https://story.kakao.com/share?url=${encodeURIComponent(url)}" target="_blank" rel="noopener">🟡 카카오</a>
      <a class="share-linkedin-btn" id="share-linkedin" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}" target="_blank" rel="noopener">in 링크드인</a>
    </div>
    <div id="toast" class="dh-toast">링크가 클립보드에 복사되었습니다! ✓</div>

    <section class="related-section">
      <h3 class="related-title">📚 관련 학습 리소스 & 실전 프로젝트</h3>
      <div class="related-grid">
        <a class="related-card" href="${backUrl}">
          <span class="related-badge">${escapeHtml(backLabel)} 커리큘럼</span>
          <h4>${escapeHtml(backLabel)} 전체 마스터 코스 목차</h4>
          <p>이론부터 실무 프로젝트까지 단계별 실습 아티클 전체 보기.</p>
        </a>
        <a class="related-card" href="/projects">
          <span class="related-badge">실전 프로덕트</span>
          <h4>DAVHAVE 엔지니어링 프로젝트</h4>
          <p>엣지 인프라, 공학 시험 플랫폼, 모바일 앱 실제 상용화 빌드 스펙.</p>
        </a>
        <a class="related-card" href="/services">
          <span class="related-badge">전문 서비스</span>
          <h4>시스템 아키텍처 & 기술 컨설팅</h4>
          <p>고성능 웹/앱 설계 및 엣지 클라우드 엔지니어링 문의.</p>
        </a>
      </div>
    </section>

    <div class="lesson-nav">
      <a href="${prev ? (post.category === 'ai' ? `/education/ai/${classifyAiPost(prev)}/${escapeHtml(prev.slug)}` : `/education/${post.category}/${escapeHtml(prev.slug)}`) : "#"}" ${prev ? "" : 'style="visibility:hidden;"'}>
        <span class="dir">← 이전 레슨</span>${prev ? escapeHtml(prev.title) : ""}
      </a>
      <a href="${next ? (post.category === 'ai' ? `/education/ai/${classifyAiPost(next)}/${escapeHtml(next.slug)}` : `/education/${post.category}/${escapeHtml(next.slug)}`) : "#"}" ${next ? "" : 'style="visibility:hidden;"'} style="text-align:right;">
        <span class="dir">다음 레슨 →</span>${next ? escapeHtml(next.title) : ""}
      </a>
    </div>
  </main>
  ${renderFooter()}
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('article table').forEach(tbl => {
        const wrap = document.createElement('div');
        wrap.className = 'table-wrapper';
        tbl.parentNode.insertBefore(wrap, tbl);
        wrap.appendChild(tbl);
      });

      document.querySelectorAll('article pre').forEach(pre => {
        const wrapper = document.createElement('div');
        wrapper.className = 'code-block-wrapper';
        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.appendChild(pre);

        const btn = document.createElement('button');
        btn.className = 'code-copy-btn';
        btn.textContent = 'Copy';
        btn.addEventListener('click', async () => {
          const codeText = pre.querySelector('code')?.innerText || pre.innerText;
          try {
            await navigator.clipboard.writeText(codeText);
            btn.textContent = 'Copied! ✓';
            setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
          } catch (e) {
            btn.textContent = 'Failed';
          }
        });
        wrapper.appendChild(btn);
      });

      const article = document.getElementById('article-body');
      const headings = article.querySelectorAll('h2, h3');
      if (headings.length >= 3) {
        const tocBox = document.createElement('div');
        tocBox.className = 'toc-box';
        let html = '<div class="toc-title">📋 레슨 목차 (Table of Contents)</div><ul class="toc-list">';
        headings.forEach((h, i) => {
          const id = 'heading-' + i;
          h.id = id;
          const isH3 = h.tagName.toLowerCase() === 'h3';
          html += \`<li class="\${isH3 ? 'toc-h3' : ''}"><a href="#\${id}">\${h.innerText}</a></li>\`;
        });
        html += '</ul>';
        tocBox.innerHTML = html;
        document.getElementById('toc-placeholder').appendChild(tocBox);
      }

      // Toast notification helper
      const toast = document.getElementById('toast');
      function showToast(msg) {
        if (!toast) return;
        if (msg) toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => { toast.classList.remove('show'); }, 2200);
      }

      // Native Share API check
      const nativeBtn = document.getElementById('native-share-btn');
      if (navigator.share && nativeBtn) {
        nativeBtn.style.display = 'inline-flex';
        nativeBtn.addEventListener('click', async () => {
          try {
            await navigator.share({ title: ${JSON.stringify(post.title)}, url: ${JSON.stringify(url)} });
          } catch (e) {}
        });
      }

      // Copy link handler
      const copyBtn = document.getElementById('copy-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(${JSON.stringify(url)});
            showToast('링크가 클립보드에 복사되었습니다! ✓');
          } catch (e) {
            showToast('클립보드 복사에 실패했습니다.');
          }
        });
      }
    });
  </script>
</body>
</html>`;
}
