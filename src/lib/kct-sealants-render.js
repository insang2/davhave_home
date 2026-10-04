import { escapeHtml, head, navBar, renderFooter } from "./render.js";
import { CATEGORIES, PRODUCTS } from "./kct-sealants-data.js";

const HUB_PATH = "/projects/kct/sealants";

const LIGHT_THEME_OVERRIDE = `
  :root{
    --bg:#f7f5f0;--surface:#ffffff;--border:rgba(20,16,10,.10);--border-strong:rgba(20,16,10,.20);
    --text:#201a10;--muted:#6b6257;--accent:#e85d2a;--accent2:#a8690f;
  }
  html{color-scheme:light;}
  body{background:var(--bg);color:var(--text);}
  article code{background:rgba(20,16,10,.06);}
  .cta-card{background:linear-gradient(135deg,rgba(255,255,255,.9),rgba(255,107,53,.08));}
  ::selection{background:var(--accent);color:#ffffff;}
`;

const SEALANT_STYLE = LIGHT_THEME_OVERRIDE + `
  .sl-hero{margin-bottom:2rem;}
  .sl-stats{display:flex;gap:1.6rem;flex-wrap:wrap;margin:1.2rem 0 2rem;font-family:var(--mono);font-size:.82rem;color:var(--muted);}
  .sl-stats b{color:var(--accent2);font-size:1.1rem;display:block;font-family:var(--font);}
  .sl-toolbar{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center;margin-bottom:1.6rem;}
  .sl-search{flex:1;min-width:220px;font-family:inherit;font-size:.92rem;padding:.65rem 1rem;border:1px solid var(--border);
    background:var(--surface);color:var(--text);border-radius:var(--radius);}
  .sl-search::placeholder{color:var(--muted);}
  .sl-chip{font-family:var(--mono);font-size:.78rem;padding:.45rem .9rem;border:1px solid var(--border);border-radius:100px;
    background:transparent;color:var(--muted);cursor:pointer;white-space:nowrap;transition:all .15s;}
  .sl-chip:hover{border-color:var(--accent);color:var(--text);}
  .sl-chip.active{background:var(--accent);color:#17110a;border-color:var(--accent);font-weight:700;}
  .sl-chiprow{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1.8rem;}
  .sl-viewtoggle{display:flex;gap:.4rem;margin-left:auto;}
  .sl-viewtoggle button{font-family:var(--mono);font-size:.78rem;padding:.5rem 1rem;border:1px solid var(--border);
    background:transparent;color:var(--muted);border-radius:8px;cursor:pointer;}
  .sl-viewtoggle button.active{background:var(--surface);color:var(--accent2);border-color:var(--accent2);}
  .sl-count{font-family:var(--mono);font-size:.8rem;color:var(--muted);margin-bottom:1rem;}
  .sl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:1.1rem;}
  .sl-card{display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);
    padding:1.3rem;text-decoration:none;transition:transform .2s,border-color .2s;}
  .sl-card:hover{transform:translateY(-3px);border-color:var(--accent);}
  .sl-badge{display:inline-block;font-family:var(--mono);font-size:.68rem;color:var(--accent);text-transform:uppercase;
    letter-spacing:.04em;margin-bottom:.6rem;}
  .sl-card h3{font-family:var(--font);font-size:1.02rem;font-weight:700;color:var(--text);line-height:1.4;margin-bottom:.3rem;}
  .sl-card .sl-sub{font-family:var(--mono);font-size:.74rem;color:var(--muted);margin-bottom:.7rem;}
  .sl-card p{font-size:.84rem;color:var(--muted);line-height:1.55;margin-bottom:.8rem;flex:1;}
  .sl-card .sl-more{font-family:var(--mono);font-size:.78rem;color:var(--accent2);}
  .sl-empty{display:none;text-align:center;padding:4rem 0;color:var(--muted);}
  .sl-table-wrap{display:none;overflow-x:auto;border:1px solid var(--border);border-radius:var(--radius);background:var(--surface);}
  .sl-table{width:100%;border-collapse:collapse;font-size:.85rem;min-width:960px;}
  .sl-table th,.sl-table td{border-bottom:1px solid var(--border);padding:.7rem .9rem;text-align:left;vertical-align:top;}
  .sl-table th{background:rgba(10,8,5,.035);color:var(--accent2);font-family:var(--mono);font-size:.74rem;
    letter-spacing:.04em;position:sticky;top:0;}
  .sl-table tr:hover td{background:rgba(10,8,5,.025);}
  .sl-table td a{color:var(--text);font-weight:600;}
  .sl-table td a:hover{color:var(--accent);}
  .sl-cat-section{margin:2.4rem 0 1rem;}
  .sl-cat-section h2{font-family:var(--font);font-size:1.3rem;margin-bottom:.3rem;}
  .sl-cat-section .sl-cat-desc{color:var(--muted);font-size:.88rem;margin-bottom:1.1rem;}
  .sl-crumb{font-family:var(--mono);font-size:.8rem;color:var(--muted);margin-bottom:1.2rem;}
  .sl-crumb a{color:var(--muted);}
  .sl-crumb a:hover{color:var(--accent);}
  .sl-detail-grid{display:grid;grid-template-columns:2fr 1fr;gap:2rem;margin-top:1.5rem;}
  @media(max-width:860px){.sl-detail-grid{grid-template-columns:1fr;}}
  .sl-detail-main p{color:var(--text);margin-bottom:1.1rem;line-height:1.7;}
  .sl-detail-main h2{font-family:var(--font);font-size:1.25rem;margin:2rem 0 .9rem;}
  .sl-fact-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1.3rem 1.4rem;margin-bottom:1rem;}
  .sl-fact-card .fk{font-family:var(--mono);font-size:.72rem;color:var(--accent);text-transform:uppercase;letter-spacing:.05em;margin-bottom:.4rem;}
  .sl-fact-card .fv{font-size:.92rem;color:var(--text);line-height:1.55;}
  .ref-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1.4rem 1.6rem;margin-bottom:1.2rem;}
  .ref-card .ref-company{font-family:var(--mono);font-size:.72rem;color:var(--accent);text-transform:uppercase;letter-spacing:.05em;}
  .ref-card h4{font-family:var(--font);font-size:1.05rem;margin:.3rem 0 .6rem;color:var(--text);}
  .ref-card p{color:var(--muted);font-size:.88rem;line-height:1.6;margin-bottom:.8rem;}
  .ref-specs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:.5rem;margin-bottom:.8rem;}
  .ref-spec{font-size:.8rem;}
  .ref-spec b{display:block;font-family:var(--mono);font-size:.68rem;color:var(--muted);text-transform:uppercase;margin-bottom:.15rem;}
  .ref-tags{display:flex;flex-wrap:wrap;gap:.4rem;}
  .ref-tag{font-family:var(--mono);font-size:.7rem;color:var(--muted);border:1px solid var(--border);border-radius:100px;padding:.15rem .6rem;}
  .sl-prevnext{display:flex;justify-content:space-between;gap:1rem;margin-top:2.5rem;padding-top:1.5rem;border-top:1px solid var(--border);}
  .sl-prevnext a{font-size:.85rem;color:var(--muted);max-width:46%;}
  .sl-prevnext a:hover{color:var(--accent);}
  .sl-prevnext .dir{display:block;font-family:var(--mono);font-size:.7rem;color:var(--muted);margin-bottom:.2rem;}
  .sl-nodata{color:var(--muted);font-size:.88rem;padding:1.2rem;border:1px dashed var(--border);border-radius:var(--radius);}
`;

export function sealantPath(p) {
  return `${HUB_PATH}/${p.slug}`;
}

function categoryLabel(cat) {
  return CATEGORIES[cat]?.label || cat;
}

function renderCard(p) {
  return `<a class="sl-card" href="${sealantPath(p)}" data-cat="${escapeHtml(p.cat)}" data-text="${escapeHtml((p.title + " " + p.subtitle + " " + p.func + " " + p.use + " " + p.feature).toLowerCase())}">
    <span class="sl-badge">${escapeHtml(categoryLabel(p.cat))} · ${escapeHtml(p.badge)}</span>
    <h3>${escapeHtml(p.title)}</h3>
    <div class="sl-sub">${escapeHtml(p.subtitle)}</div>
    <p>${escapeHtml(p.func)}</p>
    <span class="sl-more">스펙·인증·추천 제품 보기 →</span>
  </a>`;
}

function renderTableRow(p) {
  return `<tr data-cat="${escapeHtml(p.cat)}" data-text="${escapeHtml((p.title + " " + p.subtitle + " " + p.func + " " + p.use + " " + p.feature).toLowerCase())}">
    <td>${escapeHtml(categoryLabel(p.cat))}</td>
    <td><a href="${sealantPath(p)}">${escapeHtml(p.title)}</a><br><span style="color:var(--muted);font-size:.78rem">${escapeHtml(p.subtitle)}</span></td>
    <td>${escapeHtml(p.func)}</td>
    <td>${escapeHtml(p.perfLabel)}: ${escapeHtml(p.perf)}</td>
    <td>${escapeHtml(p.feature)}</td>
    <td>${escapeHtml(p.use)}</td>
  </tr>`;
}

export function renderSealantsHub() {
  const title = "실리콘 실란트 추천 허브 | 17대 산업군 52종 종합 비교·검색";
  const description =
    "조선·반도체·ESS·전자·자동차·뷰티·건축·산업 전 분야 52종 실리콘·실란트를 한 곳에서 비교·검색하세요. Dow, Sika, KCC, Shin-Etsu, Wacker, Sudal, ARDEX, TOPLA, 대우실 등 제조사 데이터시트 기반 추천.";
  const canonical = `https://davhave.com${HUB_PATH}`;

  const byCat = {};
  for (const p of PRODUCTS) {
    (byCat[p.cat] = byCat[p.cat] || []).push(p);
  }

  const chips = [`<button class="sl-chip active" data-cat="all">전체 (${PRODUCTS.length})</button>`]
    .concat(
      Object.keys(CATEGORIES).map(
        (c) => `<button class="sl-chip" data-cat="${escapeHtml(c)}">${escapeHtml(categoryLabel(c))} (${(byCat[c] || []).length})</button>`
      )
    )
    .join("");

  const sections = Object.keys(CATEGORIES)
    .map((c) => {
      const items = byCat[c] || [];
      return `<div class="sl-cat-section" data-section="${escapeHtml(c)}">
        <h2>${escapeHtml(categoryLabel(c))} <span style="color:var(--muted);font-size:.9rem;font-family:var(--mono)">${items.length}종</span></h2>
        <p class="sl-cat-desc">${escapeHtml(CATEGORIES[c].desc)}</p>
        <div class="sl-grid">${items.map(renderCard).join("")}</div>
      </div>`;
    })
    .join("");

  const tableRows = PRODUCTS.map(renderTableRow).join("");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: canonical,
    hasPart: PRODUCTS.map((p) => ({
      "@type": "Product",
      name: p.title,
      url: `https://davhave.com${sealantPath(p)}`,
      category: categoryLabel(p.cat),
    })),
  };

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({ title, description, canonical, ogType: "website", extraJsonLd: jsonLd })}<style>${SEALANT_STYLE}</style></head>
<body>
  ${navBar("/projects/kct", "← KCT 프로젝트")}
  <div class="wrap">
    <div class="sl-crumb"><a href="/">홈</a> / <a href="/projects">Projects</a> / <a href="/projects/kct">KCT</a> / 실리콘 실란트 추천 허브</div>
    <div class="sl-hero">
      <span class="eyebrow">// kct sealant guide</span>
      <h1>실리콘 실란트 추천 허브</h1>
      <p class="desc">${escapeHtml(description)}</p>
      <div class="sl-stats">
        <div><b>52종</b>전체 제품</div>
        <div><b>${Object.keys(CATEGORIES).length}개</b>산업군 카테고리</div>
        <div><b>9곳</b>제조사 데이터시트 수록(Dow·Sika·KCC·Shin-Etsu·Wacker·Sudal·ARDEX·TOPLA·대우실)</div>
      </div>
    </div>

    <div class="sl-toolbar">
      <input class="sl-search" id="slSearch" type="search" placeholder="제품명, 용도, 규격으로 검색 (예: 방화, UL94, 선박, 반도체)" />
      <div class="sl-viewtoggle">
        <button id="slViewCards" class="active" type="button">카드형</button>
        <button id="slViewTable" type="button">비교표</button>
      </div>
    </div>
    <div class="sl-chiprow" id="slChipRow">${chips}</div>
    <div class="sl-count" id="slCount">${PRODUCTS.length}개 제품 표시 중</div>

    <div id="slCardsView">${sections}</div>

    <div class="sl-table-wrap" id="slTableView">
      <table class="sl-table">
        <thead><tr><th>분야</th><th>제품</th><th>핵심 기능</th><th>성능·인증</th><th>대표 소재/제품군</th><th>주요 용도</th></tr></thead>
        <tbody id="slTableBody">${tableRows}</tbody>
      </table>
    </div>

    <p class="sl-empty" id="slEmpty">검색 결과가 없습니다. 다른 키워드로 시도해보세요.</p>

    <p style="margin:2rem 0;"><a href="/projects/kct/sealants/brand" style="font-family:var(--mono);font-size:.85rem;color:var(--accent2);">제조사 원문 데이터시트 라이브러리 전체 보기 (Dow·Sika·KCC·Shin-Etsu 등 9개사) →</a></p>

    <div class="cta-card">
      <h3>52종 중 어떤 제품이 맞는지 확신이 안 선다면?</h3>
      <p>현장 조건(기재, 환경, 인증 요구사항)을 알려주시면 KCT가 적합한 실란트를 직접 추천해 드립니다.</p>
      <a class="cta-btn" href="/projects/kct#contact">전문가 추천 받기 →</a>
    </div>
  </div>
  ${renderFooter()}
  <script>
    (function(){
      var search = document.getElementById('slSearch');
      var chipRow = document.getElementById('slChipRow');
      var cardsView = document.getElementById('slCardsView');
      var tableBody = document.getElementById('slTableBody');
      var countEl = document.getElementById('slCount');
      var emptyEl = document.getElementById('slEmpty');
      var btnCards = document.getElementById('slViewCards');
      var btnTable = document.getElementById('slViewTable');
      var tableWrap = document.getElementById('slTableView');
      var activeCat = 'all';

      function apply(){
        var q = (search.value || '').trim().toLowerCase();
        var visible = 0;
        var cards = cardsView.querySelectorAll('.sl-card');
        cards.forEach(function(c){
          var matchCat = activeCat === 'all' || c.getAttribute('data-cat') === activeCat;
          var matchText = !q || c.getAttribute('data-text').indexOf(q) !== -1;
          var show = matchCat && matchText;
          c.style.display = show ? '' : 'none';
          if (show) visible++;
        });
        cardsView.querySelectorAll('.sl-cat-section').forEach(function(sec){
          var anyVisible = sec.querySelectorAll('.sl-card:not([style*="display: none"])').length > 0;
          sec.style.display = (activeCat === 'all' || sec.getAttribute('data-section') === activeCat) && anyVisible ? '' : 'none';
        });
        var rows = tableBody.querySelectorAll('tr');
        var tvisible = 0;
        rows.forEach(function(r){
          var matchCat = activeCat === 'all' || r.getAttribute('data-cat') === activeCat;
          var matchText = !q || r.getAttribute('data-text').indexOf(q) !== -1;
          var show = matchCat && matchText;
          r.style.display = show ? '' : 'none';
          if (show) tvisible++;
        });
        var count = (cardsView.style.display !== 'none') ? visible : tvisible;
        countEl.textContent = count + '개 제품 표시 중';
        emptyEl.style.display = count === 0 ? 'block' : 'none';
      }

      search.addEventListener('input', apply);
      chipRow.addEventListener('click', function(e){
        var btn = e.target.closest('.sl-chip');
        if (!btn) return;
        chipRow.querySelectorAll('.sl-chip').forEach(function(b){ b.classList.remove('active'); });
        btn.classList.add('active');
        activeCat = btn.getAttribute('data-cat');
        apply();
      });
      btnCards.addEventListener('click', function(){
        btnCards.classList.add('active'); btnTable.classList.remove('active');
        cardsView.style.display = ''; tableWrap.style.display = 'none';
        apply();
      });
      btnTable.addEventListener('click', function(){
        btnTable.classList.add('active'); btnCards.classList.remove('active');
        cardsView.style.display = 'none'; tableWrap.style.display = 'block';
        apply();
      });
      apply();
    })();
  </script>
</body>
</html>`;
}

function renderRefCard(ref) {
  const specEntries = Object.entries(ref.specs || {}).filter(([, v]) => v);
  const specsHtml = specEntries.length
    ? `<div class="ref-specs">${specEntries
        .map(([k, v]) => `<div class="ref-spec"><b>${escapeHtml(k)}</b>${escapeHtml(String(v))}</div>`)
        .join("")}</div>`
    : "";
  const tags = [...(ref.standards || []), ...(ref.applications || [])];
  const tagsHtml = tags.length
    ? `<div class="ref-tags">${tags.map((t) => `<span class="ref-tag">${escapeHtml(t)}</span>`).join("")}</div>`
    : "";
  return `<div class="ref-card">
    <span class="ref-company">${escapeHtml(ref.company)}${ref.line_or_series ? " · " + escapeHtml(ref.line_or_series) : ""}</span>
    <h4>${escapeHtml(ref.product_name)}</h4>
    <p>${escapeHtml(ref.description || "")}</p>
    ${specsHtml}
    ${tagsHtml}
    ${ref.notes ? `<p style="margin-top:.6rem;font-size:.82rem;color:var(--muted);">${escapeHtml(ref.notes)}</p>` : ""}
  </div>`;
}

export function renderSealantDetail({ product, refs = [], prev, next }) {
  const p = product;
  const title = `${p.title} | ${p.subtitle} — 실리콘 실란트 추천 허브`;
  const description = p.func;
  const canonical = `https://davhave.com${sealantPath(p)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    description: p.func,
    category: categoryLabel(p.cat),
    url: canonical,
    brand: { "@type": "Organization", name: "KCT 한국건설트레이딩" },
  };

  const refsHtml = refs.length
    ? refs.map(renderRefCard).join("")
    : `<p class="sl-nodata">이 분야에 1:1로 매칭되는 제조사 데이터시트 항목이 아직 수록되지 않았습니다. KCT에 문의하시면 최신 제조사 스펙시트를 바로 안내해 드립니다.</p>`;

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({ title, description, canonical, ogType: "article", extraJsonLd: jsonLd })}<style>${SEALANT_STYLE}</style></head>
<body>
  ${navBar(HUB_PATH, "← 추천 허브")}
  <div class="wrap">
    <div class="sl-crumb"><a href="/">홈</a> / <a href="/projects/kct">KCT</a> / <a href="${HUB_PATH}">실리콘 실란트 추천 허브</a> / ${escapeHtml(p.title)}</div>
    <span class="sl-badge">${escapeHtml(categoryLabel(p.cat))} · ${escapeHtml(p.badge)}</span>
    <h1>${escapeHtml(p.title)}</h1>
    <p class="desc">${escapeHtml(p.subtitle)}</p>

    <div class="sl-detail-grid">
      <div class="sl-detail-main">
        <h2>제품 개요</h2>
        <p>${escapeHtml(p.func)}</p>

        <h2>제조사 데이터시트 기반 추천 제품</h2>
        ${p.recName ? `<div class="sl-fact-card"><div class="fk">KCT 1차 추천</div><div class="fv"><strong>${escapeHtml(p.recName)}</strong>${p.recDesc ? " — " + escapeHtml(p.recDesc) : ""}</div></div>` : ""}
        ${refsHtml}

        <h2>주요 용도</h2>
        <p>${escapeHtml(p.use)}</p>
      </div>
      <div class="sl-detail-side">
        <div class="sl-fact-card"><div class="fk">${escapeHtml(p.perfLabel)}</div><div class="fv">${escapeHtml(p.perf)}</div></div>
        <div class="sl-fact-card"><div class="fk">대표 소재/제품군</div><div class="fv">${escapeHtml(p.feature)}</div></div>
        <div class="sl-fact-card"><div class="fk">분야</div><div class="fv">${escapeHtml(categoryLabel(p.cat))}</div></div>
        <div class="cta-card">
          <h3>이 제품 견적이 필요하신가요?</h3>
          <p>KCT 한국건설트레이딩에 직접 문의하세요.</p>
          <a class="cta-btn" href="/projects/kct#contact">견적 문의 →</a>
        </div>
      </div>
    </div>

    <div class="sl-prevnext">
      ${prev ? `<a href="${sealantPath(prev)}"><span class="dir">← 이전</span>${escapeHtml(prev.title)}</a>` : "<span></span>"}
      ${next ? `<a href="${sealantPath(next)}" style="text-align:right"><span class="dir">다음 →</span>${escapeHtml(next.title)}</a>` : "<span></span>"}
    </div>
  </div>
  ${renderFooter()}
</body>
</html>`;
}
