// DAV Partner System Frontend Portal Renderer (/projects/kct/partner)
export function renderKctPartnerPage() {
  return `<!DOCTYPE html>
<html lang="ko" data-theme="light" data-fontsize="normal">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DAV 파트너 포털 — DAvHAvE B2B 스마트 발주·채권·통합관제</title>
  <meta name="description" content="DAvHAvE(DAV) 전국 대리점 및 본사 통합 B2B 주문발주, DavHave 실란트 실시간 출고·매입·채권연령 분석 및 스마트 대시보드 포털" />
  <meta name="robots" content="noindex, nofollow" />
  <style>
    :root {
      --bg: #F8FAFC;
      --surface: #FFFFFF;
      --surface-alt: #F1F5F9;
      --border: #CBD5E1;
      --border-strong: #94A3B8;
      --text: #000000;
      --text-secondary: #1E293B;
      --text-muted: #475569;
      --brand: #0F2D6B;
      --brand-hover: #1E3A8A;
      --brand-light: #EFF6FF;
      --accent: #B43403;
      --accent-light: #FFF7ED;
      --success: #047857;
      --success-bg: #ECFDF5;
      --warn: #B45309;
      --warn-bg: #FFFBEB;
      --danger: #B91C1C;
      --danger-bg: #FEF2F2;
      --base-font: 14px;
      --radius: 10px;
      --shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
    }
    html[data-theme="dark"] {
      --bg: #0B1120;
      --surface: #111827;
      --surface-alt: #1E293B;
      --border: #334155;
      --border-strong: #475569;
      --text: #F8FAFC;
      --text-secondary: #E2E8F0;
      --text-muted: #94A3B8;
      --brand: #3B82F6;
      --brand-hover: #60A5FA;
      --brand-light: #1E293B;
      --accent: #F97316;
      --accent-light: #27170A;
      --success: #10B981;
      --success-bg: #064E3B;
      --warn: #F59E0B;
      --warn-bg: #451A03;
      --danger: #EF4444;
      --danger-bg: #450A0A;
    }
    html[data-fontsize="normal"] { font-size: 14px; }
    html[data-fontsize="large"] { font-size: 16px; }
    html[data-fontsize="xlarge"] { font-size: 18px; }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Pretendard", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
      min-height: 100vh;
    }
    a { color: inherit; text-decoration: none; }
    button, input, select, textarea {
      font: inherit;
      color: inherit;
    }
    button { cursor: pointer; }

    /* Top Utility & GNB */
    .kp-header {
      position: sticky;
      top: 0;
      z-index: 100;
      background: var(--surface);
      border-bottom: 2px solid var(--brand);
      box-shadow: var(--shadow);
    }
    .kp-topbar {
      max-width: 1480px;
      margin: 0 auto;
      padding: 0.65rem 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    .kp-brand {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      font-weight: 800;
      font-size: 1.2rem;
      color: var(--brand);
      cursor: pointer;
    }
    .kp-brand-badge {
      background: var(--brand);
      color: #fff;
      padding: 0.2rem 0.55rem;
      border-radius: 6px;
      font-size: 0.8rem;
      letter-spacing: 0.04em;
    }
    .kp-search-box {
      flex: 1;
      max-width: 380px;
      display: flex;
      border: 1.5px solid var(--border-strong);
      border-radius: 8px;
      overflow: hidden;
      background: var(--surface);
    }
    .kp-search-box input {
      flex: 1;
      border: none;
      padding: 0.45rem 0.75rem;
      background: transparent;
      outline: none;
    }
    .kp-search-box button {
      border: none;
      background: var(--brand);
      color: #fff;
      padding: 0 0.9rem;
      font-weight: 700;
    }
    .kp-top-actions {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      flex-wrap: wrap;
    }
    .kp-chip-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.38rem 0.7rem;
      border-radius: 7px;
      border: 1px solid var(--border);
      background: var(--surface);
      font-weight: 600;
      font-size: 0.86rem;
      transition: all 0.15s;
    }
    .kp-chip-btn:hover {
      border-color: var(--brand);
      background: var(--brand-light);
    }
    .kp-badge-count {
      background: var(--accent);
      color: #fff;
      font-size: 0.75rem;
      font-weight: 800;
      padding: 0.05rem 0.42rem;
      border-radius: 999px;
    }

    /* Main Menu & Quick Bar */
    .kp-menubar {
      background: var(--surface-alt);
      border-top: 1px solid var(--border);
    }
    .kp-menubar-inner {
      max-width: 1480px;
      margin: 0 auto;
      padding: 0.4rem 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    .kp-nav-tabs {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      flex-wrap: wrap;
    }
    .kp-nav-btn {
      padding: 0.45rem 0.85rem;
      border: none;
      border-radius: 7px;
      background: transparent;
      font-weight: 700;
      font-size: 0.92rem;
      color: var(--text-secondary);
    }
    .kp-nav-btn:hover { background: var(--surface); }
    .kp-nav-btn.active {
      background: var(--brand);
      color: #fff;
    }
    .kp-nav-btn.admin-tab.active {
      background: var(--accent);
      color: #fff;
    }

    /* Bookmark & Recent Bar */
    .kp-quickbar {
      max-width: 1480px;
      margin: 0 auto;
      padding: 0.4rem 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      font-size: 0.82rem;
      border-bottom: 1px solid var(--border);
      background: var(--surface);
      flex-wrap: wrap;
    }
    .kp-quick-group {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      flex-wrap: wrap;
    }
    .kp-quick-tag {
      padding: 0.18rem 0.55rem;
      border-radius: 999px;
      background: var(--surface-alt);
      border: 1px solid var(--border);
      cursor: pointer;
      font-weight: 600;
    }
    .kp-quick-tag:hover { border-color: var(--brand); color: var(--brand); }

    /* Container & Grid */
    .kp-container {
      max-width: 1480px;
      margin: 0 auto;
      padding: 1.25rem;
    }
    .kp-section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 1rem;
      flex-wrap: wrap;
    }
    .kp-title {
      font-size: 1.35rem;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .kp-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.15rem;
      box-shadow: var(--shadow);
      margin-bottom: 1rem;
    }
    .kp-card-title {
      font-size: 1rem;
      font-weight: 800;
      margin-bottom: 0.85rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    /* KPI Grid */
    .kp-kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 0.9rem;
      margin-bottom: 1.1rem;
    }
    .kp-kpi-card {
      background: var(--surface);
      border: 1.5px solid var(--border);
      border-radius: var(--radius);
      padding: 1rem 1.1rem;
      box-shadow: var(--shadow);
      cursor: pointer;
      transition: transform 0.12s, border-color 0.12s;
    }
    .kp-kpi-card:hover {
      transform: translateY(-2px);
      border-color: var(--brand);
    }
    .kp-kpi-label {
      font-size: 0.84rem;
      font-weight: 700;
      color: var(--text-muted);
      margin-bottom: 0.35rem;
      display: flex;
      justify-content: space-between;
    }
    .kp-kpi-val {
      font-size: 1.45rem;
      font-weight: 900;
      letter-spacing: -0.02em;
      color: var(--text);
    }
    .kp-kpi-sub {
      margin-top: 0.35rem;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    /* Pipeline Bar */
    .kp-pipeline {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 0.65rem;
      margin-bottom: 1.1rem;
    }
    @media (max-width: 900px) {
      .kp-pipeline { grid-template-columns: repeat(3, 1fr); }
    }
    .kp-pipe-step {
      background: var(--surface);
      border: 1.5px solid var(--border);
      border-radius: var(--radius);
      padding: 0.85rem;
      text-align: center;
      cursor: pointer;
      transition: all 0.15s;
    }
    .kp-pipe-step:hover, .kp-pipe-step.active {
      border-color: var(--brand);
      background: var(--brand-light);
    }
    .kp-pipe-step.cancel-step {
      border-style: dashed;
    }
    .kp-pipe-name {
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--text-secondary);
    }
    .kp-pipe-count {
      font-size: 1.55rem;
      font-weight: 900;
      color: var(--brand);
      margin-top: 0.2rem;
    }
    .kp-pipe-step.cancel-step .kp-pipe-count { color: var(--danger); }

    /* Two-column / Three-column dashboard layout */
    .kp-grid-2 {
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    .kp-grid-equal {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    @media (max-width: 1024px) {
      .kp-grid-2, .kp-grid-equal { grid-template-columns: 1fr; }
    }

    /* Tables */
    .kp-table-wrap {
      width: 100%;
      overflow-x: auto;
    }
    table.kp-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.88rem;
    }
    table.kp-table th, table.kp-table td {
      padding: 0.62rem 0.7rem;
      border-bottom: 1px solid var(--border);
      text-align: left;
      vertical-align: middle;
    }
    table.kp-table th {
      background: var(--surface-alt);
      font-weight: 800;
      color: var(--text-secondary);
      white-space: nowrap;
    }
    table.kp-table tr:hover td {
      background: var(--brand-light);
    }
    .num { text-align: right !important; font-variant-numeric: tabular-nums; }

    /* Status Badges */
    .kp-status {
      display: inline-block;
      padding: 0.2rem 0.55rem;
      border-radius: 6px;
      font-size: 0.78rem;
      font-weight: 800;
      white-space: nowrap;
    }
    .st-PENDING { background: #FEF3C7; color: #92400E; }
    .st-PREPARING { background: #DBEAFE; color: #1E40AF; }
    .st-READY_TO_SHIP { background: #E0E7FF; color: #3730A3; }
    .st-SHIPPING { background: #D1FAE5; color: #065F46; }
    .st-DELIVERED { background: #E2E8F0; color: #0F172A; }
    .st-CANCEL_REQUESTED { background: #FEE2E2; color: #991B1B; }
    .st-CANCELLED { background: #F1F5F9; color: #64748B; text-decoration: line-through; }

    /* Filter Bar */
    .kp-filter-bar {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      flex-wrap: wrap;
      background: var(--surface-alt);
      padding: 0.75rem 1rem;
      border-radius: 8px;
      border: 1px solid var(--border);
      margin-bottom: 1rem;
    }
    .kp-input, .kp-select {
      padding: 0.42rem 0.65rem;
      border: 1px solid var(--border-strong);
      border-radius: 6px;
      background: var(--surface);
    }
    .kp-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.35rem;
      padding: 0.45rem 0.9rem;
      border-radius: 7px;
      border: 1px solid transparent;
      font-weight: 700;
      font-size: 0.88rem;
      background: var(--brand);
      color: #fff;
    }
    .kp-btn:hover { background: var(--brand-hover); }
    .kp-btn-outline {
      background: var(--surface);
      color: var(--text);
      border-color: var(--border-strong);
    }
    .kp-btn-outline:hover { background: var(--surface-alt); }
    .kp-btn-accent { background: var(--accent); color: #fff; }
    .kp-btn-danger { background: var(--danger); color: #fff; }
    .kp-btn-sm { padding: 0.28rem 0.6rem; font-size: 0.8rem; }

    /* Login View */
    .kp-login-wrap {
      min-height: calc(100vh - 60px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    .kp-login-box {
      width: 100%;
      max-width: 960px;
      display: grid;
      grid-template-columns: 1.05fr 1fr;
      background: var(--surface);
      border: 2px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 20px 40px rgba(15, 23, 42, 0.12);
    }
    @media (max-width: 820px) {
      .kp-login-box { grid-template-columns: 1fr; }
    }
    .kp-login-hero {
      background: linear-gradient(145deg, #0F2D6B 0%, #0F172A 100%);
      color: #fff;
      padding: 2.25rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .kp-login-form-pane {
      padding: 2.25rem;
    }
    .kp-demo-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.45rem;
      margin-top: 0.75rem;
    }
    .kp-demo-btn {
      text-align: left;
      padding: 0.5rem 0.65rem;
      border-radius: 7px;
      border: 1px solid rgba(255,255,255,0.22);
      background: rgba(255,255,255,0.08);
      color: #fff;
      font-size: 0.8rem;
      transition: background 0.15s;
    }
    .kp-demo-btn:hover { background: rgba(255,255,255,0.2); }

    /* Modal */
    .kp-modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.6);
      z-index: 200;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    .kp-modal-backdrop.open { display: flex; }
    .kp-modal {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      width: 100%;
      max-width: 780px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 1.5rem;
      box-shadow: 0 25px 50px rgba(0,0,0,0.25);
    }

    /* Floating Action Bar for Product Search */
    .kp-floating-bar {
      position: sticky;
      bottom: 1rem;
      background: #0F172A;
      color: #fff;
      padding: 0.85rem 1.25rem;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      z-index: 80;
    }

    @media print {
      .kp-header, .kp-quickbar, .kp-filter-bar, .no-print { display: none !important; }
      body { background: #fff; color: #000; }
      .kp-card { border: 1px solid #000; box-shadow: none; }
    }
  </style>
</head>
<body>
  <div id="kp-app"></div>
  <div id="kp-modal-root" class="kp-modal-backdrop" role="dialog" aria-modal="true">
    <div class="kp-modal" id="kp-modal-content"></div>
  </div>
  <script src="/projects/kct/partner-app.js" defer></script>
</body>
</html>`;
}
