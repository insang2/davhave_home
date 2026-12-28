import { escapeHtml, head, navBar, renderFooter, localNav, STUDIO_NAV } from "./render.js";
import { projects } from "./projects.js";

const PORTFOLIO_STYLE = `
  .case-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:1.5rem;margin-top:2rem;}
  .case-card{display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);
    overflow:hidden;transition:transform .25s,box-shadow .25s,border-color .25s;}
  .case-card:hover{transform:translateY(-4px);border-color:var(--border-strong);box-shadow:0 16px 40px rgba(0,0,0,.08);}
  .case-card-media{display:block;}
  .case-card img{width:100%;height:185px;object-fit:cover;object-position:center;display:block;border-bottom:1px solid var(--border);}
  .case-card .body{padding:1.35rem 1.45rem 1.45rem;display:flex;flex-direction:column;flex:1;}
  .case-card .client{font-size:1.06rem;font-weight:700;margin-bottom:.35rem;color:var(--text);}
  .case-card .client a{color:inherit;text-decoration:none;}
  .case-card .client a:hover{color:var(--accent);}
  .case-card .tagline{font-size:.82rem;color:var(--accent);font-family:var(--mono);margin-bottom:.55rem;line-height:1.45;}
  .case-card .summary{font-size:.87rem;color:var(--muted);line-height:1.58;}
  .case-card .card-chips{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.85rem;}
  .case-card .card-chip{font-family:var(--mono);font-size:.7rem;color:var(--muted);border:1px solid var(--border);
    padding:.16rem .5rem;border-radius:6px;}
  .card-quick-links{margin-top:.95rem;padding-top:.8rem;border-top:1px dashed var(--border);display:flex;flex-wrap:wrap;gap:.4rem;}
  .card-quick-links a{font-size:.75rem;color:var(--accent2);background:var(--surface);border:1px solid var(--border);
    padding:.22rem .58rem;border-radius:999px;text-decoration:none;transition:border-color .15s,color .15s;}
  .card-quick-links a:hover{border-color:var(--accent);color:var(--accent);}
  .card-actions{margin-top:auto;padding-top:1rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.6rem;}
  .card-detail-link{font-size:.84rem;font-weight:700;color:var(--text);text-decoration:none;}
  .card-detail-link:hover{color:var(--accent);}
  .card-ext-link{font-family:var(--mono);font-size:.76rem;font-weight:600;color:var(--accent);text-decoration:none;}
  .card-ext-link:hover{text-decoration:underline;}
  .backlink-hub-box{margin-top:3.2rem;padding:1.8rem 2rem;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);}
  .backlink-hub-box h2{font-size:1.2rem;font-weight:700;margin:0 0 .45rem;}
  .backlink-hub-desc{font-size:.88rem;color:var(--muted);margin:0 0 1.35rem;line-height:1.6;}
  .backlink-dir-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.1rem;}
  .backlink-dir-col{background:#fff;border:1px solid var(--border);border-radius:12px;padding:1.15rem 1.25rem;}
  .backlink-dir-head{display:flex;align-items:baseline;justify-content:space-between;gap:.5rem;margin-bottom:.65rem;padding-bottom:.5rem;border-bottom:1px solid var(--border);}
  .backlink-dir-head a{font-size:.96rem;font-weight:700;color:var(--text);}
  .backlink-dir-head a:hover{color:var(--accent);}
  .backlink-dir-domain{font-family:var(--mono);font-size:.72rem;color:var(--accent);}
  .backlink-dir-list{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:.45rem;}
  .backlink-dir-list a{font-size:.84rem;color:var(--muted);display:flex;justify-content:space-between;gap:.4rem;}
  .backlink-dir-list a:hover{color:var(--accent);text-decoration:underline;}
  .detail-cover{width:100%;border-radius:var(--radius);border:1px solid var(--border);margin-bottom:2rem;
    max-height:420px;object-fit:cover;object-position:center;}
  .editorial-box{margin:1.75rem 0;padding:1.45rem 1.65rem;background:var(--surface);border:1px solid var(--border);
    border-left:3px solid var(--accent);border-radius:var(--radius);}
  .editorial-box p{margin:0 0 .9rem;line-height:1.8;font-size:.95rem;color:var(--text);}
  .editorial-box p:last-child{margin-bottom:0;}
  .editorial-box a{color:var(--accent);font-weight:600;text-decoration:underline;text-underline-offset:3px;}
  .metric-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.85rem;margin:1.75rem 0 2rem;}
  .metric-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1rem 1.15rem;}
  .metric-val{font-family:var(--mono);font-size:1.35rem;font-weight:800;color:var(--accent);line-height:1.2;}
  .metric-lbl{font-size:.8rem;color:var(--muted);margin-top:.3rem;}
  .stack-row{display:flex;flex-wrap:wrap;gap:.5rem;margin:1.5rem 0;}
  .stack-chip{font-family:var(--mono);font-size:.75rem;color:var(--accent2);border:1px solid var(--border-strong);
    background:var(--surface);padding:.3rem .8rem;border-radius:100px;}
  .section-heading{margin-top:2.5rem;margin-bottom:1rem;font-size:1.18rem;font-weight:700;
    padding-bottom:.55rem;border-bottom:1px solid var(--border);}
  .tech-grid{display:grid;grid-template-columns:1fr;gap:1rem;margin:1.25rem 0 1.75rem;}
  .tech-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1.2rem 1.35rem;}
  .tech-cat{font-family:var(--mono);font-size:.72rem;font-weight:700;color:var(--accent);
    text-transform:uppercase;letter-spacing:.04em;margin-bottom:.35rem;}
  .tech-title{font-size:1rem;font-weight:700;color:var(--text);margin-bottom:.45rem;}
  .tech-desc{font-size:.9rem;color:var(--muted);line-height:1.65;margin:0;}
  .feature-list{margin:1.25rem 0;padding:0;list-style:none;}
  .feature-list li{padding:.65rem 0;border-bottom:1px solid var(--border);color:var(--text);font-size:.92rem;
    display:flex;gap:.6rem;line-height:1.55;}
  .feature-list li::before{content:'✓';color:var(--accent);font-weight:700;flex-shrink:0;}
  .pages-group{margin:1.5rem 0 2rem;}
  .pages-group h4{font-size:.96rem;font-weight:700;color:var(--text);margin:0 0 .7rem;display:flex;align-items:center;gap:.45rem;}
  .pages-group h4::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--accent);display:inline-block;}
  .pages-list{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:.75rem;}
  .page-item a{display:block;height:100%;background:var(--surface);border:1px solid var(--border);border-radius:10px;
    padding:.95rem 1.1rem;transition:border-color .2s,transform .2s,box-shadow .2s;}
  .page-item a:hover{border-color:var(--border-strong);transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,.06);}
  .page-item-head{display:flex;align-items:baseline;justify-content:space-between;gap:.5rem;margin-bottom:.3rem;}
  .page-item-title{font-weight:700;font-size:.92rem;color:var(--text);}
  .page-item-arrow{font-family:var(--mono);font-size:.8rem;color:var(--accent);flex-shrink:0;}
  .page-item-url{font-family:var(--mono);font-size:.73rem;color:var(--accent2);word-break:break-all;margin-bottom:.4rem;}
  .page-item-desc{font-size:.82rem;color:var(--muted);line-height:1.5;margin:0;}
  .faq-list{display:flex;flex-direction:column;gap:.85rem;margin:1.25rem 0 2rem;}
  .faq-item{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1.1rem 1.3rem;}
  .faq-q{font-size:.95rem;font-weight:700;color:var(--text);margin:0 0 .45rem;}
  .faq-a{font-size:.88rem;color:var(--muted);line-height:1.65;margin:0;}
  .related-portfolio{margin-top:2.8rem;padding-top:2rem;border-top:1px solid var(--border);}
  .related-portfolio h2{font-size:1.12rem;font-weight:700;margin:0 0 1rem;}
  .rel-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:.9rem;}
  .rel-card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1.05rem 1.2rem;display:flex;flex-direction:column;gap:.4rem;}
  .rel-card-title{font-weight:700;font-size:.92rem;color:var(--text);}
  .rel-card-desc{font-size:.8rem;color:var(--muted);line-height:1.5;margin:0;}
  .rel-card-links{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:.35rem;font-size:.78rem;}
  .rel-card-links a{color:var(--accent);font-weight:600;}
  .action-row{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:2rem;}
  .visit-btn{display:inline-flex;align-items:center;gap:.5rem;padding:.78rem 1.6rem;
    background:var(--accent-fill);color:#fff;border-radius:10px;font-weight:600;
    font-size:.9rem;}
  .visit-btn-sub{display:inline-flex;align-items:center;gap:.5rem;padding:.78rem 1.4rem;
    background:var(--surface);color:var(--text);border:1px solid var(--border-strong);border-radius:10px;
    font-weight:600;font-size:.9rem;}
  .verify-note{margin-top:2rem;padding:1rem 1.2rem;border:1px solid var(--border);border-radius:var(--radius);
    background:var(--surface);color:var(--muted);font-size:.82rem;line-height:1.6;}
`;

function isExternalSite(url = "") {
  return /^https?:\/\//.test(url) && !url.startsWith("https://davhave.com");
}

function hostOf(url = "") {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function renderEditorialParagraphs(paragraphs) {
  if (!Array.isArray(paragraphs) || !paragraphs.length) return "";
  const body = paragraphs
    .map((segments) => {
      const html = segments
        .map((seg) => {
          if (typeof seg === "string") return escapeHtml(seg);
          const ext = isExternalSite(seg.url);
          return `<a href="${escapeHtml(seg.url)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${escapeHtml(seg.label)}</a>`;
        })
        .join("");
      return `<p>${html}</p>`;
    })
    .join("");
  return `<section class="editorial-box" aria-label="핵심 서비스 및 기술 요약">${body}</section>`;
}

export function renderPortfolioHub() {
  const title = "포트폴리오 | DAVHAVE";
  const description = "DAVHAVE가 직접 설계·개발한 클라이언트 웹사이트 및 자체 플랫폼 사례 모음 — 상속증여센터, 법인세무센터, 일공삼택스, AI·엣지 웹·모바일 앱.";

  const visibleProjects = projects.filter((p) => p.slug !== "kconstrade");
  const externalClients = visibleProjects.filter((p) => isExternalSite(p.siteUrl));

  const cards = visibleProjects
    .map((p) => {
      const ext = isExternalSite(p.siteUrl);
      const quickHtml =
        Array.isArray(p.quickLinks) && p.quickLinks.length
          ? `<div class="card-quick-links">${p.quickLinks
              .map((q) => `<a href="${escapeHtml(q.url)}" target="_blank" rel="noopener">${escapeHtml(q.title)} ↗</a>`)
              .join("")}</div>`
          : "";
      return `
    <article class="case-card">
      <a class="case-card-media" href="/portfolio/${escapeHtml(p.slug)}">
        <img src="${escapeHtml(p.coverImage)}" alt="${escapeHtml(p.clientName)} 스크린샷" loading="lazy" />
      </a>
      <div class="body">
        <h2 class="client"><a href="/portfolio/${escapeHtml(p.slug)}">${escapeHtml(p.clientName)}</a></h2>
        <div class="tagline">${escapeHtml(p.tagline)}</div>
        <div class="summary">${escapeHtml(p.summary)}</div>
        <div class="card-chips">${p.stack.slice(0, 4).map((s) => `<span class="card-chip">${escapeHtml(s)}</span>`).join("")}</div>
        ${quickHtml}
        <div class="card-actions">
          <a class="card-detail-link" href="/portfolio/${escapeHtml(p.slug)}">기술·사례 상세 보기 →</a>
          ${
            ext
              ? `<a class="card-ext-link" href="${escapeHtml(p.siteUrl)}" target="_blank" rel="noopener" title="${escapeHtml(p.anchorLabel || p.clientName)}">${escapeHtml(hostOf(p.siteUrl))} ↗</a>`
              : ""
          }
        </div>
      </div>
    </article>`;
    })
    .join("");

  const backlinkDirHtml = externalClients.length
    ? `
    <section class="backlink-hub-box" aria-label="라이브 클라이언트 핵심 페이지 바로가기">
      <h2>라이브 클라이언트 사이트 · 핵심 페이지 디렉토리</h2>
      <p class="backlink-hub-desc">
        DAVHAVE가 설계·구축해 현재 운영 중인 세무·비즈니스 클라이언트 사이트의 대표 서비스와 계산기·법령·자료실 페이지로 바로 이동할 수 있습니다.
        전체 링크 아카이브는 <a href="/content" style="font-weight:700;text-decoration:underline;">콘텐츠 허브(/content)</a>에서도 확인할 수 있습니다.
      </p>
      <div class="backlink-dir-grid">
        ${externalClients
          .map((p) => {
            const topLinks = Array.isArray(p.internalPages)
              ? p.internalPages.flatMap((g) => g.links).slice(0, 6)
              : p.quickLinks || [];
            return `
          <div class="backlink-dir-col">
            <div class="backlink-dir-head">
              <a href="${escapeHtml(p.siteUrl)}" target="_blank" rel="noopener">${escapeHtml(p.anchorLabel || p.clientName)}</a>
              <span class="backlink-dir-domain">${escapeHtml(hostOf(p.siteUrl))}</span>
            </div>
            <ul class="backlink-dir-list">
              ${topLinks
                .map(
                  (l) =>
                    `<li><a href="${escapeHtml(l.url)}" target="_blank" rel="noopener"><span>${escapeHtml(l.title)}</span><span>↗</span></a></li>`
                )
                .join("")}
              <li><a href="/portfolio/${escapeHtml(p.slug)}" style="color:var(--text);font-weight:700;"><span>→ ${escapeHtml(p.clientName)} 기술 스택·개발 상세</span></a></li>
            </ul>
          </div>`;
          })
          .join("")}
      </div>
    </section>`
    : "";

  const hubJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: "https://davhave.com/" },
          { "@type": "ListItem", position: 2, name: "포트폴리오", item: "https://davhave.com/portfolio" },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "DAVHAVE 포트폴리오",
        description,
        url: "https://davhave.com/portfolio",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects
            .filter((p) => p.slug !== "kconstrade")
            .map((p, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: p.clientName,
              url: `https://davhave.com/portfolio/${p.slug}`,
              item: {
                "@type": "CreativeWork",
                name: p.clientName,
                description: p.summary,
                url: isExternalSite(p.siteUrl) ? p.siteUrl : `https://davhave.com/portfolio/${p.slug}`,
                sameAs: isExternalSite(p.siteUrl) ? p.siteUrl : undefined,
              },
            })),
        },
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({ title, description, canonical: "https://davhave.com/portfolio", ogType: "website", extraJsonLd: hubJsonLd })}<style>${PORTFOLIO_STYLE}</style></head>
<body>
  ${navBar("/", "← 홈")}
  ${localNav("스튜디오", STUDIO_NAV, "/portfolio")}
  <main class="wrap">
    <span class="eyebrow">portfolio</span>
    <h1>포트폴리오</h1>
    <p class="desc">${escapeHtml(description)}</p>
    <div class="case-grid">${cards}</div>
    ${backlinkDirHtml}
  </main>
  ${renderFooter()}
</body>
</html>`;
}

export function renderPortfolioDetail(project) {
  const url = `https://davhave.com/portfolio/${project.slug}`;
  const title = `${project.clientName} 개발 사례 | DAVHAVE 포트폴리오`;
  const description = project.summary;
  const ext = isExternalSite(project.siteUrl);

  const hasPart = Array.isArray(project.internalPages)
    ? project.internalPages.flatMap((g) =>
        g.links.map((l) => ({
          "@type": "WebPage",
          name: l.title,
          description: l.desc,
          url: l.url,
        }))
      )
    : undefined;

  const creativeWorkLd = {
    "@type": "CreativeWork",
    name: `${project.clientName} 웹사이트 개발`,
    headline: project.tagline,
    description: project.summary,
    url,
    mainEntityOfPage: project.siteUrl,
    ...(ext ? { sameAs: [project.siteUrl] } : {}),
    keywords: project.stack.join(", "),
    image: `https://davhave.com${project.coverImage}`,
    creator: { "@type": "Person", name: "Oscar Lee", url: "https://davhave.com/" },
    ...(hasPart && hasPart.length ? { hasPart } : {}),
  };

  const graph = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: "https://davhave.com/" },
        { "@type": "ListItem", position: 2, name: "포트폴리오", item: "https://davhave.com/portfolio" },
        { "@type": "ListItem", position: 3, name: project.clientName, item: url },
      ],
    },
    creativeWorkLd,
  ];

  if (Array.isArray(project.faqs) && project.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: project.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  const editorialHtml = renderEditorialParagraphs(project.editorialParagraphs);

  const highlightsHtml =
    Array.isArray(project.highlights) && project.highlights.length
      ? `<div class="metric-grid">${project.highlights
          .map(
            (m) => `
      <div class="metric-card">
        <div class="metric-val">${escapeHtml(m.value)}</div>
        <div class="metric-lbl">${escapeHtml(m.label)}</div>
      </div>`
          )
          .join("")}</div>`
      : "";

  const techDetailsHtml =
    Array.isArray(project.techDetails) && project.techDetails.length
      ? `
    <h2 class="section-heading">사용 기술 및 아키텍처 상세</h2>
    <div class="tech-grid">${project.techDetails
      .map(
        (t) => `
      <article class="tech-card">
        <div class="tech-cat">${escapeHtml(t.category)}</div>
        <h3 class="tech-title">${escapeHtml(t.title)}</h3>
        <p class="tech-desc">${escapeHtml(t.description)}</p>
      </article>`
      )
      .join("")}</div>`
      : "";

  const internalPagesHtml =
    Array.isArray(project.internalPages) && project.internalPages.length
      ? `
    <h2 class="section-heading">내부 주요 페이지 바로가기</h2>
    ${project.internalPages
      .map(
        (g) => `
      <section class="pages-group">
        <h4>${escapeHtml(g.group)}</h4>
        <ul class="pages-list">
          ${g.links
            .map((l) => {
              const linkExt = isExternalSite(l.url);
              return `
          <li class="page-item">
            <a href="${escapeHtml(l.url)}"${linkExt ? ' target="_blank" rel="noopener"' : ""}>
              <div class="page-item-head">
                <span class="page-item-title">${escapeHtml(l.title)}</span>
                <span class="page-item-arrow">${linkExt ? "↗" : "→"}</span>
              </div>
              <div class="page-item-url">${escapeHtml(l.url.replace(/^https?:\/\//, ""))}</div>
              <p class="page-item-desc">${escapeHtml(l.desc)}</p>
            </a>
          </li>`;
            })
            .join("")}
        </ul>
      </section>`
      )
      .join("")}`
      : "";

  const faqHtml =
    Array.isArray(project.faqs) && project.faqs.length
      ? `
    <h2 class="section-heading">자주 묻는 질문 (기술·구성 FAQ)</h2>
    <div class="faq-list">${project.faqs
      .map(
        (f) => `
      <div class="faq-item">
        <h3 class="faq-q">Q. ${escapeHtml(f.q)}</h3>
        <p class="faq-a">${escapeHtml(f.a)}</p>
      </div>`
      )
      .join("")}</div>`
      : "";

  const siblings = projects
    .filter((p) => p.slug !== project.slug && p.slug !== "kconstrade")
    .slice(0, 3);

  const relatedHtml = siblings.length
    ? `
    <section class="related-portfolio" aria-label="관련 포트폴리오 사례">
      <h2>다른 클라이언트 구축 사례 함께 보기</h2>
      <div class="rel-grid">
        ${siblings
          .map(
            (s) => `
        <div class="rel-card">
          <div class="rel-card-title">${escapeHtml(s.clientName)}</div>
          <p class="rel-card-desc">${escapeHtml(s.tagline)}</p>
          <div class="rel-card-links">
            <a href="/portfolio/${escapeHtml(s.slug)}">개발 사례 상세 →</a>
            ${
              isExternalSite(s.siteUrl)
                ? `<a href="${escapeHtml(s.siteUrl)}" target="_blank" rel="noopener">${escapeHtml(hostOf(s.siteUrl))} ↗</a>`
                : ""
            }
          </div>
        </div>`
          )
          .join("")}
      </div>
    </section>`
    : "";

  const isSelfUrl = project.siteUrl === url;
  const ctaHref = isSelfUrl
    ? `mailto:dev@davhave.com?subject=${encodeURIComponent(`[개발 문의] ${project.clientName} 유사 프로젝트`)}`
    : project.siteUrl;
  const ctaLabel = isSelfUrl
    ? `${project.clientName} 유사 프로젝트 개발 문의 →`
    : project.anchorLabel
    ? `${project.anchorLabel} 바로가기 →`
    : `${project.clientName} 사이트 방문하기 →`;

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({
    title,
    description,
    canonical: url,
    ogImage: `https://davhave.com${project.coverImage}`,
    extraJsonLd: jsonLd,
    ogType: "website",
  })}<style>${PORTFOLIO_STYLE}</style></head>
<body>
  ${navBar("/portfolio", "← 포트폴리오")}
  ${localNav("스튜디오", STUDIO_NAV, "/portfolio")}
  <main class="wrap">
    <span class="eyebrow">portfolio</span>
    <h1>${escapeHtml(project.clientName)}</h1>
    <p class="desc">${escapeHtml(project.tagline)}</p>
    <img class="detail-cover" src="${escapeHtml(project.coverImage)}" alt="${escapeHtml(project.clientName)} 스크린샷" />
    ${editorialHtml || `<p style="line-height:1.75;">${escapeHtml(project.intro)}</p>`}
    ${highlightsHtml}
    <div class="stack-row">${project.stack.map((s) => `<span class="stack-chip">${escapeHtml(s)}</span>`).join("")}</div>
    ${techDetailsHtml}
    <h2 class="section-heading">구현 기능 및 주요 특징</h2>
    <ul class="feature-list">${project.features.map((f) => `<li><span>${escapeHtml(f)}</span></li>`).join("")}</ul>
    ${internalPagesHtml}
    ${faqHtml}
    <div class="action-row">
      <a class="visit-btn" href="${escapeHtml(ctaHref)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${escapeHtml(ctaLabel)}</a>
      ${ext ? `<a class="visit-btn-sub" href="/content#${escapeHtml(project.slug)}">콘텐츠 허브 링크 보기</a>` : `<a class="visit-btn-sub" href="/projects">전체 프로젝트 허브</a>`}
      <a class="visit-btn-sub" href="/portfolio">← 전체 포트폴리오 목록</a>
    </div>
    <div class="verify-note">${escapeHtml(project.verifiedNote)}</div>
    ${relatedHtml}
  </main>
  ${renderFooter()}
</body>
</html>`;
}
