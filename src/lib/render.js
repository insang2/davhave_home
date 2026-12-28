import { renderGuide } from "./guide-render.js";
import { BLOG_GUIDE } from "./guide-pages.js";
export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const BASE_STYLE = `
  @font-face{font-family:'DH Display';font-weight:500;font-style:normal;font-display:swap;src:url('/fonts/bricolage-grotesque-500.woff2') format('woff2');}
  @font-face{font-family:'DH Display';font-weight:800;font-style:normal;font-display:swap;src:url('/fonts/bricolage-grotesque-800.woff2') format('woff2');}
  @font-face{font-family:'DH Mono';font-weight:400;font-style:normal;font-display:swap;src:url('/fonts/jetbrains-mono-400.woff2') format('woff2');}
  @font-face{font-family:'DH Mono';font-weight:500;font-style:normal;font-display:swap;src:url('/fonts/jetbrains-mono-500.woff2') format('woff2');}
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --bg:#ffffff;--surface:#f5f5f7;--border:#e0e0e5;--border-strong:#d2d2d7;
    --accent:#0066cc;--accent-fill:#0071e3;--accent2:#0066cc;--text:#1d1d1f;--muted:#6e6e73;
    --radius:28px;--pill:980px;
    --kr:-apple-system,BlinkMacSystemFont,'Pretendard','Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif;
    --font:var(--kr);
    --mono:var(--kr);
    --code:'DH Mono',ui-monospace,'SFMono-Regular',Menlo,monospace,'Apple SD Gothic Neo','Malgun Gothic';
  }
  html{scroll-behavior:smooth;color-scheme:light;}
  body{background:var(--bg);color:var(--text);font-family:var(--kr);font-size:17px;line-height:1.6;word-break:keep-all;overflow-wrap:break-word;-webkit-font-smoothing:antialiased;}
  a{color:var(--accent);text-decoration:none;}
  :focus-visible{outline:2px solid var(--accent-fill);outline-offset:3px;border-radius:4px;}
  ::selection{background:#b4d8fd;}
  /* Apple 하위 페이지 구성: 큰 제목, 큰 라운드 카드, › 링크 */
  body:has(.localnav) .wrap>h1,.wrap>header h1{font-size:clamp(40px,7vw,72px);}
  .eyebrow .dot{display:none;}
  .phil-icon-ring{display:none!important;}
  .wrap{max-width:1068px;margin:0 auto;padding:104px 22px 80px;}
  /* 전역 내비게이션: 화면 전체 폭의 얇은 반투명 바 */
  body>nav{position:fixed;top:0;left:0;right:0;z-index:100;height:48px;display:flex;align-items:center;gap:28px;
    padding:0 max(22px,calc((100% - 1024px)/2));background:rgba(251,251,253,.8);
    backdrop-filter:saturate(180%) blur(20px);-webkit-backdrop-filter:saturate(180%) blur(20px);
    border-bottom:1px solid rgba(0,0,0,.08);}
  .logo{font-weight:700;font-size:15px;letter-spacing:.02em;color:var(--text);flex:none;}
  .nav-quick-links{display:flex;flex:1;min-width:0;justify-content:center;gap:36px;list-style:none;overflow-x:auto;scrollbar-width:none;white-space:nowrap;}
  .nav-quick-links a{font-size:12px;color:rgba(0,0,0,.8);display:block;line-height:48px;}
  .nav-quick-links a:hover{color:#000;}
  body>nav .back{flex:none;font-size:12px;line-height:1;padding:7px 12px;border-radius:var(--pill);background:var(--accent-fill);color:#fff;white-space:nowrap;}
  body>nav .back:hover{background:#0077ed;}
  @media(max-width:734px){
    body>nav{gap:14px;padding:0 16px;}
    .nav-quick-links{justify-content:flex-start;gap:18px;}
    .wrap{padding:88px 16px 56px;}
  }
  @media(max-width:480px){body>nav .back{display:none;}}
  .eyebrow{display:block;font-size:17px;font-weight:600;color:var(--muted);margin-bottom:6px;}
  h1{font-size:clamp(32px,5vw,48px);font-weight:700;letter-spacing:-.022em;line-height:1.15;margin-bottom:14px;text-wrap:balance;}
  .desc{color:var(--muted);font-size:19px;line-height:1.5;margin-bottom:40px;}
  .post-meta{font-size:14px;color:var(--muted);margin-bottom:.6rem;}
  .tag-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:.8rem;}
  .board{border-top:1px solid var(--border-strong);margin-top:24px;}
  .board-head{display:flex;gap:1rem;padding:10px 4px;font-size:12px;color:var(--muted);border-bottom:1px solid var(--border);}
  .board-row{display:flex;align-items:center;gap:1rem;padding:16px 4px;border-bottom:1px solid var(--border);}
  .board-row:hover .board-title{color:var(--accent);}
  .board-num{font-size:13px;color:var(--muted);min-width:2.4rem;flex:none;font-variant-numeric:tabular-nums;}
  .board-title{flex:1;min-width:0;color:var(--text);font-weight:600;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  .board-title .tag-inline{font-size:12px;color:var(--muted);margin-right:8px;}
  .board-meta{display:flex;gap:1rem;font-size:13px;color:var(--muted);flex:none;font-variant-numeric:tabular-nums;}
  .board-views{white-space:nowrap;}
  .board-views::before{content:"조회 ";}
  @media(max-width:640px){
    .board-head{display:none;}
    .board-row{flex-wrap:wrap;}
    .board-num{display:none;}
    .board-title{white-space:normal;width:100%;flex:none;}
    .board-meta{width:100%;}
  }
  .tag-chip{font-size:13px;color:var(--text);background:var(--surface);border-radius:var(--pill);padding:5px 14px;}
  .tag-chip:hover{color:var(--accent);}
  .chips{display:flex;flex-wrap:wrap;gap:6px;}
  .chip{font-size:12px;color:var(--muted);background:#fff;border:1px solid var(--border);border-radius:var(--pill);padding:2px 10px;}
  .pagination{display:flex;gap:1rem;margin-top:2.5rem;font-size:15px;}
  .empty{color:var(--muted);padding:3rem 0;text-align:center;}
  article{max-width:760px;margin:0 auto;}
  article img{max-width:100%;border-radius:var(--radius);margin:1.5rem 0;}
  article h2{font-size:28px;letter-spacing:-.015em;line-height:1.3;margin:2.4em 0 .7em;scroll-margin-top:72px;}
  article h3{font-size:21px;line-height:1.35;margin:1.8em 0 .6em;scroll-margin-top:72px;}
  article p{margin-bottom:1.1rem;line-height:1.75;}
  article p a,article li a{text-decoration:underline;text-underline-offset:3px;}
  article code{font-family:var(--code);background:var(--surface);padding:.15em .45em;border-radius:5px;font-size:.86em;}
  article pre{background:var(--surface);border-radius:var(--radius);padding:1.4rem;overflow-x:auto;margin:1.5rem 0;position:relative;font-size:15px;}
  article pre code{background:none;padding:0;}
  .code-block-wrapper{position:relative;margin:1.5rem 0;}
  .code-block-wrapper pre{margin:0;}
  .code-copy-btn{position:absolute;top:10px;right:10px;font-size:12px;padding:5px 12px;background:#fff;color:var(--accent);border:1px solid var(--border-strong);border-radius:var(--pill);cursor:pointer;}
  .code-copy-btn:hover{background:var(--accent-fill);border-color:var(--accent-fill);color:#fff;}
  article ul,article ol{margin:0 0 1.1rem 1.4rem;}
  article li{margin-bottom:.4rem;}
  .table-wrapper{overflow-x:auto;margin:1.5rem 0;}
  article table{width:100%;border-collapse:collapse;font-size:15px;}
  article th,article td{border-bottom:1px solid var(--border);padding:.75rem 1rem;text-align:left;}
  article th{border-bottom-color:var(--text);font-weight:600;}
  article blockquote{margin:1.5rem 0;padding:20px 24px;background:var(--surface);border-radius:var(--radius);}
  article blockquote p:last-child{margin-bottom:0;}
  .cover{width:100%;border-radius:var(--radius);margin-bottom:2rem;}
  .toc-box{background:var(--surface);border-radius:var(--radius);padding:20px 24px;margin:1.8rem 0 2.5rem;}
  .toc-title{font-size:14px;font-weight:600;margin-bottom:.8rem;}
  .toc-list{list-style:none;margin:0;padding:0;}
  article .toc-list{margin:0;}
  .toc-list li{margin-bottom:.4rem;font-size:15px;}
  .toc-list li.toc-h3{padding-left:1.2rem;font-size:14px;}
  article .toc-list a{text-decoration:none;}
  .cta-card{margin:3.5rem 0 2rem;padding:40px 24px;background:var(--surface);border-radius:var(--radius);text-align:center;}
  .cta-card h3{font-size:28px;margin:0 0 .4em;}
  .cta-card p{color:var(--muted);margin-bottom:20px;}
  article a.cta-btn,.cta-btn{display:inline-block;font-size:17px;color:#fff;background:var(--accent-fill);padding:11px 22px;border-radius:var(--pill);text-decoration:none;}
  .cta-btn:hover{background:#0077ed;color:#fff;}
  .share-row{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:2.5rem 0;padding:20px 0;border-top:1px solid var(--border);}
  .share-label{font-size:14px;color:var(--muted);margin-right:4px;}
  .copy-btn,.share-x-btn,.share-kakao-btn,.share-linkedin-btn,.native-share-btn{font-family:inherit;font-size:14px;color:var(--text);background:var(--surface);border:0;border-radius:var(--pill);padding:8px 16px;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;}
  .copy-btn:hover,.share-x-btn:hover,.native-share-btn:hover{background:#e8e8ed;}
  article a.share-x-btn,article a.share-kakao-btn,article a.share-linkedin-btn{text-decoration:none;}
  .share-kakao-btn{background:#FEE500;color:#191919;}
  .share-linkedin-btn{background:#0A66C2;color:#fff;}
  .copy-url{display:none;}
  .dh-toast{position:fixed;bottom:2rem;left:50%;transform:translateX(-50%) translateY(100px);background:rgba(29,29,31,.92);color:#fff;padding:12px 22px;border-radius:var(--pill);font-size:14px;z-index:9999;opacity:0;transition:all .3s ease;pointer-events:none;}
  .dh-toast.show{transform:translateX(-50%) translateY(0);opacity:1;}
  .related-section{margin:3.5rem 0 2rem;padding-top:2.5rem;border-top:1px solid var(--border);}
  .related-title{font-size:24px;font-weight:700;margin-bottom:20px;}
  .related-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:12px;}
  .related-card{display:block;background:var(--surface);border-radius:var(--radius);padding:24px;}
  article a.related-card{text-decoration:none;}
  .related-badge{display:inline-block;font-size:12px;color:var(--muted);margin-bottom:.5rem;}
  .related-card h4{font-size:17px;color:var(--text);line-height:1.45;margin-bottom:.4rem;}
  .related-card p{font-size:14px;color:var(--muted);line-height:1.5;margin:0;}
  .related-card:hover h4{color:var(--accent);}
  footer{background:var(--surface);padding:32px max(22px,calc((100% - 1024px)/2)) 36px;font-size:12px;line-height:1.7;color:var(--muted);}
  .footer-dir{display:grid;grid-template-columns:repeat(5,1fr);gap:24px 16px;padding-bottom:20px;margin-bottom:14px;border-bottom:1px solid var(--border-strong);}
  .footer-col{display:flex;flex-direction:column;align-items:flex-start;gap:8px;}
  .footer-col strong{color:var(--text);font-weight:600;}
  footer a{color:#424245;}
  footer a:hover{text-decoration:underline;}
  @media(max-width:734px){.footer-dir{grid-template-columns:1fr 1fr;}}
  .localnav{position:sticky;top:48px;z-index:90;margin-top:48px;background:rgba(255,255,255,.82);backdrop-filter:saturate(180%) blur(20px);-webkit-backdrop-filter:saturate(180%) blur(20px);border-bottom:1px solid rgba(0,0,0,.12);}
  .localnav-in{max-width:1068px;margin:0 auto;height:52px;padding:0 22px;display:flex;align-items:center;gap:24px;}
  .localnav-title{font-size:21px;font-weight:600;flex:none;}
  .localnav ul{display:flex;gap:24px;list-style:none;margin-left:auto;min-width:0;overflow-x:auto;scrollbar-width:none;white-space:nowrap;}
  .localnav a{display:block;font-size:12px;line-height:52px;color:rgba(0,0,0,.8);}
  .localnav a:hover{color:var(--accent);}
  .localnav a[aria-current]{color:var(--muted);}
  .localnav~.wrap{padding-top:64px;}
  .localnav~.hub{padding-top:0;}
  body:not(:has(.hub)):has(:is(.cat-card,.svc-card,.stack-card,.phil-card,.pjt-card,.case-card,.feature-box,.target-box,.usecase-box,.principles-box)){background:var(--surface);}
  body:not(:has(.hub)) :is(.cat-card,.svc-card,.stack-card,.phil-card,.pjt-card,.case-card,.feature-box,.target-box,.usecase-box,.principles-box){background:#fff;border:0;box-shadow:none;}
  body:not(:has(.hub)) :is(.cat-card,.svc-card,.stack-card,.phil-card,.pjt-card,.case-card,.feature-box,.target-box,.usecase-box,.principles-box)::before{display:none;}
  body:not(:has(.hub)):has(:is(.cat-card,.svc-card,.stack-card,.phil-card,.pjt-card,.case-card,.feature-box,.target-box,.usecase-box,.principles-box)) :is(.chip,.tag-chip,.svc-badge-tag,.stack-badge,.phil-badge){background:var(--surface);border-color:transparent;color:var(--muted);}
  body:not(:has(.hub)):has(:is(.cat-card,.svc-card,.stack-card,.phil-card,.pjt-card,.case-card,.feature-box,.target-box,.usecase-box,.principles-box)) footer{background:#fff;}
  body .wrap :is(.sub-title,.svc-sub,.phil-sub,.pjt-subtitle,.case-subtitle){color:var(--text);font-weight:600;}
  body h1 span{color:inherit!important;-webkit-text-fill-color:currentColor!important;background:none!important;}
  body article h2{color:var(--text);}
  @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto;}*{transition:none!important;}}
  @media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto;}}
`;


export function head({ title, description, canonical, ogImage, extraJsonLd, noindex, ogType = "article", googleVerification }) {
  const fullTitle = title.includes("DAVHAVE") || title.includes("KCT") ? title : `${title} | DAVHAVE`;
  const defaultImage = ogImage || "https://davhave.com/apple-touch-icon.png";
  const googleMeta = googleVerification ? `<meta name="google-site-verification" content="${escapeHtml(googleVerification)}" />` : "";
  return `
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  ${googleMeta}
  ${noindex ? '<meta name="robots" content="noindex, nofollow" />' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />'}
  <meta name="googlebot" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}" />
  <meta name="bingbot" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}" />
  ${canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}" />` : ""}
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <meta name="theme-color" content="#ffffff" />
  <meta property="og:type" content="${escapeHtml(ogType)}" />
  <meta property="og:site_name" content="DAVHAVE" />
  <meta property="og:locale" content="ko_KR" />
  <meta property="og:title" content="${escapeHtml(fullTitle)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  ${canonical ? `<meta property="og:url" content="${escapeHtml(canonical)}" />` : ""}
  <meta property="og:image" content="${escapeHtml(defaultImage)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(defaultImage)}" />
  <link rel="alternate" type="application/rss+xml" title="DAVHAVE 커뮤니티 RSS" href="https://davhave.com/rss.xml" />
  ${extraJsonLd ? `<script type="application/ld+json">${JSON.stringify(extraJsonLd)}</script>` : ""}
  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-T3JSFH8T');</script>
  <!-- End Google Tag Manager -->
  <style>${BASE_STYLE}</style>
  `;
}


export function navBar(backHref = "/blog", backLabel = "← 목록으로") {
  return `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T3JSFH8T" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
<nav>
  <a class="logo" href="/">DAV<span>HAVE</span></a>
  <ul class="nav-quick-links">
    <li><a href="/projects" >Projects</a></li>
    <li><a href="/education">Education</a></li>
    <li><a href="/blog">Community</a></li>
    <li><a href="/services">Services</a></li>
    <li><a href="/stack">Stack</a></li>
  </ul>
  <a class="back" href="${backHref}">${backLabel}</a>
</nav>`;
}

export function localNav(title, items, current = "") {
  const links = items
    .map(([href, label]) => `<li><a href="${href}"${href === current ? ' aria-current="page"' : ""}>${label}</a></li>`)
    .join("");
  return `<div class="localnav"><div class="localnav-in"><span class="localnav-title">${title}</span><ul>${links}</ul></div></div>`;
}

export const STUDIO_NAV = [
  ["/projects", "Projects"],
  ["/portfolio", "포트폴리오"],
  ["/content", "콘텐츠 허브"],
  ["/services", "서비스"],
  ["/stack", "스택"],
  ["/philosophy", "철학"],
];

export function renderFooter() {
  const col = (title, links) =>
    `<nav class="footer-col" aria-label="${title}"><strong>${title}</strong>${links
      .map(([h, l, ext]) => `<a href="${h}"${ext ? ' target="_blank" rel="noopener"' : ""}>${l}</a>`)
      .join("")}</nav>`;
  return `<footer>
    <div class="footer-dir">
      ${col("둘러보기", [["/", "홈"], ["/education", "교육"], ["/blog", "커뮤니티"], ["/content", "콘텐츠 허브"], ["/rss.xml", "RSS"]])}
      ${col("스튜디오", STUDIO_NAV)}
      ${col("파트너 사이트", [
        ["https://sangsokbest.com/", "상속세·증여세 상담 — 상속증여센터", true],
        ["https://biznbest.com/", "법인 기장·세무조정 — 법인세무센터", true],
        ["https://tax103.com/", "개인·법인 세무 — 일공삼택스", true],
        ["/portfolio", "전체 구축 사례 보기", false],
      ])}
      ${col("문의", [["mailto:dev@davhave.com", "개발문의"], ["mailto:edu@davhave.com", "교육문의"], ["mailto:contact@davhave.com", "제휴문의"]])}
      ${col("정책", [["/terms", "서비스 이용약관"], ["/privacy", "개인정보 처리방침"]])}
    </div>
    <div class="footer-copy">© ${new Date().getFullYear()} DAVHAVE · Oscar Lee</div>
  </footer>`;
}

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

export function renderBlogList({ posts, page, pageSize, total, tag, basePath = "/blog" }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const startNum = total - (page - 1) * pageSize;
  const items = posts.length
    ? `<div class="board">
        <div class="board-head">
          <span class="board-num">번호</span>
          <span style="flex:1;">제목</span>
          <span class="board-meta"><span>날짜</span><span>조회</span></span>
        </div>
        ${posts
          .map(
            (p, i) => `
        <a class="board-row" href="/blog/${escapeHtml(p.slug)}">
          <span class="board-num">${startNum - i}</span>
          <span class="board-title">${
            p.tags?.[0] ? `<span class="tag-inline">#${escapeHtml(p.tags[0].name)}</span>` : ""
          }${escapeHtml(p.title)}</span>
          <span class="board-meta">
            <span>${formatDate(p.published_at)}</span>
            <span class="board-views">${p.views || 0}</span>
          </span>
        </a>`
          )
          .join("")}
      </div>`
    : `<div class="empty">${tag ? `#${escapeHtml(tag)} 태그의 글이 아직 없습니다.` : "아직 발행된 글이 없습니다."}</div>`;

  const pagination =
    totalPages > 1
      ? `<div class="pagination">
          ${page > 1 ? `<a href="${basePath}?page=${page - 1}">← 이전</a>` : ""}
          <span>${page} / ${totalPages}</span>
          ${page < totalPages ? `<a href="${basePath}?page=${page + 1}">다음 →</a>` : ""}
        </div>`
      : "";

  const title = tag ? `#${tag} 태그 | DAVHAVE 블로그` : "블로그 | DAVHAVE";
  const description = tag
    ? `DAVHAVE 블로그의 #${tag} 태그 글 모음`
    : "모바일 앱·웹·AI 개발에 대한 DAVHAVE의 기록.";
  const canonical = `https://davhave.com${basePath}${page > 1 ? `?page=${page}` : ""}`;

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({ title, description, canonical, ogType: "website" })}</head>
<body>
  ${navBar()}
  <main class="wrap">
    <span class="eyebrow">${tag ? "tag" : "community"}</span>
    <h1>${tag ? `#${escapeHtml(tag)}` : "커뮤니티"}</h1>
    <p class="desc">${escapeHtml(description)}</p>
    ${items}
    ${pagination}
    ${!tag && page === 1 && basePath === "/blog" ? renderGuide(BLOG_GUIDE) : ""}
  </main>
  ${renderFooter()}
</body>
</html>`;
}

export function renderBlogPost(post) {
  const url = `https://davhave.com/blog/${post.slug}`;
  const title = post.seo_title || post.title;
  const description = post.seo_description || post.excerpt || "";
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description,
      url,
      datePublished: post.published_at,
      dateModified: post.updated_at,
      author: { "@type": "Person", name: "Oscar Lee", url: "https://davhave.com/" },
      publisher: { "@type": "Organization", name: "DAVHAVE", url: "https://davhave.com/" },
      ...(post.cover_image_url ? { image: post.cover_image_url } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "블로그", item: "https://davhave.com/blog" },
        { "@type": "ListItem", position: 2, name: post.title, item: url },
      ],
    },
  ];

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({ title, description, canonical: url, ogImage: post.cover_image_url, extraJsonLd: jsonLd })}</head>
<body>
  ${navBar()}
  <main class="wrap">
    <span class="eyebrow">community</span>
    <h1>${escapeHtml(post.title)}</h1>
    <div class="post-meta">작성 Oscar Lee · ${formatDate(post.published_at)} 발행 · 수정 ${formatDate(post.updated_at)}</div>
    ${post.cover_image_url ? `<img class="cover" src="${escapeHtml(post.cover_image_url)}" alt="${escapeHtml(post.title)}" />` : ""}
    <div id="toc-placeholder"></div>
    <article id="article-body">${(post.content_html || post.content_md || "").replace(/<h1(\s[^>]*)?>/gi, "<h2$1>").replace(/<\/h1>/gi, "</h2>")}</article>
    ${
      post.tags?.length
        ? `<div class="tag-row">${post.tags
            .map((t) => `<a class="tag-chip" href="/blog/tag/${escapeHtml(t.slug)}">#${escapeHtml(t.name)}</a>`)
            .join("")}</div>`
        : ""
    }
    
    <div class="cta-card">
      <h3>🚀 모바일 앱 · 웹 · AI 프로젝트 제작 문의</h3>
      <p>DAVHAVE는 비즈니스의 성장과 혁신을 돕는 유익한 디지털 경험을 설계하고 구축합니다.</p>
      <a class="cta-btn" href="mailto:useapp.davhave@gmail.com">프로젝트 문의하기 →</a>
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
      <h3 class="related-title">📚 관련 기술 프로젝트 & 엔지니어링 리소스</h3>
      <div class="related-grid">
        <a class="related-card" href="/projects">
          <span class="related-badge">라이브 프로덕트</span>
          <h4>DAVHAVE 엔지니어링 프로젝트 허브</h4>
          <p>엣지 인프라, 시편 공학, 모바일 플랫폼 등 실제 프로덕션 빌드 스펙.</p>
        </a>
        <a class="related-card" href="/education">
          <span class="related-badge">교육 커리큘럼</span>
          <h4>실전 엔지니어링 & AI 마스터 가이드</h4>
          <p>소프트웨어 공학, 알고리즘, 클라우드 DB, AI 에이전트 심층 튜토리얼.</p>
        </a>
        <a class="related-card" href="/services">
          <span class="related-badge">전문 서비스</span>
          <h4>시스템 아키텍처 & 프로덕트 엔지니어링</h4>
          <p>웹/앱 설계 및 엣지 클라우드 도입 기술 컨설팅.</p>
        </a>
      </div>
    </section>
  </main>
  ${renderFooter()}
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      // 1. Table Wrapper Auto Wrap
      document.querySelectorAll('article table').forEach(tbl => {
        const wrap = document.createElement('div');
        wrap.className = 'table-wrapper';
        tbl.parentNode.insertBefore(wrap, tbl);
        wrap.appendChild(tbl);
      });

      // 2. Code Block Copy Buttons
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

      // 3. Auto Table of Contents (TOC)
      const article = document.getElementById('article-body');
      const headings = article.querySelectorAll('h2, h3');
      if (headings.length >= 3) {
        const tocBox = document.createElement('div');
        tocBox.className = 'toc-box';
        let html = '<div class="toc-title">📋 목차 (Table of Contents)</div><ul class="toc-list">';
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

      // 4. Toast notification helper
      const toast = document.getElementById('toast');
      function showToast(msg) {
        if (!toast) return;
        if (msg) toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => { toast.classList.remove('show'); }, 2200);
      }

      // 5. Native Share API check
      const nativeBtn = document.getElementById('native-share-btn');
      if (navigator.share && nativeBtn) {
        nativeBtn.style.display = 'inline-flex';
        nativeBtn.addEventListener('click', async () => {
          try {
            await navigator.share({ title: ${JSON.stringify(post.title)}, url: ${JSON.stringify(url)} });
          } catch (e) {}
        });
      }

      // 6. Copy link handler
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

export function renderNotFoundPage() {
  const title = "페이지를 찾을 수 없습니다 (404) | DAVHAVE";
  const description = "요청하신 페이지가 이동되었거나 삭제되었습니다. 홈 또는 서비스·교육 메인으로 이동해 보세요.";
  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({ title, description, noindex: true, ogType: "website" })}</head>
<body>
  ${navBar("/", "← 홈으로")}
  <main class="wrap" style="text-align:center;padding:10rem 1.5rem 6rem;">
    <span class="eyebrow">404 error</span>
    <h1 style="margin-bottom:1rem;">페이지를 찾을 수 없습니다</h1>
    <p class="desc" style="max-width:560px;margin:0 auto 2.5rem;">요청하신 페이지의 주소가 변경되었거나 삭제되었습니다.<br />아래 주요 허브 또는 검색을 통해 원하는 콘텐츠를 확인하실 수 있습니다.</p>
    <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin:2rem 0 3.5rem;">
      <a class="cta-btn" href="/">홈으로 이동</a>
      <a class="cta-btn" style="background:rgba(255,255,255,.08);color:var(--text);box-shadow:none;border:1px solid var(--border);" href="/projects">Projects Hub</a>
      <a class="cta-btn" style="background:rgba(255,255,255,.08);color:var(--text);box-shadow:none;border:1px solid var(--border);" href="/education">교육 커리큘럼</a>
      <a class="cta-btn" style="background:rgba(255,255,255,.08);color:var(--text);box-shadow:none;border:1px solid var(--border);" href="/blog">기술 블로그</a>
      <a class="cta-btn" style="background:rgba(255,255,255,.08);color:var(--text);box-shadow:none;border:1px solid var(--border);" href="/services">엔지니어링 서비스</a>
    </div>
  </main>
  ${renderFooter()}
</body>
</html>`;
}

