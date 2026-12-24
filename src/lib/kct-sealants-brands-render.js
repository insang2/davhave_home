import { escapeHtml, head, navBar, renderFooter } from "./render.js";
import { BRANDS, BRAND_ITEMS } from "./kct-sealants-brands-data.js";

const LIB_PATH = "/projects/kct/sealants/brand";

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

const BRAND_STYLE = LIGHT_THEME_OVERRIDE + `
  .br-crumb{font-family:var(--mono);font-size:.8rem;color:var(--muted);margin-bottom:1.2rem;}
  .br-crumb a{color:var(--muted);}
  .br-crumb a:hover{color:var(--accent);}
  .br-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1.1rem;margin-top:1.8rem;}
  .br-card{display:block;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);
    padding:1.4rem;text-decoration:none;transition:transform .2s,border-color .2s;}
  .br-card:hover{transform:translateY(-3px);border-color:var(--accent);}
  .br-card h3{font-family:var(--font);font-size:1.1rem;color:var(--text);margin-bottom:.4rem;}
  .br-card p{font-size:.85rem;color:var(--muted);line-height:1.55;margin-bottom:.8rem;}
  .br-card .br-count{font-family:var(--mono);font-size:.78rem;color:var(--accent2);}
  .brp-item{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1.5rem 1.7rem;margin-bottom:1.3rem;}
  .brp-item .brp-line{font-family:var(--mono);font-size:.72rem;color:var(--accent);text-transform:uppercase;letter-spacing:.05em;}
  .brp-item h3{font-family:var(--font);font-size:1.12rem;margin:.3rem 0 .7rem;color:var(--text);}
  .brp-item p{color:var(--text);font-size:.9rem;line-height:1.65;margin-bottom:.9rem;}
  .brp-specs{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:.6rem;margin-bottom:.9rem;}
  .brp-spec{font-size:.82rem;}
  .brp-spec b{display:block;font-family:var(--mono);font-size:.68rem;color:var(--muted);text-transform:uppercase;margin-bottom:.15rem;}
  .brp-tags{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:.6rem;}
  .brp-tag{font-family:var(--mono);font-size:.7rem;color:var(--muted);border:1px solid var(--border);border-radius:100px;padding:.15rem .6rem;}
  .brp-tag.std{color:var(--accent2);border-color:rgba(242,200,121,.35);}
  .brp-notes{font-size:.82rem;color:var(--muted);border-top:1px dashed var(--border);padding-top:.7rem;margin-top:.5rem;}
  .brp-jump{position:sticky;top:5.2rem;z-index:5;display:flex;flex-wrap:wrap;gap:.5rem;background:rgba(10,9,8,.85);
    backdrop-filter:blur(10px);padding:.8rem 0;margin-bottom:1rem;border-bottom:1px solid var(--border);}
  .brp-jump a{font-family:var(--mono);font-size:.76rem;color:var(--muted);border:1px solid var(--border);border-radius:100px;padding:.3rem .8rem;}
  .brp-jump a:hover{color:var(--accent);border-color:var(--accent);}
  .brp-section h2{font-family:var(--font);font-size:1.2rem;margin:2.2rem 0 1rem;scroll-margin-top:7rem;}
  .brp-toolbar{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center;margin:1.6rem 0 1rem;}
  .brp-viewtoggle{display:flex;gap:.4rem;}
  .brp-viewtoggle button{font-family:var(--mono);font-size:.78rem;padding:.5rem 1rem;border:1px solid var(--border);
    background:transparent;color:var(--muted);border-radius:8px;cursor:pointer;}
  .brp-viewtoggle button.active{background:var(--surface);color:var(--accent2);border-color:var(--accent2);}
  .brp-search{flex:1;min-width:200px;font-family:inherit;font-size:.9rem;padding:.6rem .9rem;border:1px solid var(--border);
    background:var(--surface);color:var(--text);border-radius:var(--radius);}
  .brp-table-wrap{overflow-x:auto;border:1px solid var(--border);border-radius:var(--radius);background:var(--surface);margin-bottom:2rem;}
  .brp-table{width:100%;border-collapse:collapse;font-size:.82rem;min-width:1100px;}
  .brp-table th,.brp-table td{border-bottom:1px solid var(--border);padding:.65rem .8rem;text-align:left;vertical-align:top;white-space:nowrap;}
  .brp-table td.wrap-cell{white-space:normal;max-width:220px;}
  .brp-table th{background:rgba(10,8,5,.035);color:var(--accent2);font-family:var(--mono);font-size:.7rem;
    letter-spacing:.03em;position:sticky;top:0;text-transform:uppercase;}
  .brp-table tr:hover td{background:rgba(10,8,5,.025);}
  .brp-table td.empty-cell{color:var(--muted);opacity:.4;}
  .brp-table td a{color:var(--text);font-weight:600;}
`;

const COMPARE_COLUMNS = [
  { key: "hardness", label: "경도", patterns: [/경도/, /shore/i, /durometer/i] },
  { key: "tensile", label: "인장강도", patterns: [/인장강도/, /인장응력/, /tensile/i] },
  { key: "elongation", label: "신율/신장률", patterns: [/신율/, /신장률/, /연신율/, /elongation/i] },
  { key: "specificGravity", label: "비중", patterns: [/비중/, /^sg$/i, /specific gravity/i] },
  { key: "cureType", label: "경화형태/방식", patterns: [/경화형태/, /경화방법/, /경화방식/, /경화시스템/, /^형태$/, /^타입$/, /^type$/i] },
  { key: "tackFree", label: "지촉건조시간", patterns: [/지촉건조/, /tack.?free/i, /표면경화시간/] },
  { key: "fullCure", label: "완전경화시간", patterns: [/완전경화/, /full cure/i] },
  { key: "workTemp", label: "적용/시공 온도", patterns: [/적용온도/, /시공가능온도/, /작업가능온도/, /사용가능온도/, /temperature/i] },
  { key: "movement", label: "움직임 허용치", patterns: [/움직임/, /movement/i] },
  { key: "color", label: "색상", patterns: [/색상/, /colour/i, /^color$/i] },
  { key: "packaging", label: "포장", patterns: [/포장/, /pack/i] },
];

function normalizeSpecs(specs = {}) {
  const row = {};
  for (const col of COMPARE_COLUMNS) {
    let found = null;
    for (const [k, v] of Object.entries(specs)) {
      if (!v) continue;
      if (col.patterns.some((re) => re.test(k))) {
        found = found ? `${found} / ${v}` : String(v);
      }
    }
    row[col.key] = found;
  }
  return row;
}

export function brandPath(slug) {
  return `${LIB_PATH}/${slug}`;
}

function groupBySeries(items) {
  const groups = {};
  for (const it of items) {
    const key = it.line_or_series || "기타";
    (groups[key] = groups[key] || []).push(it);
  }
  return groups;
}

function renderSpecItem(it) {
  const specEntries = Object.entries(it.specs || {}).filter(([, v]) => v);
  const specsHtml = specEntries.length
    ? `<div class="brp-specs">${specEntries
        .map(([k, v]) => `<div class="brp-spec"><b>${escapeHtml(k)}</b>${escapeHtml(String(v))}</div>`)
        .join("")}</div>`
    : "";
  const stdTags = (it.standards || []).map((s) => `<span class="brp-tag std">${escapeHtml(s)}</span>`).join("");
  const appTags = (it.applications || []).map((s) => `<span class="brp-tag">${escapeHtml(s)}</span>`).join("");
  const searchText = (it.product_name + " " + (it.line_or_series || "") + " " + (it.description || "")).toLowerCase();
  return `<div class="brp-item" data-text="${escapeHtml(searchText)}">
    ${it.line_or_series ? `<span class="brp-line">${escapeHtml(it.line_or_series)}</span>` : ""}
    <h3>${escapeHtml(it.product_name)}</h3>
    <p>${escapeHtml(it.description || "")}</p>
    ${specsHtml}
    ${stdTags || appTags ? `<div class="brp-tags">${stdTags}${appTags}</div>` : ""}
    ${it.notes ? `<div class="brp-notes">${escapeHtml(it.notes)}</div>` : ""}
  </div>`;
}

function renderCompareRow(it) {
  const row = normalizeSpecs(it.specs || {});
  const cell = (v) => (v ? `<td class="wrap-cell">${escapeHtml(v)}</td>` : `<td class="empty-cell">—</td>`);
  const searchText = (it.product_name + " " + (it.line_or_series || "") + " " + (it.description || "")).toLowerCase();
  return `<tr data-text="${escapeHtml(searchText)}">
    <td><strong>${escapeHtml(it.product_name)}</strong>${it.line_or_series ? `<br><span style="color:var(--muted);font-size:.74rem">${escapeHtml(it.line_or_series)}</span>` : ""}</td>
    ${COMPARE_COLUMNS.map((c) => cell(row[c.key])).join("")}
  </tr>`;
}

function renderCompareTable(items) {
  const rows = items.map(renderCompareRow).join("");
  return `<div class="brp-table-wrap" id="brpTableView" style="display:none;">
    <table class="brp-table">
      <thead><tr><th>제품명</th>${COMPARE_COLUMNS.map((c) => `<th>${escapeHtml(c.label)}</th>`).join("")}</tr></thead>
      <tbody id="brpTableBody">${rows}</tbody>
    </table>
  </div>`;
}

export function renderBrandsHub() {
  const title = "제조사 원문 데이터시트 라이브러리 | Dav·Sika·KCC·Shin-Etsu 외 9개사";
  const description =
    "Dav, Sika, KCC실리콘, Shin-Etsu, Wacker, 수달코리아, 대우실, ARDEX, TOPLA 등 9개 제조사의 실리콘·실란트 카탈로그 원문을 제품별로 전수 정리했습니다.";
  const canonical = `https://davhave.com${LIB_PATH}`;
  const total = Object.values(BRAND_ITEMS).reduce((a, b) => a + b.length, 0);

  const cards = Object.entries(BRANDS)
    .map(
      ([slug, b]) => `<a class="br-card" href="${brandPath(slug)}">
        <h3>${escapeHtml(b.name)}</h3>
        <p>${escapeHtml(b.desc)}</p>
        <span class="br-count">${(BRAND_ITEMS[slug] || []).length}개 제품 수록</span>
      </a>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({ title, description, canonical, ogType: "website" })}<style>${BRAND_STYLE}</style></head>
<body>
  ${navBar("/projects/kct/sealants", "← 추천 허브")}
  <div class="wrap">
    <div class="br-crumb"><a href="/">홈</a> / <a href="/projects/kct">KCT</a> / <a href="/projects/kct/sealants">실리콘 실란트 추천 허브</a> / 제조사 데이터시트 라이브러리</div>
    <span class="eyebrow">// manufacturer datasheet library</span>
    <h1>제조사 원문 데이터시트 라이브러리</h1>
    <p class="desc">${escapeHtml(description)} 총 <strong>${total}개</strong> 제품의 규격·인증·용도를 카탈로그 원문 그대로 수록했습니다.</p>
    <div class="br-grid">${cards}</div>
  </div>
  ${renderFooter()}
</body>
</html>`;
}

export function renderBrandDetail(slug) {
  const normSlug = slug ? slug.toLowerCase() : "";
  const brand = BRANDS[slug] || BRANDS[normSlug];
  if (!brand) return null;
  const items = BRAND_ITEMS[slug] || BRAND_ITEMS[normSlug] || [];
  const title = `${brand.name} 실리콘 실란트 전체 제품 ${items.length}종 | 데이터시트 원문`;
  const description = `${brand.desc} — ${items.length}개 제품의 스펙, 인증 규격, 적용 용도를 카탈로그 원문 그대로 정리했습니다.`;
  const canonical = `https://davhave.com${brandPath(slug)}`;

  const groups = groupBySeries(items);
  const jump = Object.keys(groups)
    .map((g, i) => `<a href="#g${i}">${escapeHtml(g)} (${groups[g].length})</a>`)
    .join("");
  const sections = Object.entries(groups)
    .map(
      ([g, list], i) => `<div class="brp-section" id="g${i}">
        <h2>${escapeHtml(g)}</h2>
        ${list.map(renderSpecItem).join("")}
      </div>`
    )
    .join("");
  const compareTable = renderCompareTable(items);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: canonical,
  };

  return `<!DOCTYPE html>
<html lang="ko">
<head>${head({ title, description, canonical, ogType: "website", extraJsonLd: jsonLd })}<style>${BRAND_STYLE}</style></head>
<body>
  ${navBar(LIB_PATH, "← 제조사 라이브러리")}
  <div class="wrap">
    <div class="br-crumb"><a href="/">홈</a> / <a href="/projects/kct">KCT</a> / <a href="/projects/kct/sealants">추천 허브</a> / <a href="${LIB_PATH}">제조사 라이브러리</a> / ${escapeHtml(brand.name)}</div>
    <span class="eyebrow">// brand datasheet</span>
    <h1>${escapeHtml(brand.name)}</h1>
    <p class="desc">${escapeHtml(description)}</p>

    <div class="brp-toolbar">
      <input class="brp-search" id="brpSearch" type="search" placeholder="제품명·용도로 검색 (예: 구조용, 글레이징, 방화)" />
      <div class="brp-viewtoggle">
        <button id="brpViewCards" class="active" type="button">카드형</button>
        <button id="brpViewTable" type="button">비교표 (차이 한눈에 보기)</button>
      </div>
    </div>

    <div id="brpCardsView">
      <div class="brp-jump">${jump}</div>
      ${sections}
    </div>
    ${compareTable}
  </div>
  ${renderFooter()}
  <script>
    (function(){
      var search = document.getElementById('brpSearch');
      var cardsView = document.getElementById('brpCardsView');
      var tableView = document.getElementById('brpTableView');
      var tableBody = document.getElementById('brpTableBody');
      var btnCards = document.getElementById('brpViewCards');
      var btnTable = document.getElementById('brpViewTable');

      function apply(){
        var q = (search.value || '').trim().toLowerCase();
        cardsView.querySelectorAll('.brp-item').forEach(function(c){
          c.style.display = (!q || c.getAttribute('data-text').indexOf(q) !== -1) ? '' : 'none';
        });
        cardsView.querySelectorAll('.brp-section').forEach(function(sec){
          var anyVisible = Array.prototype.some.call(sec.querySelectorAll('.brp-item'), function(c){ return c.style.display !== 'none'; });
          sec.style.display = anyVisible ? '' : 'none';
        });
        tableBody.querySelectorAll('tr').forEach(function(r){
          r.style.display = (!q || r.getAttribute('data-text').indexOf(q) !== -1) ? '' : 'none';
        });
      }

      search.addEventListener('input', apply);
      btnCards.addEventListener('click', function(){
        btnCards.classList.add('active'); btnTable.classList.remove('active');
        cardsView.style.display = ''; tableView.style.display = 'none';
      });
      btnTable.addEventListener('click', function(){
        btnTable.classList.add('active'); btnCards.classList.remove('active');
        cardsView.style.display = 'none'; tableView.style.display = 'block';
      });
      apply();
    })();
  </script>
</body>
</html>`;
}

export function brandSlugs() {
  return Object.keys(BRANDS);
}
