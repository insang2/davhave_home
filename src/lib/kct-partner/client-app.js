// DAV Partner System Frontend Application Bundle (/projects/kct/partner-app.js)
import { renderKctPartnerClientViewsJs } from "./client-app-views.js";

export function renderKctPartnerClientJs() {
  return `(function() {
  const I18N = {
    ko: {
      brand: "DAV 파트너 포털",
      subBrand: "DAvHAvE B2B 스마트 발주·채권·통합관제",
      loginTitle: "파트너 포털 로그인",
      searchPlaceholder: "DavHave 제품 검색 (제품코드 / 제품명 / 규격)",
      recentOrders: "최근주문",
      favorites: "관심제품",
      cart: "장바구니",
      sitemap: "사이트맵",
      logout: "로그아웃",
    },
    en: {
      brand: "DAV Partner Portal",
      subBrand: "Korea Construction Trading B2B Portal",
      loginTitle: "Partner Portal Sign In",
      searchPlaceholder: "Search DavHave products (Code / Name / Spec)",
      recentOrders: "Recent",
      favorites: "Favorites",
      cart: "Cart",
      sitemap: "Sitemap",
      logout: "Sign Out",
    },
    vi: {
      brand: "Cổng Đối tác DAV",
      subBrand: "Cổng đặt hàng B2B DAV",
      loginTitle: "Đăng nhập Đối tác",
      searchPlaceholder: "Tìm sản phẩm (Mã / Tên / Quy cách)",
      recentOrders: "Đơn gần đây",
      favorites: "Yêu thích",
      cart: "Giỏ hàng",
      sitemap: "Sơ đồ trang",
      logout: "Đăng xuất",
    }
  };

  const STATUS_LABELS = {
    PENDING: "접수대기",
    PREPARING: "제품준비",
    READY_TO_SHIP: "배송준비",
    SHIPPING: "배송중",
    DELIVERED: "배송완료",
    CANCEL_REQUESTED: "취소요청",
    CANCELLED: "취소",
  };

  const STOCK_LABELS = {
    WAREHOUSE: "창고상비",
    FACTORY: "공장상비",
    MADE_TO_ORDER: "비상비(주문생산)",
  };

  const state = {
    me: null,
    lang: localStorage.getItem("kp_lang") || "ko",
    theme: localStorage.getItem("kp_theme") || "light",
    fontSize: localStorage.getItem("kp_fontsize") || "normal",
    viewAsAgencyId: "",
    activeTab: "dashboard",
    period: "1m",
    from: "2026-10-01",
    to: "2026-10-31",
    agencyDash: null,
    adminDash: null,
    productsData: null,
    productFilter: { q: "", inResultQ: "", stockType: "ALL", categoryId: "", spec: "", sort: "accuracy", favoriteOnly: false, recentOnly: false },
    selectedProducts: {},
    cartData: null,
    ordersData: null,
    orderFilter: { status: "ALL", viewMode: "order", detailMode: "detailed", from: "2026-10-01", to: "2026-10-31", q: "" },
    purchasesData: null,
    shipmentsData: null,
    paymentsData: null,
    receivablesData: null,
    filesData: null,
    noticesData: null,
    requestsData: null,
    adminAgencies: null,
    adminPrices: null,
    auditLogs: null,
    showChartTable: false,
  };

  document.documentElement.setAttribute("data-theme", state.theme);
  document.documentElement.setAttribute("data-fontsize", state.fontSize);

  function fmt(n) {
    return Number(n || 0).toLocaleString("ko-KR");
  }
  function fmtMil(n) {
    const v = Number(n || 0);
    const m = v / 1000000;
    return m >= 1 ? "약 " + m.toFixed(1).replace(/\\.0$/, "") + "백만원" : "약 " + Math.round(v / 10000).toLocaleString() + "만원";
  }
  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  async function api(path, opts = {}) {
    const headers = { "Content-Type": "application/json", ...(opts.headers || {}) };
    if (state.viewAsAgencyId) {
      headers["X-View-As-Agency"] = state.viewAsAgencyId;
    }
    const res = await fetch("/api/partner" + path, {
      ...opts,
      headers,
      body: opts.body && typeof opts.body !== "string" ? JSON.stringify(opts.body) : opts.body,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw Object.assign(new Error(data.error || "요청 처리 중 오류가 발생했습니다."), { status: res.status, data });
    }
    if (opts.method && opts.method.toUpperCase() !== "GET") {
      // Invalidate cached views on write mutations so subsequent reload fetches fresh data
      state._dirty = true;
    }
    return data;
  }

  function openModal(html) {
    const root = document.getElementById("kp-modal-root");
    const content = document.getElementById("kp-modal-content");
    content.innerHTML = html;
    root.classList.add("open");
  }
  window.kpCloseModal = function() {
    document.getElementById("kp-modal-root").classList.remove("open");
  };

  // CSV / Excel Download Helper
  window.kpExportCsv = function(filename, headers, rows) {
    const bom = "\\uFEFF";
    const csv = [
      headers.join(","),
      ...rows.map(r => r.map(c => '"' + String(c ?? "").replace(/"/g, '""') + '"').join(","))
    ].join("\\r\\n");
    const blob = new Blob([bom + csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename + "_" + new Date().toISOString().slice(0, 10) + ".csv";
    a.click();
  };

  async function init() {
    try {
      const me = await api("/auth/me");
      state.me = me;
      if (me.isAdmin && !state.viewAsAgencyId) {
        state.activeTab = "admin-dashboard";
      } else {
        state.activeTab = "dashboard";
      }
      render();
      await loadTabData(state.activeTab);
      prefetchCoreTabs();
    } catch {
      state.me = null;
      render();
    }
  }

  function hasTabData(tab) {
    if (tab === "dashboard") return !!state.agencyDash;
    if (tab === "admin-dashboard") return !!state.adminDash;
    if (tab === "order-new") return !!state.productsData;
    if (tab === "cart") return !!state.cartData;
    if (tab === "orders" || tab === "admin-orders") return !!state.ordersData;
    if (tab === "purchases") return !!state.purchasesData;
    if (tab === "shipments") return !!state.shipmentsData;
    if (tab === "payments") return !!state.paymentsData;
    if (tab === "receivables" || tab === "admin-receivables") return !!state.receivablesData;
    if (tab === "docs") return !!(state.filesData && state.purchasesData && state.receivablesData);
    if (tab === "support" || tab === "admin-support") return !!(state.noticesData && state.requestsData);
    if (tab === "account") return !!(state.me && state.cartData);
    if (tab === "admin-agencies") return !!state.adminAgencies;
    if (tab === "admin-products") return !!(state.productsData && state.adminPrices);
    if (tab === "admin-audit") return !!state.auditLogs;
    return false;
  }

  function prefetchCoreTabs() {
    setTimeout(() => {
      if (!state.me) return;
      if (!state.productsData) api("/products").then(r => { state.productsData = r; }).catch(() => {});
      if (!state.ordersData) api("/orders?status=ALL&viewMode=order").then(r => { state.ordersData = r; }).catch(() => {});
      if (!state.cartData) api("/cart").then(r => { state.cartData = r; if (state.me) state.me.cartCount = (r.items || []).length; }).catch(() => {});
      if (!state.purchasesData) api("/inquiries/purchases?from=" + state.from + "&to=" + state.to).then(r => { state.purchasesData = r; }).catch(() => {});
      if (!state.shipmentsData) api("/inquiries/shipments").then(r => { state.shipmentsData = r; }).catch(() => {});
      if (!state.receivablesData) api("/docs/receivables?yearMonth=2026-10").then(r => { state.receivablesData = r; }).catch(() => {});
      if (!state.paymentsData) api("/inquiries/payments").then(r => { state.paymentsData = r; }).catch(() => {});
      if (!state.filesData) api("/docs/files").then(r => { state.filesData = r; }).catch(() => {});
      if (!state.noticesData) api("/notices").then(r => { state.noticesData = r; }).catch(() => {});
      if (!state.requestsData) api("/requests").then(r => { state.requestsData = r; }).catch(() => {});
      if (state.me.isAdmin) {
        if (!state.agencyDash) api("/dashboard/agency?period=" + state.period + "&from=" + state.from + "&to=" + state.to).then(r => { state.agencyDash = r; }).catch(() => {});
        if (!state.adminAgencies) api("/admin/agencies").then(r => { state.adminAgencies = r; }).catch(() => {});
        if (!state.adminPrices) api("/admin/prices?agencyId=" + (state.viewAsAgencyId || "AG-DOW")).then(r => { state.adminPrices = r; }).catch(() => {});
        if (!state.auditLogs) api("/admin/audit-logs").then(r => { state.auditLogs = r; }).catch(() => {});
      }
    }, 40);
  }

  async function loadTabData(tab, forceRefresh = false) {
    state.activeTab = tab;
    const alreadyLoaded = hasTabData(tab) && !state._dirty && !forceRefresh;
    // Instant 0ms screen transition!
    render();
    if (alreadyLoaded) {
      return;
    }
    state._dirty = false;
    try {
      if (tab === "dashboard") {
        state.agencyDash = await api("/dashboard/agency?period=" + state.period + "&from=" + state.from + "&to=" + state.to);
      } else if (tab === "admin-dashboard") {
        state.adminDash = await api("/dashboard/admin?period=" + state.period + "&agencyId=" + state.viewAsAgencyId);
      } else if (tab === "order-new") {
        const f = state.productFilter;
        const qs = new URLSearchParams({
          q: f.q, inResultQ: f.inResultQ, stockType: f.stockType, categoryId: f.categoryId, spec: f.spec, sort: f.sort,
          favoriteOnly: f.favoriteOnly ? "1" : "0", recentOnly: f.recentOnly ? "1" : "0"
        });
        state.productsData = await api("/products?" + qs.toString());
      } else if (tab === "cart") {
        state.cartData = await api("/cart");
        if (state.me) state.me.cartCount = (state.cartData.items || []).length;
      } else if (tab === "orders" || tab === "admin-orders") {
        const of = state.orderFilter;
        const qs = new URLSearchParams({
          status: of.status, viewMode: of.viewMode, from: of.from, to: of.to, q: of.q
        });
        state.ordersData = await api("/orders?" + qs.toString());
      } else if (tab === "purchases") {
        state.purchasesData = await api("/inquiries/purchases?from=" + state.from + "&to=" + state.to);
      } else if (tab === "shipments") {
        state.shipmentsData = await api("/inquiries/shipments");
      } else if (tab === "payments") {
        state.paymentsData = await api("/inquiries/payments");
      } else if (tab === "receivables" || tab === "admin-receivables") {
        state.receivablesData = await api("/docs/receivables?yearMonth=2026-10");
      } else if (tab === "docs") {
        const [fRes, pRes, rRes] = await Promise.all([
          state.filesData ? Promise.resolve(state.filesData) : api("/docs/files"),
          state.purchasesData ? Promise.resolve(state.purchasesData) : api("/inquiries/purchases?from=2026-10-01&to=2026-10-31"),
          state.receivablesData ? Promise.resolve(state.receivablesData) : api("/docs/receivables?yearMonth=2026-10")
        ]);
        state.filesData = fRes;
        state.purchasesData = pRes;
        state.receivablesData = rRes;
      } else if (tab === "support" || tab === "admin-support") {
        const [nRes, rRes] = await Promise.all([api("/notices"), api("/requests")]);
        state.noticesData = nRes;
        state.requestsData = rRes;
      } else if (tab === "account") {
        const [meRes, cartRes] = await Promise.all([api("/auth/me"), api("/cart")]);
        state.me = meRes;
        state.cartData = cartRes;
      } else if (tab === "admin-agencies") {
        state.adminAgencies = await api("/admin/agencies");
      } else if (tab === "admin-products") {
        const targetAg = state.viewAsAgencyId || "AG-DOW";
        const [pRes, prRes] = await Promise.all([
          state.productsData ? Promise.resolve(state.productsData) : api("/products"),
          api("/admin/prices?agencyId=" + targetAg)
        ]);
        state.productsData = pRes;
        state.adminPrices = prRes;
      } else if (tab === "admin-audit") {
        state.auditLogs = await api("/admin/audit-logs");
      }
    } catch (e) {
      alert(e.message);
    }
    if (state.activeTab === tab) {
      render();
    }
  }
  window.kpGoTab = function(tab) {
    return loadTabData(tab, false);
  };

  function renderLogin() {
    const t = I18N[state.lang] || I18N.ko;
    const savedId = localStorage.getItem("kp_saved_id") || "jaeekong";
    return \`
      <div class="kp-login-wrap">
        <div class="kp-login-box">
          <div class="kp-login-hero">
            <div>
              <span class="kp-brand-badge">DAV PARTNER B2B PORTAL</span>
              <h1 style="font-size:1.85rem;font-weight:900;margin-top:0.85rem;">\${esc(t.brand)}</h1>
              <p style="opacity:0.88;margin-top:0.45rem;font-size:0.95rem;">
                DAvHAvE(DAV) 전국 대리점 발주·출고·매입·채권연령 분석 및 본사 통합 관제 시스템
              </p>
              <ul style="margin-top:1.25rem;padding-left:1.1rem;font-size:0.86rem;opacity:0.9;line-height:1.75;">
                <li>실시간 대리점 계약단가 서버 자동 산출 및 원클릭 재발주</li>
                <li>원 단위 정밀 매입·채무 KPI 및 12개월 추이·전년 동월 비교 차트</li>
                <li>7구간 채권 연령 위험도 시각화 및 거래장·채권채무확인서·시험성적서 즉시 발급</li>
                <li>본사 통합 관제: 미수금 한도초과·장기연체·휴면 대리점 조기 경보</li>
              </ul>
            </div>
            <div style="margin-top:1.75rem;">
              <div style="font-size:0.82rem;font-weight:700;opacity:0.9;">⚡ 원클릭 역할별 데모 로그인 (비밀번호 공통: 1111)</div>
              <div class="kp-demo-grid">
                <button type="button" class="kp-demo-btn" onclick="kpQuickLogin('jaeekong','1111')">
                  <strong>🏢 대리점 A (기준모델)</strong><br/>데브란트 (jaeekong)
                </button>
                <button type="button" class="kp-demo-btn" onclick="kpQuickLogin('shinhwa','1111')">
                  <strong>🏢 대리점 B (격리검증)</strong><br/>신화건재 실리콘 (shinhwa)
                </button>
                <button type="button" class="kp-demo-btn" onclick="kpQuickLogin('seocho','1111')">
                  <strong>⚠️ 대리점 C (한도초과)</strong><br/>서초시공비엔 (seocho)
                </button>
                <button type="button" class="kp-demo-btn" onclick="kpQuickLogin('yeongnam','1111')">
                  <strong>🏢 대리점 D (부산/우량)</strong><br/>영남특수건재 (yeongnam)
                </button>
                <button type="button" class="kp-demo-btn" onclick="kpQuickLogin('songdo','1111')">
                  <strong>🏢 대리점 E (인천/커튼월)</strong><br/>송도글라스텍 (songdo)
                </button>
                <button type="button" class="kp-demo-btn" onclick="kpQuickLogin('admin','1111')" style="border-color:#F97316;background:rgba(249,115,22,0.2);">
                  <strong>🛡️ DAV 본사 최고관리자</strong><br/>DavE 대표 (admin)
                </button>
                <button type="button" class="kp-demo-btn" onclick="kpQuickLogin('sales','1111')">
                  <strong>💼 DAV 영업담당</strong><br/>박영업 과장 (sales)
                </button>
                <button type="button" class="kp-demo-btn" onclick="kpQuickLogin('logistics','1111')">
                  <strong>🚚 DAV 출고담당</strong><br/>최물류 팀장 (logistics)
                </button>
              </div>
            </div>
          </div>
          <div class="kp-login-form-pane">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;">
              <h2 style="font-size:1.35rem;font-weight:800;">\${esc(t.loginTitle)}</h2>
              <div style="display:flex;gap:0.35rem;">
                <button class="kp-chip-btn" onclick="kpSetLang('ko')">한국어</button>
                <button class="kp-chip-btn" onclick="kpSetLang('en')">EN</button>
                <button class="kp-chip-btn" onclick="kpSetLang('vi')">VN</button>
              </div>
            </div>
            <form onsubmit="kpSubmitLogin(event)">
              <div style="margin-bottom:1rem;">
                <label style="display:block;font-weight:700;margin-bottom:0.35rem;">아이디 (ID)</label>
                <input id="kp-login-id" class="kp-input" style="width:100%;padding:0.65rem;" value="\${esc(savedId)}" placeholder="아이디 입력" required />
              </div>
              <div style="margin-bottom:1rem;">
                <label style="display:block;font-weight:700;margin-bottom:0.35rem;">비밀번호 (Password)</label>
                <input id="kp-login-pw" type="password" class="kp-input" style="width:100%;padding:0.65rem;" value="1111" placeholder="비밀번호 입력" required />
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.25rem;font-size:0.86rem;">
                <label style="display:flex;align-items:center;gap:0.4rem;cursor:pointer;">
                  <input id="kp-save-id" type="checkbox" checked /> 아이디 저장 (비밀번호 제외)
                </label>
                <a href="javascript:void(0)" onclick="kpOpenFindAccountModal()" style="color:var(--brand);font-weight:700;">아이디/비밀번호 찾기</a>
              </div>
              <button type="submit" class="kp-btn" style="width:100%;padding:0.75rem;font-size:1rem;">로그인</button>
            </form>
            <div style="margin-top:1.25rem;padding-top:1.1rem;border-top:1px solid var(--border);display:flex;justify-content:space-between;gap:0.4rem;flex-wrap:wrap;font-size:0.85rem;">
              <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpOpenRegisterModal()">+ 신규 대리점 등록 신청</button>
              <a href="/projects/kct/partner/sales" class="kp-btn kp-btn-sm" style="background:#0284C7;color:#fff;border-color:#0284C7;">🎯 DAV 영업포털 (건축·건설사 DB) →</a>
              <a href="/projects/kct" class="kp-btn kp-btn-outline kp-btn-sm">DAV 엔지니어링 홈 →</a>
            </div>
          </div>
        </div>
      </div>
    \`;
  }

  function renderHeader() {
    const me = state.me;
    const t = I18N[state.lang] || I18N.ko;
    const isAdmin = me.isAdmin;
    const agencyName = me.agency ? me.agency.name : "전체 대리점 통합";

    return \`
      <header class="kp-header">
        <div class="kp-topbar">
          <div class="kp-brand" onclick="kpGoTab('\${isAdmin && !state.viewAsAgencyId ? "admin-dashboard" : "dashboard"}')">
            <span class="kp-brand-badge">DAV</span>
            <span>\${esc(t.brand)}</span>
          </div>
          <div class="kp-search-box">
            <input id="kp-global-q" placeholder="\${esc(t.searchPlaceholder)}" value="\${esc(state.productFilter.q)}" onkeydown="if(event.key==='Enter') kpGlobalSearch()" />
            <button type="button" onclick="kpGlobalSearch()">검색</button>
          </div>
          <div class="kp-top-actions">
            \${isAdmin ? \`
              <select class="kp-select" style="font-weight:800;border-color:var(--accent);" onchange="kpSwitchViewAs(this.value)" title="관리자 대리점 관점 전환">
                <option value="">🛡️ 본사 전체 대리점 통합관점</option>
                \${(me.allAgencies || []).map(a => \`
                  <option value="\${esc(a.id)}" \${state.viewAsAgencyId === a.id ? "selected" : ""}>👁️ 대리점 관점: \${esc(a.name)} (\${esc(a.code)})</option>
                \`).join("")}
              </select>
            \` : ""}
            <button class="kp-chip-btn" onclick="kpFilterQuick('recent')">🕒 \${esc(t.recentOrders)}</button>
            <button class="kp-chip-btn" onclick="kpFilterQuick('fav')">★ \${esc(t.favorites)}</button>
            <button class="kp-chip-btn" onclick="kpCycleFontSize()">가A 글자크기(\${state.fontSize === 'normal' ? '기본' : state.fontSize === 'large' ? '크게' : '특대'})</button>
            <button class="kp-chip-btn" onclick="kpToggleTheme()">\${state.theme === "light" ? "☀️ 라이트" : "🌙 다크"}</button>
            <button class="kp-chip-btn" onclick="kpGoTab('cart')">
              🛒 \${esc(t.cart)} <span class="kp-badge-count">\${me.cartCount || 0}</span>
            </button>
            <button class="kp-chip-btn" onclick="kpOpenSitemapModal()">🧭 \${esc(t.sitemap)}</button>
            <a href="/projects/kct/partner/sales" class="kp-chip-btn" style="background:#0284C7;color:#fff;border-color:#0284C7;font-weight:800;">🎯 영업포털 (건축·건설사 DB)</a>
            <span style="font-size:0.84rem;font-weight:800;padding:0.3rem 0.6rem;background:var(--surface-alt);border-radius:6px;">
              👤 \${esc(me.user.name)} (\${esc(agencyName)})
            </span>
            <button class="kp-chip-btn" onclick="kpLogout()">\${esc(t.logout)}</button>
          </div>
        </div>
        <div class="kp-menubar">
          <div class="kp-menubar-inner">
            <div class="kp-nav-tabs">
              <button class="kp-nav-btn \${state.activeTab==='dashboard'?'active':''}" onclick="kpGoTab('dashboard')">📊 대리점 대시보드</button>
              <button class="kp-nav-btn \${state.activeTab==='order-new'?'active':''}" onclick="kpGoTab('order-new')">➕ 신규주문(제품검색)</button>
              <button class="kp-nav-btn \${state.activeTab==='cart'?'active':''}" onclick="kpGoTab('cart')">🛒 장바구니/보관함</button>
              <button class="kp-nav-btn \${state.activeTab==='orders'?'active':''}" onclick="kpGoTab('orders')">📦 주문처리 현황</button>
              <button class="kp-nav-btn \${state.activeTab==='purchases'?'active':''}" onclick="kpGoTab('purchases')">🧾 매입현황</button>
              <button class="kp-nav-btn \${state.activeTab==='shipments'?'active':''}" onclick="kpGoTab('shipments')">🚚 출고/미출고 현황</button>
              <button class="kp-nav-btn \${state.activeTab==='payments'?'active':''}" onclick="kpGoTab('payments')">💳 카드/입금내역</button>
              <button class="kp-nav-btn \${state.activeTab==='receivables'?'active':''}" onclick="kpGoTab('receivables')">📈 채권채무조회서</button>
              <button class="kp-nav-btn \${state.activeTab==='docs'?'active':''}" onclick="kpGoTab('docs')">🖨️ 거래장/기술자료/성적서</button>
              <button class="kp-nav-btn \${state.activeTab==='account'?'active':''}" onclick="kpGoTab('account')">🔐 정보관리</button>
              <button class="kp-nav-btn \${state.activeTab==='support'?'active':''}" onclick="kpGoTab('support')">📢 고객센터</button>
            </div>
            \${isAdmin ? \`
              <div class="kp-nav-tabs" style="border-left:2px solid var(--border-strong);padding-left:0.5rem;">
                <button class="kp-nav-btn admin-tab \${state.activeTab==='admin-dashboard'?'active':''}" onclick="kpGoTab('admin-dashboard')">🛡️ 본사 통합대시보드</button>
                <button class="kp-nav-btn admin-tab \${state.activeTab==='admin-orders'?'active':''}" onclick="kpGoTab('admin-orders')">⚙️ 주문/출고관리</button>
                <button class="kp-nav-btn admin-tab \${state.activeTab==='admin-agencies'?'active':''}" onclick="kpGoTab('admin-agencies')">🏢 대리점관리</button>
                <button class="kp-nav-btn admin-tab \${state.activeTab==='admin-products'?'active':''}" onclick="kpGoTab('admin-products')">🏷️ 제품/계약단가</button>
                <button class="kp-nav-btn admin-tab \${state.activeTab==='admin-receivables'?'active':''}" onclick="kpGoTab('admin-receivables')">💰 채권/입금관리</button>
                <button class="kp-nav-btn admin-tab \${state.activeTab==='admin-audit'?'active':''}" onclick="kpGoTab('admin-audit')">📋 감사로그</button>
                <a href="/projects/kct/partner/sales" class="kp-nav-btn admin-tab" style="background:#0284C7;color:#fff;">🎯 영업포털(건축·건설사 DB)</a>
              </div>
            \` : ""}
          </div>
        </div>
        <div class="kp-quickbar">
          <div class="kp-quick-group">
            <strong>⭐ 즐겨찾기 화면:</strong>
            <span class="kp-quick-tag" onclick="kpGoTab('order-new')">신규주문(제품검색)</span>
            <span class="kp-quick-tag" onclick="kpGoTab('orders')">주문처리 현황</span>
            <span class="kp-quick-tag" onclick="kpGoTab('purchases')">매입현황</span>
            <span class="kp-quick-tag" onclick="kpGoTab('receivables')">채권채무조회서</span>
            <span class="kp-quick-tag" onclick="kpGoTab('docs')">시험성적서(LOT)</span>
          </div>
          <div class="kp-quick-group">
            <span>지점: <strong>\${esc(me.agency?.branch_name || "서울본사 영업본부")}</strong></span>
            <span>|</span>
            <span>담당영업: <strong>\${esc(me.agency?.sales_rep_name || "박영업 과장")}</strong></span>
          </div>
        </div>
      </header>
    \`;
  }

  // SVG Trend Chart Helper (12-Month Purchase + YoY Comparison)
  function renderTrendSvg(months12) {
    if (!months12 || !months12.length) return "";
    const maxVal = Math.max(...months12.map(m => Math.max(m.current, m.prevYear)), 1000000);
    const w = 680, h = 220, padL = 55, padR = 20, padT = 20, padB = 35;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const stepX = plotW / (months12.length - 1 || 1);

    const ptsCur = months12.map((m, i) => {
      const x = padL + i * stepX;
      const y = padT + plotH - (m.current / maxVal) * plotH;
      return \`\${x.toFixed(1)},\${y.toFixed(1)}\`;
    }).join(" ");

    const ptsPrev = months12.map((m, i) => {
      const x = padL + i * stepX;
      const y = padT + plotH - (m.prevYear / maxVal) * plotH;
      return \`\${x.toFixed(1)},\${y.toFixed(1)}\`;
    }).join(" ");

    return \`
      <svg viewBox="0 0 \${w} \${h}" style="width:100%;height:auto;overflow:visible;" role="img" aria-label="최근 12개월 매입 추이 및 전년 동월 비교 차트">
        <line x1="\${padL}" y1="\${padT}" x2="\${w-padR}" y2="\${padT}" stroke="var(--border)" stroke-dasharray="3,3" />
        <line x1="\${padL}" y1="\${padT+plotH/2}" x2="\${w-padR}" y2="\${padT+plotH/2}" stroke="var(--border)" stroke-dasharray="3,3" />
        <line x1="\${padL}" y1="\${padT+plotH}" x2="\${w-padR}" y2="\${padT+plotH}" stroke="var(--border-strong)" />
        <text x="5" y="\${padT+10}" font-size="10" fill="var(--text-muted)">\${Math.round(maxVal/1000000)}백만</text>
        <text x="5" y="\${padT+plotH/2+4}" font-size="10" fill="var(--text-muted)">\${Math.round(maxVal/2000000)}백만</text>
        <text x="5" y="\${padT+plotH}" font-size="10" fill="var(--text-muted)">0</text>
        <polyline fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="5,4" points="\${ptsPrev}" />
        <polyline fill="none" stroke="#0F2D6B" stroke-width="3" points="\${ptsCur}" />
        \${months12.map((m, i) => {
          const x = padL + i * stepX;
          const y = padT + plotH - (m.current / maxVal) * plotH;
          return \`
            <circle cx="\${x.toFixed(1)}" cy="\${y.toFixed(1)}" r="4" fill="#B43403">
              <title>\${m.ym}: 당해 \${fmt(m.current)}원 / 전년 \${fmt(m.prevYear)}원</title>
            </circle>
            <text x="\${x.toFixed(1)}" y="\${h-10}" font-size="10" text-anchor="middle" fill="var(--text-secondary)">\${m.label}</text>
          \`;
        }).join("")}
      </svg>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;margin-top:0.35rem;">
        <div>
          <span style="color:#0F2D6B;font-weight:800;">● 최근 12개월 매입액(원)</span> &nbsp;|&nbsp;
          <span style="color:#64748B;font-weight:700;">--- 전년 동월 매입액</span>
        </div>
        <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpToggleChartTable()">📋 대체 데이터 표 보기</button>
      </div>
      \${state.showChartTable ? \`
        <div class="kp-table-wrap" style="margin-top:0.65rem;">
          <table class="kp-table">
            <thead><tr><th>년월</th><th class="num">당해 매입액(원)</th><th class="num">전년 동월(원)</th><th class="num">증감액(원)</th></tr></thead>
            <tbody>
              \${months12.map(m => \`
                <tr>
                  <td>\${esc(m.ym)}</td>
                  <td class="num"><strong>\${fmt(m.current)}원</strong></td>
                  <td class="num">\${fmt(m.prevYear)}원</td>
                  <td class="num" style="color:\${m.current>=m.prevYear?'var(--success)':'var(--danger)'}">\${m.current>=m.prevYear?'+':''}\${fmt(m.current - m.prevYear)}원</td>
                </tr>
              \`).join("")}
            </tbody>
          </table>
        </div>
      \` : ""}
    \`;
  }

  // A.1 Agency Enhanced Dashboard
  function renderAgencyDashboard() {
    const d = state.agencyDash;
    if (!d) return "<div class='kp-card'>로딩 중...</div>";
    const k = d.kpis;
    const p = d.pipeline;
    const maxAge = Math.max(...d.receivableSummary.agingBuckets.map(b => b.amount), 1);

    return \`
      <div class="kp-section-header">
        <div>
          <h1 class="kp-title">📊 \${esc(d.agency?.name || "대리점")} 스마트 대시보드</h1>
          <p style="font-size:0.86rem;color:var(--text-muted);">
            조회 기간(\${esc(d.range.from)} ~ \${esc(d.range.to)}) 기준 모든 위젯이 실시간 연동됩니다.
          </p>
        </div>
        <div style="display:flex;gap:0.4rem;align-items:center;flex-wrap:wrap;">
          <button class="kp-btn \${state.period==='1w'?'':'kp-btn-outline'} kp-btn-sm" onclick="kpSetPeriod('1w')">1주일</button>
          <button class="kp-btn \${state.period==='1m'?'':'kp-btn-outline'} kp-btn-sm" onclick="kpSetPeriod('1m')">1개월(당월)</button>
          <button class="kp-btn \${state.period==='quarter'?'':'kp-btn-outline'} kp-btn-sm" onclick="kpSetPeriod('quarter')">분기(3개월)</button>
          <input type="date" class="kp-input" value="\${esc(state.from)}" onchange="state.from=this.value" />
          <span>~</span>
          <input type="date" class="kp-input" value="\${esc(state.to)}" onchange="state.to=this.value" />
          <button class="kp-btn kp-btn-sm" onclick="kpSetPeriod('custom')">기간 적용</button>
        </div>
      </div>

      <!-- Top 5 KPI Cards (Exact KRW + Million Summary + MoM Growth) -->
      <div class="kp-kpi-grid">
        <div class="kp-kpi-card" onclick="kpGoTab('purchases')">
          <div class="kp-kpi-label"><span>이달의 매입액 (출고확정)</span><span style="color:var(--brand)">\${esc(k.monthlyPurchaseLabel)}</span></div>
          <div class="kp-kpi-val">\${fmt(k.monthlyPurchaseAmount)} 원</div>
          <div class="kp-kpi-sub">
            <span>전월 대비 증감률</span>
            <strong style="color:\${k.momGrowthRate >= 0 ? 'var(--success)' : 'var(--danger)'}">
              \${k.momGrowthRate >= 0 ? '▲ +' : '▼ '}\${k.momGrowthRate}%
            </strong>
          </div>
        </div>
        <div class="kp-kpi-card" onclick="kpGoTab('receivables')">
          <div class="kp-kpi-label"><span>미결제 채무 잔액</span><span style="color:var(--accent)">\${esc(k.unpaidReceivableLabel)}</span></div>
          <div class="kp-kpi-val">\${fmt(k.unpaidReceivableAmount)} 원</div>
          <div class="kp-kpi-sub">
            <span>여신한도(\${fmtMil(k.creditLimit)}) 소진율</span>
            <strong style="color:\${k.creditUsagePct > 90 ? 'var(--danger)' : 'var(--brand)'}">\${k.creditUsagePct}%</strong>
          </div>
        </div>
        <div class="kp-kpi-card" onclick="kpDrillOrders('ALL')">
          <div class="kp-kpi-label"><span>이번 달 총 주문 건수</span><span>유효주문 기준</span></div>
          <div class="kp-kpi-val">\${fmt(k.monthlyOrderCount)} 건</div>
          <div class="kp-kpi-sub"><span>클릭 시 주문현황 이동</span><span>→</span></div>
        </div>
        <div class="kp-kpi-card" onclick="kpDrillOrders('SHIPPING')">
          <div class="kp-kpi-label"><span>현재 진행 중 주문</span><span>미완료 파이프라인</span></div>
          <div class="kp-kpi-val" style="color:var(--accent)">\${fmt(k.inProgressOrderCount)} 건</div>
          <div class="kp-kpi-sub"><span>접수/준비/배송중 합계</span><span>→</span></div>
        </div>
      </div>

      <!-- 5-Stage Order Pipeline + Cancelled -->
      <div class="kp-card">
        <div class="kp-card-title">
          <span>🚚 주문 진행 파이프라인 (단계 클릭 시 해당 주문 목록으로 이동)</span>
          <span style="font-size:0.84rem;color:var(--text-muted);">유효 합계: <strong>\${p.TOTAL}건</strong></span>
        </div>
        <div class="kp-pipeline">
          <div class="kp-pipe-step" onclick="kpDrillOrders('PENDING')">
            <div class="kp-pipe-name">① 접수대기</div>
            <div class="kp-pipe-count">\${p.PENDING} <small style="font-size:0.8rem">건</small></div>
          </div>
          <div class="kp-pipe-step" onclick="kpDrillOrders('PREPARING')">
            <div class="kp-pipe-name">② 제품준비</div>
            <div class="kp-pipe-count">\${p.PREPARING} <small style="font-size:0.8rem">건</small></div>
          </div>
          <div class="kp-pipe-step" onclick="kpDrillOrders('READY_TO_SHIP')">
            <div class="kp-pipe-name">③ 배송준비(부분출고)</div>
            <div class="kp-pipe-count">\${p.READY_TO_SHIP} <small style="font-size:0.8rem">건</small></div>
          </div>
          <div class="kp-pipe-step" onclick="kpDrillOrders('SHIPPING')">
            <div class="kp-pipe-name">④ 배송중</div>
            <div class="kp-pipe-count">\${p.SHIPPING} <small style="font-size:0.8rem">건</small></div>
          </div>
          <div class="kp-pipe-step" onclick="kpDrillOrders('DELIVERED')">
            <div class="kp-pipe-name">⑤ 배송완료</div>
            <div class="kp-pipe-count">\${p.DELIVERED} <small style="font-size:0.8rem">건</small></div>
          </div>
          <div class="kp-pipe-step cancel-step" onclick="kpDrillOrders('CANCELLED')">
            <div class="kp-pipe-name">취소/취소요청</div>
            <div class="kp-pipe-count">\${p.CANCELLED} <small style="font-size:0.8rem">건</small></div>
          </div>
        </div>
      </div>

      <!-- Charts Row: 12-Month Trend & Category Share / Top 5 -->
      <div class="kp-grid-2">
        <div class="kp-card">
          <div class="kp-card-title">
            <span>📈 최근 12개월 매입 추이 및 전년 동월 비교</span>
            <span style="font-size:0.8rem;color:var(--text-muted)">단위: 원 (VAT 포함)</span>
          </div>
          \${renderTrendSvg(d.monthlyTrend12)}
        </div>
        <div class="kp-card">
          <div class="kp-card-title">
            <span>🏆 제품군별 매입 비중 & 상위 5대 품목</span>
            <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpGoTab('purchases')">매입상세 →</button>
          </div>
          <div style="margin-bottom:0.9rem;">
            \${(d.categoryShare || []).map(c => \`
              <div style="margin-bottom:0.45rem;">
                <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;">
                  <span>\${esc(c.name)}</span>
                  <span>\${fmt(c.amount)}원 (\${c.sharePct}%)</span>
                </div>
                <div style="height:8px;background:var(--surface-alt);border-radius:99px;overflow:hidden;margin-top:3px;">
                  <div style="width:\${Math.min(100, c.sharePct)}%;height:100%;background:var(--brand);"></div>
                </div>
              </div>
            \`).join("")}
          </div>
          <table class="kp-table">
            <thead><tr><th>순위/품목코드</th><th>제품명</th><th class="num">수량</th><th class="num">매입금액</th></tr></thead>
            <tbody>
              \${(d.topProducts || []).map((tp, idx) => \`
                <tr>
                  <td><strong>#\${idx+1} \${esc(tp.productCode)}</strong></td>
                  <td>\${esc(tp.productName)}</td>
                  <td class="num">\${fmt(tp.qty)}</td>
                  <td class="num"><strong>\${fmt(tp.amount)}원</strong></td>
                </tr>
              \`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Aging Bar Chart & Active Notification Center -->
      <div class="kp-grid-equal">
        <div class="kp-card">
          <div class="kp-card-title">
            <span>💳 채권채무 7구간 연령 분석 및 결제 예정</span>
            <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpGoTab('receivables')">채권채무조회서 발급 →</button>
          </div>
          <div style="background:var(--warn-bg);border:1px solid var(--warn);padding:0.65rem 0.85rem;border-radius:8px;margin-bottom:0.85rem;display:flex;justify-content:space-between;align-items:center;font-size:0.86rem;">
            <span>⏰ <strong>차기 결제 예정일: \${esc(d.receivableSummary.nextDueDate)}</strong></span>
            <span>당월 도래 결제예정액: <strong style="color:var(--accent)">\${fmt(d.receivableSummary.nextDueAmount)}원</strong></span>
          </div>
          <div>
            \${d.receivableSummary.agingBuckets.map(b => {
              const pct = Math.round((b.amount / maxAge) * 100);
              const color = b.risk === "normal" ? "#047857" : b.risk === "caution" ? "#0F2D6B" : b.risk === "warning" ? "#D97706" : "#B91C1C";
              return \`
                <div style="display:grid;grid-template-columns:85px 1fr 125px;align-items:center;gap:0.6rem;margin-bottom:0.42rem;font-size:0.84rem;">
                  <strong>\${esc(b.label)}</strong>
                  <div style="height:12px;background:var(--surface-alt);border-radius:6px;overflow:hidden;">
                    <div style="width:\${b.amount > 0 ? Math.max(6, pct) : 0}%;height:100%;background:\${color};"></div>
                  </div>
                  <div class="num" style="font-weight:800;color:\${b.amount>0?color:'var(--text-muted)'}">\${fmt(b.amount)}원</div>
                </div>
              \`;
            }).join("")}
          </div>
        </div>

        <div class="kp-card">
          <div class="kp-card-title">
            <span>🔔 능동 알림 센터 (납기지연·출고·결제예정·공지)</span>
            <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpMarkAllNotifsRead()">모두 읽음</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.5rem;">
            \${(d.notifications || []).map(n => \`
              <div style="padding:0.65rem 0.8rem;border-radius:8px;border-left:4px solid \${n.severity==='WARN'||n.severity==='DANGER'?'var(--danger)':'var(--brand)'};background:var(--surface-alt);cursor:pointer;" onclick="kpGoTab('\${n.link_tab || 'orders'}')">
                <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:800;">
                  <span>\${esc(n.title)}</span>
                  <span style="font-size:0.75rem;color:var(--text-muted)">\${esc((n.created_at||"").slice(0,10))}</span>
                </div>
                <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:0.2rem;">\${esc(n.message)}</div>
              </div>
            \`).join("")}
          </div>
        </div>
      </div>

      <!-- Quick Reorder (Recent 5 Orders + Frequent Items) & Notices -->
      <div class="kp-grid-equal">
        <div class="kp-card">
          <div class="kp-card-title">
            <span>⚡ 빠른 재주문 (최근 주문 5건 & 자주 주문하는 품목)</span>
            <button class="kp-btn kp-btn-accent kp-btn-sm" onclick="kpAddAllFrequentToCart()">+ 자주 사는 품목 전체 장바구니 담기</button>
          </div>
          <table class="kp-table" style="margin-bottom:0.85rem;">
            <thead><tr><th>주문번호</th><th>주문일/납기</th><th>상태</th><th class="num">합계금액</th><th>재주문</th></tr></thead>
            <tbody>
              \${(d.recentOrders || []).map(ro => \`
                <tr>
                  <td><strong>#\${esc(ro.order_no)}</strong></td>
                  <td>\${esc((ro.ordered_at||"").slice(5,10))} → \${esc((ro.requested_delivery_date||"").slice(5,10))}</td>
                  <td><span class="kp-status st-\${esc(ro.status)}">\${esc(STATUS_LABELS[ro.status] || ro.status)}</span></td>
                  <td class="num"><strong>\${fmt(ro.total_amount)}원</strong></td>
                  <td><button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpReorder('\${esc(ro.id)}')">담기</button></td>
                </tr>
              \`).join("")}
            </tbody>
          </table>
          <div style="font-size:0.83rem;font-weight:800;margin-bottom:0.4rem;">자주 구매하는 계약단가 품목</div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            \${(d.frequentProducts || []).map(fp => \`
              <button class="kp-chip-btn" onclick="kpQuickAddCart('\${esc(fp.product_id)}', '\${esc(fp.spec_id||"")}', 10)">
                + \${esc(fp.product_code)} (\${fmt(fp.unit_price)}원) 10BOX 담기
              </button>
            \`).join("")}
          </div>
        </div>

        <div class="kp-card">
          <div class="kp-card-title">
            <span>📢 본사 공지사항 및 납세증명서/기술뉴스</span>
            <button class="kp-btn kp-btn-outline kp-btn-sm" onclick="kpGoTab('support')">더보기 →</button>
          </div>
          <table class="kp-table">
            <thead><tr><th>구분</th><th>제목</th><th>등록일</th></tr></thead>
            <tbody>
              \${(d.notices || []).map(nt => \`
                <tr style="cursor:pointer;" onclick="kpGoTab('support')">
                  <td><span class="kp-status st-\${nt.is_pinned?'PREPARING':'DELIVERED'}">\${esc(nt.board_type)}</span></td>
                  <td><strong>\${esc(nt.title)}</strong></td>
                  <td>\${esc((nt.created_at||"").slice(0,10))}</td>
                </tr>
              \`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    \`;
  }
` + renderKctPartnerClientViewsJs();
}
