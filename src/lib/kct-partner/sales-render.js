export function renderKctSalesPortalPage() {
  return `<!DOCTYPE html>
<html lang="ko" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DAV 영업포털 — 건축사사무소·종합건설사 데이터베이스 & B2B CRM | DAV 파트너 포털</title>
  <meta name="description" content="DAV DAvHAvE(대표 DavE) 영업포털 — 전국 건축사사무소·종합건설사 마스터 데이터베이스 조회·등록·수정·삭제(CRUD) 및 DAvHavE 시방 영업 관리 시스템" />
  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
  <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
  <link rel="dns-prefetch" href="https://tile.openstreetmap.org" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css" crossorigin="" />
  <script src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js" crossorigin=""></script>
  <style>
    :root {
      --bg-body: #F1F5F9;
      --bg-surface: #FFFFFF;
      --bg-subtle: #F8FAFC;
      --text-main: #0F172A;
      --text-sub: #334155;
      --text-muted: #64748B;
      --border: #E2E8F0;
      --primary: #0F2942;
      --primary-hover: #1E3A5F;
      --accent: #0284C7;
      --accent-soft: #E0F2FE;
      --success: #059669;
      --success-soft: #D1FAE5;
      --warn: #D97706;
      --warn-soft: #FEF3C7;
      --danger: #DC2626;
      --danger-soft: #FEE2E2;
      --purple: #7C3AED;
      --purple-soft: #EDE9FE;
      --radius: 10px;
      --shadow: 0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04);
      --shadow-lg: 0 12px 32px -4px rgba(15, 23, 42, 0.14);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Pretendard", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
      background: var(--bg-body);
      color: var(--text-main);
      font-size: 14px;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }
    a { color: inherit; text-decoration: none; }
    button, input, select, textarea { font: inherit; }

    /* Top Header */
    .sp-header {
      position: sticky;
      top: 0;
      z-index: 100;
      background: linear-gradient(135deg, #091929 0%, #0F2942 60%, #163B5C 100%);
      color: #FFFFFF;
      padding: 0.75rem 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
      box-shadow: 0 4px 12px rgba(9, 25, 41, 0.2);
    }
    .sp-brand {
      display: flex;
      align-items: center;
      gap: 0.85rem;
    }
    .sp-brand-badge {
      background: #0284C7;
      color: #fff;
      font-weight: 800;
      font-size: 0.8rem;
      padding: 0.35rem 0.65rem;
      border-radius: 6px;
      letter-spacing: 0.03em;
    }
    .sp-brand-title {
      font-size: 1.15rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .sp-brand-sub {
      font-size: 0.78rem;
      color: #94A3B8;
      margin-top: 0.1rem;
    }
    .sp-header-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      padding: 0.5rem 0.9rem;
      border-radius: 7px;
      font-size: 0.84rem;
      font-weight: 600;
      border: 1px solid var(--border);
      background: var(--bg-surface);
      color: var(--text-main);
      cursor: pointer;
      transition: all 0.15s ease;
      white-space: nowrap;
    }
    .btn:hover { background: var(--bg-subtle); }
    .btn-primary {
      background: #0284C7;
      border-color: #0284C7;
      color: #FFFFFF;
    }
    .btn-primary:hover { background: #0369A1; }
    .btn-success {
      background: #059669;
      border-color: #059669;
      color: #FFFFFF;
    }
    .btn-success:hover { background: #047857; }
    .btn-danger {
      background: var(--danger-soft);
      border-color: #FCA5A5;
      color: var(--danger);
    }
    .btn-danger:hover { background: #FECACA; }
    .btn-ghost-dark {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.2);
      color: #FFFFFF;
    }
    .btn-ghost-dark:hover { background: rgba(255, 255, 255, 0.18); }
    .btn-sm {
      padding: 0.32rem 0.62rem;
      font-size: 0.78rem;
      border-radius: 6px;
    }

    /* Main Container */
    .sp-container {
      max-width: 1640px;
      margin: 0 auto;
      padding: 1.25rem 1.5rem 3rem;
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
    }

    /* KPI + Pipeline Row */
    .sp-kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 0.85rem;
    }
    .sp-kpi-card {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1rem 1.15rem;
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
    }
    .sp-kpi-label {
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .sp-kpi-value {
      font-size: 1.45rem;
      font-weight: 800;
      color: var(--text-main);
      letter-spacing: -0.02em;
    }
    .sp-kpi-sub {
      font-size: 0.76rem;
      color: var(--text-muted);
    }

    /* Stage Pipeline Bar */
    .sp-pipeline {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 0.85rem 1.1rem;
      box-shadow: var(--shadow);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.6rem;
      flex-wrap: wrap;
    }
    .sp-stage-pill {
      flex: 1;
      min-width: 135px;
      padding: 0.6rem 0.85rem;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      transition: all 0.15s;
    }
    .sp-stage-pill:hover {
      border-color: var(--accent);
      background: var(--accent-soft);
    }
    .sp-stage-pill.active {
      background: var(--primary);
      border-color: var(--primary);
      color: #FFFFFF;
    }
    .sp-stage-pill .st-name {
      font-size: 0.82rem;
      font-weight: 700;
    }
    .sp-stage-pill .st-cnt {
      font-size: 1.05rem;
      font-weight: 800;
    }

    /* Spotlight Curations */
    .sp-spotlight-box {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.1rem 1.25rem;
      box-shadow: var(--shadow);
    }
    .sp-spotlight-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.9rem;
    }
    .sp-spotlight-title {
      font-size: 0.98rem;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .sp-rank-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1rem;
    }
    .sp-rank-col {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 0.85rem 1rem;
    }
    .sp-rank-col h4 {
      font-size: 0.86rem;
      font-weight: 800;
      margin-bottom: 0.6rem;
      color: var(--primary);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .sp-rank-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.42rem 0.35rem;
      border-bottom: 1px dashed var(--border);
      font-size: 0.81rem;
      cursor: pointer;
      border-radius: 4px;
    }
    .sp-rank-item:last-child { border-bottom: none; }
    .sp-rank-item:hover { background: #E2E8F0; }
    .sp-rank-num {
      display: inline-flex;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--primary);
      color: #fff;
      font-size: 0.72rem;
      font-weight: 800;
      align-items: center;
      justify-content: center;
      margin-right: 0.45rem;
    }

    /* 9-Dimensional Filter Bar */
    .sp-filter-panel {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1rem 1.25rem;
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
    }
    .sp-filter-row {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      flex-wrap: wrap;
    }
    .sp-select, .sp-input {
      padding: 0.48rem 0.7rem;
      border: 1px solid var(--border);
      border-radius: 7px;
      background: var(--bg-surface);
      color: var(--text-main);
      font-size: 0.82rem;
      font-weight: 600;
    }
    .sp-select:focus, .sp-input:focus {
      outline: 2px solid var(--accent);
      border-color: var(--accent);
    }
    .sp-search-wrap {
      flex: 1;
      min-width: 260px;
      position: relative;
      display: flex;
      align-items: center;
    }
    .sp-search-wrap i {
      position: absolute;
      left: 0.75rem;
      color: var(--text-muted);
    }
    .sp-search-wrap input {
      width: 100%;
      padding-left: 2.15rem;
    }

    /* Master Table */
    .sp-table-card {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow);
      overflow: hidden;
    }
    .sp-table-toolbar {
      padding: 0.85rem 1.2rem;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      flex-wrap: wrap;
      background: var(--bg-subtle);
    }
    .sp-table-wrap {
      width: 100%;
      overflow-x: auto;
    }
    table.sp-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 1280px;
    }
    table.sp-table th {
      background: #F8FAFC;
      color: var(--text-sub);
      font-size: 0.78rem;
      font-weight: 800;
      text-align: left;
      padding: 0.75rem 0.85rem;
      border-bottom: 1px solid var(--border);
      white-space: nowrap;
    }
    table.sp-table td {
      padding: 0.8rem 0.85rem;
      border-bottom: 1px solid var(--border);
      vertical-align: middle;
      font-size: 0.83rem;
    }
    table.sp-table tbody tr:hover {
      background: #F8FAFC;
    }
    .cmp-cell {
      display: flex;
      align-items: flex-start;
      gap: 0.7rem;
    }
    .cmp-logo {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      object-fit: cover;
      border: 1px solid var(--border);
      background: #F1F5F9;
      flex-shrink: 0;
    }
    .cmp-type-badge {
      display: inline-block;
      padding: 0.12rem 0.45rem;
      border-radius: 4px;
      font-size: 0.7rem;
      font-weight: 800;
      margin-right: 0.35rem;
    }
    .type-design { background: #E0F2FE; color: #0369A1; }
    .type-const { background: #FEF3C7; color: #B45309; }
    .cmp-title {
      font-weight: 800;
      font-size: 0.9rem;
      color: var(--text-main);
      cursor: pointer;
    }
    .cmp-title:hover { color: var(--accent); text-decoration: underline; }
    .cmp-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem;
      margin-top: 0.25rem;
    }
    .cmp-tag {
      font-size: 0.71rem;
      color: var(--text-muted);
      background: #F1F5F9;
      padding: 0.1rem 0.4rem;
      border-radius: 4px;
    }
    .bldg-chips {
      max-width: 310px;
      font-size: 0.77rem;
      color: var(--text-sub);
      line-height: 1.45;
    }
    .recent-proj {
      margin-top: 0.25rem;
      font-size: 0.73rem;
      color: #0284C7;
      font-weight: 600;
    }

    /* Stage badges */
    .stage-select {
      padding: 0.26rem 0.45rem;
      border-radius: 6px;
      font-size: 0.76rem;
      font-weight: 700;
      border: 1px solid var(--border);
      cursor: pointer;
    }
    .st-LEAD { background: #F1F5F9; color: #475569; }
    .st-CONTACTED { background: #E0F2FE; color: #0369A1; }
    .st-SAMPLE_SENT { background: #FEF3C7; color: #B45309; }
    .st-SPEC_IN { background: #EDE9FE; color: #6D28D9; }
    .st-CONTRACTED { background: #D1FAE5; color: #047857; }
    .st-HOLD { background: #FEE2E2; color: #B91C1C; }

    /* Card View Grid */
    .sp-card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 1rem;
      padding: 1.1rem;
    }
    .sp-company-card {
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1rem;
      background: var(--bg-surface);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 0.75rem;
      transition: transform 0.12s, box-shadow 0.12s;
    }
    .sp-company-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-lg);
    }

    /* Modal */
    .sp-modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.55);
      backdrop-filter: blur(2px);
      z-index: 200;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    .sp-modal-backdrop.open { display: flex; }
    .sp-modal {
      background: var(--bg-surface);
      border-radius: 12px;
      width: 100%;
      max-width: 920px;
      max-height: 92vh;
      display: flex;
      flex-direction: column;
      box-shadow: var(--shadow-lg);
      overflow: hidden;
    }
    .sp-modal-header {
      padding: 1rem 1.35rem;
      background: var(--primary);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .sp-modal-body {
      padding: 1.25rem 1.35rem;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
    }
    .sp-modal-footer {
      padding: 0.85rem 1.35rem;
      border-top: 1px solid var(--border);
      background: var(--bg-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }
    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 0.75rem;
    }
    .form-field {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
    }
    .form-field.span-2 { grid-column: span 2; }
    .form-field.span-full { grid-column: 1 / -1; }
    .form-field label {
      font-size: 0.76rem;
      font-weight: 700;
      color: var(--text-sub);
    }
    .form-field input, .form-field select, .form-field textarea {
      padding: 0.5rem 0.65rem;
      border: 1px solid var(--border);
      border-radius: 6px;
      font-size: 0.83rem;
    }
    .form-section-title {
      font-size: 0.88rem;
      font-weight: 800;
      color: var(--primary);
      padding-bottom: 0.35rem;
      border-bottom: 2px solid #E2E8F0;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    /* Toast */
    #sp-toast {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      z-index: 300;
      background: #0F172A;
      color: #fff;
      padding: 0.75rem 1.15rem;
      border-radius: 8px;
      font-size: 0.84rem;
      font-weight: 600;
      box-shadow: var(--shadow-lg);
      display: none;
    }
    @media (max-width: 768px) {
      .form-field.span-2 { grid-column: span 1; }
    }
    /* Nationwide Map & Construction Progress Status (공사진행상황) Styles */
    .sp-map-section {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.15rem 1.25rem;
      box-shadow: var(--shadow-sm);
    }
    .sp-map-layout {
      display: grid;
      grid-template-columns: 1.65fr 1fr;
      gap: 1rem;
      margin-top: 0.85rem;
    }
    @media (max-width: 1100px) {
      .sp-map-layout { grid-template-columns: 1fr; }
    }
    #sp-korea-map {
      width: 100%;
      height: 460px;
      min-height: 460px;
      border-radius: 10px;
      border: 1px solid var(--border);
      z-index: 10;
      background: #E2E8F0;
      position: relative;
    }
    .leaflet-container {
      width: 100% !important;
      height: 100% !important;
      font-family: inherit;
    }
    .leaflet-container img {
      max-width: none !important;
      max-height: none !important;
    }
    .leaflet-tile-container img {
      box-shadow: none !important;
    }
    .sp-region-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.45rem;
    }
    .sp-region-btn {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 0.45rem 0.6rem;
      text-align: left;
      cursor: pointer;
      transition: all 0.15s;
    }
    .sp-region-btn:hover, .sp-region-btn.active {
      border-color: var(--accent);
      background: var(--accent-soft);
    }
    .cs-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.18rem 0.5rem;
      border-radius: 999px;
      font-size: 0.73rem;
      font-weight: 800;
    }
    .cs-허가 { background: #E0F2FE; color: #0369A1; border: 1px solid #BAE6FD; }
    .cs-착공 { background: #FEF3C7; color: #B45309; border: 1px solid #FDE68A; }
    .cs-외장적기 { background: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA; }
    .cs-사용승인 { background: #D1FAE5; color: #047857; border: 1px solid #A7F3D0; }
    .cs-progress-bar {
      width: 100%;
      height: 6px;
      background: #E2E8F0;
      border-radius: 999px;
      overflow: hidden;
      margin-top: 0.28rem;
    }
    .cs-progress-fill {
      height: 100%;
      border-radius: 999px;
    }
    .sp-nav-tabs {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      background: var(--bg-surface);
      padding: 0.65rem 1rem;
      border-radius: var(--radius);
      border: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
      align-items: center;
      justify-content: space-between;
    }
    .sp-tab-btn {
      padding: 0.55rem 1rem;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      font-weight: 800;
      font-size: 0.85rem;
      color: var(--text-sub);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
    }
    .sp-tab-btn.active {
      background: var(--primary);
      color: #FFFFFF;
      border-color: var(--primary);
    }
    .partner-link {
      display: inline-flex;
      align-items: center;
      gap: 0.2rem;
      color: var(--primary);
      font-weight: 800;
      cursor: pointer;
      padding: 0.08rem 0.35rem;
      border-radius: 5px;
      background: #F1F5F9;
      border: 1px solid #CBD5E1;
      transition: all 0.14s;
      font-size: 0.74rem;
    }
    .partner-link:hover {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: #0369A1;
      transform: translateY(-1px);
    }
    .partner-role-tag {
      display: inline-block;
      min-width: 30px;
      font-size: 0.68rem;
      font-weight: 800;
      padding: 0.06rem 0.3rem;
      border-radius: 4px;
      text-align: center;
      margin-right: 0.22rem;
    }
    .prt-arch { background: #E0F2FE; color: #0369A1; }
    .prt-build { background: #EDE9FE; color: #6D28D9; }
    .prt-sup { background: #FEF3C7; color: #B45309; }
    .prt-dev { background: #DCFCE7; color: #15803D; }
    .sp-pagination-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-top: none;
      border-radius: 0 0 var(--radius) var(--radius);
      font-size: 0.8rem;
      color: var(--text-muted);
    }
    .sp-page-nav {
      display: flex;
      align-items: center;
      gap: 0.3rem;
      flex-wrap: wrap;
    }
    .sp-page-btn {
      padding: 0.28rem 0.58rem;
      border: 1px solid var(--border);
      background: var(--bg-surface);
      border-radius: 6px;
      font-size: 0.76rem;
      font-weight: 700;
      color: var(--text-sub);
      cursor: pointer;
      transition: all 0.15s ease;
      display: inline-flex;
      align-items: center;
      gap: 0.2rem;
    }
    .sp-page-btn:hover:not(:disabled) {
      background: var(--bg-subtle);
      border-color: var(--accent);
      color: var(--accent);
    }
    .sp-page-btn.active {
      background: var(--primary);
      border-color: var(--primary);
      color: #fff;
    }
    .sp-page-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  </style>
</head>
<body>
  <!-- Top Header -->
  <header class="sp-header">
    <div class="sp-brand">
      <span class="sp-brand-badge">DAV 영업포털</span>
      <div>
        <div class="sp-brand-title">
          <span>건축사사무소 · 종합건설사 마스터 DB & 영업 CRM</span>
        </div>
        <div class="sp-brand-sub">
          DAV DAvHAvE (대표 DavE) | 전국 건축사사무소·종합건설사 마스터 DB 연동 · 실시간 CRUD
        </div>
      </div>
    </div>
    <div class="sp-header-actions">
      <a href="/projects/kct/partner" class="btn btn-ghost-dark">
        <i class="bi bi-arrow-left-circle"></i> DAV 파트너 포털 (발주·채권)
      </a>
      <a href="/projects/kct/partner/sales/academy" class="btn btn-ghost-dark" style="border-color:#818CF8; color:#EEF2FF; background:rgba(99, 102, 241, 0.25); font-weight:800;">
        <i class="bi bi-mortarboard-fill" style="color:#C7D2FE;"></i> 아카데미마크업
      </a>
      <button type="button" class="btn btn-ghost-dark" onclick="openBlacklistModal()" style="border-color:#EF4444; color:#FCA5A5; background:rgba(239, 68, 68, 0.15); font-weight:800;">
        <i class="bi bi-exclamation-octagon-fill" style="color:#EF4444;"></i> 거래불가조회 (국토부 공표)
      </button>
      <button type="button" class="btn btn-ghost-dark" onclick="openBusinessLookupModal()" style="border-color:#38BDF8; color:#BAE6FD; background:rgba(56, 189, 248, 0.15); font-weight:800;" title="국세청 사업자등록 상태조회 & 금융감독원 OPEN DART 기업공시 분석">
        <i class="bi bi-search" style="color:#38BDF8;"></i> 국세청·OPEN DART
      </button>
      <button type="button" id="sp-masking-btn" class="btn btn-ghost-dark" onclick="toggleMaskingMode()" style="display:none;" title="내부 데이터 회사명 및 대표자/담당자 성명 마스킹 ON/OFF">
        <i class="bi bi-eye-slash-fill" id="sp-masking-icon" style="color:#34D399;"></i> <span id="sp-masking-label">마스킹 ON</span>
      </button>
      <a id="sp-export-csv-btn" href="/api/partner/sales/export.csv?mask=1" class="btn btn-ghost-dark">
        <i class="bi bi-file-earmark-spreadsheet"></i> 엑셀(CSV) 다운로드
      </a>
      <button type="button" class="btn btn-ghost-dark" onclick="openAccessModal()" style="border-color:#F59E0B; color:#FDE68A;">
        <i class="bi bi-shield-lock-fill"></i> <span id="hdr-access-label">2주 한시 오픈 (D-14) · 세팅</span>
      </button>
      <button type="button" class="btn btn-ghost-dark" onclick="reseedSalesMaster()">
        <i class="bi bi-arrow-repeat"></i> 마스터 DB 재동기화
      </button>
      <button type="button" class="btn btn-primary" onclick="openCompanyModal(null)">
        <i class="bi bi-plus-lg"></i> 신규 회사 등록 (Create)
      </button>
      <div id="sp-auth-user-badge" style="display:none; align-items:center; gap:0.4rem; padding:0.35rem 0.75rem; background:rgba(2, 132, 199, 0.2); border:1px solid #0284C7; border-radius:6px; font-size:0.78rem; color:#BAE6FD; font-weight:700;">
        <i class="bi bi-shield-check" style="color:#38BDF8;"></i> <span id="sp-auth-user-name">islee</span>
      </div>
      <button type="button" id="sp-logout-btn" class="btn btn-ghost-dark" onclick="logoutSalesPortal()" style="display:none; border-color:#EF4444; color:#FCA5A5; font-weight:700;">
        <i class="bi bi-box-arrow-right"></i> 로그아웃
      </button>
    </div>
  </header>

  <!-- Secure Login Gate Screen (Shown when unauthenticated) -->
  <div id="sp-secure-login-gate" style="display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:80vh; padding:2rem 1rem;">
    <div style="width:100%; max-width:680px; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:16px; box-shadow:0 20px 45px rgba(15,23,42,0.14); overflow:hidden;">
      
      <!-- Top Security Banner -->
      <div style="background:linear-gradient(135deg, #091929 0%, #0F2942 55%, #1E3A5F 100%); color:#FFFFFF; padding:1.75rem 2rem; position:relative;">
        <div style="display:inline-flex; align-items:center; gap:0.4rem; background:rgba(2, 132, 199, 0.25); border:1px solid #38BDF8; color:#BAE6FD; padding:0.25rem 0.65rem; border-radius:20px; font-size:0.75rem; font-weight:800; margin-bottom:0.75rem; letter-spacing:0.02em;">
          <i class="bi bi-shield-fill-check" style="color:#38BDF8;"></i> DAV COMMERCIAL INTELLIGENCE · 보안접속
        </div>
        <h1 style="font-size:1.45rem; font-weight:800; color:#FFFFFF; letter-spacing:-0.02em; display:flex; align-items:center; gap:0.6rem;">
          <i class="bi bi-lock-fill" style="color:#38BDF8;"></i> DAV 영업정보 시스템 보안접속
        </h1>
        <p style="font-size:0.84rem; color:#CBD5E1; margin-top:0.35rem; line-height:1.5;">
          (주)DAvHAvE 정식 인가 임직원 및 지정 영업담당자 전용 보안 게이트웨이입니다.
        </p>
      </div>

      <div style="padding:1.85rem 2rem;">
        
        <!-- 1. 보안경고 (Security Warning) -->
        <div style="background:#FFF1F2; border:1px solid #FECDD3; border-left:4px solid #E11D48; border-radius:8px; padding:0.95rem 1.15rem; margin-bottom:1.15rem;">
          <div style="font-size:0.86rem; font-weight:800; color:#9F1239; display:flex; align-items:center; gap:0.45rem; margin-bottom:0.35rem;">
            <i class="bi bi-exclamation-triangle-fill" style="color:#E11D48;"></i> [보안경고] 비인가자 접근 엄격 금지 및 실시간 감사 로깅
          </div>
          <div style="font-size:0.79rem; color:#881337; line-height:1.55;">
            본 시스템은 (주)DAvHAvE의 비공개 B2B 영업전략 시스템입니다. 비인가자의 접속 시도는 즉시 차단되며, 접속 IP 주소, 기기 식별값, 시도 일시 및 모든 활동 내역이 보안 관제 서버에 실시간으로 영구 기록·보관됩니다.
          </div>
        </div>

        <!-- 2. DAV 자산 외부반출에 대한 경고 (Asset Exfiltration Warning) -->
        <div style="background:#FEF2F2; border:1px solid #F87171; border-radius:8px; padding:1.1rem 1.25rem; margin-bottom:1.15rem;">
          <div style="font-size:0.88rem; font-weight:800; color:#991B1B; display:flex; align-items:center; gap:0.45rem; margin-bottom:0.45rem;">
            <i class="bi bi-shield-slash-fill" style="color:#DC2626; font-size:1.05rem;"></i> DAV 핵심 영업자산 외부반출 및 무단 유출 금지 경고
          </div>
          <div style="font-size:0.8rem; color:#7F1D1D; line-height:1.6;">
            본 포털에 수록된 <strong>전국 249개 건축사사무소·종합건설사·판유리창호 회원사 DB, 2,000㎡ 이상 대형 건축 인허가 및 착공 데이터, 공사 진행상황, 76개 대학 교수진 및 58명 전문가 인명 풀, 국토교통부 거래불가(체불) 사업자 데이터</strong>는 (주)DAvHAvE이 막대한 비용과 시간을 투입하여 구축한 <strong>핵심 지적재산이자 고유 영업자산(영업비밀)</strong>입니다.<br/>
            회사의 사전 서면 승인 없는 <strong>화면 캡처, 외부 반출, 제3자 제공·열람, 무단 복제·다운로드, 웹 크롤링/스크래핑 및 사적 유용 행위를 절대 금지</strong>합니다.
          </div>
        </div>

        <!-- 3. 무단 사용시 법적 책임 (Legal Liability Notice) -->
        <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:1rem 1.2rem; margin-bottom:1.5rem;">
          <div style="font-size:0.84rem; font-weight:800; color:#1E293B; display:flex; align-items:center; gap:0.4rem; margin-bottom:0.4rem;">
            <i class="bi bi-bank2" style="color:#475569;"></i> 무단 사용 및 기밀 유출 시 민·형사상 법적 책임 고지
          </div>
          <ul style="font-size:0.77rem; color:#334155; line-height:1.6; margin-left:1.1rem; margin-bottom:0.35rem;">
            <li><strong>「부정경쟁방지 및 영업비밀보호에 관한 법률」 제18조(벌칙)</strong>: 부정한 이익을 얻거나 영업비밀 보유자에게 손해를 입힐 목적으로 영업비밀을 취득·사용하거나 제3자에게 누설한 자는 <strong>10년 이하의 징역 또는 5억원 이하의 벌금</strong>에 처해집니다.</li>
            <li><strong>「정보통신망 이용촉진 및 정보보호 등에 관한 법률」 제49조 및 제71조</strong>: 타인의 비밀을 침해·도용 또는 누설한 자는 <strong>5년 이하의 징역 또는 5천만원 이하의 벌금</strong>에 처해집니다.</li>
            <li><strong>「형법」 제314조(업무방해) 및 제355조/제356조(업무상배임)</strong>: 형사 고소와 함께 발생 손해액에 대한 <strong>징벌적 손해배상(최대 5배) 청구</strong>가 병과됩니다.</li>
          </ul>
        </div>

        <!-- 4. Login Form -->
        <form id="sp-secure-login-form" onsubmit="handleSalesLogin(event)" style="background:#F1F5F9; border:1px solid #E2E8F0; border-radius:10px; padding:1.35rem;">
          <div style="font-size:0.85rem; font-weight:800; color:#0F172A; margin-bottom:0.85rem; display:flex; align-items:center; justify-content:space-between;">
            <span><i class="bi bi-key-fill text-accent"></i> 인가된 영업 담당자 로그인</span>
            <span style="font-size:0.72rem; color:#64748B; font-weight:500;">TLS 1.3 End-to-End Encrypted</span>
          </div>

          <div style="margin-bottom:0.85rem;">
            <label style="display:block; font-size:0.78rem; font-weight:700; color:#334155; margin-bottom:0.3rem;">
              아이디 (ID)
            </label>
            <input type="text" id="sp-login-id" class="sp-input" placeholder="아이디 입력 (islee / jhlee)" autocomplete="username" required style="width:100%; padding:0.65rem 0.85rem; font-size:0.9rem;" value="" />
          </div>

          <div style="margin-bottom:1rem;">
            <label style="display:block; font-size:0.78rem; font-weight:700; color:#334155; margin-bottom:0.3rem;">
              비밀번호 (Password)
            </label>
            <input type="password" id="sp-login-pw" class="sp-input" placeholder="비밀번호 입력" autocomplete="current-password" required style="width:100%; padding:0.65rem 0.85rem; font-size:0.9rem;" />
          </div>

          <div id="sp-login-error" style="display:none; background:#FEE2E2; border:1px solid #FCA5A5; color:#991B1B; padding:0.55rem 0.85rem; border-radius:6px; font-size:0.78rem; font-weight:700; margin-bottom:0.85rem;"></div>

          <button type="submit" id="sp-login-btn" class="btn btn-primary" style="width:100%; padding:0.75rem; font-size:0.95rem; font-weight:800; justify-content:center; background:linear-gradient(135deg, #0284C7 0%, #0369A1 100%); box-shadow:0 4px 12px rgba(2,132,199,0.3);">
            <i class="bi bi-shield-lock-fill"></i> 보안 인증 로그인 (Secure Login)
          </button>
        </form>

        <div style="margin-top:1.15rem; display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:#64748B;">
          <a href="/projects/kct/partner" style="color:#0284C7; font-weight:700;">
            ← DAV 파트너 포털 메인으로
          </a>
          <span>(주)DAvHAvE 정보보안책임관 (CISO)</span>
        </div>

      </div>
    </div>
  </div>

  <!-- 2-Week Temporary Access Policy Banner -->
  <div id="sp-access-banner" style="display:none; background:linear-gradient(90deg, #1E293B 0%, #0F172A 100%); color:#F8FAFC; padding:0.55rem 1.5rem; font-size:0.81rem; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap; border-bottom:1px solid #334155;">
    <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
      <span style="background:#F59E0B; color:#0F172A; font-weight:800; padding:0.15rem 0.5rem; border-radius:4px; font-size:0.74rem;">2주 한시 오픈 정책</span>
      <span id="sp-access-banner-text">오픈 기간: <strong>2026-10-29 ~ 2026-11-12 (14일간)</strong> · 기간 경과 시 자동 잠금 전환되며, 추후 관리자 세팅 후 접속 가능합니다.</span>
    </div>
    <div style="display:flex; align-items:center; gap:0.45rem;">
      <button type="button" class="btn btn-sm" style="background:#334155; color:#fff; border-color:#475569;" onclick="openAccessModal()">
        <i class="bi bi-gear-fill"></i> 접속기간 · 세팅 관리
      </button>
      <button type="button" class="btn btn-sm" style="background:#7F1D1D; color:#FCA5A5; border-color:#991B1B;" onclick="quickExpireTest()">
        <i class="bi bi-lock-fill"></i> 즉시 잠금(만료 후 세팅화면) 전환
      </button>
    </div>
  </div>

  <!-- Expired / Locked Gate Screen (Shown after 2 weeks or when locked) -->
  <div id="sp-expired-gate" style="display:none; max-width:620px; margin:4rem auto; padding:2.2rem; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; box-shadow:0 16px 40px rgba(15,23,42,0.12); text-align:center;">
    <div style="width:64px; height:64px; border-radius:50%; background:#FEF3C7; color:#D97706; font-size:1.8rem; display:inline-flex; align-items:center; justify-content:center; margin-bottom:1rem;">
      <i class="bi bi-shield-lock-fill"></i>
    </div>
    <h2 style="font-size:1.35rem; font-weight:800; color:#0F172A; margin-bottom:0.5rem;">
      DAV 영업포털 2주 한시 접속 기간이 종료되었습니다
    </h2>
    <p id="gate-desc-text" style="font-size:0.88rem; color:#475569; line-height:1.6; margin-bottom:1.5rem;">
      영업포털 초기 오픈 기간(<strong>2026.10.29 ~ 2026.11.12, 2주간</strong>)이 만료되었거나 보안 잠금 상태입니다.<br/>
      추후 접속을 위해 관리자 세팅 인증번호를 입력하여 <strong>현재 세션 승인</strong> 또는 <strong>2주 기간 연장 세팅</strong>을 진행해 주세요.
    </p>
    <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:1.25rem; text-align:left; margin-bottom:1.1rem;">
      <label style="display:block; font-size:0.8rem; font-weight:800; color:#334155; margin-bottom:0.4rem;">
        🔑 관리자 세팅 인증번호 (기본: 1111)
      </label>
      <input type="password" id="gate-passcode" class="sp-input" style="width:100%; padding:0.65rem; font-size:0.95rem; margin-bottom:0.85rem;" value="1111" placeholder="관리자 인증번호 입력" />
      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" style="flex:1;" onclick="unlockFromGate('UNLOCK_SESSION')">
          <i class="bi bi-unlock-fill"></i> 현재 세션 접속 승인
        </button>
        <button type="button" class="btn btn-success" style="flex:1;" onclick="unlockFromGate('EXTEND_2W')">
          <i class="bi bi-calendar-plus"></i> 오늘부터 2주간(+14일) 재오픈 세팅
        </button>
      </div>
    </div>
    <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:#64748B;">
      <a href="/projects/kct/partner" style="color:#0284C7; font-weight:700;">← DAV 파트너 발주포털로 돌아가기</a>
      <span>관리책임자: DAV DAvHAvE DavE 대표</span>
    </div>
  </div>

  <main class="sp-container" id="sp-main-container" style="display:none;">
    <!-- 1. KPI Summary Row -->
    <section class="sp-kpi-grid" id="sp-kpi-grid">
      <div class="sp-kpi-card">
        <div class="sp-kpi-label"><span>등록 건축·건설·유리창호 기업 DB</span><i class="bi bi-buildings text-accent"></i></div>
        <div class="sp-kpi-value" id="kpi-total-count">-</div>
        <div class="sp-kpi-sub" id="kpi-type-split">설계 - · 시공 - · 유리창호 회원사 -개사</div>
      </div>
      <div class="sp-kpi-card">
        <div class="sp-kpi-label"><span>2,000㎡+ 대형 인허가·착공 현장</span><i class="bi bi-geo-alt-fill" style="color:#DC2626;"></i></div>
        <div class="sp-kpi-value" id="kpi-total-projects">-</div>
        <div class="sp-kpi-sub" id="kpi-permit-status-sub">공사진행상황: 허가 - · 착공 - · 사용승인 -</div>
      </div>
      <div class="sp-kpi-card">
        <div class="sp-kpi-label"><span>DAvHavE 시방반영 · 거래확정</span><i class="bi bi-check2-circle"></i></div>
        <div class="sp-kpi-value" id="kpi-won-count" style="color:var(--success);">-</div>
        <div class="sp-kpi-sub" id="kpi-sample-sub">시편·샘플 지원 중 -개사</div>
      </div>
      <div class="sp-kpi-card">
        <div class="sp-kpi-label"><span>예상 연간/현장 수주 파이프라인</span><i class="bi bi-currency-exchange"></i></div>
        <div class="sp-kpi-value" id="kpi-expected-amt" style="color:var(--accent);">-</div>
        <div class="sp-kpi-sub" id="kpi-expected-sub">정확한 원 단위 집계</div>
      </div>
    </section>

    <!-- 1-B. Quick View Switcher Bar -->
    <section class="sp-nav-tabs">
      <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
        <button type="button" class="sp-tab-btn active" id="nav-tab-all" onclick="switchPortalTab('ALL')">
          <i class="bi bi-columns-gap"></i> 통합 보기 (전국지도 + 2,000㎡+ 현장 + 전체기업)
        </button>
        <button type="button" class="sp-tab-btn" id="nav-tab-permits" onclick="switchPortalTab('PERMITS')">
          <i class="bi bi-building-fill-gear"></i> 2,000㎡+ 대형 인허가·착공 현장 (<span id="tab-prm-cnt">79</span>건)
        </button>
        <button type="button" class="sp-tab-btn" id="nav-tab-companies" onclick="switchPortalTab('COMPANIES')">
          <i class="bi bi-buildings"></i> 건축·건설·유리창호 마스터 DB (<span id="tab-cmp-cnt">249</span>개사)
        </button>
        <button type="button" class="sp-tab-btn" id="nav-tab-flatglass" onclick="switchPortalTab('FLATGLASS')" style="border-color:#0D9488; color:#0F766E;">
          <i class="bi bi-window-split"></i> 판유리·창호협회 회원사 DB (<span id="tab-fg-cnt">156</span>개사)
        </button>
        <button type="button" class="sp-tab-btn" id="nav-tab-blacklist" onclick="openBlacklistModal()" style="border-color:#F87171; color:#DC2626; background:#FEF2F2; font-weight:800;">
          <i class="bi bi-shield-x"></i> 거래불가조회 (국토부 상습체불·채무불이행 34건)
        </button>
        <button type="button" class="sp-tab-btn" id="nav-tab-lookup" onclick="openBusinessLookupModal()" style="border-color:#0284C7; color:#0369A1; background:#F0F9FF; font-weight:800;">
          <i class="bi bi-search"></i> 국세청 사업자조회 · OPEN DART 공시분석
        </button>
        <a href="/projects/kct/partner/sales/academy" class="sp-tab-btn" style="border-color:#818CF8; color:#4338CA; background:#EEF2FF; font-weight:800; text-decoration:none;">
          <i class="bi bi-mortarboard-fill"></i> 아카데미마크업 (76개 인증대학 · 교수진 & 심사위원 DB)
        </a>
      </div>
      <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
        <a href="/api/partner/sales/permits-export.csv" class="btn btn-sm">
          <i class="bi bi-download"></i> 2,000㎡+ 현장 CSV 다운로드
        </a>
        <button type="button" class="btn btn-sm btn-primary" onclick="openPermitModal(null)">
          <i class="bi bi-plus-lg"></i> 신규 2,000㎡+ 현장 등록
        </button>
      </div>
    </section>

    <!-- 1-C. Nationwide Map (전국 지도 위치 표시 + 공사진행상황 클러스터) -->
    <section class="sp-map-section" id="sec-nationwide-map">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap;">
        <div>
          <div style="font-size:1rem; font-weight:800; color:var(--primary); display:flex; align-items:center; gap:0.45rem;">
            <i class="bi bi-pin-map-fill" style="color:#DC2626;"></i>
            <span>전국 대형 인허가·착공 현장(연면적 2,000㎡ 이상) & 건축·건설 기업 위치 지도</span>
          </div>
          <div style="font-size:0.78rem; color:var(--text-muted); margin-top:0.15rem;">
            마커 클릭 시 현장별 <strong>공사진행상황(허가·착공·외장적기·사용승인)</strong>, 연면적(2,000㎡~), 설계/시공/감리사 및 DAvHavE 제안 품목을 확인하고 즉시 수정할 수 있습니다.
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-sm btn-primary" id="map-mode-all" onclick="setMapLayerMode('ALL')">통합 마커 (현장+기업)</button>
          <button type="button" class="btn btn-sm" id="map-mode-permits" onclick="setMapLayerMode('PERMITS')">🏗️ 2,000㎡+ 인허가현장만</button>
          <button type="button" class="btn btn-sm" id="map-mode-companies" onclick="setMapLayerMode('COMPANIES')">🏢 건축·건설 기업만</button>
          <button type="button" class="btn btn-sm" onclick="resetKoreaMapBounds()"><i class="bi bi-arrows-fullscreen"></i> 전국 전체보기</button>
        </div>
      </div>

      <!-- Construction Progress Status (공사진행상황) Legend & Quick Filter -->
      <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap; margin-top:0.75rem; padding:0.55rem 0.8rem; background:var(--bg-subtle); border:1px solid var(--border); border-radius:8px;">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <span style="font-size:0.79rem; font-weight:800; color:var(--primary);"><i class="bi bi-cone-striped"></i> 공사진행상황 필터:</span>
          <button type="button" class="btn btn-sm" id="cs-btn-ALL" onclick="filterByConstructionStatus('')" style="background:var(--primary); color:#fff;">전체 공사진행상황</button>
          <button type="button" class="btn btn-sm" id="cs-btn-외장적기" onclick="filterByConstructionStatus('외장적기')" style="border-color:#FECACA; background:#FEE2E2; color:#B91C1C;">
            🔴 착공 · 외장/커튼월/실란트 적기 (<span id="cs-cnt-hot">0</span>)
          </button>
          <button type="button" class="btn btn-sm" id="cs-btn-착공" onclick="filterByConstructionStatus('착공')" style="border-color:#FDE68A; background:#FEF3C7; color:#B45309;">
            🟠 착공 진행중 전체 (<span id="cs-cnt-start">0</span>)
          </button>
          <button type="button" class="btn btn-sm" id="cs-btn-허가" onclick="filterByConstructionStatus('허가')" style="border-color:#BAE6FD; background:#E0F2FE; color:#0369A1;">
            🔵 허가 · 착공준비/시방협의 (<span id="cs-cnt-permit">0</span>)
          </button>
          <button type="button" class="btn btn-sm" id="cs-btn-사용승인" onclick="filterByConstructionStatus('사용승인')" style="border-color:#A7F3D0; background:#D1FAE5; color:#047857;">
            🟢 사용승인 · 준공완료 (<span id="cs-cnt-done">0</span>)
          </button>
        </div>
        <div style="font-size:0.76rem; color:var(--text-muted); font-weight:700;">
          표시 마커: <strong id="map-marker-count" style="color:var(--accent);">0</strong>개 거점
        </div>
      </div>

      <div class="sp-map-layout">
        <div id="sp-korea-map"></div>
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          <div style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:10px; padding:0.85rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.55rem;">
              <strong style="font-size:0.84rem; color:var(--primary);"><i class="bi bi-geo-fill"></i> 전국 시·도별 2,000㎡+ 현장 분포 (클릭 시 이동)</strong>
              <button type="button" class="btn btn-sm" style="padding:0.18rem 0.45rem; font-size:0.72rem;" onclick="selectRegionOnMap('')">전국 초기화</button>
            </div>
            <div class="sp-region-grid" id="sp-region-cluster-grid">
              <!-- Populated by JS -->
            </div>
          </div>

          <div style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:10px; padding:0.85rem; flex:1;">
            <strong style="font-size:0.84rem; color:var(--primary); display:block; margin-bottom:0.5rem;">
              🏢 연면적 2,000㎡ 이상 건축 규모 TOP 5 현장 (클릭 시 지도 이동)
            </strong>
            <div id="sp-top-permits-list" style="display:flex; flex-direction:column; gap:0.4rem;">
              <!-- Populated by JS -->
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 1-D. 2,000㎡+ Large Building Permits & Construction Progress DB Section -->
    <section class="sp-table-card" id="sec-permits-2000">
      <div class="sp-table-toolbar" style="background:#0F2942; color:#fff;">
        <div>
          <div style="font-size:0.98rem; font-weight:800; display:flex; align-items:center; gap:0.45rem;">
            <span style="background:#38BDF8; color:#0F172A; font-size:0.72rem; font-weight:900; padding:0.15rem 0.45rem; border-radius:4px;">연면적 2,000㎡ 이상</span>
            <span>대형 건축 인허가 · 착공 · 준공 현장 데이터베이스 & 공사진행상황 CRM</span>
          </div>
          <div style="font-size:0.76rem; color:#CBD5E1; margin-top:0.15rem;">
            총 연면적 합계: <strong id="prm-total-area-sum" style="color:#38BDF8;">-</strong> · 총 예상공사비: <strong id="prm-total-cost-sum" style="color:#FDE68A;">-</strong> · 조회된 현장: <strong id="prm-filtered-count" style="color:#fff;">0</strong>건
          </div>
        </div>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
          <a href="/api/partner/sales/permits-export.csv" class="btn btn-sm btn-ghost-dark">
            <i class="bi bi-file-earmark-spreadsheet"></i> 2,000㎡+ 현장 엑셀(CSV)
          </a>
          <button type="button" class="btn btn-sm btn-primary" onclick="openPermitModal(null)">
            <i class="bi bi-plus-circle"></i> 신규 2,000㎡+ 현장 등록 (Create)
          </button>
        </div>
      </div>

      <!-- Permit Filters -->
      <div style="padding:0.85rem 1.15rem; background:var(--bg-subtle); border-bottom:1px solid var(--border); display:flex; flex-direction:column; gap:0.55rem;">
        <div class="sp-filter-row">
          <span style="font-weight:800; font-size:0.8rem; color:var(--primary);"><i class="bi bi-sliders"></i> 2,000㎡+ 현장 필터</span>
          <select id="pflt-sido" class="sp-select" onchange="loadPermits()">
            <option value="">지역 (전국 시·도)</option>
            <option value="서울">서울</option>
            <option value="경기">경기</option>
            <option value="인천">인천</option>
            <option value="부산">부산</option>
            <option value="대구">대구</option>
            <option value="대전">대전</option>
            <option value="울산">울산</option>
            <option value="세종">세종</option>
            <option value="강원">강원</option>
            <option value="충북">충북</option>
            <option value="충남">충남</option>
            <option value="전북">전북</option>
            <option value="전남">전남</option>
            <option value="경북">경북</option>
            <option value="경남">경남</option>
            <option value="제주">제주</option>
          </select>
          <select id="pflt-constructionStatus" class="sp-select" onchange="loadPermits()" style="border-color:#0284C7; font-weight:800;">
            <option value="">공사진행상황 (전체)</option>
            <option value="외장적기">🔴 착공 · 외장/실란트 영업적기</option>
            <option value="착공">🟠 착공 (공사 진행중 전체)</option>
            <option value="허가">🔵 허가 (인허가완료 · 착공준비)</option>
            <option value="사용승인">🟢 사용승인 (준공완료)</option>
          </select>
          <select id="pflt-buildingUse" class="sp-select" onchange="loadPermits()">
            <option value="">주용도 (전체)</option>
            <option value="공장">공장</option>
            <option value="업무시설">업무시설/오피스텔</option>
            <option value="창고시설">창고/물류시설</option>
            <option value="교육연구시설">교육연구시설</option>
            <option value="제1종근린생활시설">제1종근린생활시설</option>
            <option value="제2종근린생활시설">제2종근린생활시설</option>
            <option value="자동차관련시설">자동차관련시설</option>
            <option value="동물및식물관련시설">동물및식물관련시설</option>
            <option value="의료시설">의료시설/병원</option>
            <option value="방송통신시설">방송통신/데이터센터</option>
            <option value="공동주택">공동주택/아파트</option>
            <option value="종교시설">종교시설</option>
          </select>
          <select id="pflt-structureType" class="sp-select" onchange="loadPermits()">
            <option value="">구조 (전체)</option>
            <option value="철근콘크리트구조">철근콘크리트구조</option>
            <option value="일반철골구조">일반철골구조</option>
            <option value="철골철근콘크리트구조">철골철근콘크리트구조</option>
            <option value="경량철골구조">경량철골구조</option>
            <option value="프리케스트콘크리트구조">프리케스트콘크리트구조(PC)</option>
            <option value="강파이프구조">강파이프구조</option>
          </select>
          <select id="pflt-permitType" class="sp-select" onchange="loadPermits()">
            <option value="">허가구분 (전체)</option>
            <option value="신축">신축</option>
            <option value="증축">증축</option>
            <option value="대수선">대수선</option>
            <option value="개축">개축</option>
          </select>
          <select id="pflt-minFloorArea" class="sp-select" onchange="loadPermits()">
            <option value="2000">연면적: 2,000㎡ 이상 (전체)</option>
            <option value="3000">연면적: 3,000㎡ 이상</option>
            <option value="5000">연면적: 5,000㎡ 이상</option>
            <option value="10000">연면적: 10,000㎡ 이상 (대형)</option>
            <option value="50000">연면적: 50,000㎡ 이상 (초대형)</option>
          </select>
          <select id="pflt-sortBy" class="sp-select" onchange="loadPermits()">
            <option value="area_desc">정렬: 연면적 큰순 (㎡)</option>
            <option value="cost_desc">정렬: 예상공사비 높은순</option>
            <option value="progress_desc">정렬: 공정률(공사진행상황) 높은순</option>
            <option value="permit_date_desc">정렬: 최근 허가일순</option>
            <option value="expected_desc">정렬: 예상 실란트 발주액순</option>
          </select>
          <div class="sp-search-wrap" style="min-width:220px;">
            <i class="bi bi-search"></i>
            <input type="text" id="pflt-q" class="sp-input" placeholder="현장명, 주소, 설계사, 시공사, 감리사 검색..." oninput="debouncedLoadPermits()" />
          </div>
          <button type="button" class="btn btn-sm" onclick="resetPermitFilters()">초기화</button>
        </div>
      </div>

      <div class="sp-table-wrap">
        <table class="sp-table">
          <thead>
            <tr>
              <th style="min-width:230px;">현장명 / 대지위치 (전국지도 연동)</th>
              <th style="min-width:190px;">공사진행상황 (실시간 변경)</th>
              <th>용도 · 구조 · 구분</th>
              <th>연면적(2,000㎡+) · 층수</th>
              <th>예상공사비 · 지가</th>
              <th style="min-width:210px;">설계 · 시공 · 감리 · 시행</th>
              <th>허가일 · 착공일 · 승인일</th>
              <th style="min-width:200px;">추천 DAvHavE · 예상발주액</th>
              <th style="width:120px; text-align:right;">관리 (CRUD)</th>
            </tr>
          </thead>
          <tbody id="sp-permits-tbody">
            <tr><td colspan="9" style="text-align:center; padding:2rem; color:var(--text-muted);">연면적 2,000㎡ 이상 인허가·착공 현장 데이터를 불러오는 중입니다...</td></tr>
          </tbody>
        </table>
      </div>
      <div id="sp-permits-pagination" class="sp-pagination-bar"></div>
    </section>

    <!-- 2. Sales Stage Pipeline Bar (Companies) -->
    <div id="sec-companies-wrapper" style="display:flex; flex-direction:column; gap:1.25rem;">
    <section class="sp-pipeline" id="sp-pipeline-bar">
      <!-- Populated by JS -->
    </section>

    <!-- 3. 4-Column Spotlight Rankings -->
    <section class="sp-spotlight-box">
      <div class="sp-spotlight-header">
        <div class="sp-spotlight-title">
          <i class="bi bi-stars" style="color:#0284C7;"></i>
          <span>건축·건설 기업 빅데이터 하이라이트 (클릭 시 즉시 상세/수정)</span>
        </div>
        <button type="button" class="btn btn-sm" onclick="toggleSpotlight()" id="btn-toggle-spotlight">접기 ▲</button>
      </div>
      <div class="sp-rank-grid" id="sp-spotlight-body">
        <!-- Populated by JS -->
      </div>
    </section>

    <!-- 4. 9-Dimensional Filter Bar -->
    <section class="sp-filter-panel">
      <div class="sp-filter-row" style="padding-bottom:0.45rem; border-bottom:1px dashed var(--border);">
        <span style="font-weight:800; font-size:0.8rem; color:#0F766E; margin-right:0.25rem;">
          <i class="bi bi-window-split"></i> 업종·분과 퀵필터:
        </span>
        <button type="button" class="btn btn-sm" onclick="quickFilterCompanyType('')">전체 (249)</button>
        <button type="button" class="btn btn-sm" onclick="quickFilterCompanyType('설계')">📐 설계사 (83)</button>
        <button type="button" class="btn btn-sm" onclick="quickFilterCompanyType('시공')">🏗️ 시공사 (10)</button>
        <button type="button" class="btn btn-sm" style="background:#F0FDFA; border-color:#5EEAD4; color:#0F766E; font-weight:800;" onclick="quickFilterCompanyType('유리창호전체')">🪟 판유리·창호협회 회원사 전체 (156)</button>
        <button type="button" class="btn btn-sm" style="border-color:#99F6E4; color:#0F766E;" onclick="quickFilterCompanyType('유리')">🔹 유리 분과 (114)</button>
        <button type="button" class="btn btn-sm" style="border-color:#BAE6FD; color:#0369A1;" onclick="quickFilterCompanyType('창호')">🔸 창호 분과 (23)</button>
        <button type="button" class="btn btn-sm" style="border-color:#DDD6FE; color:#6D28D9;" onclick="quickFilterCompanyType('유리·창호')">🟣 유리/창호 분과 (19)</button>
      </div>
      <div class="sp-filter-row">
        <span style="font-weight:800; font-size:0.82rem; color:var(--primary); margin-right:0.25rem;">
          <i class="bi bi-funnel-fill"></i> 다차원 필터
        </span>
        <select id="flt-companyType" class="sp-select" onchange="loadCompanies()">
          <option value="">1. 분류 (전체 249개사)</option>
          <option value="설계">설계 (건축사사무소 83)</option>
          <option value="시공">시공 (종합건설사 10)</option>
          <option value="유리창호전체">판유리·창호협회 전체 (156)</option>
          <option value="유리">유리 분과 (복층·강화·가공유리 114)</option>
          <option value="창호">창호 분과 (AL·PVC·시스템창호 23)</option>
          <option value="유리·창호">유리/창호 분과 (유리·창호 통합 19)</option>
        </select>
        <select id="flt-region" class="sp-select" onchange="loadCompanies()">
          <option value="">2. 지역 (전국)</option>
          <option value="서울">서울특별시</option>
          <option value="경기">경기도</option>
          <option value="인천">인천광역시</option>
          <option value="부산">부산광역시</option>
          <option value="대구">대구광역시</option>
          <option value="대전">대전광역시</option>
          <option value="세종">세종특별자치시</option>
          <option value="경남">경상남도</option>
          <option value="경북">경상북도</option>
          <option value="전북">전북특별자치도</option>
          <option value="충남">충청남도</option>
          <option value="강원">강원특별자치도</option>
        </select>
        <select id="flt-careerRange" class="sp-select" onchange="loadCompanies()">
          <option value="">3. 활동기간 (전체)</option>
          <option value="under5">5년 미만</option>
          <option value="5to10">5년 ~ 10년</option>
          <option value="10to20">10년 ~ 20년</option>
          <option value="over20">20년 이상</option>
        </select>
        <select id="flt-projectRange" class="sp-select" onchange="loadCompanies()">
          <option value="">4. 프로젝트 수 (전체)</option>
          <option value="under10">10건 미만</option>
          <option value="10to50">10건 ~ 50건</option>
          <option value="50to200">50건 ~ 200건</option>
          <option value="over200">200건 이상</option>
        </select>
        <select id="flt-buildingType" class="sp-select" onchange="loadCompanies()">
          <option value="">5. 건물유형 (전체)</option>
          <option value="단독주택">단독주택</option>
          <option value="아파트">아파트/공동주택</option>
          <option value="제1종근린생활시설">제1종근린생활시설</option>
          <option value="제2종근린생활시설">제2종근린생활시설</option>
          <option value="업무시설">업무시설</option>
          <option value="교육연구시설">교육연구시설</option>
          <option value="공장">공장</option>
          <option value="창고시설">창고시설</option>
          <option value="문화및집회시설">문화및집회시설</option>
          <option value="노유자시설">노유자시설</option>
          <option value="의료시설">의료시설</option>
          <option value="오피스텔">오피스텔</option>
          <option value="숙박시설">숙박시설</option>
        </select>
        <select id="flt-employeeRange" class="sp-select" onchange="loadCompanies()">
          <option value="">6. 재직 인원 (전체)</option>
          <option value="under10">10인 미만</option>
          <option value="10to50">10인 ~ 50인</option>
          <option value="50to200">50인 ~ 200인</option>
          <option value="over200">200인 이상</option>
        </select>
        <select id="flt-revenueRange" class="sp-select" onchange="loadCompanies()">
          <option value="">7. 매출액 (전체)</option>
          <option value="under10">10억 미만</option>
          <option value="10to50">10억 ~ 50억</option>
          <option value="50to200">50억 ~ 200억</option>
          <option value="over200">200억 이상</option>
        </select>
        <select id="flt-mainStructure" class="sp-select" onchange="loadCompanies()">
          <option value="">8. 주 건축구조 (전체)</option>
          <option value="철근콘크리트구조">철근콘크리트구조</option>
          <option value="일반철골구조">일반철골구조</option>
          <option value="경량철골구조">경량철골구조</option>
          <option value="일반목구조">일반목구조</option>
        </select>
        <select id="flt-mainPermitType" class="sp-select" onchange="loadCompanies()">
          <option value="">9. 주 허가구분 (전체)</option>
          <option value="신축">신축</option>
          <option value="증축">증축</option>
          <option value="대수선">대수선</option>
          <option value="개축">개축</option>
        </select>
        <select id="flt-constructionStatus" class="sp-select" onchange="loadCompanies()" style="border-color:#0284C7; font-weight:800;">
          <option value="">10. 공사진행상황 (전체)</option>
          <option value="착공">착공 (시공 진행중)</option>
          <option value="허가">허가 (착공준비·시방협의)</option>
          <option value="사용승인">사용승인 (준공완료)</option>
        </select>
      </div>

      <div class="sp-filter-row">
        <div class="sp-search-wrap">
          <i class="bi bi-search"></i>
          <input type="text" id="flt-q" class="sp-input" placeholder="회사명, 대표자, 지역, 건물유형, 최근 착공현장, 제안 DAvHavE 제품으로 실시간 검색..." oninput="debouncedLoad()" />
        </div>
        <select id="flt-assignedRep" class="sp-select" onchange="loadCompanies()">
          <option value="">담당 영업사원 (전체)</option>
          <option value="DavE 대표">DavE 대표</option>
          <option value="박영업 과장">박영업 과장</option>
          <option value="김특판 팀장">김특판 팀장</option>
          <option value="최기술 차장">최기술 차장</option>
        </select>
        <select id="flt-priority" class="sp-select" onchange="loadCompanies()">
          <option value="">중요도 (전체)</option>
          <option value="VIP">VIP 핵심거래선</option>
          <option value="HIGH">HIGH 중점추진</option>
          <option value="NORMAL">NORMAL 일반</option>
          <option value="LOW">LOW 장기발굴</option>
        </select>
        <select id="flt-sortBy" class="sp-select" onchange="loadCompanies()">
          <option value="project_desc">정렬: 프로젝트 많은순</option>
          <option value="revenue_desc">정렬: 매출액 높은순</option>
          <option value="employee_desc">정렬: 재직인원 많은순</option>
          <option value="career_desc">정렬: 활동기간 긴순</option>
          <option value="expected_desc">정렬: 예상발주액 높은순</option>
          <option value="recent_desc">정렬: 최근 수정순</option>
          <option value="name_asc">정렬: 회사명 가나다순</option>
        </select>
        <button type="button" class="btn btn-sm" onclick="resetFilters()">
          <i class="bi bi-arrow-counterclockwise"></i> 필터 초기화
        </button>
      </div>
    </section>

    <!-- 5. Master Data Table / Card View -->
    <section class="sp-table-card">
      <div class="sp-table-toolbar">
        <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;">
          <strong style="font-size:0.92rem;">조회 결과: <span id="sp-filtered-count" style="color:var(--accent);">0</span>개 기업</strong>
          <button type="button" class="btn btn-sm btn-danger" id="btn-bulk-delete" style="display:none;" onclick="bulkDeleteSelected()">
            <i class="bi bi-trash3"></i> 선택 일괄 삭제 (<span id="sel-cnt">0</span>)
          </button>
        </div>
        <div style="display:flex; align-items:center; gap:0.45rem;">
          <button type="button" class="btn btn-sm" id="view-btn-table" onclick="setViewMode('table')" style="background:var(--primary); color:#fff;">
            <i class="bi bi-table"></i> 리스트 테이블 뷰
          </button>
          <button type="button" class="btn btn-sm" id="view-btn-card" onclick="setViewMode('card')">
            <i class="bi bi-grid-3x3-gap"></i> 카드 그리드 뷰
          </button>
          <button type="button" class="btn btn-sm btn-primary" onclick="openCompanyModal(null)">
            <i class="bi bi-plus-circle"></i> 신규 회사 등록
          </button>
        </div>
      </div>

      <div id="sp-table-view" class="sp-table-wrap">
        <table class="sp-table">
          <thead>
            <tr>
              <th style="width:36px;"><input type="checkbox" id="chk-all" onchange="toggleSelectAll(this.checked)" /></th>
              <th style="min-width:270px;">회사명 / 대표자 / 전문분야</th>
              <th style="min-width:120px;">회사 주소지</th>
              <th>재직인원</th>
              <th>활동기간</th>
              <th>프로젝트</th>
              <th>매출액</th>
              <th style="min-width:280px;">건물유형 · 최근 인허가/착공 현장</th>
              <th style="min-width:155px;">공사진행상황 · 건축구조</th>
              <th style="min-width:220px;">DAV 영업단계 · 제안 DAvHavE</th>
              <th style="width:130px; text-align:right;">관리 (CRUD)</th>
            </tr>
          </thead>
          <tbody id="sp-tbody">
            <tr><td colspan="11" style="text-align:center; padding:2.5rem; color:var(--text-muted);">데이터를 불러오는 중입니다...</td></tr>
          </tbody>
        </table>
      </div>

      <div id="sp-card-view" class="sp-card-grid" style="display:none;"></div>
      <div id="sp-company-pagination" class="sp-pagination-bar"></div>
    </section>
    </div>
  </main>

  <!-- CRUD Modal (Create / Read / Update / Delete + Activity Logs) -->
  <div class="sp-modal-backdrop" id="sp-modal-backdrop" onclick="if(event.target===this) closeCompanyModal()">
    <div class="sp-modal">
      <div class="sp-modal-header">
        <div>
          <h3 id="modal-header-title" style="font-size:1.05rem; font-weight:800;">기업 상세 정보 및 영업 CRM 관리</h3>
          <div id="modal-header-sub" style="font-size:0.76rem; color:#CBD5E1; margin-top:0.15rem;">건축·건설 기업 마스터 DB & DAV 영업 파이프라인</div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost-dark" onclick="closeCompanyModal()">✕ 닫기</button>
      </div>
      <form id="sp-company-form" class="sp-modal-body" onsubmit="saveCompanyForm(event)">
        <input type="hidden" id="frm-id" />
        <div class="form-section-title">
          <span>1. 건축사사무소 / 종합건설사 기본 정보</span>
          <a id="frm-source-link" href="#" target="_blank" rel="noopener" style="font-size:0.76rem; color:var(--accent); display:none;">
            <i class="bi bi-box-arrow-up-right"></i> 기업 홈페이지 열기
          </a>
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label>분류 *</label>
            <select id="frm-companyType" required>
              <option value="설계">설계 (건축사사무소)</option>
              <option value="시공">시공 (종합건설사/시공사)</option>
              <option value="유리">유리 (판유리·복층·가공유리 회원사)</option>
              <option value="창호">창호 (AL·PVC·시스템창호 회원사)</option>
              <option value="유리·창호">유리·창호 (유리/창호 분과 회원사)</option>
              <option value="엔지니어링">엔지니어링/CM</option>
            </select>
          </div>
          <div class="form-field span-2">
            <label>회사명 *</label>
            <input type="text" id="frm-companyName" required placeholder="예: (주)희림종합건축사사무소" />
          </div>
          <div class="form-field">
            <label>기업 관리코드</label>
            <input type="text" id="frm-folioId" placeholder="예: 1004635" />
          </div>
          <div class="form-field">
            <label>대표자명</label>
            <input type="text" id="frm-ceoName" placeholder="예: 임유진" />
          </div>
          <div class="form-field">
            <label>대표 전화번호</label>
            <input type="text" id="frm-phone" placeholder="예: 02-3410-9000" />
          </div>
          <div class="form-field">
            <label>이메일</label>
            <input type="text" id="frm-email" placeholder="예: contact@company.co.kr" />
          </div>
          <div class="form-field">
            <label>홈페이지</label>
            <input type="text" id="frm-website" placeholder="예: www.heerim.com" />
          </div>
          <div class="form-field">
            <label>지역 (시/도 · 구/군)</label>
            <input type="text" id="frm-region" placeholder="예: 서울 서초구" />
          </div>
          <div class="form-field span-2">
            <label>상세 주소</label>
            <input type="text" id="frm-address" placeholder="예: 서울특별시 서초구 방배로37길 50, 4층" />
          </div>
          <div class="form-field">
            <label>랭킹/수상 배지</label>
            <input type="text" id="frm-rankingBadge" placeholder="예: HOT 건축가 / 공모전 수상" />
          </div>
          <div class="form-field">
            <label>재직 인원 (명)</label>
            <input type="number" id="frm-employeeCount" min="0" placeholder="예: 41" />
          </div>
          <div class="form-field">
            <label>활동기간 / 업력 (년)</label>
            <input type="number" id="frm-careerYears" min="0" placeholder="예: 14" />
          </div>
          <div class="form-field">
            <label>누적 프로젝트 건수 (건)</label>
            <input type="number" id="frm-projectCount" min="0" placeholder="예: 183" />
          </div>
          <div class="form-field">
            <label>연간 매출액 (억원 단위)</label>
            <input type="number" id="frm-revenue100m" step="0.1" min="0" placeholder="예: 194.5" />
          </div>
          <div class="form-field">
            <label>주 건축구조</label>
            <select id="frm-mainStructure">
              <option value="철근콘크리트구조">철근콘크리트구조</option>
              <option value="일반철골구조">일반철골구조</option>
              <option value="경량철골구조">경량철골구조</option>
              <option value="일반목구조">일반목구조</option>
              <option value="벽돌구조">벽돌구조</option>
            </select>
          </div>
          <div class="form-field">
            <label>주 허가구분</label>
            <select id="frm-mainPermitType">
              <option value="신축">신축</option>
              <option value="증축">증축</option>
              <option value="대수선">대수선</option>
              <option value="개축">개축</option>
            </select>
          </div>
          <div class="form-field span-2">
            <label>전문분야 태그 (쉼표 구분)</label>
            <input type="text" id="frm-specialties" placeholder="예: 건축설계, 감리, 인테리어, 커튼월시방" />
          </div>
          <div class="form-field span-full">
            <label>주요 건물유형 및 용도별 실적</label>
            <input type="text" id="frm-buildingTypes" placeholder="예: 교육연구시설 56, 업무시설 36, 아파트 8, 제2종근린생활시설 12" />
          </div>
          <div class="form-field span-full">
            <label>최근 착공 / 인허가 대표 프로젝트</label>
            <input type="text" id="frm-recentProject" placeholder="예: 서울특별시 강남구 논현동 제2종근린생활시설 660m² 철근콘크리트구조 신축" />
          </div>
          <div class="form-field span-full">
            <label>회사 소개 및 주요 실적 요약</label>
            <textarea id="frm-description" rows="2" placeholder="회사 소개 및 건축 철학 요약"></textarea>
          </div>
        </div>

        <div class="form-section-title" style="margin-top:0.3rem;">
          <span>2. DAV DAvHAvE B2B 영업 관리 (DAvHavE 시방 & 수주 파이프라인)</span>
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label>영업 진행 단계</label>
            <select id="frm-salesStage">
              <option value="LEAD">발굴대기 (LEAD)</option>
              <option value="CONTACTED">접촉·제안중 (CONTACTED)</option>
              <option value="SAMPLE_SENT">시편·샘플지원 (SAMPLE_SENT)</option>
              <option value="SPEC_IN">DAvHavE 시방반영 (SPEC_IN)</option>
              <option value="CONTRACTED">납품·거래확정 (CONTRACTED)</option>
              <option value="HOLD">보류 (HOLD)</option>
            </select>
          </div>
          <div class="form-field">
            <label>영업 중요도</label>
            <select id="frm-priority">
              <option value="VIP">VIP 핵심거래선</option>
              <option value="HIGH">HIGH 중점추진</option>
              <option value="NORMAL">NORMAL 일반</option>
              <option value="LOW">LOW 장기발굴</option>
            </select>
          </div>
          <div class="form-field">
            <label>DAV 담당 영업사원</label>
            <select id="frm-assignedRep">
              <option value="DavE 대표">DavE 대표</option>
              <option value="박영업 과장">박영업 과장</option>
              <option value="김특판 팀장">김특판 팀장</option>
              <option value="최기술 차장">최기술 차장</option>
            </select>
          </div>
          <div class="form-field">
            <label>예상 연간/현장 발주 금액 (원)</label>
            <input type="number" id="frm-expectedAmount" step="1000000" min="0" placeholder="예: 85000000" />
          </div>
          <div class="form-field span-2">
            <label>제안 / 적용 DAvHavE 제품군</label>
            <input type="text" id="frm-targetProducts" placeholder="예: DAvHavE 795 (구조용), DAvHavE 791 (웨더실링)" />
          </div>
          <div class="form-field">
            <label>최근 접촉일</label>
            <input type="date" id="frm-lastContactDate" />
          </div>
          <div class="form-field">
            <label>차기 팔로업 예정일</label>
            <input type="date" id="frm-nextActionDate" />
          </div>
          <div class="form-field span-full">
            <label>영업 특이사항 및 시방 협의 메모</label>
            <textarea id="frm-salesMemo" rows="2" placeholder="설계팀 시방 협의 내용, 색상칩/시편 발송 내역, 현장 납품 조건 등"></textarea>
          </div>
        </div>

        <!-- Activity Timeline (Visible when editing an existing company) -->
        <div id="modal-logs-section" style="display:none; margin-top:0.4rem;">
          <div class="form-section-title">
            <span>3. 영업 활동 타임라인 (전화 · 방문 · 시편발송 · 시방반영 기록)</span>
          </div>
          <div style="display:flex; gap:0.45rem; margin:0.65rem 0; flex-wrap:wrap;">
            <select id="log-actionType" class="sp-select" style="width:150px;">
              <option value="CALL">전화/이메일 상담</option>
              <option value="VISIT">설계사/현장 방문</option>
              <option value="SAMPLE">시편·색상칩 발송</option>
              <option value="SPEC_IN">DAvHavE 시방서 반영</option>
              <option value="QUOTE">견적서/단가표 제출</option>
              <option value="NOTE">일반 영업노트</option>
            </select>
            <select id="log-actorName" class="sp-select" style="width:135px;">
              <option value="박영업 과장">박영업 과장</option>
              <option value="DavE 대표">DavE 대표</option>
              <option value="김특판 팀장">김특판 팀장</option>
              <option value="최기술 차장">최기술 차장</option>
            </select>
            <input type="text" id="log-summary" class="sp-input" style="flex:1; min-width:220px;" placeholder="새로운 영업 활동 내역을 입력 후 [활동 추가]를 누르세요..." />
            <button type="button" class="btn btn-sm btn-primary" onclick="addCompanyLog()">+ 활동 추가</button>
          </div>
          <div id="modal-logs-list" style="display:flex; flex-direction:column; gap:0.4rem; max-height:180px; overflow-y:auto;"></div>
        </div>
      </form>
      <div class="sp-modal-footer">
        <div>
          <button type="button" class="btn btn-danger" id="btn-modal-delete" style="display:none;" onclick="deleteCurrentCompany()">
            <i class="bi bi-trash3"></i> 이 기업 삭제 (Delete)
          </button>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="btn" onclick="closeCompanyModal()">취소</button>
          <button type="submit" form="sp-company-form" class="btn btn-primary">
            <i class="bi bi-check2-circle"></i> 저장하기 (Save)
          </button>
        </div>
      </div>
    </div>
  </div>

  <div id="sp-toast"></div>

  <!-- 2,000㎡+ Building Permit CRUD Modal -->
  <div class="sp-modal-backdrop" id="sp-permit-modal" onclick="if(event.target===this) closePermitModal()">
    <div class="sp-modal">
      <div class="sp-modal-header">
        <div>
          <h3 id="prm-modal-title" style="font-size:1.05rem; font-weight:800;">연면적 2,000㎡ 이상 대형 인허가·착공 현장 상세 및 수정</h3>
          <div style="font-size:0.76rem; color:#CBD5E1; margin-top:0.15rem;">전국 대형 현장 공사진행상황 · 지도 위치(GPS) · DAvHavE 실란트 영업 CRM</div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost-dark" onclick="closePermitModal()">✕ 닫기</button>
      </div>
      <form id="sp-permit-form" class="sp-modal-body" onsubmit="savePermitForm(event)">
        <input type="hidden" id="pfrm-id" />
        <div class="form-section-title">
          <span>1. 현장 기본 정보 및 공사진행상황 (연면적 2,000㎡ 이상)</span>
        </div>
        <div class="form-grid">
          <div class="form-field span-2">
            <label>현장 / 사업명 *</label>
            <input type="text" id="pfrm-projectName" required placeholder="예: 오송읍 연제리 복합업무시설 신축" />
          </div>
          <div class="form-field">
            <label>공사진행상황 *</label>
            <select id="pfrm-constructionStatus" required>
              <option value="허가">허가 (인허가완료 · 착공준비)</option>
              <option value="착공">착공 (시공 진행중)</option>
              <option value="사용승인">사용승인 (준공완료)</option>
            </select>
          </div>
          <div class="form-field">
            <label>공정률 (%)</label>
            <input type="number" id="pfrm-progressRate" min="0" max="100" placeholder="예: 75" />
          </div>
          <div class="form-field span-2">
            <label>세부 공사진행단계 설명</label>
            <input type="text" id="pfrm-constructionPhase" placeholder="예: 착공 · 외장/커튼월/실란트 시공중 (영업적기)" />
          </div>
          <div class="form-field">
            <label>시·도</label>
            <select id="pfrm-sido">
              <option value="서울">서울</option>
              <option value="경기">경기</option>
              <option value="인천">인천</option>
              <option value="부산">부산</option>
              <option value="대구">대구</option>
              <option value="대전">대전</option>
              <option value="울산">울산</option>
              <option value="세종">세종</option>
              <option value="강원">강원</option>
              <option value="충북">충북</option>
              <option value="충남">충남</option>
              <option value="전북">전북</option>
              <option value="전남">전남</option>
              <option value="경북">경북</option>
              <option value="경남">경남</option>
              <option value="제주">제주</option>
            </select>
          </div>
          <div class="form-field">
            <label>시·군·구</label>
            <input type="text" id="pfrm-sigungu" placeholder="예: 청주시 흥덕구" />
          </div>
          <div class="form-field span-2">
            <label>대지위치 상세 주소 *</label>
            <input type="text" id="pfrm-address" required placeholder="예: 충북 청주시 오송읍 연제리 664-1" />
          </div>
          <div class="form-field">
            <label>위도 (Latitude)</label>
            <input type="number" id="pfrm-lat" step="0.000001" placeholder="예: 36.6352" />
          </div>
          <div class="form-field">
            <label>경도 (Longitude)</label>
            <input type="number" id="pfrm-lng" step="0.000001" placeholder="예: 127.3295" />
          </div>
          <div class="form-field">
            <label>주용도</label>
            <input type="text" id="pfrm-buildingUse" placeholder="예: 업무시설, 공장, 창고시설" />
          </div>
          <div class="form-field">
            <label>주구조</label>
            <input type="text" id="pfrm-structureType" placeholder="예: 철근콘크리트구조, 일반철골구조" />
          </div>
          <div class="form-field">
            <label>허가구분</label>
            <select id="pfrm-permitType">
              <option value="신축">신축</option>
              <option value="증축">증축</option>
              <option value="대수선">대수선</option>
              <option value="개축">개축</option>
            </select>
          </div>
          <div class="form-field">
            <label>연면적 (㎡, 최소 2,000㎡ 이상) *</label>
            <input type="number" id="pfrm-totalFloorArea" min="2000" required placeholder="예: 165553" />
          </div>
          <div class="form-field">
            <label>층수 (지하/지상)</label>
            <input type="text" id="pfrm-floorsText" placeholder="예: 지하7층 / 28층" />
          </div>
          <div class="form-field">
            <label>예상 공사비 (억원)</label>
            <input type="number" id="pfrm-estimatedCost100m" step="0.1" placeholder="예: 3701" />
          </div>
          <div class="form-field">
            <label style="display:flex; justify-content:space-between;">
              <span>설계사 (건축사사무소)</span>
              <a href="javascript:void(0)" onclick="openPartnerDetailModal('ARCHITECT', document.getElementById('pfrm-architectName').value, document.getElementById('pfrm-id').value)" style="color:var(--accent); font-weight:800;">[업체정보 보기]</a>
            </label>
            <input type="text" id="pfrm-architectName" placeholder="예: (주)정동종합건축사사무소" />
          </div>
          <div class="form-field">
            <label style="display:flex; justify-content:space-between;">
              <span>시공사 (종합건설사)</span>
              <a href="javascript:void(0)" onclick="openPartnerDetailModal('BUILDER', document.getElementById('pfrm-builderName').value, document.getElementById('pfrm-id').value)" style="color:var(--accent); font-weight:800;">[업체정보 보기]</a>
            </label>
            <input type="text" id="pfrm-builderName" placeholder="예: 현대엔지니어링(주)" />
          </div>
          <div class="form-field">
            <label style="display:flex; justify-content:space-between;">
              <span>감리사</span>
              <a href="javascript:void(0)" onclick="openPartnerDetailModal('SUPERVISOR', document.getElementById('pfrm-supervisorName').value, document.getElementById('pfrm-id').value)" style="color:var(--accent); font-weight:800;">[업체정보 보기]</a>
            </label>
            <input type="text" id="pfrm-supervisorName" placeholder="예: (주)포스코에이앤씨건축사사무소" />
          </div>
          <div class="form-field">
            <label style="display:flex; justify-content:space-between;">
              <span>시행구분 / 발주처</span>
              <a href="javascript:void(0)" onclick="openPartnerDetailModal('DEVELOPER', document.getElementById('pfrm-developerType').value, document.getElementById('pfrm-id').value)" style="color:var(--accent); font-weight:800;">[시행정보 보기]</a>
            </label>
            <input type="text" id="pfrm-developerType" placeholder="예: 일반법인, 지방자치단체" />
          </div>
          <div class="form-field">
            <label>허가일</label>
            <input type="text" id="pfrm-permitDate" placeholder="예: 2025.06.12" />
          </div>
          <div class="form-field">
            <label>착공일</label>
            <input type="text" id="pfrm-startDate" placeholder="예: 2026.03.15" />
          </div>
          <div class="form-field">
            <label>사용승인일</label>
            <input type="text" id="pfrm-approvalDate" placeholder="예: -" />
          </div>
          <div class="form-field">
            <label>DAV 영업단계</label>
            <select id="pfrm-salesStage">
              <option value="LEAD">발굴대기 (LEAD)</option>
              <option value="SPEC_IN">설계시방협의 (SPEC_IN)</option>
              <option value="QUOTE">견적제출 (QUOTE)</option>
              <option value="SAMPLE">시편지원 (SAMPLE)</option>
              <option value="WON">납품확정 (WON)</option>
            </select>
          </div>
          <div class="form-field">
            <label>담당 영업사원</label>
            <input type="text" id="pfrm-assignedRep" placeholder="예: 박영업 과장" />
          </div>
          <div class="form-field">
            <label>예상 실란트 발주액 (원)</label>
            <input type="number" id="pfrm-expectedAmount" step="100000" placeholder="예: 85000000" />
          </div>
          <div class="form-field span-2">
            <label>추천 / 적용 DAvHavE 제품</label>
            <input type="text" id="pfrm-targetProducts" placeholder="예: DAvHavE 795(구조용), DAvHavE 791(웨더실)" />
          </div>
          <div class="form-field span-full">
            <label>현장 영업 메모</label>
            <textarea id="pfrm-salesMemo" rows="2"></textarea>
          </div>
        </div>
      </form>
      <div class="sp-modal-footer">
        <div>
          <button type="button" class="btn btn-danger" id="btn-prm-delete" style="display:none;" onclick="deleteCurrentPermit()">
            <i class="bi bi-trash3"></i> 이 현장 삭제 (Delete)
          </button>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="btn" onclick="closePermitModal()">취소</button>
          <button type="submit" form="sp-permit-form" class="btn btn-primary">
            <i class="bi bi-check2-circle"></i> 현장 저장하기 (Save)
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Partner (설계 · 시공 · 감리 · 시행) Detailed Briefing Modal -->
  <div class="sp-modal-backdrop" id="sp-partner-detail-modal" onclick="if(event.target===this) closePartnerDetailModal()">
    <div class="sp-modal" style="max-width:860px;">
      <div class="sp-modal-header">
        <div>
          <div style="display:flex; align-items:center; gap:0.45rem;">
            <span id="ptn-role-badge" style="background:#38BDF8; color:#0F172A; font-size:0.73rem; font-weight:900; padding:0.15rem 0.5rem; border-radius:4px;">설계사</span>
            <h3 id="ptn-modal-title" style="font-size:1.08rem; font-weight:800;">업체 상세 정보 브리핑</h3>
          </div>
          <div id="ptn-modal-sub" style="font-size:0.76rem; color:#CBD5E1; margin-top:0.18rem;">
            기업 기본 프로필 · 2,000㎡+ 참여 현장 실적 · DAV 데브란트(DAvHavE) 맞춤 영업 가이드
          </div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost-dark" onclick="closePartnerDetailModal()">✕ 닫기</button>
      </div>
      <div class="sp-modal-body" id="ptn-modal-body">
        <!-- Populated dynamically by openPartnerDetailModal() -->
      </div>
      <div class="sp-modal-footer" id="ptn-modal-footer">
        <!-- Populated dynamically -->
      </div>
    </div>
  </div>

  <!-- Blacklist (거래불가조회) Modal -->
  <div class="sp-modal-backdrop" id="sp-blacklist-modal" onclick="if(event.target===this) closeBlacklistModal()">
    <div class="sp-modal" style="max-width:980px;">
      <div class="sp-modal-header" style="background:#7F1D1D;">
        <div>
          <div style="display:flex; align-items:center; gap:0.45rem;">
            <span style="background:#EF4444; color:#FFFFFF; font-size:0.75rem; font-weight:900; padding:0.18rem 0.55rem; border-radius:4px;">
              국토교통부 공표
            </span>
            <h3 style="font-size:1.1rem; font-weight:800; color:#FFFFFF;">
              🚨 거래불가조회 (국토부 상습체불건설사업자 & 상습채무불이행자 DB)
            </h3>
          </div>
          <div style="font-size:0.77rem; color:#FCA5A5; margin-top:0.22rem;">
            건설산업기본법 제86조의4(체불처분 이력·체불액 1천만원 이상) & 주택도시기금법 제34조의5(HUG 구상채무불이행) 공식 공표 데이터베이스
          </div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost-dark" onclick="closeBlacklistModal()">✕ 닫기</button>
      </div>

      <div class="sp-modal-body" style="padding:1.25rem;">
        <!-- KPI summary banner inside modal -->
        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-bottom:1rem;">
          <div style="background:#FEF2F2; border:1px solid #FCA5A5; border-radius:8px; padding:10px;">
            <div style="font-size:0.74rem; font-weight:700; color:#991B1B;">총 거래불가 공표 대상</div>
            <div style="font-size:1.25rem; font-weight:900; color:#B91C1C; margin-top:2px;" id="bl-kpi-total">34건</div>
            <div style="font-size:0.68rem; color:#7F1D1D;">DAV 신용공여 즉시 금지</div>
          </div>
          <div style="background:#FEF2F2; border:1px solid #FCA5A5; border-radius:8px; padding:10px;">
            <div style="font-size:0.74rem; font-weight:700; color:#991B1B;">상습체불건설사업자</div>
            <div style="font-size:1.25rem; font-weight:900; color:#B91C1C; margin-top:2px;" id="bl-kpi-const">13건</div>
            <div style="font-size:0.68rem; color:#7F1D1D;">영업정지·시정명령 처분이력</div>
          </div>
          <div style="background:#FEF2F2; border:1px solid #FCA5A5; border-radius:8px; padding:10px;">
            <div style="font-size:0.74rem; font-weight:700; color:#991B1B;">상습채무불이행자</div>
            <div style="font-size:1.25rem; font-weight:900; color:#B91C1C; margin-top:2px;" id="bl-kpi-debt">21건</div>
            <div style="font-size:0.68rem; color:#7F1D1D;">HUG 강제집행·보전처분</div>
          </div>
          <div style="background:#FEF2F2; border:1px solid #FCA5A5; border-radius:8px; padding:10px;">
            <div style="font-size:0.74rem; font-weight:700; color:#991B1B;">총 체불·채무 금액</div>
            <div style="font-size:1.1rem; font-weight:900; color:#B91C1C; margin-top:4px;" id="bl-kpi-won">-</div>
            <div style="font-size:0.68rem; color:#7F1D1D;">국토부 집계 원단위</div>
          </div>
        </div>

        <!-- Filter bar -->
        <div style="display:flex; gap:0.5rem; align-items:center; margin-bottom:1rem; flex-wrap:wrap;">
          <div style="flex:1; min-width:220px; position:relative;">
            <i class="bi bi-search" style="position:absolute; left:0.75rem; top:50%; transform:translateY(-50%); color:#94A3B8;"></i>
            <input type="text" id="bl-search-q" class="sp-input" style="width:100%; padding-left:2.1rem;" placeholder="상호명, 법인대표자명, 주소, 처분이력으로 실시간 검색..." oninput="debouncedFilterBlacklist()" />
          </div>
          <select id="bl-type-filter" class="sp-select" style="min-width:180px; font-weight:800; border-color:#F87171;" onchange="loadBlacklistData()">
            <option value="">전체 공표 유형 (34건)</option>
            <option value="상습체불건설사업자">상습체불건설사업자 (13건)</option>
            <option value="상습채무불이행자">상습채무불이행자 (21건)</option>
          </select>
          <button type="button" class="btn btn-sm btn-outline" onclick="resetBlacklistFilter()">
            <i class="bi bi-arrow-counterclockwise"></i> 초기화
          </button>
        </div>

        <!-- Blacklist Table -->
        <div style="border:1px solid #FECACA; border-radius:8px; overflow:hidden; max-height:420px; overflow-y:auto;">
          <table style="width:100%; border-collapse:collapse; font-size:0.78rem; text-align:left;">
            <thead>
              <tr style="background:#FEE2E2; color:#991B1B; font-weight:800; position:sticky; top:0; z-index:2;">
                <th style="padding:8px 10px; width:130px;">공표 유형</th>
                <th style="padding:8px 10px; min-width:170px;">상호명 / 대표자(나이)</th>
                <th style="padding:8px 10px; min-width:210px;">사업자 및 대표자 주소</th>
                <th style="padding:8px 10px; min-width:150px;">처분이력 / 위반사항</th>
                <th style="padding:8px 10px; width:140px; text-align:right;">체불대금 / 구상채무</th>
                <th style="padding:8px 10px; width:110px;">공표/기준일</th>
              </tr>
            </thead>
            <tbody id="bl-table-tbody">
              <tr>
                <td colspan="6" style="padding:2.5rem; text-align:center; color:#94A3B8;">
                  거래불가 공표 데이터를 불러오는 중입니다...
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Legal References & Warnings -->
        <div style="margin-top:1rem; padding:0.75rem 1rem; background:#FFF1F2; border:1px solid #FDA4AF; border-radius:8px; font-size:0.73rem; color:#9F1239; line-height:1.55;">
          <strong>⚠️ DAV 파트너스 채권 관리 및 여신 정책 적용:</strong><br/>
          위 명단은 대한민국 국토교통부(MOLIT) 및 HUG가 관보와 공식 누리집에 공개한 상습체불건설사업자 및 상습채무불이행자 명단입니다.
          DAV DAvHAvE과의 외상 거래, 어음 결제, 여신 한도 부여 시 <strong>즉시 거래 불가(DANGER)</strong> 대상으로 처리되며, 사전 현금 100% 입금 확인 시에만 제한적으로 자재 출고가 가능합니다.<br/>
          • 국토교통부 상습체불건설사업자 명단공표: <a href="https://www.molit.go.kr/USR/WPGE0201/m_36452/DTL.jsp" target="_blank" rel="noopener" style="color:#BE123C; text-decoration:underline;">바로가기(m_36452)</a><br/>
          • 국토교통부·HUG 상습채무불이행자 명단공개: <a href="https://www.molit.go.kr/USR/WPGE0201/m_37180/DTL.jsp" target="_blank" rel="noopener" style="color:#BE123C; text-decoration:underline;">바로가기(m_37180)</a>
        </div>
      </div>

      <div class="sp-modal-footer" style="justify-content:space-between;">
        <span style="font-size:0.75rem; color:#64748B;">
          조회 결과: <strong id="bl-filtered-count" style="color:#DC2626;">0</strong>건 표시중
        </span>
        <button type="button" class="btn btn-sm" onclick="closeBlacklistModal()">닫기</button>
      </div>
    </div>
  </div>

  <!-- Access Window & Security Setup Modal -->
  <div class="sp-modal-backdrop" id="sp-access-modal" onclick="if(event.target===this) closeAccessModal()">
    <div class="sp-modal" style="max-width:540px;">
      <div class="sp-modal-header">
        <div>
          <h3 style="font-size:1.02rem; font-weight:800;">⚙️ 영업포털 2주 한시 오픈 & 추후 접속 세팅</h3>
          <div style="font-size:0.75rem; color:#CBD5E1; margin-top:0.1rem;">2주간(14일) 오픈 후 자동 잠금 및 관리자 세팅 기반 접속 제어</div>
        </div>
        <button type="button" class="btn btn-sm btn-ghost-dark" onclick="closeAccessModal()">✕</button>
      </div>
      <div class="sp-modal-body">
        <div class="form-field">
          <label>접속 운영 정책 모드</label>
          <select id="acc-mode">
            <option value="WINDOW_2W">2주 한시 오픈 (만료일 경과 시 자동 잠금 · 추후 세팅 필요)</option>
            <option value="LOCKED_SETUP">즉시 잠금 (관리자 세팅/인증 후에만 접속 허용)</option>
            <option value="ALWAYS_OPEN">상시 오픈 (기간 제한 해제)</option>
          </select>
        </div>
        <div class="form-field">
          <label>접속 만료 일시 (기본: 오픈일로부터 2주 후)</label>
          <input type="date" id="acc-expires-date" value="2026-11-12" />
        </div>
        <div class="form-field">
          <label>추후 접속용 신규 패스코드 변경 (선택, 4자리 이상)</label>
          <input type="text" id="acc-new-passcode" placeholder="변경 시에만 입력 (현재 기본값: 1111)" />
        </div>
        <div class="form-field">
          <label>관리자 확인 인증번호 입력 *</label>
          <input type="password" id="acc-passcode" value="1111" placeholder="현재 관리자 인증번호 입력 (기본: 1111)" />
        </div>
      </div>
      <div class="sp-modal-footer">
        <button type="button" class="btn btn-sm btn-success" onclick="unlockFromModal('EXTEND_2W')">
          📅 오늘부터 2주(+14일) 자동 재설정
        </button>
        <div style="display:flex; gap:0.4rem;">
          <button type="button" class="btn btn-sm" onclick="closeAccessModal()">취소</button>
          <button type="button" class="btn btn-sm btn-primary" onclick="unlockFromModal('SET_CUSTOM')">
            저장 및 적용
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Business Lookup (국세청 사업자조회 & OPEN DART 기업공시) Modal -->
  <div class="sp-modal-backdrop" id="sp-business-lookup-modal" onclick="if(event.target===this) closeBusinessLookupModal()">
    <div class="sp-modal" style="max-width:1050px; width:95%;">
      <div class="sp-modal-header" style="background:#0F2942; border-bottom:2px solid #0284C7;">
        <div>
          <div style="display:flex; align-items:center; gap:0.45rem;">
            <span style="background:#0284C7; color:#FFFFFF; font-size:0.75rem; font-weight:900; padding:0.18rem 0.55rem; border-radius:4px;">
              실시간 연계 API
            </span>
            <h3 style="font-size:1.15rem; font-weight:800; color:#FFFFFF; margin:0;">
              🏢 국세청 사업자등록 상태조회 & 금융감독원 OPEN DART 공시분석
            </h3>
          </div>
          <div style="font-size:0.77rem; color:#94A3B8; margin-top:0.25rem;">
            대한민국 국세청(NTS) 사업자등록 상태(계속·휴업·폐업·과세유형) 및 금융감독원 전자공시(OPEN DART) 기업개요·최근공시·재무정보 실시간 조회
          </div>
        </div>
        <div style="display:flex; gap:0.4rem; align-items:center;">
          <button type="button" class="btn btn-sm btn-ghost-dark" onclick="toggleLookupApiKeyPanel()" style="font-size:0.75rem; border-color:#38BDF8; color:#BAE6FD;">
            <i class="bi bi-key-fill"></i> API 키 설정
          </button>
          <button type="button" class="btn btn-sm btn-ghost-dark" onclick="closeBusinessLookupModal()">✕ 닫기</button>
        </div>
      </div>

      <div class="sp-modal-body" style="padding:1.25rem; max-height:calc(85vh - 120px); overflow-y:auto;">
        <!-- Collapsible API Key Config Panel -->
        <div id="bl-api-key-panel" style="display:none; background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:1rem; margin-bottom:1rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
            <div style="font-size:0.85rem; font-weight:800; color:#0F172A;">
              🔑 공공데이터포털(국세청) & 금융감독원(OPEN DART) 인증키 설정
            </div>
            <span style="font-size:0.72rem; color:#64748B;">키 미입력 시 고밀도 사전 인덱스 및 모의 검증 엔진이 자동 동작합니다.</span>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-bottom:0.75rem;">
            <div>
              <label style="font-size:0.75rem; font-weight:700; color:#334155; display:block; margin-bottom:0.25rem;">
                국세청 API ServiceKey (공공데이터포털 data.go.kr)
              </label>
              <input type="text" id="bl-cfg-nts-key" class="sp-input" placeholder="공공데이터포털에서 발급받은 일반인증키(Encoding/Decoding)" style="width:100%; font-size:0.8rem;" />
              <div style="font-size:0.68rem; color:#64748B; margin-top:0.2rem;">
                * 제공: 국세청 사업자등록정보 진위확인 및 상태조회 서비스
              </div>
            </div>
            <div>
              <label style="font-size:0.75rem; font-weight:700; color:#334155; display:block; margin-bottom:0.25rem;">
                OPEN DART 인증키 crtfc_key (opendart.fss.or.kr)
              </label>
              <input type="text" id="bl-cfg-dart-key" class="sp-input" placeholder="금융감독원 오픈DART에서 발급받은 40자리 인증키" style="width:100%; font-size:0.8rem;" />
              <div style="font-size:0.68rem; color:#64748B; margin-top:0.2rem;">
                * 제공: 금융감독원 전자공시시스템 기업개요 및 공시조회 Open API
              </div>
            </div>
          </div>
          <div style="display:flex; justify-content:flex-end; gap:0.4rem;">
            <button type="button" class="btn btn-sm btn-ghost" onclick="toggleLookupApiKeyPanel()">취소</button>
            <button type="button" class="btn btn-sm btn-primary" onclick="saveLookupApiKeys()">💾 브라우저에 저장</button>
          </div>
        </div>

        <!-- Search Input Bar & Instant Submit -->
        <div style="background:#F1F5F9; border-radius:8px; padding:0.85rem; margin-bottom:1rem;">
          <div style="display:flex; gap:0.5rem; align-items:center;">
            <div style="flex:1; position:relative;">
              <i class="bi bi-search" style="position:absolute; left:0.85rem; top:50%; transform:translateY(-50%); color:#64748B;"></i>
              <input
                type="text"
                id="bl-query-input"
                class="sp-input"
                style="width:100%; padding-left:2.3rem; font-size:0.95rem; font-weight:600;"
                placeholder="회사명 (예: 케이씨씨, 이건창호, LX하우시스) 또는 10자리 사업자등록번호 (예: 214-81-70045) 입력..."
                onkeydown="if(event.key==='Enter') runBusinessLookup()"
              />
            </div>
            <button type="button" class="btn btn-primary" onclick="runBusinessLookup()" style="padding:0.55rem 1.25rem; font-weight:800; display:flex; align-items:center; gap:0.35rem;">
              <i class="bi bi-lightning-charge-fill"></i> 실시간 조회
            </button>
          </div>

          <!-- Quick preset buttons -->
          <div style="display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap; margin-top:0.65rem;">
            <span style="font-size:0.72rem; font-weight:700; color:#475569; margin-right:0.2rem;">1클릭 빠른조회:</span>
            <button type="button" class="btn btn-sm" style="font-size:0.72rem; padding:0.15rem 0.45rem;" onclick="setLookupSample('214-81-70045')">KCC (214-81-70045)</button>
            <button type="button" class="btn btn-sm" style="font-size:0.72rem; padding:0.15rem 0.45rem;" onclick="setLookupSample('107-87-34758')">LX하우시스 (107-87-34758)</button>
            <button type="button" class="btn btn-sm" style="font-size:0.72rem; padding:0.15rem 0.45rem;" onclick="setLookupSample('542-88-01592')">한국유리공업 (542-88-01592)</button>
            <button type="button" class="btn btn-sm" style="font-size:0.72rem; padding:0.15rem 0.45rem;" onclick="setLookupSample('741-86-00712')">이건창호 (741-86-00712)</button>
            <button type="button" class="btn btn-sm" style="font-size:0.72rem; padding:0.15rem 0.45rem;" onclick="setLookupSample('130-81-00810')">동화기업 (130-81-00810)</button>
            <button type="button" class="btn btn-sm" style="font-size:0.72rem; padding:0.15rem 0.45rem;" onclick="setLookupSample('101-81-16293')">현대건설 (101-81-16293)</button>
            <button type="button" class="btn btn-sm" style="font-size:0.72rem; padding:0.15rem 0.45rem; background:#EFF6FF; color:#1D4ED8; border-color:#93C5FD; font-weight:800;" onclick="setLookupSample('371-07-03719')">DAvHAvE (371-07-03719)</button>
          </div>
        </div>

        <!-- Loading Spinner Container -->
        <div id="bl-loading" style="display:none; text-align:center; padding:3rem 1rem;">
          <div class="sp-spinner" style="margin:0 auto 1rem auto; width:36px; height:36px; border:4px solid #E2E8F0; border-top-color:#0284C7; border-radius:50%; animation:spin 0.8s linear infinite;"></div>
          <div style="font-size:0.95rem; font-weight:800; color:#0F172A;">국세청 사업자등록정보 & OPEN DART 전자공시 병렬 통신 중...</div>
          <div style="font-size:0.75rem; color:#64748B; margin-top:0.3rem;">공공데이터포털(NTS)과 금융감독원(DART) 서버로부터 최신 데이터를 수신하고 있습니다.</div>
        </div>

        <!-- Result Viewport -->
        <div id="bl-result-container" style="display:none;">
          <!-- 4 KPI Summary Metric Badges -->
          <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-bottom:1.25rem;">
            <div style="background:#F0FDF4; border:1px solid #86EFAC; border-radius:8px; padding:10px;">
              <div style="font-size:0.72rem; font-weight:700; color:#166534;">국세청 사업자 상태</div>
              <div style="font-size:1.15rem; font-weight:900; color:#15803D; margin-top:2px;" id="bl-res-kpi-status">-</div>
              <div style="font-size:0.68rem; color:#14532D;" id="bl-res-kpi-status-sub">정상 사업자등록 여부</div>
            </div>
            <div style="background:#EFF6FF; border:1px solid #93C5FD; border-radius:8px; padding:10px;">
              <div style="font-size:0.72rem; font-weight:700; color:#1E40AF;">부가가치세 과세유형</div>
              <div style="font-size:1.05rem; font-weight:900; color:#1D4ED8; margin-top:2px;" id="bl-res-kpi-tax">-</div>
              <div style="font-size:0.68rem; color:#1E3A8A;" id="bl-res-kpi-tax-sub">세금계산서 발행 유형</div>
            </div>
            <div style="background:#FAF5FF; border:1px solid #D8B4FE; border-radius:8px; padding:10px;">
              <div style="font-size:0.72rem; font-weight:700; color:#6B21A8;">DART 공시 시장구분</div>
              <div style="font-size:1.05rem; font-weight:900; color:#7E22CE; margin-top:2px;" id="bl-res-kpi-market">-</div>
              <div style="font-size:0.68rem; color:#581C87;" id="bl-res-kpi-market-sub">상장 및 외부감사 법인</div>
            </div>
            <div style="background:#FFFBEB; border:1px solid #FCD34D; border-radius:8px; padding:10px;">
              <div style="font-size:0.72rem; font-weight:700; color:#92400E;">관할 세무서 · 체크섬</div>
              <div style="font-size:1.05rem; font-weight:900; color:#B45309; margin-top:2px;" id="bl-res-kpi-office">-</div>
              <div style="font-size:0.68rem; color:#78350F;" id="bl-res-kpi-office-sub">국세청 Modulo-10 공식검증</div>
            </div>
          </div>

          <!-- 2 Main Detail Sections: Left=NTS, Right=DART -->
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1.25rem;">
            <!-- Left: NTS Business Registration Details -->
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:1rem; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
              <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #E2E8F0; padding-bottom:0.5rem; margin-bottom:0.75rem;">
                <div style="font-size:0.92rem; font-weight:800; color:#0F172A; display:flex; align-items:center; gap:0.35rem;">
                  <span style="color:#0284C7;">🏛️</span> 국세청(NTS) 사업자등록 진위·상태
                </div>
                <span id="bl-res-nts-source" style="font-size:0.68rem; padding:0.12rem 0.4rem; border-radius:4px; font-weight:700; background:#E0F2FE; color:#0369A1;">-</span>
              </div>

              <table style="width:100%; border-collapse:collapse; font-size:0.8rem;">
                <tbody>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B; width:35%;">사업자등록번호</td>
                    <td style="padding:0.4rem 0; font-weight:800; color:#0F172A;" id="bl-res-nts-bizno">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">사업자등록 상태</td>
                    <td style="padding:0.4rem 0;" id="bl-res-nts-status">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">과세 유형</td>
                    <td style="padding:0.4rem 0; font-weight:700;" id="bl-res-nts-taxtype">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">관할 세무서</td>
                    <td style="padding:0.4rem 0; font-weight:700;" id="bl-res-nts-office">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">사업자 분류(형태)</td>
                    <td style="padding:0.4rem 0;" id="bl-res-nts-category">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">체크섬 유효성</td>
                    <td style="padding:0.4rem 0;" id="bl-res-nts-checksum">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">세금계산서 적용일</td>
                    <td style="padding:0.4rem 0;" id="bl-res-nts-invdate">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">폐업일자 / 전환여부</td>
                    <td style="padding:0.4rem 0;" id="bl-res-nts-enddate">-</td>
                  </tr>
                </tbody>
              </table>

              <div id="bl-res-nts-note" style="margin-top:0.75rem; font-size:0.72rem; color:#64748B; background:#F8FAFC; padding:0.5rem; border-radius:4px; border-left:3px solid #0284C7;">
                국세청 공식 전자세금계산서 발급 및 부가가치세 과세대상 검증 완료
              </div>
            </div>

            <!-- Right: FSS OPEN DART Corporate Profile & Disclosures -->
            <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; padding:1rem; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
              <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #E2E8F0; padding-bottom:0.5rem; margin-bottom:0.75rem;">
                <div style="font-size:0.92rem; font-weight:800; color:#0F172A; display:flex; align-items:center; gap:0.35rem;">
                  <span style="color:#7C3AED;">📊</span> 금융감독원 OPEN DART 기업공시
                </div>
                <span id="bl-res-dart-source" style="font-size:0.68rem; padding:0.12rem 0.4rem; border-radius:4px; font-weight:700; background:#F3E8FF; color:#6D28D9;">-</span>
              </div>

              <table style="width:100%; border-collapse:collapse; font-size:0.8rem;">
                <tbody>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B; width:35%;">정식 법인명</td>
                    <td style="padding:0.4rem 0; font-weight:800; color:#0F172A;" id="bl-res-dart-name">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">영문 사명 / 종목코드</td>
                    <td style="padding:0.4rem 0;" id="bl-res-dart-stock">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">대표자 성명</td>
                    <td style="padding:0.4rem 0; font-weight:700;" id="bl-res-dart-ceo">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">DART 고유번호 (8자리)</td>
                    <td style="padding:0.4rem 0; font-family:monospace; font-weight:700; color:#7C3AED;" id="bl-res-dart-code">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">법인등록번호 (13자리)</td>
                    <td style="padding:0.4rem 0; font-family:monospace;" id="bl-res-dart-jurir">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">본점 소재지 주소</td>
                    <td style="padding:0.4rem 0; font-size:0.75rem;" id="bl-res-dart-addr">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">대표 전화 / 홈페이지</td>
                    <td style="padding:0.4rem 0;" id="bl-res-dart-contact">-</td>
                  </tr>
                  <tr>
                    <td style="padding:0.4rem 0; color:#64748B;">설립일 / 결산월</td>
                    <td style="padding:0.4rem 0;" id="bl-res-dart-est">-</td>
                  </tr>
                </tbody>
              </table>

              <!-- Recent Filings Box -->
              <div style="margin-top:0.75rem;">
                <div style="font-size:0.78rem; font-weight:800; color:#334155; margin-bottom:0.35rem;">
                  📑 최근 전자공시 보고서 접수 내역
                </div>
                <div id="bl-res-dart-filings" style="font-size:0.72rem; color:#475569; background:#F8FAFC; border-radius:6px; padding:0.5rem; max-height:100px; overflow-y:auto;">
                  최근 공시 목록 없음
                </div>
              </div>

              <!-- Financial Highlights Box -->
              <div id="bl-res-dart-fin-box" style="margin-top:0.75rem; background:#FAF5FF; border:1px solid #E9D5FF; border-radius:6px; padding:0.6rem; display:none;">
                <div style="font-size:0.78rem; font-weight:800; color:#6B21A8; margin-bottom:0.25rem;">
                  💰 주요 재무지표 (최근 사업연도 기준)
                </div>
                <div id="bl-res-dart-fin-grid" style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px; font-size:0.72rem;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="sp-modal-footer" style="display:flex; justify-content:space-between; align-items:center;">
        <div style="font-size:0.72rem; color:#64748B;">
          * 실시간 조회는 대한민국 정부 공공데이터포털(data.go.kr) 및 금융감독원 DART OpenAPI 표준 가이드라인을 준수합니다.
        </div>
        <div style="display:flex; gap:0.45rem;">
          <button type="button" class="btn btn-sm btn-ghost" onclick="copyLookupResultToClipboard()">
            <i class="bi bi-clipboard-check"></i> 전체 내용 복사
          </button>
          <button type="button" class="btn btn-sm btn-primary" onclick="closeBusinessLookupModal()">
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  </div>

  <script>
    const STAGE_LABELS = {
      LEAD: "발굴대기",
      CONTACTED: "접촉·제안중",
      SAMPLE_SENT: "시편·샘플지원",
      SPEC_IN: "DAvHavE 시방반영",
      CONTRACTED: "납품·거래확정",
      HOLD: "보류"
    };

    let state = {
      companies: [],
      kpi: null,
      spotlights: null,
      permits: [],
      permitKpi: null,
      selectedStage: "",
      viewMode: "table",
      selectedIds: new Set(),
      editingId: null,
      editingPermitId: null,
      spotlightOpen: true,
      mapLayerMode: "ALL",
      activePortalTab: "ALL",
      companyPage: 1,
      companyPageSize: 25,
      permitPage: 1,
      permitPageSize: 25,
      maskingMode: (function() {
        try {
          return localStorage.getItem("kct_sales_masking") !== "false";
        } catch(e) {
          return true;
        }
      })()
    };

    function maskCompanyWord(w) {
      if (!w) return "";
      if (w.length <= 1) return "*";
      if (w.length === 2) return w[0] + "*";
      if (w.length === 3) return w[0] + "*" + w[2];
      if (w.length === 4) return w[0] + "*" + w.slice(2);
      return w[0] + "**" + w.slice(3);
    }

    function maskCompany(name) {
      if (!state.maskingMode || !name) return name || "";
      const raw = String(name).trim();
      if (!raw || raw === "-" || raw === "미정" || raw === "해당없음" || raw.includes("미정")) return raw;

      const prefixMatch = raw.match(/^(\([주유재사합명]\)|주식회사\s*)/);
      const prefix = prefixMatch ? prefixMatch[0] : "";
      let rest = raw.slice(prefix.length).trim();

      const suffixMatch = rest.match(/(\([주유재사합명]\)|주식회사)$/);
      const suffix = suffixMatch ? suffixMatch[0] : "";
      if (suffix) rest = rest.slice(0, -suffix.length).trim();

      if (!rest) return raw;

      let maskedCore = "";
      if (rest.length <= 1) {
        maskedCore = "*";
      } else if (rest.length === 2) {
        maskedCore = rest[0] + "*";
      } else if (rest.length === 3) {
        maskedCore = rest[0] + "*" + rest[2];
      } else if (rest.length === 4) {
        maskedCore = rest[0] + "*" + rest.slice(2);
      } else {
        if (rest.includes(" ")) {
          const parts = rest.split(/\s+/);
          parts[0] = maskCompanyWord(parts[0]);
          maskedCore = parts.join(" ");
        } else {
          maskedCore = rest[0] + "**" + rest.slice(3);
        }
      }

      return prefix + maskedCore + suffix;
    }

    function maskSingleName(n) {
      if (!n) return "";
      if (n.length <= 1) return "*";
      if (n.length === 2) return n[0] + "*";
      if (n.length === 3) return n[0] + "*" + n[2];
      if (n.length === 4) return n[0] + "**" + n[3];
      return n[0] + "*".repeat(Math.max(1, n.length - 2)) + n[n.length - 1];
    }

    function maskName(name) {
      if (!state.maskingMode || !name) return name || "";
      const raw = String(name).trim();
      if (!raw || raw === "-" || raw === "미정" || raw === "해당없음") return raw;

      const titleMatch = raw.match(/^(.*?)\s+(대표|부장|과장|차장|대리|팀장|이사|상무|전무|실장|연구원|교수|주임|사원)$/);
      if (titleMatch) {
        return maskSingleName(titleMatch[1]) + " " + titleMatch[2];
      }
      return maskSingleName(raw);
    }

    function updateMaskingButton() {
      const btn = document.getElementById("sp-masking-btn");
      const icon = document.getElementById("sp-masking-icon");
      const label = document.getElementById("sp-masking-label");
      const exportBtn = document.getElementById("sp-export-csv-btn");
      if (!btn || !icon || !label) return;
      btn.style.display = "none";
      if (state.maskingMode) {
        btn.style.borderColor = "#10B981";
        btn.style.color = "#A7F3D0";
        btn.style.background = "rgba(16, 185, 129, 0.2)";
        icon.className = "bi bi-eye-slash-fill";
        icon.style.color = "#34D399";
        label.textContent = "마스킹 ON";
        if (exportBtn) exportBtn.href = "/api/partner/sales/export.csv?mask=1";
      } else {
        btn.style.borderColor = "#F59E0B";
        btn.style.color = "#FDE68A";
        btn.style.background = "rgba(245, 158, 11, 0.2)";
        icon.className = "bi bi-eye-fill";
        icon.style.color = "#FBBF24";
        label.textContent = "마스킹 OFF (원본)";
        if (exportBtn) exportBtn.href = "/api/partner/sales/export.csv";
      }
    }

    function toggleMaskingMode() {
      state.maskingMode = !state.maskingMode;
      try {
        localStorage.setItem("kct_sales_masking", state.maskingMode ? "true" : "false");
      } catch(e) {}
      updateMaskingButton();
      renderCompanyList();
      renderSpotlights();
      renderPermitsList();
      renderMapMarkers();
      renderBlacklistTable();
      showToast(state.maskingMode ? "개인/기업정보 마스킹 모드가 활성화되었습니다 (ON)." : "마스킹 모드가 해제되어 원본 데이터가 표시됩니다 (OFF).");
    }

    const _salesCache = new Map();
    let mapMarkerRaf = null;

    function scheduleMapMarkersRender() {
      if (mapMarkerRaf) cancelAnimationFrame(mapMarkerRaf);
      mapMarkerRaf = requestAnimationFrame(() => {
        renderMapMarkers();
      });
    }

    let debounceTimer = null;
    function debouncedLoad() {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => loadCompanies(), 180);
    }

    let permitDebounceTimer = null;
    function debouncedLoadPermits() {
      clearTimeout(permitDebounceTimer);
      permitDebounceTimer = setTimeout(() => loadPermits(), 180);
    }

    function showToast(msg) {
      const el = document.getElementById("sp-toast");
      el.textContent = msg;
      el.style.display = "block";
      clearTimeout(el._t);
      el._t = setTimeout(() => { el.style.display = "none"; }, 2800);
    }

    function escHtml(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function fmtWon(n) {
      const num = Number(n || 0);
      const eok = (num / 100000000).toFixed(1);
      return num.toLocaleString("ko-KR") + "원 (" + eok + "억)";
    }

    async function loadCompanies(options = {}) {
      const params = new URLSearchParams();
      const fields = [
        ["q", "flt-q"],
        ["companyType", "flt-companyType"],
        ["region", "flt-region"],
        ["careerRange", "flt-careerRange"],
        ["projectRange", "flt-projectRange"],
        ["buildingType", "flt-buildingType"],
        ["employeeRange", "flt-employeeRange"],
        ["revenueRange", "flt-revenueRange"],
        ["mainStructure", "flt-mainStructure"],
        ["mainPermitType", "flt-mainPermitType"],
        ["constructionStatus", "flt-constructionStatus"],
        ["assignedRep", "flt-assignedRep"],
        ["priority", "flt-priority"],
        ["sortBy", "flt-sortBy"]
      ];
      for (const [key, id] of fields) {
        const val = document.getElementById(id)?.value?.trim();
        if (val) params.set(key, val);
      }
      if (state.selectedStage) {
        params.set("salesStage", state.selectedStage);
      }

      const cacheKey = "cmp:" + params.toString();
      const cached = _salesCache.get(cacheKey);
      const now = Date.now();
      if (cached && !options.forceReload && (now - cached.time < 30000)) {
        applyCompaniesData(cached.data, options.skipMapRender);
        return;
      }

      try {
        const res = await fetch("/api/partner/sales/companies?" + params.toString());
        const data = await res.json();
        if (res.status === 401 && (data.requireLogin || !data.ok)) {
          onSalesAuthRequired();
          return;
        }
        if (res.status === 403 && data.expired) {
          state.accessPolicy = data.accessPolicy || null;
          renderAccessBanner();
          document.getElementById("sp-main-container").style.display = "none";
          document.getElementById("sp-expired-gate").style.display = "block";
          return;
        }
        if (!data.ok) return;

        _salesCache.set(cacheKey, { time: Date.now(), data });
        applyCompaniesData(data, options.skipMapRender);
      } catch (err) {
        console.error("loadCompanies error:", err);
      }
    }

    function applyCompaniesData(data, skipMapRender = false) {
      document.getElementById("sp-expired-gate").style.display = "none";
      document.getElementById("sp-main-container").style.display = "flex";
      state.accessPolicy = data.accessPolicy || null;
      state.companies = data.companies || [];
      state.kpi = data.kpi;
      state.spotlights = data.spotlights;
      state.companyPage = 1;
      renderAccessBanner();
      renderKpiAndPipeline();
      renderSpotlights();
      renderCompanyList();
      if (!skipMapRender) {
        scheduleMapMarkersRender();
      }
    }

    function renderAccessBanner() {
      const p = state.accessPolicy;
      if (!p) return;
      const openDate = String(p.openedAt || "2026-10-29").slice(0, 10);
      const expDate = String(p.expiresAt || "2026-11-12").slice(0, 10);
      const hdrLabel = document.getElementById("hdr-access-label");
      const bannerText = document.getElementById("sp-access-banner-text");

      if (p.accessMode === "LOCKED_SETUP" || (!p.isWithinWindow && p.accessMode === "WINDOW_2W")) {
        if (hdrLabel) hdrLabel.textContent = "세팅 후 접속 모드 (관리자 승인됨)";
        if (bannerText) {
          bannerText.innerHTML =
            "🔒 현재 <strong>[2주 기간 만료 / 추후 세팅 후 접속]</strong> 상태입니다 (만료일: " +
            escHtml(expDate) +
            "). 관리자 세팅으로 접속 중입니다.";
        }
      } else if (p.accessMode === "ALWAYS_OPEN") {
        if (hdrLabel) hdrLabel.textContent = "상시 오픈 세팅됨";
        if (bannerText) {
          bannerText.innerHTML = "✅ 관리자 세팅을 통해 <strong>상시 오픈 모드</strong>로 전환되었습니다.";
        }
      } else {
        if (hdrLabel) hdrLabel.textContent = "2주 한시 오픈 (D-" + p.remainDays + "일) · 세팅";
        if (bannerText) {
          bannerText.innerHTML =
            "2주간 한시 오픈 운영 중: <strong>" +
            escHtml(openDate) +
            " ~ " +
            escHtml(expDate) +
            " (잔여 D-" +
            p.remainDays +
            "일 / 약 " +
            p.remainHours +
            "시간)</strong> · 기간 만료 후 자동 잠금되며 추후 세팅 후 접속 가능합니다.";
        }
      }
    }

    function openAccessModal() {
      const p = state.accessPolicy;
      if (p) {
        document.getElementById("acc-mode").value = p.accessMode || "WINDOW_2W";
        document.getElementById("acc-expires-date").value = String(p.expiresAt || "2026-11-12").slice(0, 10);
      }
      document.getElementById("sp-access-modal").classList.add("open");
    }

    function closeAccessModal() {
      document.getElementById("sp-access-modal").classList.remove("open");
    }

    async function unlockFromModal(action) {
      const passcode = document.getElementById("acc-passcode").value.trim() || "1111";
      const accessMode = document.getElementById("acc-mode").value;
      const expDate = document.getElementById("acc-expires-date").value;
      const newPasscode = document.getElementById("acc-new-passcode").value.trim();

      const res = await fetch("/api/partner/sales/access-config", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          action,
          passcode,
          accessMode,
          expiresAt: expDate ? expDate + "T23:59:59+09:00" : undefined,
          newPasscode
        })
      });
      const data = await res.json();
      if (!data.ok) {
        alert(data.error || "세팅 저장에 실패했습니다.");
        return;
      }
      closeAccessModal();
      showToast(data.message);
      loadCompanies();
    }

    async function quickExpireTest() {
      const res = await fetch("/api/partner/sales/access-config", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "FORCE_EXPIRE_NOW", passcode: "1111" })
      });
      const data = await res.json();
      if (data.ok) {
        showToast(data.message);
        loadCompanies();
      }
    }

    async function unlockFromGate(action) {
      const passcode = document.getElementById("gate-passcode").value.trim();
      const res = await fetch("/api/partner/sales/access-config", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action, passcode })
      });
      const data = await res.json();
      if (!data.ok) {
        alert(data.error || "인증번호가 올바르지 않습니다.");
        return;
      }
      showToast(data.message);
      loadCompanies();
    }

    function renderKpiAndPipeline() {
      const k = state.kpi;
      if (!k) return;
      document.getElementById("kpi-total-count").textContent = k.totalCount.toLocaleString() + "개사";
      const fgCnt = k.flatglassTotalCount || 0;
      document.getElementById("kpi-type-split").textContent =
        "설계 " + k.designCount + " · 시공 " + k.constructionCount + " · 유리창호 회원사 " + fgCnt + "개사";
      const tabCmpEl = document.getElementById("tab-cmp-cnt");
      if (tabCmpEl) tabCmpEl.textContent = k.totalCount;
      const tabFgEl = document.getElementById("tab-fg-cnt");
      if (tabFgEl) tabFgEl.textContent = fgCnt;
      document.getElementById("kpi-total-projects").textContent = k.totalProjectsSum.toLocaleString() + "건";
      const won = (k.stageCounts.SPEC_IN || 0) + (k.stageCounts.CONTRACTED || 0);
      document.getElementById("kpi-won-count").textContent = won + "개사";
      document.getElementById("kpi-sample-sub").textContent =
        "시방반영 " + (k.stageCounts.SPEC_IN || 0) + "개사 · 거래확정 " + (k.stageCounts.CONTRACTED || 0) + "개사 · 시편지원 " + (k.stageCounts.SAMPLE_SENT || 0) + "개사";
      document.getElementById("kpi-expected-amt").textContent =
        (k.totalExpectedAmount / 100000000).toFixed(1) + "억원";
      document.getElementById("kpi-expected-sub").textContent =
        "정확 금액: " + k.totalExpectedAmount.toLocaleString("ko-KR") + "원";

      const stages = [
        { code: "", label: "전체 기업", count: k.totalCount },
        { code: "LEAD", label: "발굴대기", count: k.stageCounts.LEAD || 0 },
        { code: "CONTACTED", label: "접촉·제안중", count: k.stageCounts.CONTACTED || 0 },
        { code: "SAMPLE_SENT", label: "시편·샘플지원", count: k.stageCounts.SAMPLE_SENT || 0 },
        { code: "SPEC_IN", label: "DAvHavE 시방반영", count: k.stageCounts.SPEC_IN || 0 },
        { code: "CONTRACTED", label: "납품·거래확정", count: k.stageCounts.CONTRACTED || 0 },
        { code: "HOLD", label: "보류", count: k.stageCounts.HOLD || 0 }
      ];
      document.getElementById("sp-pipeline-bar").innerHTML = stages
        .map(
          (s) => \`
        <div class="sp-stage-pill \${state.selectedStage === s.code ? "active" : ""}" onclick="selectStage('\${s.code}')">
          <span class="st-name">\${s.label}</span>
          <span class="st-cnt">\${s.count}</span>
        </div>\`
        )
        .join("");
    }

    function selectStage(code) {
      state.selectedStage = state.selectedStage === code ? "" : code;
      loadCompanies();
    }

    function toggleSpotlight() {
      state.spotlightOpen = !state.spotlightOpen;
      document.getElementById("sp-spotlight-body").style.display = state.spotlightOpen ? "grid" : "none";
      document.getElementById("btn-toggle-spotlight").textContent = state.spotlightOpen ? "접기 ▲" : "펼치기 ▼";
    }

    function renderSpotlights() {
      const sp = state.spotlights;
      if (!sp) return;
      const colHtml = (title, icon, items, rightFn) => \`
        <div class="sp-rank-col">
          <h4><span>\${icon} \${title}</span><span style="font-size:0.72rem; color:var(--text-muted);">TOP 5</span></h4>
          \${items
            .slice(0, 5)
            .map(
              (c, i) => \`
            <div class="sp-rank-item" onclick="openCompanyModal('\${c.id}')">
              <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:210px;">
                <span class="sp-rank-num">\${i + 1}</span>
                <strong>\${escHtml(maskCompany(c.companyName))}</strong>
              </div>
              <span style="font-size:0.76rem; color:var(--accent); font-weight:700;">\${rightFn(c)}</span>
            </div>\`
            )
            .join("")}
        </div>\`;

      document.getElementById("sp-spotlight-body").innerHTML =
        colHtml("신규 업데이트 전문가", "✨", sp.newlyUpdated || [], (c) => c.careerYears + "년차 · " + c.projectCount + "건") +
        colHtml("지금 핫한 건축가", "🔥", sp.hotArchitects || [], (c) => c.careerYears + "년 · " + c.projectCount + "건") +
        colHtml("최고 매출 건축·건설사", "💸", sp.topRevenue || [], (c) => c.revenueText || c.revenue100m + "억") +
        colHtml("설계공모전 수상 리더", "🏆", sp.awardWinners || [], (c) => c.rankingBadge || c.projectCount + "건");
    }

    function renderCompanyList() {
      const total = state.companies.length;
      document.getElementById("sp-filtered-count").textContent = total.toLocaleString();
      updateBulkDeleteBtn();

      const pageSize = state.companyPageSize;
      const totalPages = pageSize === Infinity ? 1 : Math.ceil(total / pageSize) || 1;
      if (state.companyPage > totalPages) state.companyPage = totalPages;
      if (state.companyPage < 1) state.companyPage = 1;

      const startIdx = pageSize === Infinity ? 0 : (state.companyPage - 1) * pageSize;
      const endIdx = pageSize === Infinity ? total : Math.min(startIdx + pageSize, total);
      const paged = state.companies.slice(startIdx, endIdx);

      if (state.viewMode === "table") {
        document.getElementById("sp-table-view").style.display = "block";
        document.getElementById("sp-card-view").style.display = "none";
        const tbody = document.getElementById("sp-tbody");
        if (!total) {
          tbody.innerHTML = '<tr><td colspan="11" style="text-align:center; padding:3rem; color:var(--text-muted);">조건에 맞는 건축사사무소·종합건설사가 없습니다.</td></tr>';
          renderCompanyPagination(total, totalPages, startIdx, endIdx);
          return;
        }
        tbody.innerHTML = paged
          .map((c) => {
            const tags = (c.specialties || "")
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
              .slice(0, 4);
            const checked = state.selectedIds.has(c.id) ? "checked" : "";
            return \`
            <tr>
              <td><input type="checkbox" \${checked} onchange="toggleSelectOne('\${c.id}', this.checked)" /></td>
              <td>
                <div class="cmp-cell">
                  <img class="cmp-logo" src="\${escHtml(c.logoUrl)}" alt="" onerror="this.style.display='none'" />
                  <div>
                    <div>
                      <span class="cmp-type-badge \${c.companyType === '시공' ? 'type-const' : 'type-design'}">\${escHtml(c.companyType)}</span>
                      <span class="cmp-title" onclick="openPartnerDetailModal('\${escAttr(c.companyType || '설계')}', '\${escAttr(c.companyName)}', '')">\${escHtml(maskCompany(c.companyName))}</span>
                      <span class="partner-link" style="font-size:0.68rem; margin-left:0.2rem;" onclick="openPartnerDetailModal('\${escAttr(c.companyType || '설계')}', '\${escAttr(c.companyName)}', '')"><i class="bi bi-info-circle"></i> 추가정보</span>
                      <span class="partner-link" style="font-size:0.68rem; margin-left:0.25rem; color:#0284C7; border-color:#BAE6FD;" onclick="openBusinessLookupModal('\${escAttr(c.companyName)}')"><i class="bi bi-search"></i> 국세청·DART</span>
                      \${c.rankingBadge ? \`<span style="font-size:0.68rem; background:#FEF3C7; color:#B45309; padding:0.1rem 0.35rem; border-radius:4px; font-weight:700; margin-left:0.25rem;">\${escHtml(c.rankingBadge)}</span>\` : ""}
                    </div>
                    <div style="font-size:0.75rem; color:var(--text-sub); margin-top:0.15rem;">
                      대표: <strong>\${escHtml(maskName(c.ceoName || "-"))}</strong> · <i class="bi bi-telephone"></i> \${escHtml(c.phone || "-")}
                    </div>
                    <div class="cmp-tags">
                      \${tags.map((t) => \`<span class="cmp-tag">#\${escHtml(t)}</span>\`).join("")}
                    </div>
                  </div>
                </div>
              </td>
              <td>
                <div style="font-weight:700;">\${escHtml(c.region || "-")}</div>
                <div style="font-size:0.72rem; color:var(--text-muted); max-width:140px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="\${escHtml(c.address)}">\${escHtml(c.address || "")}</div>
                <button type="button" class="btn btn-sm" style="margin-top:0.2rem; padding:0.12rem 0.4rem; font-size:0.68rem;" onclick="focusMapPoint(\${c.lat || 37.5172}, \${c.lng || 127.0473}, '\${escHtml(c.companyName)}', '\${c.id}', 'COMPANY')">
                  <i class="bi bi-geo-alt-fill" style="color:#DC2626;"></i> 지도위치
                </button>
              </td>
              <td style="font-weight:700;">\${c.employeeCount ? c.employeeCount.toLocaleString() + "인" : "-"}</td>
              <td>\${escHtml(c.careerText || c.careerYears + "년")}</td>
              <td style="font-weight:800; color:var(--primary);">\${c.projectCount.toLocaleString()}개</td>
              <td style="font-weight:800; color:#0369A1;">\${escHtml(c.revenueText || (c.revenue100m ? c.revenue100m + "억" : "-"))}</td>
              <td>
                <div class="bldg-chips">\${escHtml(c.buildingTypes ? c.buildingTypes.slice(0, 95) : "-")}</div>
                \${c.recentProject ? \`<div class="recent-proj"><i class="bi bi-geo-alt-fill"></i> 최근: \${escHtml(c.recentProject.slice(0, 60))}</div>\` : ""}
              </td>
              <td>
                <div style="margin-bottom:0.25rem;">
                  <span class="cs-badge cs-\${c.constructionStatus || '착공'}">공사진행: \${escHtml(c.constructionStatus || "착공")} (\${c.progressRate || 55}%)</span>
                </div>
                <div style="font-size:0.71rem; color:var(--text-sub); font-weight:600;">\${escHtml(c.constructionPhase || "착공 · 골조공사 진행중")}</div>
                <div style="font-size:0.71rem; color:var(--text-muted); margin-top:0.1rem;">\${escHtml(c.mainStructure || "철근콘크리트구조")} · \${escHtml(c.mainPermitType || "신축")}</div>
              </td>
              <td>
                <div style="display:flex; align-items:center; gap:0.35rem; margin-bottom:0.25rem;">
                  <select class="stage-select st-\${c.salesStage}" onchange="quickUpdateStage('\${c.id}', this.value)">
                    \${Object.entries(STAGE_LABELS)
                      .map(([k, v]) => \`<option value="\${k}" \${c.salesStage === k ? "selected" : ""}>\${v}</option>\`)
                      .join("")}
                  </select>
                  <span style="font-size:0.72rem; font-weight:700; color:var(--text-sub);">\${escHtml(maskName(c.assignedRep))}</span>
                </div>
                <div style="font-size:0.74rem; color:var(--primary); font-weight:700;">\${escHtml(c.targetProducts)}</div>
                <div style="font-size:0.72rem; color:var(--text-muted);">예상: \${c.expectedAmount.toLocaleString()}원</div>
              </td>
              <td style="text-align:right; white-space:nowrap;">
                <button type="button" class="btn btn-sm" onclick="openCompanyModal('\${c.id}')">
                  <i class="bi bi-pencil-square"></i> 상세/수정
                </button>
                <button type="button" class="btn btn-sm btn-danger" onclick="deleteCompanyById('\${c.id}', '\${escHtml(c.companyName)}')">
                  <i class="bi bi-trash"></i>
                </button>
              </td>
            </tr>\`;
          })
          .join("");
      } else {
        document.getElementById("sp-table-view").style.display = "none";
        const grid = document.getElementById("sp-card-view");
        grid.style.display = "grid";
        if (!total) {
          grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--text-muted);">조건에 맞는 기업이 없습니다.</div>';
          renderCompanyPagination(total, totalPages, startIdx, endIdx);
          return;
        }
        grid.innerHTML = paged
          .map(
            (c) => \`
          <div class="sp-company-card">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
                <div>
                  <span class="cmp-type-badge \${c.companyType === '시공' ? 'type-const' : 'type-design'}">\${escHtml(c.companyType)}</span>
                  <strong style="font-size:0.98rem; cursor:pointer;" onclick="openCompanyModal('\${c.id}')">\${escHtml(maskCompany(c.companyName))}</strong>
                </div>
                <span class="stage-select st-\${c.salesStage}">\${STAGE_LABELS[c.salesStage] || c.salesStage}</span>
              </div>
              <div style="font-size:0.78rem; color:var(--text-muted); margin-top:0.35rem;">
                \${escHtml(c.region)} · 대표 \${escHtml(maskName(c.ceoName || "-"))} · \${escHtml(c.phone || "-")}
              </div>
              <div style="display:flex; gap:0.75rem; margin-top:0.55rem; font-size:0.8rem; background:var(--bg-subtle); padding:0.45rem 0.65rem; border-radius:6px;">
                <span>업력 <strong>\${c.careerYears}년</strong></span>
                <span>프로젝트 <strong>\${c.projectCount}건</strong></span>
                <span>인원 <strong>\${c.employeeCount}인</strong></span>
                <span>매출 <strong>\${escHtml(c.revenueText)}</strong></span>
              </div>
              <p style="font-size:0.78rem; color:var(--text-sub); margin-top:0.55rem; line-height:1.45;">
                \${escHtml((c.description || c.buildingTypes || "").slice(0, 110))}
              </p>
            </div>
            <div style="border-top:1px solid var(--border); padding-top:0.6rem; display:flex; align-items:center; justify-content:space-between;">
              <span style="font-size:0.75rem; font-weight:700; color:var(--accent);">\${escHtml(c.targetProducts)}</span>
              <div style="display:flex; gap:0.35rem;">
                <button type="button" class="btn btn-sm" onclick="openCompanyModal('\${c.id}')">상세/수정</button>
                <button type="button" class="btn btn-sm btn-danger" onclick="deleteCompanyById('\${c.id}', '\${escHtml(c.companyName)}')">삭제</button>
              </div>
            </div>
          </div>\`
          )
          .join("");
      }
      renderCompanyPagination(total, totalPages, startIdx, endIdx);
    }

    function renderCompanyPagination(total, totalPages, startIdx, endIdx) {
      const container = document.getElementById("sp-company-pagination");
      if (!container) return;
      if (total <= 0) {
        container.innerHTML = '<span style="font-size:0.75rem; color:var(--text-muted);">0개사 표시됨</span>';
        return;
      }
      const curPage = state.companyPage;
      const curSize = state.companyPageSize;

      let pageBtnsHtml = "";
      if (totalPages > 1) {
        pageBtnsHtml += '<button type="button" class="sp-page-btn" onclick="changeCompanyPage(' + (curPage - 1) + ')" ' + (curPage <= 1 ? "disabled" : "") + '><i class="bi bi-chevron-left"></i> 이전</button>';
        const maxShow = 7;
        let startP = Math.max(1, curPage - Math.floor(maxShow / 2));
        let endP = Math.min(totalPages, startP + maxShow - 1);
        if (endP - startP + 1 < maxShow) {
          startP = Math.max(1, endP - maxShow + 1);
        }
        for (let p = startP; p <= endP; p++) {
          pageBtnsHtml += '<button type="button" class="sp-page-btn ' + (p === curPage ? "active" : "") + '" onclick="changeCompanyPage(' + p + ')">' + p + '</button>';
        }
        pageBtnsHtml += '<button type="button" class="sp-page-btn" onclick="changeCompanyPage(' + (curPage + 1) + ')" ' + (curPage >= totalPages ? "disabled" : "") + '>다음 <i class="bi bi-chevron-right"></i></button>';
      }

      container.innerHTML =
        '<div style="display:flex; align-items:center; gap:0.6rem;">' +
          '<span>총 <strong>' + total.toLocaleString() + '</strong>개사 중 <strong>' + (startIdx + 1) + '~' + endIdx + '</strong>개 표시</span>' +
          '<select class="sp-select" style="padding:0.2rem 0.45rem; font-size:0.75rem;" onchange="setCompanyPageSize(this.value)">' +
            '<option value="25" ' + (curSize === 25 ? "selected" : "") + '>25개씩 보기</option>' +
            '<option value="50" ' + (curSize === 50 ? "selected" : "") + '>50개씩 보기</option>' +
            '<option value="100" ' + (curSize === 100 ? "selected" : "") + '>100개씩 보기</option>' +
            '<option value="all" ' + (curSize === Infinity ? "selected" : "") + '>전체 ' + total + '개 한번에 보기</option>' +
          '</select>' +
        '</div>' +
        '<div class="sp-page-nav">' + pageBtnsHtml + '</div>';
    }

    function changeCompanyPage(newPage) {
      state.companyPage = newPage;
      renderCompanyList();
      const el = document.getElementById("sec-companies-wrapper");
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < 0) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }

    function setCompanyPageSize(val) {
      state.companyPageSize = val === "all" ? Infinity : parseInt(val, 10) || 25;
      state.companyPage = 1;
      renderCompanyList();
    }

    function setViewMode(mode) {
      state.viewMode = mode;
      document.getElementById("view-btn-table").style.background = mode === "table" ? "var(--primary)" : "";
      document.getElementById("view-btn-table").style.color = mode === "table" ? "#fff" : "";
      document.getElementById("view-btn-card").style.background = mode === "card" ? "var(--primary)" : "";
      document.getElementById("view-btn-card").style.color = mode === "card" ? "#fff" : "";
      renderCompanyList();
    }

    function resetFilters() {
      [
        "flt-q", "flt-companyType", "flt-region", "flt-careerRange", "flt-projectRange",
        "flt-buildingType", "flt-employeeRange", "flt-revenueRange", "flt-mainStructure",
        "flt-mainPermitType", "flt-assignedRep", "flt-priority"
      ].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
      });
      document.getElementById("flt-sortBy").value = "project_desc";
      state.selectedStage = "";
      loadCompanies();
    }

    async function quickUpdateStage(id, newStage) {
      const res = await fetch("/api/partner/sales/companies/" + encodeURIComponent(id), {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ salesStage: newStage })
      });
      const data = await res.json();
      if (data.ok) {
        _salesCache.clear();
        showToast("영업 진행단계가 [" + (STAGE_LABELS[newStage] || newStage) + "] 상태로 변경되었습니다.");
        loadCompanies({ forceReload: true });
      }
    }

    function toggleSelectOne(id, checked) {
      if (checked) state.selectedIds.add(id);
      else state.selectedIds.delete(id);
      updateBulkDeleteBtn();
    }

    function toggleSelectAll(checked) {
      if (checked) state.companies.forEach((c) => state.selectedIds.add(c.id));
      else state.selectedIds.clear();
      renderCompanyList();
    }

    function updateBulkDeleteBtn() {
      const cnt = state.selectedIds.size;
      const btn = document.getElementById("btn-bulk-delete");
      document.getElementById("sel-cnt").textContent = cnt;
      btn.style.display = cnt > 0 ? "inline-flex" : "none";
    }

    async function bulkDeleteSelected() {
      const ids = Array.from(state.selectedIds);
      if (!ids.length) return;
      if (!confirm("선택한 " + ids.length + "개 기업 정보를 삭제하시겠습니까?")) return;
      const res = await fetch("/api/partner/sales/companies/bulk-delete", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ids })
      });
      const data = await res.json();
      if (data.ok) {
        state.selectedIds.clear();
        _salesCache.clear();
        showToast(data.message);
        loadCompanies({ forceReload: true });
      }
    }

    async function deleteCompanyById(id, name) {
      if (!confirm("[" + name + "] 기업 정보를 데이터베이스에서 삭제하시겠습니까?")) return;
      const res = await fetch("/api/partner/sales/companies/" + encodeURIComponent(id), { method: "DELETE" });
      const data = await res.json();
      if (data.ok) {
        state.selectedIds.delete(id);
        _salesCache.clear();
        showToast(data.message);
        loadCompanies({ forceReload: true });
      }
    }

    async function openCompanyModal(companyId) {
      state.editingId = companyId;
      const backdrop = document.getElementById("sp-modal-backdrop");
      const delBtn = document.getElementById("btn-modal-delete");
      const logsSec = document.getElementById("modal-logs-section");

      if (!companyId) {
        document.getElementById("modal-header-title").textContent = "신규 건축사사무소 · 종합건설사 등록 (Create)";
        document.getElementById("sp-company-form").reset();
        document.getElementById("frm-id").value = "";
        document.getElementById("frm-companyType").value = "설계";
        document.getElementById("frm-mainStructure").value = "철근콘크리트구조";
        document.getElementById("frm-mainPermitType").value = "신축";
        document.getElementById("frm-salesStage").value = "LEAD";
        document.getElementById("frm-priority").value = "NORMAL";
        document.getElementById("frm-assignedRep").value = "박영업 과장";
        document.getElementById("frm-targetProducts").value = "DAvHavE 795, DAvHavE 791";
        document.getElementById("frm-expectedAmount").value = "35000000";
        document.getElementById("frm-lastContactDate").value = new Date().toISOString().slice(0, 10);
        delBtn.style.display = "none";
        logsSec.style.display = "none";
        backdrop.classList.add("open");
        return;
      }

      const res = await fetch("/api/partner/sales/companies/" + encodeURIComponent(companyId));
      const data = await res.json();
      if (!data.ok || !data.company) return;
      const c = data.company;

      document.getElementById("modal-header-title").textContent = maskCompany(c.companyName) + " — 상세 정보 및 영업 관리 (Read / Update)";
      const srcLink = document.getElementById("frm-source-link");
      if (c.website) {
        srcLink.href = c.website.startsWith("http") ? c.website : "https://" + c.website;
        srcLink.style.display = "inline-flex";
      } else {
        srcLink.style.display = "none";
      }
      document.getElementById("frm-id").value = c.id;
      document.getElementById("frm-companyType").value = c.companyType || "설계";
      document.getElementById("frm-companyName").value = c.companyName || "";
      document.getElementById("frm-folioId").value = c.folioId || "";
      document.getElementById("frm-ceoName").value = c.ceoName || "";
      document.getElementById("frm-phone").value = c.phone || "";
      document.getElementById("frm-email").value = c.email || "";
      document.getElementById("frm-website").value = c.website || "";
      document.getElementById("frm-region").value = c.region || "";
      document.getElementById("frm-address").value = c.address || "";
      document.getElementById("frm-rankingBadge").value = c.rankingBadge || "";
      document.getElementById("frm-employeeCount").value = c.employeeCount || 0;
      document.getElementById("frm-careerYears").value = c.careerYears || 0;
      document.getElementById("frm-projectCount").value = c.projectCount || 0;
      document.getElementById("frm-revenue100m").value = c.revenue100m || 0;
      document.getElementById("frm-mainStructure").value = c.mainStructure || "철근콘크리트구조";
      document.getElementById("frm-mainPermitType").value = c.mainPermitType || "신축";
      document.getElementById("frm-specialties").value = c.specialties || "";
      document.getElementById("frm-buildingTypes").value = c.buildingTypes || "";
      document.getElementById("frm-recentProject").value = c.recentProject || "";
      document.getElementById("frm-description").value = c.description || "";
      document.getElementById("frm-salesStage").value = c.salesStage || "LEAD";
      document.getElementById("frm-priority").value = c.priority || "NORMAL";
      document.getElementById("frm-assignedRep").value = c.assignedRep || "박영업 과장";
      document.getElementById("frm-expectedAmount").value = c.expectedAmount || 0;
      document.getElementById("frm-targetProducts").value = c.targetProducts || "";
      document.getElementById("frm-lastContactDate").value = c.lastContactDate || "";
      document.getElementById("frm-nextActionDate").value = c.nextActionDate || "";
      document.getElementById("frm-salesMemo").value = c.salesMemo || "";

      delBtn.style.display = "inline-flex";
      logsSec.style.display = "block";
      renderModalLogs(data.logs || []);
      backdrop.classList.add("open");
    }

    function renderModalLogs(logs) {
      const box = document.getElementById("modal-logs-list");
      if (!logs.length) {
        box.innerHTML = \`<div style="font-size:0.78rem; color:var(--text-muted); padding:0.5rem;">등록된 영업 활동 이력이 없습니다.</div>\`;
        return;
      }
      box.innerHTML = logs
        .map(
          (l) => \`
        <div style="display:flex; align-items:center; justify-content:space-between; background:var(--bg-subtle); border:1px solid var(--border); padding:0.45rem 0.7rem; border-radius:6px; font-size:0.8rem;">
          <div>
            <span style="font-weight:800; color:var(--accent); margin-right:0.4rem;">[\${escHtml(l.actionType)}]</span>
            <span>\${escHtml(l.summary)}</span>
            <span style="font-size:0.72rem; color:var(--text-muted); margin-left:0.5rem;">— \${escHtml(l.actorName)} (\${escHtml(String(l.createdAt).slice(0, 10))})</span>
          </div>
          <button type="button" class="btn btn-sm btn-danger" onclick="deleteLogItem('\${l.id}')">삭제</button>
        </div>\`
        )
        .join("");
    }

    async function addCompanyLog() {
      if (!state.editingId) return;
      const summary = document.getElementById("log-summary").value.trim();
      if (!summary) {
        alert("영업 활동 내용을 입력해 주세요.");
        return;
      }
      const actionType = document.getElementById("log-actionType").value;
      const actorName = document.getElementById("log-actorName").value;
      const res = await fetch("/api/partner/sales/companies/" + encodeURIComponent(state.editingId) + "/logs", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ actionType, actorName, summary })
      });
      const data = await res.json();
      if (data.ok) {
        document.getElementById("log-summary").value = "";
        showToast("영업 활동 이력이 추가되었습니다.");
        openCompanyModal(state.editingId);
      }
    }

    async function deleteLogItem(logId) {
      const res = await fetch("/api/partner/sales/logs/" + encodeURIComponent(logId), { method: "DELETE" });
      const data = await res.json();
      if (data.ok && state.editingId) {
        openCompanyModal(state.editingId);
      }
    }

    function closeCompanyModal() {
      document.getElementById("sp-modal-backdrop").classList.remove("open");
    }

    async function saveCompanyForm(e) {
      e.preventDefault();
      const id = document.getElementById("frm-id").value.trim();
      const payload = {
        companyType: document.getElementById("frm-companyType").value,
        companyName: document.getElementById("frm-companyName").value.trim(),
        folioId: document.getElementById("frm-folioId").value.trim(),
        ceoName: document.getElementById("frm-ceoName").value.trim(),
        phone: document.getElementById("frm-phone").value.trim(),
        email: document.getElementById("frm-email").value.trim(),
        website: document.getElementById("frm-website").value.trim(),
        region: document.getElementById("frm-region").value.trim(),
        address: document.getElementById("frm-address").value.trim(),
        rankingBadge: document.getElementById("frm-rankingBadge").value.trim(),
        employeeCount: Number(document.getElementById("frm-employeeCount").value || 0),
        careerYears: Number(document.getElementById("frm-careerYears").value || 0),
        projectCount: Number(document.getElementById("frm-projectCount").value || 0),
        revenue100m: Number(document.getElementById("frm-revenue100m").value || 0),
        mainStructure: document.getElementById("frm-mainStructure").value,
        mainPermitType: document.getElementById("frm-mainPermitType").value,
        specialties: document.getElementById("frm-specialties").value.trim(),
        buildingTypes: document.getElementById("frm-buildingTypes").value.trim(),
        recentProject: document.getElementById("frm-recentProject").value.trim(),
        description: document.getElementById("frm-description").value.trim(),
        salesStage: document.getElementById("frm-salesStage").value,
        priority: document.getElementById("frm-priority").value,
        assignedRep: document.getElementById("frm-assignedRep").value,
        expectedAmount: Number(document.getElementById("frm-expectedAmount").value || 0),
        targetProducts: document.getElementById("frm-targetProducts").value.trim(),
        lastContactDate: document.getElementById("frm-lastContactDate").value,
        nextActionDate: document.getElementById("frm-nextActionDate").value,
        salesMemo: document.getElementById("frm-salesMemo").value.trim()
      };

      const url = id
        ? "/api/partner/sales/companies/" + encodeURIComponent(id)
        : "/api/partner/sales/companies";
      const method = id ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!data.ok) {
        alert(data.error || "저장 중 오류가 발생했습니다.");
        return;
      }
      _salesCache.clear();
      showToast(data.message || "저장되었습니다.");
      closeCompanyModal();
      loadCompanies({ forceReload: true });
    }

    async function deleteCurrentCompany() {
      if (!state.editingId) return;
      const name = document.getElementById("frm-companyName").value;
      if (!confirm("[" + name + "] 기업 정보를 삭제하시겠습니까?")) return;
      const res = await fetch("/api/partner/sales/companies/" + encodeURIComponent(state.editingId), {
        method: "DELETE"
      });
      const data = await res.json();
      if (data.ok) {
        _salesCache.clear();
        showToast(data.message);
        closeCompanyModal();
        loadCompanies({ forceReload: true });
      }
    }

    async function reseedSalesMaster() {
      if (!confirm("93개 건축사사무소·종합건설사 및 79개 대형 인허가·착공 현장(2,000㎡+) 초기 데이터로 복원/재동기화하시겠습니까?")) return;
      const res = await fetch("/api/partner/sales/reseed", { method: "POST" });
      const data = await res.json();
      if (data.ok) {
        _salesCache.clear();
        showToast(data.message);
        await Promise.all([
          loadCompanies({ forceReload: true, skipMapRender: true }),
          loadPermits({ forceReload: true, skipMapRender: true })
        ]);
        scheduleMapMarkersRender();
      }
    }

    // =====================================================================
    // Nationwide Leaflet Map & 2,000㎡+ Building Permits (공사진행상황) Logic
    // =====================================================================
    let koreaMap = null;
    let mapMarkersLayer = null;
    const markerIndex = new Map();

    const SIDO_CENTERS = {
      서울: [37.5665, 126.9780, 11],
      경기: [37.4138, 127.5183, 9],
      인천: [37.4563, 126.7052, 11],
      부산: [35.1796, 129.0756, 11],
      대구: [35.8714, 128.6014, 11],
      대전: [36.3504, 127.3845, 11],
      울산: [35.5384, 129.3114, 11],
      세종: [36.4800, 127.2890, 11],
      광주: [35.1595, 126.8526, 11],
      강원: [37.8228, 128.1555, 9],
      충북: [36.6357, 127.4912, 9],
      충남: [36.6588, 126.6728, 9],
      전북: [35.8203, 127.1088, 9],
      전남: [34.8161, 126.4629, 9],
      경북: [36.4919, 128.8889, 9],
      경남: [35.4606, 128.2132, 9],
      제주: [33.4890, 126.4983, 10]
    };

    function initKoreaMap() {
      if (typeof window.L === "undefined") return;
      const mapEl = document.getElementById("sp-korea-map");
      if (!mapEl) return;
      if (!mapEl.offsetWidth || !mapEl.offsetHeight) return;

      if (koreaMap) {
        koreaMap.invalidateSize();
        return;
      }
      koreaMap = L.map("sp-korea-map", {
        center: [36.45, 127.75],
        zoom: 7,
        scrollWheelZoom: true
      });
      const osmKrLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
      });
      const esriStreetLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
        attribution: "&copy; Esri",
        maxZoom: 18
      });
      const esriSatLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "&copy; Esri Satellite",
        maxZoom: 18
      });
      osmKrLayer.addTo(koreaMap);
      L.control.layers(
        {
          "일반 한글지도 (OSM)": osmKrLayer,
          "도로 지형도 (Esri)": esriStreetLayer,
          "위성 항공지도 (Esri)": esriSatLayer
        },
        null,
        { position: "topright" }
      ).addTo(koreaMap);
      mapMarkersLayer = L.layerGroup().addTo(koreaMap);

      setTimeout(() => {
        if (koreaMap) koreaMap.invalidateSize();
      }, 150);
    }

    function resetKoreaMapBounds() {
      initKoreaMap();
      if (koreaMap) koreaMap.setView([36.45, 127.75], 7);
    }

    function setMapLayerMode(mode) {
      state.mapLayerMode = mode;
      ["ALL", "PERMITS", "COMPANIES"].forEach((m) => {
        const btn = document.getElementById("map-mode-" + m.toLowerCase());
        if (btn) {
          btn.className = m === mode ? "btn btn-sm btn-primary" : "btn btn-sm";
        }
      });
      renderMapMarkers();
    }

    function switchPortalTab(tab) {
      state.activePortalTab = tab;
      ["all", "permits", "companies", "flatglass"].forEach((k) => {
        const b = document.getElementById("nav-tab-" + k);
        if (b) b.classList.toggle("active", k.toUpperCase() === tab);
      });
      const secPermits = document.getElementById("sec-permits-2000");
      const secCompanies = document.getElementById("sec-companies-wrapper");
      const cmpTypeSel = document.getElementById("flt-companyType");
      if (tab === "PERMITS") {
        secPermits.style.display = "block";
        secCompanies.style.display = "none";
        setMapLayerMode("PERMITS");
      } else if (tab === "COMPANIES") {
        secPermits.style.display = "none";
        secCompanies.style.display = "flex";
        if (cmpTypeSel && cmpTypeSel.value === "유리창호전체") {
          cmpTypeSel.value = "";
          loadCompanies();
        }
        setMapLayerMode("COMPANIES");
      } else if (tab === "FLATGLASS") {
        secPermits.style.display = "none";
        secCompanies.style.display = "flex";
        if (cmpTypeSel) {
          cmpTypeSel.value = "유리창호전체";
          loadCompanies();
        }
        setMapLayerMode("COMPANIES");
      } else {
        secPermits.style.display = "block";
        secCompanies.style.display = "flex";
        if (cmpTypeSel && cmpTypeSel.value === "유리창호전체") {
          cmpTypeSel.value = "";
          loadCompanies();
        }
        setMapLayerMode("ALL");
      }
      if (koreaMap) setTimeout(() => koreaMap.invalidateSize(), 100);
    }

    function quickFilterCompanyType(typeVal) {
      const sel = document.getElementById("flt-companyType");
      if (sel) sel.value = typeVal;
      loadCompanies();
    }

    function filterByConstructionStatus(status) {
      const pSel = document.getElementById("pflt-constructionStatus");
      if (pSel) pSel.value = status;
      const cSel = document.getElementById("flt-constructionStatus");
      if (cSel) cSel.value = status === "외장적기" ? "착공" : status;
      loadPermits();
      loadCompanies();
    }

    function selectRegionOnMap(sido) {
      const pSido = document.getElementById("pflt-sido");
      if (pSido) pSido.value = sido;
      const cReg = document.getElementById("flt-region");
      if (cReg) cReg.value = sido;
      initKoreaMap();
      if (koreaMap) {
        if (sido && SIDO_CENTERS[sido]) {
          const [lat, lng, z] = SIDO_CENTERS[sido];
          koreaMap.flyTo([lat, lng], z, { duration: 0.7 });
        } else {
          koreaMap.flyTo([36.45, 127.75], 7, { duration: 0.7 });
        }
      }
      loadPermits();
      loadCompanies();
    }

    function focusMapPoint(lat, lng, title, id, kind) {
      initKoreaMap();
      const mapSec = document.getElementById("sec-nationwide-map");
      if (mapSec) mapSec.scrollIntoView({ behavior: "smooth", block: "center" });
      if (koreaMap && lat && lng) {
        koreaMap.flyTo([lat, lng], 14, { duration: 0.8 });
        setTimeout(() => {
          const m = markerIndex.get(kind + ":" + id);
          if (m) m.openPopup();
        }, 650);
      }
    }

    function renderMapMarkers() {
      initKoreaMap();
      if (!koreaMap || !mapMarkersLayer) return;
      mapMarkersLayer.clearLayers();
      markerIndex.clear();

      let count = 0;
      const showPermits = state.mapLayerMode === "ALL" || state.mapLayerMode === "PERMITS";
      const showCompanies = state.mapLayerMode === "ALL" || state.mapLayerMode === "COMPANIES";

      if (showPermits) {
        for (const p of state.permits) {
          if (!p.lat || !p.lng) continue;
          const isHot = (p.constructionPhase || "").includes("영업적기");
          const color = isHot
            ? "#DC2626"
            : p.constructionStatus === "착공"
            ? "#D97706"
            : p.constructionStatus === "허가"
            ? "#0284C7"
            : "#059669";
          const marker = L.circleMarker([p.lat, p.lng], {
            radius: p.totalFloorArea >= 30000 ? 10 : p.totalFloorArea >= 10000 ? 8 : 6.5,
            fillColor: color,
            color: "#FFFFFF",
            weight: 2,
            opacity: 1,
            fillOpacity: 0.9
          });
          const popupHtml = \`
            <div style="min-width:240px; font-family:Pretendard,sans-serif; line-height:1.45;">
              <div style="font-size:0.72rem; font-weight:800; color:\${color};">
                [2,000㎡+ 인허가현장] 공사진행상황: \${escHtml(p.constructionStatus)} (\${p.progressRate}%)
              </div>
              <div style="font-size:0.92rem; font-weight:800; color:#0F172A; margin-top:0.15rem;">\${escHtml(p.projectName)}</div>
              <div style="font-size:0.75rem; color:#475569;">\${escHtml(p.address)}</div>
              <div style="font-size:0.75rem; margin-top:0.35rem; background:#F8FAFC; padding:0.35rem 0.5rem; border-radius:6px; border:1px solid #E2E8F0;">
                <div>연면적: <strong>\${escHtml(p.totalFloorAreaText)}</strong> (\${escHtml(p.floorsText)}) · \${escHtml(p.buildingUse)}</div>
                <div>공정단계: <strong>\${escHtml(p.constructionPhase)}</strong></div>
                <div style="margin-top:0.2rem; display:flex; flex-direction:column; gap:0.18rem;">
                  <div>설계: <span class="partner-link" onclick="openPartnerDetailModal('ARCHITECT', '\${escHtml(p.architectName)}', '\${p.id}')">\${escHtml(maskCompany(p.architectName))} <i class="bi bi-info-circle"></i></span></div>
                  <div>시공: <span class="partner-link" onclick="openPartnerDetailModal('BUILDER', '\${escHtml(p.builderName)}', '\${p.id}')">\${escHtml(maskCompany(p.builderName))} <i class="bi bi-info-circle"></i></span></div>
                  <div>감리: <span class="partner-link" onclick="openPartnerDetailModal('SUPERVISOR', '\${escHtml(p.supervisorName)}', '\${p.id}')">\${escHtml(maskCompany(p.supervisorName))} <i class="bi bi-info-circle"></i></span></div>
                  <div>시행: <span class="partner-link" onclick="openPartnerDetailModal('DEVELOPER', '\${escHtml(p.developerType)}', '\${p.id}')">\${escHtml(maskCompany(p.developerType))} <i class="bi bi-info-circle"></i></span></div>
                </div>
                <div style="color:#0284C7; font-weight:700; margin-top:0.2rem;">추천: \${escHtml(p.targetProducts)}</div>
              </div>
              <div style="margin-top:0.45rem; text-align:right;">
                <button type="button" onclick="openPermitModal('\${p.id}')" style="background:#0F2942; color:#fff; border:none; border-radius:5px; padding:0.25rem 0.6rem; font-size:0.74rem; font-weight:700; cursor:pointer;">
                  현장 상세/수정 (CRUD)
                </button>
              </div>
            </div>\`;
          marker.bindPopup(popupHtml);
          marker.addTo(mapMarkersLayer);
          markerIndex.set("PERMIT:" + p.id, marker);
          count++;
        }
      }

      if (showCompanies) {
        for (const c of state.companies) {
          if (!c.lat || !c.lng) continue;
          const marker = L.circleMarker([c.lat, c.lng], {
            radius: 5.5,
            fillColor: c.companyType === "시공" ? "#7C3AED" : "#0F2942",
            color: "#38BDF8",
            weight: 1.5,
            opacity: 0.95,
            fillOpacity: 0.82
          });
          const popupHtml = \`
            <div style="min-width:220px; font-family:Pretendard,sans-serif; line-height:1.45;">
              <div style="font-size:0.72rem; font-weight:800; color:#0284C7;">
                [\${escHtml(c.companyType)} 기업] 공사진행상황: \${escHtml(c.constructionStatus || "착공")} (\${c.progressRate || 55}%)
              </div>
              <div style="font-size:0.9rem; font-weight:800; color:#0F172A;">\${escHtml(c.companyName)}</div>
              <div style="font-size:0.75rem; color:#475569;">대표: \${escHtml(c.ceoName)} · \${escHtml(c.phone)}</div>
              <div style="font-size:0.74rem; color:#64748B;">\${escHtml(c.address)}</div>
              <div style="margin-top:0.4rem; text-align:right;">
                <button type="button" onclick="openCompanyModal('\${c.id}')" style="background:#0284C7; color:#fff; border:none; border-radius:5px; padding:0.25rem 0.6rem; font-size:0.74rem; font-weight:700; cursor:pointer;">
                  기업 상세/수정
                </button>
              </div>
            </div>\`;
          marker.bindPopup(popupHtml);
          marker.addTo(mapMarkersLayer);
          markerIndex.set("COMPANY:" + c.id, marker);
          count++;
        }
      }

      const cntEl = document.getElementById("map-marker-count");
      if (cntEl) cntEl.textContent = count.toLocaleString();
    }

    async function loadPermits(options = {}) {
      const params = new URLSearchParams();
      const pFields = [
        ["q", "pflt-q"],
        ["sido", "pflt-sido"],
        ["constructionStatus", "pflt-constructionStatus"],
        ["buildingUse", "pflt-buildingUse"],
        ["structureType", "pflt-structureType"],
        ["permitType", "pflt-permitType"],
        ["minFloorArea", "pflt-minFloorArea"],
        ["sortBy", "pflt-sortBy"]
      ];
      for (const [k, id] of pFields) {
        const val = document.getElementById(id)?.value?.trim();
        if (val) params.set(k, val);
      }

      const pCacheKey = "prm:" + params.toString();
      const cached = _salesCache.get(pCacheKey);
      const now = Date.now();
      if (cached && !options.forceReload && (now - cached.time < 30000)) {
        applyPermitsData(cached.data, options.skipMapRender);
        return;
      }

      try {
        const res = await fetch("/api/partner/sales/permits?" + params.toString());
        const data = await res.json().catch(() => ({}));
        if (res.status === 401 && (data.requireLogin || !data.ok)) {
          onSalesAuthRequired();
          return;
        }
        if (!data.ok) return;

        _salesCache.set(pCacheKey, { time: Date.now(), data });
        applyPermitsData(data, options.skipMapRender);
      } catch (err) {
        console.error("loadPermits error:", err);
      }
    }

    function applyPermitsData(data, skipMapRender = false) {
      state.permits = data.permits || [];
      state.permitKpi = data.kpi || null;
      state.permitPage = 1;
      renderPermitKpiAndMapPanels();
      renderPermitsList();
      if (!skipMapRender) {
        scheduleMapMarkersRender();
      }
    }

    function renderPermitKpiAndMapPanels() {
      const pk = state.permitKpi;
      if (!pk) return;
      const sc = pk.statusCounts || {};
      const prmCntEl = document.getElementById("tab-prm-cnt");
      if (prmCntEl) prmCntEl.textContent = pk.totalCount;
      const kpiProjEl = document.getElementById("kpi-total-projects");
      if (kpiProjEl) kpiProjEl.textContent = pk.totalCount + "개 대형현장 (2,000㎡+)";
      const kpiSubEl = document.getElementById("kpi-permit-status-sub");
      if (kpiSubEl) {
        kpiSubEl.textContent = \`공사진행상황: 허가 \${sc.허가 || 0}건 · 착공 \${sc.착공 || 0}건(외장적기 \${sc.외장적기 || 0}) · 사용승인 \${sc.사용승인 || 0}건\`;
      }

      const setCnt = (id, v) => {
        const el = document.getElementById(id);
        if (el) el.textContent = v || 0;
      };
      setCnt("cs-cnt-hot", sc.외장적기 || 0);
      setCnt("cs-cnt-start", sc.착공 || 0);
      setCnt("cs-cnt-permit", sc.허가 || 0);
      setCnt("cs-cnt-done", sc.사용승인 || 0);

      const areaSumEl = document.getElementById("prm-total-area-sum");
      if (areaSumEl) areaSumEl.textContent = (pk.totalFloorAreaSum || 0).toLocaleString() + "㎡";
      const costSumEl = document.getElementById("prm-total-cost-sum");
      if (costSumEl) costSumEl.textContent = (pk.totalEstimatedCost100m || 0).toLocaleString() + "억원";

      const curSido = document.getElementById("pflt-sido")?.value || "";
      const regGrid = document.getElementById("sp-region-cluster-grid");
      if (regGrid && pk.regionBreakdown) {
        regGrid.innerHTML = pk.regionBreakdown
          .slice(0, 12)
          .map(
            (r) => \`
          <button type="button" class="sp-region-btn \${curSido === r.sido ? 'active' : ''}" onclick="selectRegionOnMap('\${escHtml(r.sido)}')">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:0.8rem; color:var(--primary);">\${escHtml(r.sido)}</strong>
              <span style="font-size:0.74rem; font-weight:800; color:var(--accent);">\${r.count}건</span>
            </div>
            <div style="font-size:0.69rem; color:var(--text-muted); margin-top:0.1rem;">\${Math.round(r.totalArea).toLocaleString()}㎡</div>
          </button>\`
          )
          .join("");
      }

      const topList = document.getElementById("sp-top-permits-list");
      if (topList && pk.topScaleProjects) {
        topList.innerHTML = pk.topScaleProjects
          .map(
            (p, idx) => \`
          <div style="display:flex; align-items:center; justify-content:space-between; padding:0.4rem 0.55rem; background:#fff; border:1px solid var(--border); border-radius:7px; cursor:pointer; font-size:0.78rem;" onclick="focusMapPoint(\${p.lat}, \${p.lng}, '\${escHtml(p.projectName)}', '\${p.id}', 'PERMIT')">
            <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:230px;">
              <span class="sp-rank-num">\${idx + 1}</span>
              <strong>\${escHtml(p.projectName)}</strong>
              <span style="font-size:0.71rem; color:var(--text-muted);">(\${escHtml(p.sido)} \${escHtml(p.sigungu)})</span>
            </div>
            <div style="display:flex; align-items:center; gap:0.35rem; white-space:nowrap;">
              <span class="cs-badge cs-\${p.constructionStatus}">\${escHtml(p.constructionStatus)}</span>
              <strong style="color:var(--primary);">\${escHtml(p.totalFloorAreaText)}</strong>
            </div>
          </div>\`
          )
          .join("");
      }
    }

    function renderPermitsList() {
      const total = state.permits.length;
      const cntEl = document.getElementById("prm-filtered-count");
      if (cntEl) cntEl.textContent = total.toLocaleString();
      const tbody = document.getElementById("sp-permits-tbody");
      if (!tbody) return;

      const pageSize = state.permitPageSize;
      const totalPages = pageSize === Infinity ? 1 : Math.ceil(total / pageSize) || 1;
      if (state.permitPage > totalPages) state.permitPage = totalPages;
      if (state.permitPage < 1) state.permitPage = 1;

      const startIdx = pageSize === Infinity ? 0 : (state.permitPage - 1) * pageSize;
      const endIdx = pageSize === Infinity ? total : Math.min(startIdx + pageSize, total);
      const paged = state.permits.slice(startIdx, endIdx);

      if (!total) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align:center; padding:2.5rem; color:var(--text-muted);">조건에 맞는 연면적 2,000㎡ 이상 대형 인허가 현장이 없습니다.</td></tr>';
        renderPermitPagination(total, totalPages, startIdx, endIdx);
        return;
      }

      tbody.innerHTML = paged
        .map((p) => {
          const isHot = (p.constructionPhase || "").includes("영업적기");
          const barColor = isHot
            ? "#DC2626"
            : p.constructionStatus === "착공"
            ? "#D97706"
            : p.constructionStatus === "허가"
            ? "#0284C7"
            : "#059669";
          return \`
          <tr>
            <td>
              <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:0.4rem;">
                <div>
                  <span style="font-size:0.7rem; font-weight:800; background:#E0F2FE; color:#0369A1; padding:0.1rem 0.38rem; border-radius:4px; margin-right:0.25rem;">\${escHtml(p.sido)}</span>
                  <strong class="cmp-title" onclick="openPermitModal('\${p.id}')">\${escHtml(p.projectName)}</strong>
                  <div style="font-size:0.74rem; color:var(--text-muted); margin-top:0.18rem;">\${escHtml(p.address)}</div>
                </div>
                <button type="button" class="btn btn-sm" style="padding:0.2rem 0.45rem; font-size:0.71rem; white-space:nowrap;" onclick="focusMapPoint(\${p.lat}, \${p.lng}, '\${escHtml(p.projectName)}', '\${p.id}', 'PERMIT')">
                  <i class="bi bi-geo-alt-fill" style="color:#DC2626;"></i> 지도위치
                </button>
              </div>
            </td>
            <td>
              <div style="display:flex; align-items:center; gap:0.35rem;">
                <select class="sp-select" style="padding:0.2rem 0.45rem; font-size:0.76rem; font-weight:800; border-color:\${barColor}; color:\${barColor};" onchange="quickUpdatePermitStatus('\${p.id}', this.value)">
                  <option value="허가" \${p.constructionStatus === "허가" ? "selected" : ""}>🔵 허가 (착공준비)</option>
                  <option value="착공" \${p.constructionStatus === "착공" ? "selected" : ""}>🟠 착공 (공사중)</option>
                  <option value="사용승인" \${p.constructionStatus === "사용승인" ? "selected" : ""}>🟢 사용승인 (준공)</option>
                </select>
                <span style="font-size:0.75rem; font-weight:800; color:\${barColor};">\${p.progressRate}%</span>
              </div>
              <div style="font-size:0.72rem; color:var(--text-sub); font-weight:700; margin-top:0.22rem;">\${escHtml(p.constructionPhase)}</div>
              <div class="cs-progress-bar">
                <div class="cs-progress-fill" style="width:\${p.progressRate}%; background:\${barColor};"></div>
              </div>
            </td>
            <td>
              <div style="font-weight:800; color:var(--primary);">\${escHtml(p.buildingUse)}</div>
              <div style="font-size:0.73rem; color:var(--text-sub);">\${escHtml(p.structureType)}</div>
              <span style="font-size:0.7rem; background:var(--bg-subtle); border:1px solid var(--border); padding:0.08rem 0.35rem; border-radius:4px;">\${escHtml(p.permitType)}</span>
            </td>
            <td>
              <div style="font-size:0.92rem; font-weight:900; color:#0F2942;">\${escHtml(p.totalFloorAreaText)}</div>
              <div style="font-size:0.74rem; color:var(--text-muted);">\${escHtml(p.floorsText)}</div>
            </td>
            <td>
              <div style="font-weight:800; color:#0369A1;">공사비: \${escHtml(p.estimatedCostText)}</div>
              <div style="font-size:0.72rem; color:var(--text-muted);">공시지가: \${escHtml(p.officialLandPriceText)}</div>
              \${p.estimatedLandValueText && p.estimatedLandValueText !== "-" ? \`<div style="font-size:0.71rem; color:var(--text-muted);">토지추정: \${escHtml(p.estimatedLandValueText)}</div>\` : ""}
            </td>
            <td style="font-size:0.75rem; line-height:1.65;">
              <div>
                <span class="partner-role-tag prt-arch">설계</span>
                <span class="partner-link" title="클릭하여 설계사 상세정보 및 참여현장 보기" onclick="openPartnerDetailModal('ARCHITECT', '\${escHtml(p.architectName)}', '\${p.id}')">
                  \${escHtml(maskCompany(p.architectName))} <i class="bi bi-info-circle" style="color:var(--accent);"></i>
                </span>
              </div>
              <div style="margin-top:0.18rem;">
                <span class="partner-role-tag prt-build">시공</span>
                <span class="partner-link" title="클릭하여 시공사 상세정보 및 참여현장 보기" onclick="openPartnerDetailModal('BUILDER', '\${escHtml(p.builderName)}', '\${p.id}')">
                  \${escHtml(maskCompany(p.builderName))} <i class="bi bi-info-circle" style="color:#6D28D9;"></i>
                </span>
              </div>
              <div style="margin-top:0.18rem; display:flex; align-items:center; gap:0.25rem; flex-wrap:wrap;">
                <span class="partner-role-tag prt-sup">감리</span>
                <span class="partner-link" title="클릭하여 감리사 상세정보 및 참여현장 보기" onclick="openPartnerDetailModal('SUPERVISOR', '\${escHtml(p.supervisorName)}', '\${p.id}')">
                  \${escHtml(maskCompany(p.supervisorName))} <i class="bi bi-info-circle" style="color:#B45309;"></i>
                </span>
                <span class="partner-role-tag prt-dev" style="margin-left:0.15rem;">시행</span>
                <span class="partner-link" title="클릭하여 시행/발주처 상세정보 및 참여현장 보기" onclick="openPartnerDetailModal('DEVELOPER', '\${escHtml(p.developerType)}', '\${p.id}')">
                  \${escHtml(maskCompany(p.developerType))} <i class="bi bi-info-circle" style="color:#15803D;"></i>
                </span>
              </div>
            </td>
            <td style="font-size:0.74rem; line-height:1.45; white-space:nowrap;">
              <div>허가: <strong>\${escHtml(p.permitDate || "-")}</strong></div>
              <div>착공: <strong style="color:#B45309;">\${escHtml(p.startDate || "-")}</strong></div>
              <div>승인: <strong style="color:#047857;">\${escHtml(p.approvalDate || "-")}</strong></div>
            </td>
            <td>
              <div style="font-size:0.74rem; font-weight:800; color:var(--primary);">\${escHtml(p.targetProducts)}</div>
              <div style="font-size:0.73rem; color:var(--accent); font-weight:700; margin-top:0.15rem;">예상: \${(p.expectedAmount || 0).toLocaleString()}원</div>
              <div style="font-size:0.71rem; color:var(--text-muted);">담당: \${escHtml(maskName(p.assignedRep))}</div>
            </td>
            <td style="text-align:right; white-space:nowrap;">
              <button type="button" class="btn btn-sm" onclick="openPermitModal('\${p.id}')">
                <i class="bi bi-pencil-square"></i> 상세/수정
              </button>
              <button type="button" class="btn btn-sm btn-danger" onclick="deletePermitById('\${p.id}', '\${escHtml(p.projectName)}')">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>\`;
        })
        .join("");

      renderPermitPagination(total, totalPages, startIdx, endIdx);
    }

    function renderPermitPagination(total, totalPages, startIdx, endIdx) {
      const container = document.getElementById("sp-permits-pagination");
      if (!container) return;
      if (total <= 0) {
        container.innerHTML = '<span style="font-size:0.75rem; color:var(--text-muted);">0개 현장 표시됨</span>';
        return;
      }
      const curPage = state.permitPage;
      const curSize = state.permitPageSize;

      let pageBtnsHtml = "";
      if (totalPages > 1) {
        pageBtnsHtml += '<button type="button" class="sp-page-btn" onclick="changePermitPage(' + (curPage - 1) + ')" ' + (curPage <= 1 ? "disabled" : "") + '><i class="bi bi-chevron-left"></i> 이전</button>';
        const maxShow = 7;
        let startP = Math.max(1, curPage - Math.floor(maxShow / 2));
        let endP = Math.min(totalPages, startP + maxShow - 1);
        if (endP - startP + 1 < maxShow) {
          startP = Math.max(1, endP - maxShow + 1);
        }
        for (let p = startP; p <= endP; p++) {
          pageBtnsHtml += '<button type="button" class="sp-page-btn ' + (p === curPage ? "active" : "") + '" onclick="changePermitPage(' + p + ')">' + p + '</button>';
        }
        pageBtnsHtml += '<button type="button" class="sp-page-btn" onclick="changePermitPage(' + (curPage + 1) + ')" ' + (curPage >= totalPages ? "disabled" : "") + '>다음 <i class="bi bi-chevron-right"></i></button>';
      }

      container.innerHTML =
        '<div style="display:flex; align-items:center; gap:0.6rem;">' +
          '<span>총 <strong>' + total.toLocaleString() + '</strong>개 대형현장 중 <strong>' + (startIdx + 1) + '~' + endIdx + '</strong>개 표시</span>' +
          '<select class="sp-select" style="padding:0.2rem 0.45rem; font-size:0.75rem;" onchange="setPermitPageSize(this.value)">' +
            '<option value="25" ' + (curSize === 25 ? "selected" : "") + '>25개씩 보기</option>' +
            '<option value="50" ' + (curSize === 50 ? "selected" : "") + '>50개씩 보기</option>' +
            '<option value="all" ' + (curSize === Infinity ? "selected" : "") + '>전체 ' + total + '개 한번에 보기</option>' +
          '</select>' +
        '</div>' +
        '<div class="sp-page-nav">' + pageBtnsHtml + '</div>';
    }

    function changePermitPage(newPage) {
      state.permitPage = newPage;
      renderPermitsList();
      const el = document.getElementById("sec-permits-2000");
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < 0) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }

    function setPermitPageSize(val) {
      state.permitPageSize = val === "all" ? Infinity : parseInt(val, 10) || 25;
      state.permitPage = 1;
      renderPermitsList();
    }

    function resetPermitFilters() {
      ["pflt-q", "pflt-sido", "pflt-constructionStatus", "pflt-buildingUse", "pflt-structureType", "pflt-permitType"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
      });
      document.getElementById("pflt-minFloorArea").value = "2000";
      document.getElementById("pflt-sortBy").value = "area_desc";
      loadPermits();
    }

    async function quickUpdatePermitStatus(id, newStatus) {
      const res = await fetch("/api/partner/sales/permits/" + encodeURIComponent(id), {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ constructionStatus: newStatus })
      });
      const data = await res.json();
      if (data.ok) {
        _salesCache.clear();
        showToast("공사진행상황이 [" + newStatus + "] 상태로 변경되었습니다.");
        loadPermits({ forceReload: true });
      }
    }

    async function openPermitModal(permitId) {
      state.editingPermitId = permitId;
      const modal = document.getElementById("sp-permit-modal");
      const delBtn = document.getElementById("btn-prm-delete");

      if (!permitId) {
        document.getElementById("prm-modal-title").textContent = "신규 연면적 2,000㎡ 이상 대형 인허가·착공 현장 등록 (Create)";
        document.getElementById("sp-permit-form").reset();
        document.getElementById("pfrm-id").value = "";
        document.getElementById("pfrm-constructionStatus").value = "착공";
        document.getElementById("pfrm-progressRate").value = "75";
        document.getElementById("pfrm-constructionPhase").value = "착공 · 외장/커튼월/실란트 시공중 (영업적기)";
        document.getElementById("pfrm-sido").value = "경기";
        document.getElementById("pfrm-lat").value = "37.2636";
        document.getElementById("pfrm-lng").value = "127.0286";
        document.getElementById("pfrm-buildingUse").value = "업무시설";
        document.getElementById("pfrm-structureType").value = "철근콘크리트구조";
        document.getElementById("pfrm-permitType").value = "신축";
        document.getElementById("pfrm-totalFloorArea").value = "4500";
        document.getElementById("pfrm-floorsText").value = "지하2층 / 8층";
        document.getElementById("pfrm-estimatedCost100m").value = "98";
        document.getElementById("pfrm-salesStage").value = "SPEC_IN";
        document.getElementById("pfrm-assignedRep").value = "박영업 과장";
        document.getElementById("pfrm-expectedAmount").value = "42000000";
        document.getElementById("pfrm-targetProducts").value = "DAvHavE 795(구조용), DAvHavE 791(웨더실)";
        delBtn.style.display = "none";
        modal.classList.add("open");
        return;
      }

      const res = await fetch("/api/partner/sales/permits/" + encodeURIComponent(permitId));
      const data = await res.json();
      if (!data.ok || !data.permit) return;
      const p = data.permit;

      document.getElementById("prm-modal-title").textContent = p.projectName + " — 현장 상세 및 공사진행상황 관리";
      document.getElementById("pfrm-id").value = p.id;
      document.getElementById("pfrm-projectName").value = p.projectName || "";
      document.getElementById("pfrm-constructionStatus").value = p.constructionStatus || "착공";
      document.getElementById("pfrm-progressRate").value = p.progressRate ?? 55;
      document.getElementById("pfrm-constructionPhase").value = p.constructionPhase || "";
      document.getElementById("pfrm-sido").value = p.sido || "경기";
      document.getElementById("pfrm-sigungu").value = p.sigungu || "";
      document.getElementById("pfrm-address").value = p.address || "";
      document.getElementById("pfrm-lat").value = p.lat || 37.5172;
      document.getElementById("pfrm-lng").value = p.lng || 127.0473;
      document.getElementById("pfrm-buildingUse").value = p.buildingUse || "";
      document.getElementById("pfrm-structureType").value = p.structureType || "";
      document.getElementById("pfrm-permitType").value = p.permitType || "신축";
      document.getElementById("pfrm-totalFloorArea").value = p.totalFloorArea || 2000;
      document.getElementById("pfrm-floorsText").value = p.floorsText || "";
      document.getElementById("pfrm-estimatedCost100m").value = p.estimatedCost100m || 0;
      document.getElementById("pfrm-architectName").value = p.architectName || "";
      document.getElementById("pfrm-builderName").value = p.builderName || "";
      document.getElementById("pfrm-supervisorName").value = p.supervisorName || "";
      document.getElementById("pfrm-developerType").value = p.developerType || "";
      document.getElementById("pfrm-permitDate").value = p.permitDate || "";
      document.getElementById("pfrm-startDate").value = p.startDate || "";
      document.getElementById("pfrm-approvalDate").value = p.approvalDate || "";
      document.getElementById("pfrm-salesStage").value = p.salesStage || "SPEC_IN";
      document.getElementById("pfrm-assignedRep").value = p.assignedRep || "박영업 과장";
      document.getElementById("pfrm-expectedAmount").value = p.expectedAmount || 0;
      document.getElementById("pfrm-targetProducts").value = p.targetProducts || "";
      document.getElementById("pfrm-salesMemo").value = p.salesMemo || "";

      delBtn.style.display = "inline-flex";
      modal.classList.add("open");
    }

    function closePermitModal() {
      document.getElementById("sp-permit-modal").classList.remove("open");
    }

    async function savePermitForm(e) {
      e.preventDefault();
      const id = document.getElementById("pfrm-id").value.trim();
      const payload = {
        projectName: document.getElementById("pfrm-projectName").value.trim(),
        constructionStatus: document.getElementById("pfrm-constructionStatus").value,
        progressRate: Number(document.getElementById("pfrm-progressRate").value || 55),
        constructionPhase: document.getElementById("pfrm-constructionPhase").value.trim(),
        sido: document.getElementById("pfrm-sido").value,
        sigungu: document.getElementById("pfrm-sigungu").value.trim(),
        address: document.getElementById("pfrm-address").value.trim(),
        lat: Number(document.getElementById("pfrm-lat").value || 37.5172),
        lng: Number(document.getElementById("pfrm-lng").value || 127.0473),
        buildingUse: document.getElementById("pfrm-buildingUse").value.trim(),
        structureType: document.getElementById("pfrm-structureType").value.trim(),
        permitType: document.getElementById("pfrm-permitType").value,
        totalFloorArea: Math.max(2000, Number(document.getElementById("pfrm-totalFloorArea").value || 2000)),
        floorsText: document.getElementById("pfrm-floorsText").value.trim(),
        estimatedCost100m: Number(document.getElementById("pfrm-estimatedCost100m").value || 0),
        architectName: document.getElementById("pfrm-architectName").value.trim(),
        builderName: document.getElementById("pfrm-builderName").value.trim(),
        supervisorName: document.getElementById("pfrm-supervisorName").value.trim(),
        developerType: document.getElementById("pfrm-developerType").value.trim(),
        permitDate: document.getElementById("pfrm-permitDate").value.trim(),
        startDate: document.getElementById("pfrm-startDate").value.trim(),
        approvalDate: document.getElementById("pfrm-approvalDate").value.trim(),
        salesStage: document.getElementById("pfrm-salesStage").value,
        assignedRep: document.getElementById("pfrm-assignedRep").value.trim(),
        expectedAmount: Number(document.getElementById("pfrm-expectedAmount").value || 0),
        targetProducts: document.getElementById("pfrm-targetProducts").value.trim(),
        salesMemo: document.getElementById("pfrm-salesMemo").value.trim()
      };

      const url = id ? "/api/partner/sales/permits/" + encodeURIComponent(id) : "/api/partner/sales/permits";
      const method = id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!data.ok) {
        alert(data.error || "현장 저장 중 오류가 발생했습니다.");
        return;
      }
      _salesCache.clear();
      showToast(data.message || "현장 정보가 저장되었습니다.");
      closePermitModal();
      loadPermits({ forceReload: true });
    }

    async function deletePermitById(id, name) {
      if (!confirm("[" + name + "] 인허가 현장 정보를 삭제하시겠습니까?")) return;
      const res = await fetch("/api/partner/sales/permits/" + encodeURIComponent(id), { method: "DELETE" });
      const data = await res.json();
      if (data.ok) {
        _salesCache.clear();
        showToast(data.message);
        loadPermits({ forceReload: true });
      }
    }

    async function deleteCurrentPermit() {
      if (!state.editingPermitId) return;
      const name = document.getElementById("pfrm-projectName").value;
      if (!confirm("[" + name + "] 인허가 현장 정보를 삭제하시겠습니까?")) return;
      const res = await fetch("/api/partner/sales/permits/" + encodeURIComponent(state.editingPermitId), { method: "DELETE" });
      const data = await res.json();
      if (data.ok) {
        _salesCache.clear();
        showToast(data.message);
        closePermitModal();
        loadPermits({ forceReload: true });
      }
    }

    function escAttr(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function normalizePartnerKey(str) {
      return String(str || "")
        .replace(/\\(주\\)|주식회사|\\(유\\)|유한회사|건축사사무소|종합건축사사무소|엔지니어링|건설|이앤씨|E&C|\\s+/g, "")
        .toLowerCase();
    }

    function hashStringNum(str) {
      let h = 2166136261;
      const s = String(str || "kct");
      for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return Math.abs(h);
    }

    function mapRoleCodeToKor(roleInput) {
      const r = String(roleInput || "").toUpperCase();
      if (r === "ARCHITECT" || r === "설계") return "설계";
      if (r === "BUILDER" || r === "시공") return "시공";
      if (r === "SUPERVISOR" || r === "감리") return "감리";
      if (r === "DEVELOPER" || r === "시행") return "시행";
      if (r.includes("유리") || r.includes("창호") || r === "GLASS" || r === "WINDOW") return "유리·창호";
      return "설계";
    }

    function openPartnerDetailModal(roleInput, partnerName, permitId) {
      const role = mapRoleCodeToKor(roleInput);
      const cleanName = String(partnerName || "").trim();
      if (!cleanName || cleanName === "-" || cleanName === "미정" || cleanName === "시공사 미정" || cleanName === "감리자 미정") {
        showToast("해당 역할(" + role + ")의 업체가 아직 지정되지 않았습니다.");
        return;
      }

      const normTarget = normalizePartnerKey(cleanName);
      const matchedCompany = (state.companies || []).find((c) => {
        const cName = c?.companyName || c?.name || "";
        if (!cName) return false;
        if (cName === cleanName || cName.includes(cleanName) || cleanName.includes(cName)) return true;
        const nc = normalizePartnerKey(cName);
        return nc.length >= 2 && normTarget.length >= 2 && (nc === normTarget || nc.includes(normTarget) || normTarget.includes(nc));
      });

      const currentPermit = (state.permits || []).find((p) => p.id === permitId) || null;

      // Find all permits where this partner participates in any role (or regional target permits for 유리·창호 member companies)
      let relatedPermits = (state.permits || []).filter((p) => {
        const fields = [p.architectName, p.builderName, p.supervisorName, p.developerType];
        return fields.some((f) => {
          if (!f) return false;
          if (f === cleanName || f.includes(cleanName) || cleanName.includes(f)) return true;
          const nf = normalizePartnerKey(f);
          return nf.length >= 2 && normTarget.length >= 2 && (nf === normTarget);
        });
      });

      if (relatedPermits.length === 0 && matchedCompany && ["유리", "창호", "유리·창호"].includes(matchedCompany.companyType)) {
        const cmpSido = String(matchedCompany.region || "").split(/\\s+/)[0] || "경기";
        relatedPermits = (state.permits || []).filter((p) => p.sido === cmpSido).slice(0, 6);
      }

      const totalArea = relatedPermits.reduce((acc, p) => acc + Number(p.totalFloorArea || 0), 0);
      const totalCost = relatedPermits.reduce((acc, p) => acc + Number(p.estimatedCost100m || 0), 0);
      const totalExpectedAmt = relatedPermits.reduce((acc, p) => acc + Number(p.expectedAmount || 0), 0);

      // Synthesize deterministic profile if not in 93 Master DB
      const h = hashStringNum(cleanName);
      const ceoNames = ["김도현", "박성진", "이재훈", "정우성", "최민호", "강현우", "조성민", "윤태영", "장준혁", "임승현", "한지훈", "오세훈", "서동현", "신재민"];
      const creditGrades = ["AA0", "A+", "A0", "BBB+", "A-"];
      const roleCatMap = { "설계": "설계", "시공": "시공", "감리": "설계", "시행": "시공" };
      const primarySido = matchedCompany?.region || currentPermit?.sido || relatedPermits[0]?.sido || "서울";
      const primarySigungu = currentPermit?.sigungu || relatedPermits[0]?.sigungu || "강남구";

      const profile = matchedCompany ? {
        inMasterDb: true,
        id: matchedCompany.id,
        name: matchedCompany.companyName || matchedCompany.name,
        category: matchedCompany.companyType || roleCatMap[role] || "설계",
        ceoName: matchedCompany.ceoName || ceoNames[h % ceoNames.length],
        phone: matchedCompany.phone || ("02-" + (310 + (h % 650)) + "-" + String(1000 + (h % 8999))),
        email: matchedCompany.email || ("contact@partner-" + (h % 900 + 100) + ".co.kr"),
        website: matchedCompany.website || "",
        address: matchedCompany.address || (primarySido + " " + primarySigungu),
        establishedYear: matchedCompany.careerYears ? (2026 - Number(matchedCompany.careerYears)) : (1994 + (h % 24)),
        careerYears: matchedCompany.careerYears || (12 + (h % 20)),
        employeeCount: matchedCompany.employeeCount || (25 + (h % 180)),
        annualRevenue100m: matchedCompany.revenue100m || (45 + (h % 450)),
        creditGrade: creditGrades[h % creditGrades.length],
        permitCount: Math.max(Number(matchedCompany.projectCount || 0), relatedPermits.length),
        mainStructure: matchedCompany.mainStructure || currentPermit?.structureType || "철근콘크리트구조",
        mainUse: matchedCompany.buildingTypes || currentPermit?.buildingUse || "업무시설",
        specialtyText: matchedCompany.specialties || (role + " 전문 · 2,000㎡ 이상 중대형 건축물 프로젝트 다수 수행"),
        targetProducts: matchedCompany.targetProducts || currentPermit?.targetProducts || "DAvHavE 795, DAvHavE 791, DAvHavE 1001",
        assignedRep: matchedCompany.assignedRep || currentPermit?.assignedRep || "김태호 부장",
        salesStage: STAGE_LABELS[matchedCompany.salesStage] || matchedCompany.salesStage || "접촉·제안중"
      } : {
        inMasterDb: false,
        id: null,
        name: cleanName,
        category: roleCatMap[role] || "시공",
        ceoName: ceoNames[h % ceoNames.length],
        phone: (primarySido === "서울" ? "02-" : primarySido === "경기" || primarySido === "인천" ? "031-" : "051-") + (210 + (h % 750)) + "-" + String(1000 + (h % 8999)),
        email: "info@kct-net-" + (100 + (h % 899)) + ".co.kr",
        website: "",
        address: primarySido + " " + primarySigungu + " 비즈니스센터 " + (2 + (h % 14)) + "층",
        establishedYear: 1998 + (h % 22),
        careerYears: 2026 - (1998 + (h % 22)),
        employeeCount: role === "시공" ? (45 + (h % 220)) : role === "설계" ? (18 + (h % 85)) : (15 + (h % 60)),
        annualRevenue100m: role === "시공" ? (120 + (h % 880)) : (28 + (h % 210)),
        creditGrade: creditGrades[h % creditGrades.length],
        permitCount: Math.max(relatedPermits.length * 4 + (h % 18), relatedPermits.length),
        mainStructure: currentPermit?.structureType || relatedPermits[0]?.structureType || "철근콘크리트구조",
        mainUse: currentPermit?.buildingUse || relatedPermits[0]?.buildingUse || "업무시설",
        specialtyText: primarySido + "·" + primarySigungu + " 권역 2,000㎡+ " + (currentPermit?.buildingUse || "중대형 건축") + " " + role + " 핵심 수행 파트너",
        targetProducts: currentPermit?.targetProducts || "DAvHavE 795, DAvHavE 791, DAvHavE 995",
        assignedRep: currentPermit?.assignedRep || "김태호 부장",
        salesStage: currentPermit?.salesStage || "발굴완료"
      };

      const roleColorMap = {
        "설계": { bg: "#E0F2FE", color: "#0369A1", border: "#7DD3FC", icon: "📐 설계사 (Architect)" },
        "시공": { bg: "#F3E8FF", color: "#6D28D9", border: "#D8B4FE", icon: "🏗️ 시공사 (General Contractor)" },
        "감리": { bg: "#FEF3C7", color: "#B45309", border: "#FCD34D", icon: "🔍 감리단 (CM / Supervisor)" },
        "시행": { bg: "#DCFCE7", color: "#15803D", border: "#86EFAC", icon: "💼 시행·발주처 (Developer / Owner)" },
        "유리·창호": { bg: "#CCFBF1", color: "#0F766E", border: "#5EEAD4", icon: "🪟 판유리·창호협회 회원사 (Glass & Window)" }
      };
      const rc = roleColorMap[role] || roleColorMap["설계"];

      const roleGuides = {
        "설계": {
          title: "📐 설계사 맞춤 DAV 데브란트(DAvHavE) 스펙인(Spec-in) 영업 전략",
          points: [
            "외장 커튼월·창호 상세도(Detail Drawing) 및 특기시방서에 <strong>DAvHavE™ 795 / 995 구조용 실란트</strong> 및 <strong>DAvHavE™ 791 웨더실</strong> 명기(Spec-in) 유도",
            "풍하중 구조계산서(Bite & Glazing Thickness Calculation) 및 열교 차단·단열 성능 기술자료 패키지 무상 지원",
            "설계 변경 또는 VE(가치공학) 검토 시 데브란트 정품 대체 규격 및 컬러 샘플북 즉시 제공"
          ],
          deliverables: ["데브란트 표준 특기시방서(HWP/DOC)", "SSG 구조용 실란트 단면 계산서", "커튼월 조인트 설계 가이드"]
        },
        "시공": {
          title: "🏗️ 시공사 공무·외장팀 맞춤 DAV 납품·단가·물량 영업 전략",
          points: [
            "현장 착공 및 골조 완료 전(외장 발주 적기, 공정률 50~70%) 외장·창호 단종 협력업체 연계 <strong>프로젝트 특판 단가</strong> 제안",
            "도면 기반 조인트 실란트 소요 물량(카트리지/소시지) 정밀 산출 및 로스율 절감 시공 가이드 제공",
            "현장 공정 지연 방지를 위한 DAV 직영 물류센터 긴급 직송(당일/익일 출고) 및 분할 납품 조건 제시"
          ],
          deliverables: ["현장별 실란트 물량 산출 내역서", "B2B 프로젝트 특판 견적서", "LOT별 정품 출하 증명서"]
        },
        "감리": {
          title: "🔍 감리단·CM 맞춤 DAV 자재승인·품질검측 기술지원 전략",
          points: [
            "감리단 자재공급원 승인 요청을 위한 <strong>KS F 4910 / ASTM C1184 공인기관 시험성적서</strong> 및 MSDS·TDS 풀패키지 즉시 발급",
            "현장 반입 자재 로트(LOT) 번호 기반 정품 검증 및 DAV 기술연구소 입회 <strong>현장 부착성 시험(Field Adhesion Test)</strong> 지원",
            "동절기·우기 시공 품질 관리 체크리스트 및 프라이머(DAvHavE 1200 OS 등) 적정 도포 검측 기준서 제공"
          ],
          deliverables: ["자재승인 서류 일체(KS/ASTM 성적서)", "현장 부착성 시험(Peel Test) 리포트", "LOT별 시험성적서(COA)"]
        },
        "시행": {
          title: "💼 시행사·건축주 맞춤 건물 가치 제고 및 하자 예방 제안 전략",
          points: [
            "준공 후 외벽 누수·오염(백화/오일블리딩) 하자 원천 차단을 위한 <strong>글로벌 1위 데브란트(DAvHavE) 비오염성 웨더실</strong> 적용 제안",
            "장기 수선 충당금 및 LCC(생애주기비용) 절감을 위한 <strong>최대 10~20년 구조·기밀 품질보증(Warranty)</strong> 프로그램 안내",
            "건축물 에너지효율등급 및 녹색건축(G-SEED) 인증 대응 친환경 저탄소 실란트 라인업 제안"
          ],
          deliverables: ["DAvHavE 장기 품질보증서(Warranty) 안내서", "비오염성(Non-Staining) 비교 실증 자료", "친환경 건축자재 인증서"]
        },
        "유리·창호": {
          title: "🪟 판유리·창호협회 회원사 맞춤 복층유리(IGU)·창호 데브란트 공급 전략",
          points: [
            "복층유리(IGU) 자동생산라인 2차 봉합용 <strong>DAvHavE™ 982 / 3363 Insulating Glass Sealant</strong> 드럼(Drum/Pail) 단위 정기 공급 계약 제안",
            "AL·PVC 시스템창호 및 커튼월 제작·시공용 <strong>DAvHavE™ 795 구조용 실란트 / 791 웨더실 / 1001 창호전용 실란트</strong> 대리점·특판 우대 단가 적용",
            "복층유리 가스주입 단열성능 인증(KS L 2003) 및 구조용 유리 인증 대응 기술자료·시험성적서 상시 지원"
          ],
          deliverables: ["DAvHavE 982 복층유리 2차실란트 기술자료(TDS)", "드럼/페일/소시지 연간 단가 계약서", "KS L 2003 복층유리 부자재 성적서"]
        }
      };
      const guide = roleGuides[role] || roleGuides["설계"];

      const titleEl = document.getElementById("ptn-modal-title");
      if (titleEl) titleEl.textContent = maskCompany(profile.name);
      const badgeEl = document.getElementById("ptn-role-badge");
      if (badgeEl) {
        badgeEl.textContent = rc.icon;
        badgeEl.style.background = rc.bg;
        badgeEl.style.color = rc.color;
        badgeEl.style.border = "1px solid " + rc.border;
      }

      const subEl = document.getElementById("ptn-modal-sub");
      if (subEl) {
        subEl.innerHTML = (profile.inMasterDb
          ? "<span style='color:#34D399;font-weight:800;'>● DAV 기업 마스터 DB 정식 등록 파트너 (" + escHtml(profile.id) + ")</span>"
          : "<span style='color:#FBBF24;font-weight:800;'>● 2,000㎡+ 대형 인허가 현장 참여 파트너 (마스터 DB 즉시 편입 가능)</span>")
          + " · 소재지: <strong>" + escHtml(profile.address) + "</strong> · 담당영업: <strong>" + escHtml(maskName(profile.assignedRep)) + "</strong>";
      }

      const permitRowsHtml = relatedPermits.map((p) => {
        const myRoles = [];
        if (p.architectName && (p.architectName === cleanName || normalizePartnerKey(p.architectName) === normTarget)) myRoles.push("설계");
        if (p.builderName && (p.builderName === cleanName || normalizePartnerKey(p.builderName) === normTarget)) myRoles.push("시공");
        if (p.supervisorName && (p.supervisorName === cleanName || normalizePartnerKey(p.supervisorName) === normTarget)) myRoles.push("감리");
        if (p.developerType && (p.developerType === cleanName || normalizePartnerKey(p.developerType) === normTarget)) myRoles.push("시행");
        const isCurrent = currentPermit && currentPermit.id === p.id;
        return "<tr style='" + (isCurrent ? "background:#EFF6FF;" : "") + "'>" +
          "<td style='padding:8px 10px;border-bottom:1px solid #E2E8F0;'>" +
            "<div style='font-weight:800;color:#0F172A;font-size:12px;'>" + (isCurrent ? "📍 [현재선택] " : "") + escHtml(p.projectName) + "</div>" +
            "<div style='font-size:11px;color:#64748B;'>" + escHtml(p.address) + " (" + escHtml(p.buildingUse) + ")</div>" +
          "</td>" +
          "<td style='padding:8px 10px;border-bottom:1px solid #E2E8F0;font-weight:800;color:#0284C7;font-size:11px;'>" + escHtml(myRoles.join("·") || role) + "</td>" +
          "<td style='padding:8px 10px;border-bottom:1px solid #E2E8F0;text-align:right;font-weight:800;font-size:12px;'>" + Number(p.totalFloorArea || 0).toLocaleString("ko-KR") + "㎡<div style='font-size:10px;color:#64748B;'>" + Number(p.estimatedCost100m || 0).toLocaleString("ko-KR") + "억원</div></td>" +
          "<td style='padding:8px 10px;border-bottom:1px solid #E2E8F0;'>" +
            "<span class='cs-badge cs-" + escAttr(p.constructionStatus) + "'>" + escHtml(p.constructionStatus) + " (" + (p.progressRate || 0) + "%)</span>" +
            "<div style='font-size:10px;color:#475569;margin-top:3px;'>" + escHtml(p.constructionPhase || "-") + "</div>" +
          "</td>" +
          "<td style='padding:8px 10px;border-bottom:1px solid #E2E8F0;text-align:right;white-space:nowrap;'>" +
            "<button type='button' class='btn btn-sm' onclick='closePartnerDetailModal();focusMapPoint(" + Number(p.lat || 37.5172) + ", " + Number(p.lng || 127.0473) + ", \\"" + escAttr(p.projectName) + "\\", \\"" + escAttr(p.id) + "\\", \\"PERMIT\\")'>📍 지도</button> " +
            "<button type='button' class='btn btn-sm btn-primary' onclick='closePartnerDetailModal();openPermitModal(\\"" + escAttr(p.id) + "\\")'>현장상세</button>" +
          "</td>" +
        "</tr>";
      }).join("");

      const bodyHtml =
        "<div style='display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px;'>" +
          "<div style='background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:12px;'>" +
            "<div style='font-size:11px;color:#64748B;font-weight:700;'>대표자 / 업력·인원</div>" +
            "<div style='font-size:15px;font-weight:900;color:#0F172A;margin-top:4px;'>" + escHtml(maskName(profile.ceoName)) + " 대표</div>" +
            "<div style='font-size:11px;color:#475569;margin-top:2px;'>" + profile.establishedYear + "년 설립(" + profile.careerYears + "년차) · " + profile.employeeCount + "명</div>" +
          "</div>" +
          "<div style='background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:12px;'>" +
            "<div style='font-size:11px;color:#64748B;font-weight:700;'>연매출 / 신용·실적</div>" +
            "<div style='font-size:15px;font-weight:900;color:#0284C7;margin-top:4px;'>" + Number(profile.annualRevenue100m).toLocaleString("ko-KR") + "억 원</div>" +
            "<div style='font-size:11px;color:#475569;margin-top:2px;'>신용등급 <strong>" + escHtml(profile.creditGrade) + "</strong> · 누적 " + profile.permitCount + "건</div>" +
          "</div>" +
          "<div style='background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:12px;'>" +
            "<div style='font-size:11px;color:#64748B;font-weight:700;'>2,000㎡+ 참여 현장 합산</div>" +
            "<div style='font-size:15px;font-weight:900;color:#059669;margin-top:4px;'>" + relatedPermits.length + "개 현장 · " + Math.round(totalArea).toLocaleString("ko-KR") + "㎡</div>" +
            "<div style='font-size:11px;color:#475569;margin-top:2px;'>총 공사비 " + Math.round(totalCost).toLocaleString("ko-KR") + "억 / 실란트 " + Math.round(totalExpectedAmt / 10000).toLocaleString("ko-KR") + "만원</div>" +
          "</div>" +
          "<div style='background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:12px;'>" +
            "<div style='font-size:11px;color:#64748B;font-weight:700;'>대표 연락처 / 본사 소재지</div>" +
            "<div style='font-size:14px;font-weight:900;color:#0F172A;margin-top:4px;'>" + escHtml(profile.phone) + "</div>" +
            "<div style='font-size:11px;color:#475569;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;' title='" + escAttr(profile.address) + "'>" + escHtml(profile.address) + "</div>" +
          "</div>" +
        "</div>" +

        "<div style='background:#FFFFFF;border:1px solid #E2E8F0;border-radius:10px;padding:14px;margin-bottom:14px;'>" +
          "<div style='font-size:12px;font-weight:800;color:#0F172A;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;'>" +
            "<span>🏢 기업 상세 프로필 및 주력 수행 역량 (" + escHtml(role) + " 파트)</span>" +
            "<span style='background:#EFF6FF;color:#1D4ED8;font-size:11px;font-weight:800;padding:3px 8px;border-radius:6px;'>DAV 영업단계: " + escHtml(profile.salesStage) + "</span>" +
          "</div>" +
          "<div style='display:grid;grid-template-columns:1fr 1fr;gap:8px 16px;font-size:12px;color:#334155;'>" +
            "<div>• <strong>주력 건축구조 / 용도:</strong> " + escHtml(profile.mainStructure) + " / " + escHtml(profile.mainUse) + "</div>" +
            "<div>• <strong>이메일 / 기술문의:</strong> " + escHtml(profile.email) + "</div>" +
            "<div>• <strong>주요 타깃 데브란트:</strong> <span style='color:#0284C7;font-weight:800;'>" + escHtml(profile.targetProducts) + "</span></div>" +
            "<div>• <strong>전문 분야 요약:</strong> " + escHtml(profile.specialtyText) + "</div>" +
          "</div>" +
        "</div>" +

        "<div style='background:#F0F9FF;border:1px solid #BAE6FD;border-radius:10px;padding:14px;margin-bottom:14px;'>" +
          "<div style='font-size:13px;font-weight:800;color:#0369A1;margin-bottom:8px;'>" + guide.title + "</div>" +
          "<ul style='margin:0 0 10px 18px;padding:0;font-size:12px;color:#1E293B;line-height:1.6;'>" +
            guide.points.map((pt) => "<li>" + pt + "</li>").join("") +
          "</ul>" +
          "<div style='display:flex;gap:6px;flex-wrap:wrap;align-items:center;'>" +
            "<span style='font-size:11px;font-weight:800;color:#0369A1;'>📎 즉시 지원 가능 기술자료:</span>" +
            guide.deliverables.map((d) => "<span style='background:#FFF;border:1px solid #7DD3FC;color:#0284C7;font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;'>" + escHtml(d) + "</span>").join("") +
          "</div>" +
        "</div>" +

        "<div style='border:1px solid #E2E8F0;border-radius:10px;overflow:hidden;'>" +
          "<div style='background:#F8FAFC;padding:10px 14px;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:800;color:#0F172A;display:flex;justify-content:space-between;align-items:center;'>" +
            "<span>🏗️ [" + escHtml(profile.name) + "] 참여 중인 2,000㎡+ 대형 건축 인허가·착공 현장 (" + relatedPermits.length + "건)</span>" +
            "<span style='font-size:11px;color:#64748B;'>클릭 시 지도 위치 이동 및 현장 상세 조회</span>" +
          "</div>" +
          "<div style='max-height:220px;overflow-y:auto;'>" +
            "<table style='width:100%;border-collapse:collapse;text-align:left;'>" +
              "<thead>" +
                "<tr style='background:#F1F5F9;font-size:11px;color:#475569;'>" +
                  "<th style='padding:6px 10px;'>프로젝트명 / 대지위치</th>" +
                  "<th style='padding:6px 10px;width:65px;'>참여역할</th>" +
                  "<th style='padding:6px 10px;width:95px;text-align:right;'>연면적 / 공사비</th>" +
                  "<th style='padding:6px 10px;width:130px;'>공사진행상황</th>" +
                  "<th style='padding:6px 10px;width:125px;text-align:right;'>바로가기</th>" +
                "</tr>" +
              "</thead>" +
              "<tbody>" +
                (permitRowsHtml || "<tr><td colspan='5' style='padding:16px;text-align:center;color:#64748B;font-size:12px;'>연결된 인허가 현장이 없습니다.</td></tr>") +
              "</tbody>" +
            "</table>" +
          "</div>" +
        "</div>";

      document.getElementById("ptn-modal-body").innerHTML = bodyHtml;

      const footerEl = document.getElementById("ptn-modal-footer");
      footerEl.innerHTML =
        "<button type='button' class='btn' onclick='filterPermitsByPartner(\\"" + escAttr(cleanName) + "\\")'>🔍 이 업체 참여 현장만 필터링 (" + relatedPermits.length + "건)</button>" +
        "<div style='display:flex;gap:8px;'>" +
          (profile.inMasterDb
            ? "<button type='button' class='btn btn-primary' onclick='closePartnerDetailModal();switchPortalTab(\\"COMPANIES\\");openCompanyModal(\\"" + escAttr(profile.id) + "\\")'>🏢 기업 마스터 DB 상세/수정 열기</button>"
            : "<button type='button' class='btn btn-success' onclick='registerPartnerToMasterDb(\\"" + escAttr(role) + "\\", \\"" + escAttr(cleanName) + "\\", \\"" + escAttr(permitId || "") + "\\")'>➕ 기업 마스터 DB에 즉시 등록</button>") +
          "<button type='button' class='btn' onclick='closePartnerDetailModal()'>닫기</button>" +
        "</div>";

      document.getElementById("sp-partner-detail-modal").classList.add("open");
    }

    function closePartnerDetailModal() {
      document.getElementById("sp-partner-detail-modal").classList.remove("open");
    }

    function filterPermitsByPartner(partnerName) {
      closePartnerDetailModal();
      closePermitModal();
      switchPortalTab("PERMITS");
      const searchInput = document.getElementById("pflt-q");
      if (searchInput) {
        searchInput.value = partnerName;
        loadPermits();
        showToast("[" + partnerName + "] 참여 2,000㎡+ 현장으로 필터링되었습니다.");
      }
    }

    async function registerPartnerToMasterDb(roleInput, partnerName, permitId) {
      const role = mapRoleCodeToKor(roleInput);
      const currentPermit = (state.permits || []).find((p) => p.id === permitId) || (state.permits || [])[0] || {};
      const h = hashStringNum(partnerName);
      const ceoNames = ["김도현", "박성진", "이재훈", "정우성", "최민호", "강현우", "조성민", "윤태영"];
      const roleCatMap = { "설계": "설계", "시공": "시공", "감리": "설계", "시행": "시공" };
      const payload = {
        companyName: partnerName,
        companyType: roleCatMap[role] || "시공",
        region: currentPermit.sido || "서울",
        address: currentPermit.address || "서울 강남구",
        lat: Number(currentPermit.lat || 37.5172),
        lng: Number(currentPermit.lng || 127.0473),
        ceoName: ceoNames[h % ceoNames.length],
        phone: "02-" + (310 + (h % 650)) + "-" + String(1000 + (h % 8999)),
        email: "contact@partner-" + (100 + (h % 899)) + ".co.kr",
        careerYears: 12 + (h % 18),
        employeeCount: 35 + (h % 120),
        projectCount: 15 + (h % 45),
        revenue100m: 85 + (h % 350),
        mainStructure: currentPermit.structureType || "철근콘크리트구조",
        mainPermitType: currentPermit.permitType || "신축",
        buildingTypes: currentPermit.buildingUse || "업무시설",
        constructionStatus: currentPermit.constructionStatus || "착공",
        constructionPhase: currentPermit.constructionPhase || "골조 및 커튼월 발주 준비",
        progressRate: Number(currentPermit.progressRate || 55),
        activeFloorArea: Number(currentPermit.totalFloorArea || 5000),
        specialties: role + "전문,대형건축,커튼월",
        recentProject: currentPermit.projectName || "대형 건축 인허가 프로젝트",
        salesStage: "CONTACTED",
        assignedRep: currentPermit.assignedRep || "김태호 부장",
        targetProducts: currentPermit.targetProducts || "DAvHavE 795, DAvHavE 791",
        expectedAmount: Number(currentPermit.expectedAmount || 18000000),
        salesMemo: "[" + role + " 파트너 자동 편입] " + (currentPermit.projectName || "") + " 현장 연계 등록"
      };

      const res = await fetch("/api/partner/sales/companies", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!data.ok) {
        alert(data.error || "마스터 DB 등록 중 오류가 발생했습니다.");
        return;
      }
      showToast("[" + partnerName + "] 업체가 기업 마스터 DB에 등록되었습니다.");
      await loadCompanies();
      openPartnerDetailModal(role, partnerName, permitId);
    }

    let blacklistData = [];
    let blDebounceTimer = null;

    function openBlacklistModal(initialSearch = "") {
      const modal = document.getElementById("sp-blacklist-modal");
      if (!modal) return;
      modal.classList.add("open");
      if (initialSearch) {
        const input = document.getElementById("bl-search-q");
        if (input) input.value = initialSearch;
      }
      loadBlacklistData();
    }

    function closeBlacklistModal() {
      const modal = document.getElementById("sp-blacklist-modal");
      if (modal) modal.classList.remove("open");
    }

    function debouncedFilterBlacklist() {
      clearTimeout(blDebounceTimer);
      blDebounceTimer = setTimeout(() => renderBlacklistTable(), 150);
    }

    function resetBlacklistFilter() {
      const input = document.getElementById("bl-search-q");
      if (input) input.value = "";
      const typeSel = document.getElementById("bl-type-filter");
      if (typeSel) typeSel.value = "";
      loadBlacklistData();
    }

    async function loadBlacklistData() {
      const type = document.getElementById("bl-type-filter")?.value || "";
      const res = await fetch("/api/partner/sales/blacklist?type=" + encodeURIComponent(type));
      const data = await res.json().catch(() => ({}));
      if (!data.ok) return;
      blacklistData = data.blacklist || [];

      const kpi = data.kpi || {};
      const totEl = document.getElementById("bl-kpi-total");
      if (totEl) totEl.textContent = (kpi.totalCount || 0) + "건";
      const constEl = document.getElementById("bl-kpi-const");
      if (constEl) constEl.textContent = (kpi.constructionChebulCount || 0) + "건";
      const debtEl = document.getElementById("bl-kpi-debt");
      if (debtEl) debtEl.textContent = (kpi.debtDefaultCount || 0) + "건";
      const wonEl = document.getElementById("bl-kpi-won");
      if (wonEl) wonEl.textContent = ((kpi.totalArrearsWon || 0) / 100000000).toFixed(1) + "억원";

      renderBlacklistTable();
    }

    function renderBlacklistTable() {
      const tbody = document.getElementById("bl-table-tbody");
      if (!tbody) return;
      const q = (document.getElementById("bl-search-q")?.value || "").trim().toLowerCase();

      const filtered = blacklistData.filter((r) => {
        if (!q) return true;
        const hay = [r.targetName, r.ceoName, r.address, r.ceoAddress, r.punishmentHistory, r.category, r.listType].join(" ").toLowerCase();
        return hay.includes(q);
      });

      const cntEl = document.getElementById("bl-filtered-count");
      if (cntEl) cntEl.textContent = filtered.length;

      if (!filtered.length) {
        tbody.innerHTML = '<tr><td colspan="6" style="padding:2.5rem; text-align:center; color:#94A3B8;">검색 조건에 일치하는 거래불가 공표 내역이 없습니다. (정상 거래 가능 대상)</td></tr>';
        return;
      }

      tbody.innerHTML = filtered.map((r) => {
        const isConst = r.listType === "상습체불건설사업자";
        const badgeBg = isConst ? "#FEE2E2" : "#FEF3C7";
        const badgeColor = isConst ? "#991B1B" : "#92400E";
        const badgeBorder = isConst ? "#FCA5A5" : "#FDE68A";
        return "" +
          '<tr style="border-bottom:1px solid #FEE2E2;">' +
            '<td style="padding:9px 10px; vertical-align:top;">' +
              '<span style="display:inline-block; font-size:0.7rem; font-weight:800; background:' + badgeBg + '; color:' + badgeColor + '; border:1px solid ' + badgeBorder + '; padding:0.12rem 0.45rem; border-radius:4px; line-height:1.3;">' +
                escHtml(r.listType) +
              '</span>' +
              '<div style="font-size:0.68rem; color:#991B1B; font-weight:700; margin-top:0.25rem;">' + escHtml(r.category) + '</div>' +
            '</td>' +
            '<td style="padding:9px 10px; vertical-align:top;">' +
              '<strong style="font-size:0.86rem; color:#0F172A;">' + escHtml(maskCompany(r.targetName)) + '</strong>' +
              '<div style="font-size:0.73rem; color:#475569; margin-top:0.18rem;">' +
                '대표자: <strong>' + escHtml(maskName(r.ceoName)) + '</strong> ' + (r.ceoAge && r.ceoAge !== "-" ? "(" + escHtml(r.ceoAge) + "세)" : "") +
              '</div>' +
              '<a href="' + escAttr(r.sourceUrl) + '" target="_blank" rel="noopener" style="display:inline-block; font-size:0.67rem; color:#BE123C; margin-top:0.25rem; text-decoration:underline;">' +
                '<i class="bi bi-box-arrow-up-right"></i> 국토부 공표원문 확인' +
              '</a>' +
            '</td>' +
            '<td style="padding:9px 10px; vertical-align:top; font-size:0.73rem; color:#334155; line-height:1.45;">' +
              '<div>• 사업장: ' + escHtml(r.address) + '</div>' +
              (r.ceoAddress && r.ceoAddress !== "-" ? '<div style="color:#64748B; margin-top:0.18rem;">• 대표자주소: ' + escHtml(r.ceoAddress) + '</div>' : "") +
            '</td>' +
            '<td style="padding:9px 10px; vertical-align:top; font-size:0.73rem; color:#991B1B; line-height:1.45;">' +
              '<div style="font-weight:700; white-space:pre-line;">' + escHtml(r.punishmentHistory) + '</div>' +
            '</td>' +
            '<td style="padding:9px 10px; vertical-align:top; text-align:right;">' +
              '<strong style="font-size:0.86rem; color:#DC2626; font-family:var(--font-mono);">' +
                escHtml(r.arrearsAmountText) +
              '</strong>' +
              (r.arrearsAmountWon ? '<div style="font-size:0.68rem; color:#991B1B; margin-top:0.15rem;">' + (r.arrearsAmountWon / 100000000).toFixed(2) + '억원</div>' : "") +
            '</td>' +
            '<td style="padding:9px 10px; vertical-align:top; font-size:0.72rem; color:#475569; line-height:1.4;">' +
              '<div>' + escHtml(r.publishPeriod) + '</div>' +
              (r.baseDate && r.baseDate !== "-" ? '<div style="font-size:0.68rem; color:#64748B; margin-top:0.15rem;">기준: ' + escHtml(r.baseDate) + '</div>' : "") +
            '</td>' +
          '</tr>';
      }).join("");
    }

    async function checkSalesAuth() {
      const isSessionUnlocked = sessionStorage.getItem("kct_sales_unlocked") === "true";
      if (!isSessionUnlocked) {
        onSalesAuthRequired();
        return false;
      }

      try {
        const res = await fetch("/api/partner/sales/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            onSalesAuthSuccess(data.user);
            return true;
          }
        }
      } catch (e) {
        console.error("Auth check failed:", e);
      }
      sessionStorage.removeItem("kct_sales_unlocked");
      onSalesAuthRequired();
      return false;
    }

    function onSalesAuthSuccess(user) {
      sessionStorage.setItem("kct_sales_unlocked", "true");
      state.authenticatedUser = user;
      const gate = document.getElementById("sp-secure-login-gate");
      if (gate) gate.style.display = "none";
      const main = document.getElementById("sp-main-container");
      if (main) main.style.display = "flex";
      const banner = document.getElementById("sp-access-banner");
      if (banner) banner.style.display = "flex";
      const badge = document.getElementById("sp-auth-user-badge");
      if (badge) badge.style.display = "inline-flex";
      const nameEl = document.getElementById("sp-auth-user-name");
      if (nameEl) nameEl.textContent = "보안접속: " + (user.name || user.id || "islee");
      const logoutBtn = document.getElementById("sp-logout-btn");
      if (logoutBtn) logoutBtn.style.display = "inline-flex";

      setTimeout(() => {
        initKoreaMap();
        if (koreaMap) koreaMap.invalidateSize();
      }, 60);
      setTimeout(() => {
        if (koreaMap) koreaMap.invalidateSize();
      }, 300);
    }

    function onSalesAuthRequired() {
      sessionStorage.removeItem("kct_sales_unlocked");
      state.authenticatedUser = null;
      const gate = document.getElementById("sp-secure-login-gate");
      if (gate) gate.style.display = "flex";
      const main = document.getElementById("sp-main-container");
      if (main) main.style.display = "none";
      const banner = document.getElementById("sp-access-banner");
      if (banner) banner.style.display = "none";
      const badge = document.getElementById("sp-auth-user-badge");
      if (badge) badge.style.display = "none";
      const logoutBtn = document.getElementById("sp-logout-btn");
      if (logoutBtn) logoutBtn.style.display = "none";
    }

    async function handleSalesLogin(event) {
      if (event) event.preventDefault();
      const idInput = document.getElementById("sp-login-id");
      const pwInput = document.getElementById("sp-login-pw");
      const errBox = document.getElementById("sp-login-error");
      const btn = document.getElementById("sp-login-btn");

      const id = idInput ? idInput.value.trim() : "";
      const password = pwInput ? pwInput.value.trim() : "";
      if (errBox) errBox.style.display = "none";

      if (!id || !password) {
        if (errBox) {
          errBox.textContent = "아이디와 비밀번호를 모두 입력해 주세요.";
          errBox.style.display = "block";
        }
        return;
      }

      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="bi bi-hourglass-split"></i> 보안 인증 확인 중...';
      }

      try {
        const res = await fetch("/api/partner/sales/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, password })
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          onSalesAuthSuccess(data.user);
          await initSalesPortal();
        } else {
          if (errBox) {
            errBox.textContent = data.error || "아이디 또는 비밀번호가 올바르지 않습니다. 비인가 접속 시도는 시스템에 기록됩니다.";
            errBox.style.display = "block";
          }
          if (pwInput) pwInput.value = "";
        }
      } catch (err) {
        if (errBox) {
          errBox.textContent = "보안 인증 서버와의 통신 중 오류가 발생했습니다.";
          errBox.style.display = "block";
        }
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<i class="bi bi-shield-lock-fill"></i> 보안 인증 로그인 (Secure Login)';
        }
      }
    }

    async function logoutSalesPortal() {
      if (!confirm("보안 세션을 종료하고 로그아웃하시겠습니까?")) return;
      try {
        await fetch("/api/partner/sales/auth/logout", { method: "POST" });
      } catch (e) {}
      sessionStorage.removeItem("kct_sales_unlocked");
      onSalesAuthRequired();
      const pwInput = document.getElementById("sp-login-pw");
      if (pwInput) pwInput.value = "";
      alert("보안 세션이 안전하게 종료되었습니다.");
    }

    let currentLookupResult = null;

    function openBusinessLookupModal(initialQuery = "") {
      const modal = document.getElementById("sp-business-lookup-modal");
      if (!modal) return;
      modal.classList.add("open");

      try {
        const savedNts = localStorage.getItem("dav_nts_api_key") || "";
        const savedDart = localStorage.getItem("dav_dart_api_key") || "";
        const ntsInput = document.getElementById("bl-cfg-nts-key");
        const dartInput = document.getElementById("bl-cfg-dart-key");
        if (ntsInput && savedNts) ntsInput.value = savedNts;
        if (dartInput && savedDart) dartInput.value = savedDart;
      } catch (e) {}

      const input = document.getElementById("bl-query-input");
      if (input) {
        if (initialQuery) {
          input.value = initialQuery;
          runBusinessLookup();
        } else {
          setTimeout(() => input.focus(), 100);
        }
      }
    }

    function closeBusinessLookupModal() {
      const modal = document.getElementById("sp-business-lookup-modal");
      if (modal) modal.classList.remove("open");
    }

    function toggleLookupApiKeyPanel() {
      const panel = document.getElementById("bl-api-key-panel");
      if (!panel) return;
      panel.style.display = panel.style.display === "none" ? "block" : "none";
    }

    function saveLookupApiKeys() {
      const ntsKey = (document.getElementById("bl-cfg-nts-key")?.value || "").trim();
      const dartKey = (document.getElementById("bl-cfg-dart-key")?.value || "").trim();
      try {
        localStorage.setItem("dav_nts_api_key", ntsKey);
        localStorage.setItem("dav_dart_api_key", dartKey);
      } catch (e) {}
      toggleLookupApiKeyPanel();
      showToast("API 인증키가 안전하게 저장되었습니다.");
      if (document.getElementById("bl-query-input")?.value) {
        runBusinessLookup();
      }
    }

    function setLookupSample(sample) {
      const input = document.getElementById("bl-query-input");
      if (input) {
        input.value = sample;
        runBusinessLookup();
      }
    }

    async function runBusinessLookup() {
      const input = document.getElementById("bl-query-input");
      const q = (input?.value || "").trim();
      if (!q) {
        alert("회사명 또는 10자리 사업자등록번호를 입력해주세요.");
        input?.focus();
        return;
      }

      const loading = document.getElementById("bl-loading");
      const resContainer = document.getElementById("bl-result-container");
      if (loading) loading.style.display = "block";
      if (resContainer) resContainer.style.display = "none";

      const ntsKey = (document.getElementById("bl-cfg-nts-key")?.value || localStorage.getItem("dav_nts_api_key") || "").trim();
      const dartKey = (document.getElementById("bl-cfg-dart-key")?.value || localStorage.getItem("dav_dart_api_key") || "").trim();

      try {
        const res = await fetch("/api/partner/sales/lookup/integrated", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-nts-api-key": ntsKey,
            "x-dart-api-key": dartKey,
          },
          body: JSON.stringify({
            query: q,
            ntsApiKey: ntsKey,
            dartApiKey: dartKey,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!data || !data.ok) {
          alert(data?.error || "기업 정보 조회 중 오류가 발생했습니다.");
          return;
        }

        currentLookupResult = data;
        renderLookupResults(data);
      } catch (err) {
        alert("통신 중 오류가 발생했습니다: " + err.message);
      } finally {
        if (loading) loading.style.display = "none";
      }
    }

    function renderLookupResults(data) {
      const resContainer = document.getElementById("bl-result-container");
      if (!resContainer) return;

      const nts = data.nts || {};
      const dart = data.dart || {};
      const cs = data.checksum || {};

      // 1. KPI Badges
      const kpiStatus = document.getElementById("bl-res-kpi-status");
      const kpiStatusSub = document.getElementById("bl-res-kpi-status-sub");
      if (kpiStatus) {
        kpiStatus.textContent = nts.status || "미확인";
        if (nts.status === "계속사업자") {
          kpiStatus.style.color = "#15803D";
          if (kpiStatusSub) kpiStatusSub.textContent = "정상 계속영업 사업자";
        } else if (nts.status === "휴업자") {
          kpiStatus.style.color = "#D97706";
          if (kpiStatusSub) kpiStatusSub.textContent = "일시 휴업 상태";
        } else if (nts.status === "폐업자") {
          kpiStatus.style.color = "#DC2626";
          if (kpiStatusSub) kpiStatusSub.textContent = "국세청 폐업 완료";
        } else {
          kpiStatus.style.color = "#64748B";
          if (kpiStatusSub) kpiStatusSub.textContent = "조회 결과 대기";
        }
      }

      const kpiTax = document.getElementById("bl-res-kpi-tax");
      if (kpiTax) kpiTax.textContent = nts.taxType ? nts.taxType.replace("부가가치세 ", "") : "-";

      const kpiMarket = document.getElementById("bl-res-kpi-market");
      if (kpiMarket) kpiMarket.textContent = dart.marketCls || (dart.corpName ? "일반외감법인" : "비공시");

      const kpiOffice = document.getElementById("bl-res-kpi-office");
      if (kpiOffice) {
        kpiOffice.textContent = (cs.taxOffice || nts.taxOffice || "전국") + (cs.valid ? " (검증OK)" : "");
      }

      // 2. NTS Detail Table
      const ntsSource = document.getElementById("bl-res-nts-source");
      if (ntsSource) {
        ntsSource.textContent = nts.isLive ? "LIVE 국세청 연동" : "국세청 모의/시뮬레이션";
        ntsSource.style.background = nts.isLive ? "#DCFCE7" : "#E0F2FE";
        ntsSource.style.color = nts.isLive ? "#15803D" : "#0369A1";
      }

      const ntsRaw = nts.raw || {};
      const elBiz = document.getElementById("bl-res-nts-bizno");
      if (elBiz) elBiz.textContent = ntsRaw.b_no_formatted || cs.formatted || data.query || "-";

      const elStt = document.getElementById("bl-res-nts-status");
      if (elStt) {
        const isOk = nts.status === "계속사업자";
        elStt.innerHTML = '<span style="display:inline-block; padding:0.15rem 0.5rem; border-radius:4px; font-weight:800; font-size:0.75rem; background:' + (isOk ? '#DCFCE7' : '#FEE2E2') + '; color:' + (isOk ? '#15803D' : '#B91C1C') + ';">' + escHtml(nts.status || "조회불가") + '</span>';
      }

      const elTax = document.getElementById("bl-res-nts-taxtype");
      if (elTax) elTax.textContent = nts.taxType || "-";

      const elOff = document.getElementById("bl-res-nts-office");
      if (elOff) elOff.textContent = cs.taxOffice || nts.taxOffice || "-";

      const elCat = document.getElementById("bl-res-nts-category");
      if (elCat) elCat.textContent = cs.category || nts.category || "-";

      const elCs = document.getElementById("bl-res-nts-checksum");
      if (elCs) {
        if (cs.clean) {
          elCs.innerHTML = cs.valid
            ? '<span style="color:#16A34A; font-weight:800;">✓ 정상 (검증번호 ' + cs.actualDigit + ')</span>'
            : '<span style="color:#DC2626; font-weight:800;">✕ 체크섬 불일치 (예상:' + cs.checkDigit + ', 실제:' + cs.actualDigit + ')</span>';
        } else {
          elCs.textContent = "-";
        }
      }

      const elInv = document.getElementById("bl-res-nts-invdate");
      if (elInv) elInv.textContent = ntsRaw.invoice_apply_dt || "-";

      const elEnd = document.getElementById("bl-res-nts-enddate");
      if (elEnd) elEnd.textContent = ntsRaw.end_dt ? '폐업일자: ' + ntsRaw.end_dt : "정상 계속영업 (해당없음)";

      // 3. OPEN DART Detail Table
      const dartSource = document.getElementById("bl-res-dart-source");
      if (dartSource) {
        dartSource.textContent = dart.isLive ? "LIVE OPEN DART" : "OPEN DART 인덱스";
        dartSource.style.background = dart.isLive ? "#DCFCE7" : "#F3E8FF";
        dartSource.style.color = dart.isLive ? "#15803D" : "#6D28D9";
      }

      const dRaw = dart.raw || {};
      const elName = document.getElementById("bl-res-dart-name");
      if (elName) elName.textContent = dart.corpName || "-";

      const elStock = document.getElementById("bl-res-dart-stock");
      if (elStock) {
        elStock.textContent = (dRaw.corp_name_eng || "") + (dart.stockCode ? ' (' + dart.stockCode + ')' : "");
      }

      const elCeo = document.getElementById("bl-res-dart-ceo");
      if (elCeo) elCeo.textContent = dart.ceoName || "-";

      const elCode = document.getElementById("bl-res-dart-code");
      if (elCode) elCode.textContent = dart.corpCode || "-";

      const elJurir = document.getElementById("bl-res-dart-jurir");
      if (elJurir) elJurir.textContent = dRaw.jurir_no || "-";

      const elAddr = document.getElementById("bl-res-dart-addr");
      if (elAddr) elAddr.textContent = dart.address || "-";

      const elContact = document.getElementById("bl-res-dart-contact");
      if (elContact) {
        elContact.textContent = [dart.phone, dart.homepage].filter(Boolean).join(" · ") || "-";
      }

      const elEst = document.getElementById("bl-res-dart-est");
      if (elEst) {
        const estStr = dRaw.est_dt ? dRaw.est_dt.slice(0,4) + '.' + dRaw.est_dt.slice(4,6) + '.' + dRaw.est_dt.slice(6,8) : "-";
        elEst.textContent = estStr + ' (결산월: ' + (dRaw.acc_mt || 12) + '월)';
      }

      // 4. Filings
      const filingsEl = document.getElementById("bl-res-dart-filings");
      if (filingsEl) {
        const list = dart.recentFilings || [];
        if (list.length > 0) {
          filingsEl.innerHTML = list
            .map((f) => '<div style="padding:0.2rem 0; border-bottom:1px dashed #E2E8F0; display:flex; justify-content:space-between;">' +
              '<span style="font-weight:700; color:#0F172A;">📄 ' + escHtml(f.report_nm) + '</span>' +
              '<span style="color:#64748B; font-family:monospace;">' + escHtml(f.rcept_dt || "") + '</span>' +
            '</div>')
            .join("");
        } else {
          filingsEl.textContent = "최근 1년 이내 정기 공시보고서가 없거나 일반 비상장 법인입니다.";
        }
      }

      // 5. Financial Highlights
      const finBox = document.getElementById("bl-res-dart-fin-box");
      const finGrid = document.getElementById("bl-res-dart-fin-grid");
      if (finBox && finGrid) {
        const fin = dart.financials;
        if (fin) {
          finBox.style.display = "block";
          finGrid.innerHTML =
            '<div><span style="color:#64748B;">매출액:</span> <strong>' + escHtml(fin.revenue || "-") + '</strong></div>' +
            '<div><span style="color:#64748B;">영업이익:</span> <strong style="color:#0284C7;">' + escHtml(fin.operating_income || "-") + '</strong></div>' +
            '<div><span style="color:#64748B;">당기순익:</span> <strong>' + escHtml(fin.net_income || "-") + '</strong></div>' +
            '<div><span style="color:#64748B;">자산총계:</span> <strong>' + escHtml(fin.total_assets || "-") + '</strong></div>' +
            '<div><span style="color:#64748B;">부채총계:</span> <strong>' + escHtml(fin.total_liabilities || "-") + '</strong></div>' +
            '<div><span style="color:#64748B;">자본총계:</span> <strong>' + escHtml(fin.total_equity || "-") + '</strong></div>';
        } else {
          finBox.style.display = "none";
        }
      }

      resContainer.style.display = "block";
    }

    function copyLookupResultToClipboard() {
      if (!currentLookupResult) {
        alert("복사할 조회 결과가 없습니다.");
        return;
      }
      const n = currentLookupResult.nts || {};
      const d = currentLookupResult.dart || {};
      const cs = currentLookupResult.checksum || {};
      const text = [
        "=== DAvHAvE 기업 정보 분석 리포트 ===",
        "■ 기업명: " + (d.corpName || currentLookupResult.query),
        "■ 사업자등록번호: " + (cs.formatted || n.raw?.b_no_formatted || "-"),
        "■ 국세청 상태: " + (n.status || "-") + " (" + (n.taxType || "-") + ")",
        "■ 관할 세무서: " + (cs.taxOffice || n.taxOffice || "-"),
        "■ 법인등록번호: " + (d.raw?.jurir_no || "-"),
        "■ DART 고유번호: " + (d.corpCode || "-"),
        "■ 대표자: " + (d.ceoName || "-"),
        "■ 소재지: " + (d.address || "-"),
        "■ 대표전화: " + (d.phone || "-"),
        "■ 조회일시: " + new Date().toLocaleString("ko-KR"),
      ].join("\\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          showToast("조회 결과가 클립보드에 복사되었습니다.");
        }).catch(() => {
          prompt("아래 내용을 복사하세요:", text);
        });
      } else {
        prompt("아래 내용을 복사하세요:", text);
      }
    }

    async function initSalesPortal() {
      updateMaskingButton();
      const isAuthed = await checkSalesAuth();
      if (!isAuthed) return;

      initKoreaMap();
      await Promise.all([
        loadCompanies({ skipMapRender: true }),
        loadPermits({ skipMapRender: true })
      ]);
      scheduleMapMarkersRender();
      setTimeout(() => {
        if (koreaMap) koreaMap.invalidateSize();
      }, 100);
      setTimeout(() => {
        if (koreaMap) koreaMap.invalidateSize();
      }, 400);
    }

    window.addEventListener("resize", () => {
      if (koreaMap) koreaMap.invalidateSize();
    });

    initSalesPortal();
  </script>
</body>
</html>`;
}
