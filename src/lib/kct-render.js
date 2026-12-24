// KCT Main Renderer
export function renderKctPage() {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DAvHAvE (KCT) - 와이어링 하네스·인테리어타일·특수실란트·배터리 실리콘 솔루션</title>
  <meta name="description" content="DAvHAvE(KCT)은 자동차 와이어링 하네스 엔지니어링, 전장 FVMQ 실리콘, Dav Chemical 및 프리미엄 타일 하이진 실란트(ARDEX SN+급), 색상칩 시편 및 실물 샘플 요청, 조선 MED, 배터리 UL 94 V-0 난연 실란트 B2B 24시간 견적 및 전국 직납." />
  <meta name="keywords" content="와이어링 하네스, 하네스 엔지니어링, 자동차 전장 실리콘, DAvHAvE, KCT, 색상칩 시편, 실리콘 샘플요청, 아덱스 실리콘, ARDEX SN PLUS, 기술자료 센터, 인테리어 실리콘, 타일 실리콘, 조선용 실란트, 철도용 실란트, ESS 실리콘, EV 배터리 실란트, UL 94 V-0 난연 실리콘, 실리콘 계산기, B2B 견적" />
  
  <link rel="canonical" href="https://davhave.com/projects/kct" />
  <link rel="icon" href="https://kconstrade.com/assets/img/favicon.ico" type="image/x-icon" />
  <meta property="og:title" content="DAvHAvE (KCT) - 와이어링 하네스·특수 실란트 전문 엔지니어링 솔루션" />
  <meta property="og:description" content="와이어링 하네스 전장 실링 & Dav Chemical & ARDEX SN+급 인테리어 하이진 & 색상칩 시편/샘플 요청 & ESS/EV배터리 난연 실리콘 전 산업 라인업." />
  <meta property="og:image" content="https://kconstrade.com/assets/img/og-image.png" />
  <meta property="og:url" content="https://davhave.com/projects/kct" />
  
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Pretendard:wght@300;400;500;600;700;800&family=Poppins:wght@400;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />

  <style>
    :root {
      --primary: #1558D6;
      --primary-dark: #0D3F9E;
      --primary-light: #EBF2FE;
      --accent: #FF6B35;
      --accent-hover: #E0531D;
      --dark: #0F172A;
      --dark-light: #1E293B;
      --gray-50: #F8FAFC;
      --gray-100: #F1F5F9;
      --gray-200: #E2E8F0;
      --gray-400: #94A3B8;
      --gray-600: #475569;
      --gray-800: #1E293B;
      --white: #FFFFFF;
      --radius-sm: 8px;
      --radius: 12px;
      --radius-lg: 18px;
      --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
      --shadow-md: 0 6px 18px rgba(15,23,42,0.08);
      --shadow-lg: 0 16px 36px rgba(15,23,42,0.12);
      --font: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
      --font-en: 'Poppins', sans-serif;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: var(--font); color: var(--gray-800); background: #FFFFFF; line-height: 1.6; -webkit-font-smoothing: antialiased; }
    a { text-decoration: none; color: inherit; }
    ul { list-style: none; }
    img { max-width: 100%; height: auto; display: block; }
    .container { max-width: 1300px; margin: 0 auto; padding: 0 1.5rem; }

    .top-bar { background: var(--dark); color: rgba(255,255,255,0.75); font-size: 0.82rem; padding: 0.55rem 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
    .top-bar-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; }
    .top-bar-info { display: flex; gap: 1.5rem; flex-wrap: wrap; }
    .top-bar-info span { display: inline-flex; align-items: center; gap: 0.35rem; }
    .top-bar-links { display: flex; gap: 1.25rem; align-items: center; }
    .top-bar-links a { color: rgba(255,255,255,0.85); transition: color 0.2s; display: inline-flex; align-items: center; gap: 0.3rem; }
    .top-bar-links a:hover { color: var(--white); }
    .lang-btn { background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.25); color: var(--white); font-size: 0.75rem; font-weight: 600; padding: 0.2rem 0.6rem; border-radius: 50px; cursor: pointer; }

    header { position: sticky; top: 0; background: rgba(255,255,255,0.96); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); z-index: 1000; border-bottom: 1px solid var(--gray-200); box-shadow: 0 4px 20px rgba(0,0,0,0.06); transition: padding 0.3s, box-shadow 0.3s; }
    header.scrolled { box-shadow: 0 10px 30px rgba(15,23,42,0.12); background: rgba(255,255,255,0.98); }
    .nav-inner { display: flex; justify-content: space-between; align-items: center; height: 76px; transition: height 0.3s; }
    header.scrolled .nav-inner { height: 64px; }
    .brand-logo { display: flex; align-items: center; gap: 0.75rem; font-weight: 800; font-size: 1.35rem; color: var(--dark); text-decoration: none; }
    .brand-logo:hover { color: var(--primary); }
    .brand-badge { background: var(--primary-light); color: var(--primary); font-size: 0.72rem; font-weight: 700; padding: 0.2rem 0.55rem; border-radius: 4px; letter-spacing: 0.05em; }
    
    .nav-menu { display: flex; align-items: center; gap: 1.4rem; }
    .nav-item { position: relative; }
    .nav-link { font-size: 0.92rem; font-weight: 600; color: var(--gray-800); padding: 1.7rem 0; display: inline-flex; align-items: center; gap: 0.3rem; transition: color 0.2s; cursor: pointer; text-decoration: none; white-space: nowrap; }
    .nav-link:hover { color: var(--primary); }
    .nav-link.highlight { color: var(--accent); font-weight: 700; }
    .nav-link.highlight i { color: var(--accent); }
    
    .has-mega { position: static; }
    .has-mega:hover .mega-menu { display: block; opacity: 1; visibility: visible; transform: translateX(-50%) translateY(0); }
    .mega-menu { display: none; position: absolute; top: 100%; left: 50%; transform: translateX(-50%) translateY(10px); width: min(1280px, 95vw); background: var(--white); border: 1px solid var(--gray-200); border-radius: 0 0 var(--radius-lg) var(--radius-lg); box-shadow: 0 24px 60px rgba(15,23,42,0.18); padding: 2.25rem; z-index: 1100; max-height: calc(85vh - 80px); overflow-y: auto; transition: all 0.25s ease-out; }
    .mega-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1.25rem; }
    .mega-col h6 { font-size: 0.85rem; font-weight: 800; color: var(--primary); margin-bottom: 0.85rem; border-bottom: 2px solid var(--primary-light); padding-bottom: 0.4rem; }
    .mega-col ul { list-style: none; padding: 0; margin: 0; }
    .mega-col ul li { margin-bottom: 0.45rem; }
    .mega-col ul li a { font-size: 0.78rem; color: var(--gray-600); display: flex; align-items: center; gap: 0.3rem; transition: all 0.2s; text-decoration: none; }
    .mega-col ul li a:hover { color: var(--primary); transform: translateX(3px); font-weight: 600; }

    .nav-actions { display: flex; align-items: center; gap: 0.75rem; }
    .btn-quote { background: var(--primary); color: var(--white); font-weight: 700; font-size: 0.88rem; padding: 0.65rem 1.4rem; border-radius: 50px; transition: all 0.2s; display: inline-flex; align-items: center; gap: 0.4rem; border: none; cursor: pointer; text-decoration: none; }
    .btn-quote:hover { background: var(--primary-dark); transform: translateY(-1px); box-shadow: 0 4px 14px rgba(21,88,214,0.35); }
    
    .nav-toggle-btn { display: none; background: var(--gray-100); border: 1px solid var(--gray-200); border-radius: 8px; width: 42px; height: 42px; align-items: center; justify-content: center; font-size: 1.25rem; color: var(--dark); cursor: pointer; transition: all 0.2s; }
    .nav-toggle-btn:hover { background: var(--gray-200); }

    /* Mobile Drawer */
    .mobile-drawer { position: fixed; top: 0; right: -100%; width: min(360px, 86vw); height: 100%; background: var(--white); z-index: 2500; box-shadow: -10px 0 35px rgba(0,0,0,0.25); transition: right 0.35s cubic-bezier(0.32, 0.72, 0, 1); display: flex; flex-direction: column; overflow-y: auto; }
    .mobile-drawer.open { right: 0; }
    .drawer-backdrop { position: fixed; inset: 0; background: rgba(15,23,42,0.6); backdrop-filter: blur(4px); z-index: 2400; opacity: 0; pointer-events: none; transition: opacity 0.3s; }
    .drawer-backdrop.open { opacity: 1; pointer-events: auto; }
    .drawer-header { padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--gray-200); display: flex; align-items: center; justify-content: space-between; background: var(--gray-50); }
    .drawer-close-btn { background: none; border: none; font-size: 1.4rem; color: var(--gray-600); cursor: pointer; }
    .drawer-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1.25rem; }
    .drawer-nav-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
    .drawer-nav-item a { display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1rem; border-radius: 8px; font-weight: 700; font-size: 0.95rem; color: var(--gray-800); text-decoration: none; background: var(--gray-50); transition: all 0.2s; }
    .drawer-nav-item a:hover { background: var(--primary-light); color: var(--primary); }
    .drawer-nav-item a.highlight { background: #FFF7ED; color: var(--accent); border: 1px solid #FFEDD5; }

    @media (max-width: 1080px) {
      .nav-menu { display: none; }
      .nav-toggle-btn { display: flex; }
    }

    .hero { position: relative; background: linear-gradient(135deg, rgba(15,23,42,0.92) 0%, rgba(13,63,158,0.82) 100%), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80') center/cover no-repeat; color: var(--white); padding: 7.5rem 0 6.5rem; }
    .hero-content { max-width: 960px; }
    .hero-tag { display: inline-flex; align-items: center; gap: 0.5rem; background: rgba(255,255,255,0.15); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.3); padding: 0.45rem 1.1rem; border-radius: 50px; font-size: 0.82rem; font-weight: 600; margin-bottom: 1.5rem; }
    .hero h1 { font-size: 3rem; font-weight: 800; line-height: 1.22; margin-bottom: 1.25rem; letter-spacing: -0.02em; }
    .hero p { font-size: 1.15rem; color: rgba(255,255,255,0.9); margin-bottom: 2.5rem; line-height: 1.75; }
    .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
    .btn-lg { padding: 0.95rem 2.2rem; font-size: 1rem; font-weight: 700; border-radius: 50px; display: inline-flex; align-items: center; gap: 0.5rem; cursor: pointer; transition: all 0.2s; }
    .btn-white { background: var(--white); color: var(--primary); }
    .btn-white:hover { background: var(--gray-100); transform: translateY(-2px); box-shadow: var(--shadow-lg); }
    .btn-accent { background: var(--accent); color: var(--white); }
    .btn-accent:hover { background: var(--accent-hover); transform: translateY(-2px); box-shadow: var(--shadow-lg); }
    .btn-outline { background: transparent; border: 2px solid rgba(255,255,255,0.6); color: var(--white); }
    .btn-outline:hover { background: rgba(255,255,255,0.1); border-color: var(--white); }

    .trust-bar { background: var(--gray-50); border-bottom: 1px solid var(--gray-200); padding: 1.75rem 0; }
    .trust-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; }
    .trust-item { display: flex; align-items: center; gap: 0.9rem; }
    .trust-icon { width: 46px; height: 46px; border-radius: 12px; background: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 1.35rem; flex-shrink: 0; }
    .trust-text h4 { font-size: 0.92rem; font-weight: 700; color: var(--dark); }
    .trust-text p { font-size: 0.78rem; color: var(--gray-600); }

    .sec-header { text-align: center; max-width: 1000px; margin: 0 auto 3.5rem; }
    .sec-badge { font-size: 0.8rem; font-weight: 700; text-transform: uppercase; color: var(--primary); letter-spacing: 0.1em; margin-bottom: 0.5rem; display: block; }
    .sec-title { font-size: 2.25rem; font-weight: 800; color: var(--dark); line-height: 1.3; margin-bottom: 0.8rem; }
    .sec-desc { color: var(--gray-600); font-size: 1rem; line-height: 1.7; }

    .section-app { padding: 6.5rem 0; background: var(--white); }
    .app-main-tabs { display: flex; justify-content: center; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 3rem; }
    .main-tab-btn { background: var(--gray-100); border: 1.5px solid var(--gray-200); padding: 0.7rem 1.4rem; border-radius: 50px; font-size: 0.88rem; font-weight: 700; color: var(--gray-800); cursor: pointer; transition: all 0.25s; display: flex; align-items: center; gap: 0.4rem; }
    .main-tab-btn.active, .main-tab-btn:hover { background: var(--primary); color: var(--white); border-color: var(--primary); box-shadow: var(--shadow-sm); transform: translateY(-2px); }
    .main-tab-btn.highlight-blue { background: #E0F2FE; border-color: #0284C7; color: #0369A1; }
    .main-tab-btn.highlight-blue.active, .main-tab-btn.highlight-blue:hover { background: #0284C7; color: var(--white); border-color: #0284C7; }
    .main-tab-btn.highlight-amber { background: #FEF3C7; border-color: #F59E0B; color: #B45309; }
    .main-tab-btn.highlight-amber.active, .main-tab-btn.highlight-amber:hover { background: #D97706; color: var(--white); border-color: #D97706; }
    
    .app-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 2rem; }
    .app-card { background: var(--white); border: 1px solid var(--gray-200); border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-sm); transition: all 0.3s; display: flex; flex-direction: column; }
    .app-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); border-color: rgba(21,88,214,0.35); }
    .app-img-wrap { height: 210px; overflow: hidden; position: relative; }
    .app-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
    .app-card:hover .app-img-wrap img { transform: scale(1.06); }
    .app-badge { position: absolute; top: 1rem; left: 1rem; background: rgba(15,23,42,0.85); color: var(--white); backdrop-filter: blur(4px); font-size: 0.75rem; font-weight: 700; padding: 0.35rem 0.8rem; border-radius: 4px; }
    
    .app-body { padding: 1.75rem; flex-grow: 1; display: flex; flex-direction: column; }
    .app-body h3 { font-size: 1.22rem; font-weight: 700; color: var(--dark); margin-bottom: 0.3rem; }
    .app-body p { font-size: 0.88rem; color: var(--gray-600); margin-bottom: 1.25rem; flex-grow: 1; line-height: 1.65; }
    .app-specs { background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 10px; padding: 0.85rem 1.1rem; font-size: 0.82rem; color: var(--gray-800); margin-bottom: 1.35rem; }
    .app-specs div { display: flex; justify-content: space-between; margin-bottom: 0.35rem; }
    .app-specs div:last-child { margin-bottom: 0; }
    .app-specs span.label { color: var(--gray-600); }
    .app-specs span.val { font-weight: 700; color: var(--primary); }
    .btn-card-action { display: flex; gap: 0.5rem; }
    .btn-detail { background: var(--gray-100); color: var(--gray-800); font-weight: 600; font-size: 0.85rem; padding: 0.65rem 1rem; border-radius: 8px; border: 1px solid var(--gray-200); cursor: pointer; flex: 1; text-align: center; transition: all 0.2s; }
    .btn-detail:hover { background: var(--gray-200); }

    /* ─── Promo Banners ─── */
    .section-banners { padding: 4.5rem 0; background: var(--gray-50); border-top: 1px solid var(--gray-200); border-bottom: 1px solid var(--gray-200); }
    .banners-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
    @media (max-width: 850px) { .banners-grid { grid-template-columns: 1fr; } }
    
    .promo-card { background: var(--white); border: 1px solid var(--gray-200); border-radius: var(--radius-lg); padding: 2.5rem; display: flex; flex-direction: column; justify-content: space-between; box-shadow: var(--shadow-sm); transition: all 0.3s; }
    .promo-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); border-color: var(--primary); }
    .promo-card.highlight { border-color: #FDBA74; background: linear-gradient(180deg, #FFF7ED 0%, #FFFFFF 100%); }
    .promo-card h4 { font-size: 1.45rem; font-weight: 800; color: var(--dark); margin-bottom: 0.65rem; }
    .promo-card p { font-size: 0.95rem; color: var(--gray-600); line-height: 1.7; margin-bottom: 1.75rem; }

    .section-prod { padding: 6.5rem 0; background: var(--white); }
    .prod-table-wrap { background: var(--white); border-radius: var(--radius-lg); border: 1px solid var(--gray-200); box-shadow: var(--shadow-sm); overflow-x: auto; margin-top: 2rem; }
    .prod-table { width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem; min-width: 850px; }
    .prod-table th { background: var(--dark); color: var(--white); font-weight: 700; padding: 1.1rem 1.25rem; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; }
    .prod-table td { padding: 1.1rem 1.25rem; border-bottom: 1px solid var(--gray-200); color: var(--gray-800); vertical-align: middle; }
    .prod-table tr:hover td { background: var(--primary-light); }
    .badge-prod { display: inline-block; padding: 0.25rem 0.6rem; border-radius: 4px; font-size: 0.72rem; font-weight: 700; }
    .badge-hygiene { background: #FCE7F3; color: #BE185D; }
    .badge-spec { background: #E0F2FE; color: #0284C7; }
    .badge-ev { background: #FEF3C7; color: #D97706; }
    .badge-weather { background: #E0F2FE; color: #0284C7; }
    .badge-struct { background: #FEF3C7; color: #D97706; }
    .badge-fire { background: #FEE2E2; color: #DC2626; }

    /* ─── Silicone Construction Calculators Hub (Dav Standards) ─── */
    .section-calc { padding: 6.5rem 0; background: linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%); border-top: 1px solid var(--gray-200); border-bottom: 1px solid var(--gray-200); }
    .calc-hub-tabs { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2.25rem; justify-content: center; }
    .calc-hub-tab-btn { background: var(--white); border: 1.5px solid var(--gray-200); padding: 0.75rem 1.25rem; border-radius: 50px; font-size: 0.88rem; font-weight: 700; color: var(--gray-700); cursor: pointer; transition: all 0.25s; display: inline-flex; align-items: center; gap: 0.45rem; }
    .calc-hub-tab-btn:hover, .calc-hub-tab-btn.active { background: var(--primary); color: var(--white); border-color: var(--primary); transform: translateY(-2px); box-shadow: 0 4px 12px rgba(21,88,214,0.25); }
    .calc-hub-tab-btn.active-accent, .calc-hub-tab-btn.active-accent.active { background: var(--accent); color: var(--white); border-color: var(--accent); }

    .calc-panel { display: none; }
    .calc-panel.active { display: block; }
    
    .calc-container { background: var(--white); border-radius: var(--radius-lg); border: 1px solid var(--gray-200); box-shadow: var(--shadow-md); overflow: hidden; display: grid; grid-template-columns: 1.15fr 0.85fr; }
    @media (max-width: 950px) { .calc-container { grid-template-columns: 1fr; } }
    .calc-inputs { padding: 3rem; }
    .calc-inputs h3 { font-size: 1.35rem; font-weight: 800; color: var(--dark); margin-bottom: 0.4rem; }
    .calc-inputs p { font-size: 0.88rem; color: var(--gray-600); margin-bottom: 1.75rem; line-height: 1.6; }
    .calc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
    @media (max-width: 550px) { .calc-grid { grid-template-columns: 1fr; } }
    .form-group { margin-bottom: 1.25rem; }
    .form-group label { display: block; font-size: 0.85rem; font-weight: 700; color: var(--gray-800); margin-bottom: 0.45rem; }
    .form-group input, .form-group select { width: 100%; padding: 0.8rem 1rem; border: 1px solid var(--gray-200); border-radius: 8px; font-size: 0.95rem; font-family: var(--font); background: var(--gray-50); transition: all 0.2s; }
    .form-group input:focus, .form-group select:focus { outline: none; border-color: var(--primary); background: var(--white); box-shadow: 0 0 0 3px rgba(21,88,214,0.15); }
    
    .calc-results { background: var(--dark); color: var(--white); padding: 3rem; display: flex; flex-direction: column; justify-content: space-between; }
    .calc-results h4 { font-size: 1.15rem; color: rgba(255,255,255,0.85); margin-bottom: 1.5rem; text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.75rem; }
    .res-metric { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; padding: 1.15rem; margin-bottom: 0.85rem; }
    .res-metric .res-label { font-size: 0.8rem; color: rgba(255,255,255,0.7); }
    .res-metric .res-num { font-size: 1.75rem; font-weight: 800; color: #38BDF8; margin-top: 0.2rem; font-family: var(--font-en); }
    .res-metric .res-num span { font-size: 0.9rem; font-weight: 500; color: rgba(255,255,255,0.8); margin-left: 0.35rem; font-family: var(--font); }
    .btn-transfer { background: var(--accent); color: var(--white); border: none; padding: 0.95rem; border-radius: 8px; font-weight: 700; font-size: 0.95rem; cursor: pointer; transition: all 0.2s; margin-top: 1.25rem; text-align: center; display: flex; align-items: center; justify-content: center; gap: 0.5rem; text-decoration: none; }
    .btn-transfer:hover { background: var(--accent-hover); transform: translateY(-1px); }

    .glueline-table { width: 100%; border-collapse: collapse; margin-top: 1rem; font-size: 0.85rem; }
    .glueline-table th { background: var(--dark); color: var(--white); padding: 0.65rem 0.85rem; font-weight: 700; text-align: center; font-size: 0.8rem; }
    .glueline-table td { padding: 0.65rem 0.85rem; border-bottom: 1px solid var(--gray-200); color: var(--gray-800); text-align: center; }
    .glueline-table tr:hover td { background: var(--primary-light); font-weight: 700; }

    /* Quick Footer Calc Hub Strip */
    .calc-footer-strip { background: linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%); color: var(--white); padding: 3.5rem 0; border-top: 1px solid rgba(255,255,255,0.1); }
    .calc-strip-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1.25rem; margin-top: 1.75rem; }
    .calc-strip-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; padding: 1.35rem; text-decoration: none; color: var(--white); transition: all 0.25s; display: flex; flex-direction: column; justify-content: space-between; }
    .calc-strip-card:hover { background: rgba(255,255,255,0.14); border-color: #38BDF8; transform: translateY(-4px); box-shadow: 0 10px 25px rgba(0,0,0,0.3); }
    .calc-strip-card h6 { font-size: 0.95rem; font-weight: 800; margin-bottom: 0.35rem; color: #38BDF8; display: flex; align-items: center; gap: 0.45rem; }
    .calc-strip-card p { font-size: 0.78rem; color: rgba(255,255,255,0.75); line-height: 1.5; }

    .section-process { padding: 6.5rem 0; background: var(--white); }
    .process-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 2rem; }
    .process-card { background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: var(--radius); padding: 2.25rem 1.5rem; text-align: center; transition: all 0.3s; }
    .process-card:hover { transform: translateY(-4px); border-color: var(--primary); box-shadow: var(--shadow-md); background: var(--white); }
    .process-num { width: 56px; height: 56px; border-radius: 50%; background: var(--primary); color: var(--white); font-weight: 800; font-size: 1.25rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.25rem; font-family: var(--font-en); }
    .process-card h4 { font-size: 1.15rem; font-weight: 700; color: var(--dark); margin-bottom: 0.6rem; }
    .process-card p { font-size: 0.85rem; color: var(--gray-600); line-height: 1.65; }

    .section-b2b { padding: 6.5rem 0; background: var(--gray-50); border-top: 1px solid var(--gray-200); }
    .b2b-wrap { max-width: 1040px; margin: 0 auto; background: var(--white); border: 1px solid var(--gray-200); border-radius: var(--radius-lg); padding: 3.5rem; box-shadow: var(--shadow-md); }
    .b2b-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.35rem; }
    @media (max-width: 650px) { .b2b-form-grid { grid-template-columns: 1fr; } }
    .b2b-form-grid .full { grid-column: span 2; }
    @media (max-width: 650px) { .b2b-form-grid .full { grid-column: span 1; } }

    .modal-backdrop { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(15,23,42,0.65); backdrop-filter: blur(4px); z-index: 2000; justify-content: center; align-items: center; padding: 1.5rem; }
    .modal-backdrop.active { display: flex; }
    .modal-box { background: var(--white); border-radius: var(--radius-lg); max-width: 680px; width: 100%; max-height: 90vh; overflow-y: auto; padding: 2.5rem; position: relative; box-shadow: var(--shadow-lg); }
    .modal-close { position: absolute; top: 1.5rem; right: 1.5rem; background: none; border: none; font-size: 1.5rem; color: var(--gray-600); cursor: pointer; }

    footer { background: var(--dark); color: rgba(255,255,255,0.75); padding: 5.5rem 0 2.5rem; font-size: 0.88rem; }
    .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr; gap: 3.5rem; margin-bottom: 3.5rem; }
    @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 550px) { .footer-grid { grid-template-columns: 1fr; } }
    .footer-col h5 { font-size: 0.95rem; font-weight: 700; color: var(--white); margin-bottom: 1.25rem; text-transform: uppercase; letter-spacing: 0.05em; }
    .footer-col ul li { margin-bottom: 0.65rem; }
    .footer-col ul li a { color: rgba(255,255,255,0.7); transition: color 0.2s; }
    .footer-col ul li a:hover { color: var(--white); }
    .footer-bottom { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 2rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; font-size: 0.8rem; }
  </style>
</head>
<body>

  <div class="top-bar">
    <div class="container top-bar-inner">
      <div class="top-bar-info">
        <span><i class="bi bi-building-check text-primary"></i> <strong>사업자등록번호:</strong> 비공개</span>
        <span><i class="bi bi-box-seam text-primary"></i> <strong>시편제작:</strong> ASTM D638/C1401</span>
        <span><i class="bi bi-palette text-primary"></i> <strong>색상칩:</strong> 실물 시편 & 샘플 신청</span>
        <span><i class="bi bi-file-earmark-pdf text-primary"></i> <strong>기술자료:</strong> TDS·MSDS·성적서 이메일 발송</span>
      </div>
      <div class="top-bar-links">
        <a href="/projects/kct/partner"><i class="bi bi-boxes text-accent"></i> <strong>KCT 파트너 포털</strong></a>
        <a href="/projects/kct/specimens"><i class="bi bi-box-seam-fill text-primary"></i> 시편제작 센터</a>
        <a href="/projects/kct/color-samples"><i class="bi bi-palette-fill text-accent"></i> <strong>색상칩 & 샘플요청</strong></a>
        <a href="/projects/kct/technical"><i class="bi bi-file-earmark-arrow-down-fill text-primary"></i> 기술자료 센터</a>
        <a href="/projects/kct/permits"><i class="bi bi-building-check text-primary"></i> 허가/착공 현장DB</a>
        <a href="/projects/kct/catalog"><i class="bi bi-grid-3x3-gap-fill text-accent"></i> <strong>디지털 카탈로그</strong></a>
        <a href="/projects/kct/sealants"><i class="bi bi-search-heart-fill text-accent"></i> <strong>실란트 추천 허브</strong></a>
        <a href="https://smartstore.naver.com/kconstrade/" target="_blank" rel="noopener"><i class="bi bi-bag-check"></i> 스마트스토어</a>
        <a href="/projects/kct#b2b-form"><i class="bi bi-chat-left-text-fill"></i> 온라인 견적문의</a>
        <a href="mailto:비공개"><i class="bi bi-envelope-fill"></i> 비공개</a>
        <button class="lang-btn" onclick="alert('English & Japanese multi-language portal is enabled.')"><i class="bi bi-globe"></i> KO / EN / JA</button>
      </div>
    </div>
  </div>

  <header>
    <div class="container nav-inner">
      <a href="/projects/kct" class="brand-logo">
        KCT <span style="font-weight:400; color:var(--gray-600); font-size:1.05rem;">DAvHAvE</span>
        <span class="brand-badge">GLOBAL SILICONE</span>
      </a>

      <nav class="nav-menu">
        <div class="nav-item has-mega">
          <a href="#applications" class="nav-link">적용산업 솔루션 (17대 분야) <i class="bi bi-chevron-down" style="font-size:0.75rem;"></i></a>
          <div class="mega-menu">
            <div class="mega-grid">
              
    <div class="mega-col">
      <h6>특수</h6>
      <ul>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('spec-marine')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 조선·해양 선박용 실란트
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('spec-railway')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 철도 & 고속차량용 실란트
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('spec-cleanroom')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 반도체 FAB & 제약 클린룸 실란트
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('spec-hydrogen')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 수소 모빌리티 & 연료전지 실란트
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('spec-bipv')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> BIPV(건물일체형태양광) & 스마트 글래스 실란트
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('spec-cold-storage')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 극저온 콜드체인 & 냉동물류창고 실란트
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('spec-timber')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 친환경 목조 건축 & CLT 패널 실란트
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('spec-aerospace-defense')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 방산·항공우주 초저휘발 실란트
          </a>
        </li></ul>
    </div>
    

    <div class="mega-col">
      <h6>ESS</h6>
      <ul>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ev-ul94-sealant')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> EV 배터리 팩용 UL 94 V-0 난연 실란트
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ev-thermal-gapfiller')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 배터리 열관리용 방열 갭필러 & 방열 겔
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ev-ctp-adhesive')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 셀-투-팩(CTP) 구조용 접착제
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ev-silicone-foam')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 난연 실리콘 폼 & 스펀지 가스켓
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ess-immersion-coolant')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 대용량 ESS용 침지식 실리콘 쿨런트 & 씰
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ev-thermal-barrier')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 배터리 모듈 내화 단열시트 & 절연 테이프
          </a>
        </li></ul>
    </div>
    

    <div class="mega-col">
      <h6>전자</h6>
      <ul>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('elec-aerospace')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 항공/우주용 실리콘
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('elec-telecom')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 통신장비용 실리콘
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('elec-auto-elec')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 자동차 전장용 실리콘
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('elec-appliances')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 가전제품용 실리콘
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('elec-semiconductor')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 반도체용 실리콘
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('elec-led')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> LED용 실리콘
          </a>
        </li></ul>
    </div>
    

    <div class="mega-col">
      <h6>자동차</h6>
      <ul>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('auto-elec-devices')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 자동차 전자 기기용 실리콘
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('auto-elastomer')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 자동차용 실리콘 엘라스토머
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('auto-hardcoat')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 자동차용 하드코팅
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('auto-urethane-additive')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 자동차용 우레탄 첨가제
          </a>
        </li></ul>
    </div>
    

    <div class="mega-col">
      <h6>뷰티</h6>
      <ul>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('beauty-color')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 컬러 코스메틱
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('beauty-hair')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 헤어 케어
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('beauty-skin')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 스킨 케어
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('beauty-sun')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 선 케어
          </a>
        </li></ul>
    </div>
    

    <div class="mega-col">
      <h6>건축</h6>
      <ul>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-interior-hygiene')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 실내 인테리어 & 타일 바이오 실란트
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-general')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 범용, 유리글레이징
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-ig')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 복층유리용
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-structural')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 구조 글레이징용 (SSG)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-window')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 창호용
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-weather')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 웨더용 (내후성)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-sanitary')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 욕실용, 방균
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-fire')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 방화용
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-civil')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 토목용
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-ind-adh')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 산업용(접착제 外)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-water-repellent')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 발수제
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-gasket')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 가스켓
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('bldg-roof-coating')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 실리콘 방수 코팅
          </a>
        </li></ul>
    </div>
    

    <div class="mega-col">
      <h6>산업</h6>
      <ul>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ind-consumer')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 소비재 (Consumer Goods)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ind-healthcare')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 헬스케어 (Healthcare)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ind-oilgas')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 오일 및 가스 (Oil & Gas)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ind-textile')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 섬유 및 가죽 (Textile & Leather)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ind-agriculture')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 농업용 (Agriculture)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ind-renewable')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 재생에너지 (Renewable Energy)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ind-furniture')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 가구·침구 및 카펫 (Furniture & Bedding)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ind-power')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 송전 및 배전 (Electrical Transmission)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ind-production')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 산업용 생산 (Industrial Production)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ind-tapes')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 테이프 & 라벨 (Tapes & Labels)
          </a>
        </li>
        <li>
          <a href="/projects/kct#applications" onclick="filterBySub('ind-tire')">
            <i class="bi bi-chevron-right" style="font-size:0.7rem; color:var(--primary);"></i> 타이어 및 고무 (Tire & Rubber)
          </a>
        </li></ul>
    </div>
    
            </div>
          </div>
        </div>
        <div class="nav-item"><a href="/projects/kct/specimens" class="nav-link"><i class="bi bi-box-seam-fill"></i> 시편제작 센터</a></div>
        <div class="nav-item"><a href="/projects/kct/color-samples" class="nav-link highlight"><i class="bi bi-palette-fill"></i> 색상칩 & 샘플요청</a></div>
        <div class="nav-item"><a href="/projects/kct/technical" class="nav-link"><i class="bi bi-file-earmark-arrow-down-fill text-primary"></i> 기술자료 센터</a></div>
        <div class="nav-item"><a href="/projects/kct/permits" class="nav-link"><i class="bi bi-building-check text-primary"></i> 허가/착공 현장DB</a></div>
        <div class="nav-item"><a href="/projects/kct/catalog" class="nav-link highlight"><i class="bi bi-grid-3x3-gap-fill"></i> 디지털 카탈로그</a></div>
        <div class="nav-item"><a href="/projects/kct/sealants" class="nav-link highlight"><i class="bi bi-search-heart-fill"></i> 실란트 추천 허브</a></div>
        <div class="nav-item"><a href="#products" class="nav-link">제품스펙 비교</a></div>
        <div class="nav-item"><a href="#calculator" class="nav-link">실리콘 계산기</a></div>
        <div class="nav-item"><a href="#process" class="nav-link">발주 프로세스</a></div>
        <div class="nav-item"><a href="#about" class="nav-link">회사소개</a></div>
      </nav>

      <div class="nav-actions">
        <a href="#b2b-form" class="btn-quote"><i class="bi bi-send-fill"></i> B2B 견적요청</a>
        <button class="nav-toggle-btn" id="kctNavToggle" aria-label="메뉴 열기">
          <i class="bi bi-list"></i>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile Slide Drawer -->
  <div class="drawer-backdrop" id="kctDrawerBackdrop"></div>
  <aside class="mobile-drawer" id="kctMobileDrawer" aria-label="모바일 네비게이션">
    <div class="drawer-header">
      <div style="font-weight:800; font-size:1.15rem; color:var(--dark); display:flex; align-items:center; gap:0.5rem;">
        <span>KCT 네비게이션</span>
        <span class="brand-badge">MENU</span>
      </div>
      <button class="drawer-close-btn" id="kctDrawerClose" aria-label="메뉴 닫기">
        <i class="bi bi-x-lg"></i>
      </button>
    </div>
    <div class="drawer-body">
      <ul class="drawer-nav-list">
        <li class="drawer-nav-item"><a href="/projects/kct/color-samples" class="highlight"><i class="bi bi-palette-fill"></i> <span>색상칩 시편 & 무료 샘플관</span> <span>→</span></a></li>
        <li class="drawer-nav-item"><a href="/projects/kct/technical" style="background:#F0F9FF; color:#0369A1;"><i class="bi bi-file-earmark-pdf-fill"></i> <span>기술자료(TDS/MSDS) 센터</span> <span>→</span></a></li>
        <li class="drawer-nav-item"><a href="/projects/kct/permits"><i class="bi bi-building-check"></i> <span>허가/착공 현장DB</span> <span>→</span></a></li>
        <li class="drawer-nav-item"><a href="/projects/kct/catalog" class="highlight"><i class="bi bi-grid-3x3-gap-fill"></i> <span>디지털 카탈로그 (아이패드 최적화)</span> <span>→</span></a></li>
        <li class="drawer-nav-item"><a href="/projects/kct/sealants" class="highlight"><i class="bi bi-search-heart-fill"></i> <span>실리콘 실란트 추천 허브 (52종 비교)</span> <span>→</span></a></li>
        <li class="drawer-nav-item"><a href="#calculator" onclick="closeKctDrawer()"><i class="bi bi-calculator"></i> <span>실리콘 조인트 계산기 2.0</span> <span>→</span></a></li>
        <li class="drawer-nav-item"><a href="#applications" onclick="closeKctDrawer()"><i class="bi bi-grid-3x3-gap-fill"></i> <span>17대 적용분야 솔루션</span> <span>→</span></a></li>
        <li class="drawer-nav-item"><a href="#products" onclick="closeKctDrawer()"><i class="bi bi-table"></i> <span>DavHave 제품스펙 비교</span> <span>→</span></a></li>
        <li class="drawer-nav-item"><a href="#process" onclick="closeKctDrawer()"><i class="bi bi-truck"></i> <span>직납 & 발주 프로세스</span> <span>→</span></a></li>
        <li class="drawer-nav-item"><a href="/projects"><i class="bi bi-grid-fill"></i> <span>DAVHAVE Projects 허브</span> <span>↗</span></a></li>
      </ul>

      <div style="margin-top:auto; padding-top:1.5rem; border-top:1px solid var(--gray-200);">
        <a href="#b2b-form" class="btn-quote" style="width:100%; justify-content:center; padding:0.9rem;" onclick="closeKctDrawer()">
          <i class="bi bi-send-fill"></i> B2B 대량 견적 요청
        </a>
      </div>
    </div>
  </aside>

  <section class="hero">
    <div class="container hero-content">
      <div class="hero-tag">
        <i class="bi bi-shield-shaded"></i> Dav Chemical & ARDEX SN+급 인테리어·배터리·건축 실리콘 솔루션
      </div>
      <h1>프리미엄 인테리어·타일 & 특수실란트<br/>실리콘 전문 소싱 및 글로벌 유통 솔루션</h1>
      <p>
        ARDEX SN+급 비초산형 타일 하이진 실란트, 선박 MED인증, 고속철도 EN45545 난연, EV 배터리 UL 94 V-0, 초고층 커튼월까지 52개 전문 분야 라인업을 공급합니다.<br/>
        <strong>실물 색상칩 시편 비교기 및 무료 샘플 요청 서비스</strong>를 통해 현장 맞춤 검토를 지원합니다.
      </p>
      <div class="hero-btns">
        <a href="/projects/kct/color-samples" class="btn-lg btn-accent"><i class="bi bi-palette-fill"></i> 색상칩 비교 & 샘플 요청</a>
        <a href="/projects/kct/technical" class="btn-lg btn-white"><i class="bi bi-file-earmark-arrow-down-fill"></i> 기술자료 센터 바로가기</a>
        <a href="#b2b-form" class="btn-lg btn-outline"><i class="bi bi-file-earmark-text"></i> B2B 견적 요청</a>
      </div>
    </div>
  </section>

  <div class="trust-bar">
    <div class="container trust-grid">
      <div class="trust-item">
        <div class="trust-icon"><i class="bi bi-palette-fill" style="color:var(--accent);"></i></div>
        <div class="trust-text">
          <h4>색상칩 시편 & 샘플 발송</h4>
          <p>현장 승인용 실물 시편 및 샘플 카트리지 지원</p>
        </div>
      </div>
      <div class="trust-item">
        <div class="trust-icon"><i class="bi bi-file-earmark-check-fill"></i></div>
        <div class="trust-text">
          <h4>기술자료 실시간 이메일 전송</h4>
          <p>TDS · MSDS · 공인 성적서 이메일 즉시 수신</p>
        </div>
      </div>
      <div class="trust-item">
        <div class="trust-icon"><i class="bi bi-stars"></i></div>
        <div class="trust-text">
          <h4>프리미엄 인테리어 하이진</h4>
          <p>비초산 무취 · 14종 타일 줄눈 컬러 매칭</p>
        </div>
      </div>
      <div class="trust-item">
        <div class="trust-icon"><i class="bi bi-truck"></i></div>
        <div class="trust-text">
          <h4>전국 현장 직납 배송</h4>
          <p>수도권 당일~익일, 전국 2~3일 내</p>
        </div>
      </div>
    </div>
  </div>

  <section id="applications" class="section-app">
    <div class="container">
      <div class="sec-header">
        <span class="sec-badge">Applications & Solutions</span>
        <h2 class="sec-title">17대 적용산업 및 52개 세부 솔루션</h2>
        <p class="sec-desc">실내 인테리어 타일 마감, 조선해양, 철도, 수소, 반도체 클린룸, ESS/EV 배터리, 건축 파사드 등 산업 전반의 고기능성 실리콘 자재를 즉시 탐색하세요.</p>
      </div>

      <div class="app-main-tabs">
        <button class="main-tab-btn active" onclick="filterByCat('all', this)"><i class="bi bi-grid-fill"></i> 전체보기 (52개 분야)</button>
        <button class="main-tab-btn highlight-blue" onclick="filterByCat('building', this)"><i class="bi bi-building"></i> 건축 & 실내 인테리어 (13개 분야)</button>
        <button class="main-tab-btn highlight-blue" onclick="filterByCat('specialty-silicone', this)"><i class="bi bi-shield-check"></i> 특수모빌리티·하이테크 (8개 분야)</button>
        <button class="main-tab-btn highlight-amber" onclick="filterByCat('ess-ev', this)"><i class="bi bi-battery-charging"></i> ESS & EV 배터리 (6개 분야)</button>
        <button class="main-tab-btn" onclick="filterByCat('electronics', this)"><i class="bi bi-cpu"></i> 전자·반도체 (6개 분야)</button>
        <button class="main-tab-btn" onclick="filterByCat('automotive', this)"><i class="bi bi-car-front"></i> 자동차 (4개 분야)</button>
        <button class="main-tab-btn" onclick="filterByCat('beauty', this)"><i class="bi bi-stars"></i> 뷰티&퍼스널케어 (4개 분야)</button>
        <button class="main-tab-btn" onclick="filterByCat('industrial-other', this)"><i class="bi bi-gear-wide-connected"></i> 산업·에너지·소비재 (11개 분야)</button>
      </div>

      <div class="app-grid" id="appGrid">
        
        <div class="app-card" data-cat="specialty-silicone" data-sub="spec-marine">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1697982889214-c6e8984833b5?auto=format&fit=crop&w=800&q=80" alt="조선·해양 선박용 실란트" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">특수</span>
          </div>
          <div class="app-body">
            <h3>조선·해양 선박용 실란트</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Marine & Offshore Sealant (MED/IMO)</span>
            <p>염분 해수, 강자외선, 선체 비틀림 진동을 견디며 선박 데크 코킹 및 수밀 해치를 밀봉하는 국제선박용품(MED/IMO) 형식승인 실란트.</p>
            <div class="app-specs">
              <div><span class="label">인증 규격:</span> <span class="val">MED / IMO 해사기구 난연 및 수밀 형식승인</span></div><div><span class="label">주요 제품:</span> <span class="val">Dav DavHave Marine / Marine Polyurethane</span></div><div><span class="label">적용 부위:</span> <span class="val">선박 티크 데크 줄눈, 수밀 해치 커버, 선체 글레이징</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('spec-marine')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('조선·해양 선박용 실란트')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="specialty-silicone" data-sub="spec-railway">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80" alt="철도 & 고속차량용 실란트" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">특수</span>
          </div>
          <div class="app-body">
            <h3>철도 & 고속차량용 실란트</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Railway & Rolling Stock Sealant (EN 45545-2)</span>
            <p>KTX/SRT 고속철도 및 지하철 전동차의 창문 직접 접합(Direct Glazing) 및 유럽 철도 화재안전 규격을 충족하는 고탄성 난연 실란트.</p>
            <div class="app-specs">
              <div><span class="label">화재안전 등급:</span> <span class="val">EN 45545-2 HL3 (최고 위험등급 인증)</span></div><div><span class="label">주요 제품:</span> <span class="val">High Modulus Rail Silicone / MS Polymer</span></div><div><span class="label">적용 부위:</span> <span class="val">고속철 전면 유리 접합, 승강문 기밀 씰, 지붕 공조부</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('spec-railway')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('철도 & 고속차량용 실란트')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="specialty-silicone" data-sub="spec-cleanroom">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1748349221526-33b51820b21e?auto=format&fit=crop&w=800&q=80" alt="반도체 FAB & 제약 클린룸 실란트" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">특수</span>
          </div>
          <div class="app-body">
            <h3>반도체 FAB & 제약 클린룸 실란트</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Cleanroom & Pharma Outgas-Free Sealant</span>
            <p>가소제 및 저분자 실록산 방출이 전혀 없어 초미세 웨이퍼 오염을 막고, VHP(과산화수소 훈증 소독)에 내성을 지닌 초저VOC 무기 실란트.</p>
            <div class="app-specs">
              <div><span class="label">청정도 대응:</span> <span class="val">ISO 14644-1 Class 1, Zero-Outgassing</span></div><div><span class="label">주요 제품:</span> <span class="val">Ultra-pure Cleanroom Neutral Silicone</span></div><div><span class="label">적용 부위:</span> <span class="val">반도체 FAB 패널 조인트, 제약/바이오 무균실 벽체 줄눈</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('spec-cleanroom')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('반도체 FAB & 제약 클린룸 실란트')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="specialty-silicone" data-sub="spec-hydrogen">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1654334036169-840615ab6a34?auto=format&fit=crop&w=800&q=80" alt="수소 모빌리티 & 연료전지 실란트" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">특수</span>
          </div>
          <div class="app-body">
            <h3>수소 모빌리티 & 연료전지 실란트</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Hydrogen Fuel Cell & Stack Gasket</span>
            <p>가장 미세한 수소(H2) 기체의 극미세 누출을 완벽 차단하고 강산성 전해질 환경을 견디는 연료전지 스택 분리판 전용 액상 실리콘 가스켓.</p>
            <div class="app-specs">
              <div><span class="label">기밀 성능:</span> <span class="val">수소 투과 계수 최소화, 내열·내산성</span></div><div><span class="label">주요 제품:</span> <span class="val">Liquid Silicone Rubber (LSR) for Bipolar Plate</span></div><div><span class="label">적용 부위:</span> <span class="val">FCEV 수소차 스택 분리판 가스켓, 수소 배관 씰링</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('spec-hydrogen')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('수소 모빌리티 & 연료전지 실란트')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="specialty-silicone" data-sub="spec-bipv">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=800&q=80" alt="BIPV(건물일체형태양광) & 스마트 글래스 실란트" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">특수</span>
          </div>
          <div class="app-body">
            <h3>BIPV(건물일체형태양광) & 스마트 글래스 실란트</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">BIPV & Smart Electrochromic Glazing Sealant</span>
            <p>건물일체형 태양광(BIPV) 파사드 및 스마트 틴팅 글래스(PDLC/EC)의 전극 부식을 막고 30년 이상의 옥외 절연 기밀을 유지하는 특수 실란트.</p>
            <div class="app-specs">
              <div><span class="label">절연 내력:</span> <span class="val">> 20 kV/mm, 전극 부식 방지 중성 배합</span></div><div><span class="label">주요 제품:</span> <span class="val">Solar BIPV Edge Sealant & Potting</span></div><div><span class="label">적용 부위:</span> <span class="val">BIPV 모듈 테두리, 스마트 글래스 전극 엣지 실링</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('spec-bipv')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('BIPV(건물일체형태양광) & 스마트 글래스 실란트')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="specialty-silicone" data-sub="spec-cold-storage">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" alt="극저온 콜드체인 & 냉동물류창고 실란트" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">특수</span>
          </div>
          <div class="app-body">
            <h3>극저온 콜드체인 & 냉동물류창고 실란트</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Deep Freeze & Cold Storage Joint Sealant</span>
            <p>영하 -40℃ ~ -60℃의 급속 냉동 물류 환경에서도 경화 균열 없이 100% 탄성을 유지하여 냉기 유출과 결로를 차단하는 저온 전용 실란트.</p>
            <div class="app-specs">
              <div><span class="label">사용 온도 범위:</span> <span class="val">-60℃ ~ 150℃ (극저온 탄성 유지)</span></div><div><span class="label">주요 제품:</span> <span class="val">Low-temperature Elastic Silicone Sealant</span></div><div><span class="label">적용 부위:</span> <span class="val">냉동/냉장창고 샌드위치 패널 조인트, 급속동결실 바닥</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('spec-cold-storage')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('극저온 콜드체인 & 냉동물류창고 실란트')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="specialty-silicone" data-sub="spec-timber">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1769721143812-3cb8ae1ca8ed?auto=format&fit=crop&w=800&q=80" alt="친환경 목조 건축 & CLT 패널 실란트" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">특수</span>
          </div>
          <div class="app-body">
            <h3>친환경 목조 건축 & CLT 패널 실란트</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Mass Timber & CLT Construction Sealant</span>
            <p>목재의 습도 팽창·수축을 유연하게 추종하며 목재 표면에 오일 오염을 남기지 않고 수증기 통기성(Breathable)을 제공하는 친환경 실란트.</p>
            <div class="app-specs">
              <div><span class="label">통기성/비오염:</span> <span class="val">수증기 투과성 우수, 목재 비오염 무변색</span></div><div><span class="label">주요 제품:</span> <span class="val">Breathable Hybrid Polymer / Timber Sealant</span></div><div><span class="label">적용 부위:</span> <span class="val">대단면 CLT 목조 빌딩 접합부, 중목구조 기둥/보 줄눈</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('spec-timber')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('친환경 목조 건축 & CLT 패널 실란트')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="specialty-silicone" data-sub="spec-aerospace-defense">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" alt="방산·항공우주 초저휘발 실란트" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">특수</span>
          </div>
          <div class="app-body">
            <h3>방산·항공우주 초저휘발 실란트</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Aerospace & Defense Space-Grade Low Outgassing</span>
            <p>우주 진공 환경에서 휘발성 응축 물질이 방출되지 않아 광학 센서 오염을 방지하는 NASA 규격 우주항공·방위산업 전용 초순도 실란트.</p>
            <div class="app-specs">
              <div><span class="label">NASA 규격:</span> <span class="val">ASTM E595 (CVCM < 0.1%, TML < 1.0%)</span></div><div><span class="label">주요 제품:</span> <span class="val">Space-Grade Ultra-Low Outgassing RTV Silicone</span></div><div><span class="label">적용 부위:</span> <span class="val">인공위성 광학 페이로드 마운팅, 군용 레이더 돔 실링</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('spec-aerospace-defense')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('방산·항공우주 초저휘발 실란트')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="ess-ev" data-sub="ev-ul94-sealant">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80" alt="EV 배터리 팩용 UL 94 V-0 난연 실란트" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">ESS</span>
          </div>
          <div class="app-body">
            <h3>EV 배터리 팩용 UL 94 V-0 난연 실란트</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">UL-94 V0 Flame Retardant Battery Pack Sealant</span>
            <p>화재 시 10초 이내 자기소화 및 보호 차르(Char) 층을 형성하여 열폭주 전파를 차단하고 IP67/IP68 방수를 완벽 보장하는 1액형/2액형 난연 RTV 실리콘.</p>
            <div class="app-specs">
              <div><span class="label">난연 등급:</span> <span class="val">UL 94 V-0 인증 (화염 방울 없음)</span></div><div><span class="label">주요 제품:</span> <span class="val">Dav DavHave / KCT EV-Guard 94V0</span></div><div><span class="label">적용 부위:</span> <span class="val">배터리 팩 상하부 커버 하우징 실링, 부스바 절연</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ev-ul94-sealant')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('EV 배터리 팩용 UL 94 V-0 난연 실란트')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="ess-ev" data-sub="ev-thermal-gapfiller">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80" alt="배터리 열관리용 방열 갭필러 & 방열 겔" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">ESS</span>
          </div>
          <div class="app-body">
            <h3>배터리 열관리용 방열 갭필러 & 방열 겔</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Thermal Conductive Gap Filler & Gel</span>
            <p>배터리 셀과 냉각 플레이트(Chiller Plate) 사이의 공극을 완벽 충진하여 초고속 열전도를 실현하고 셀 수명을 연장하는 액상 방열 갭필러.</p>
            <div class="app-specs">
              <div><span class="label">열전도율:</span> <span class="val">1.5 ~ 4.0 W/m·K (고열전도 세라믹 필러)</span></div><div><span class="label">주요 제품:</span> <span class="val">2-Part Silicone Thermal Gap Filler</span></div><div><span class="label">적용 부위:</span> <span class="val">셀-냉각판 사이 인터페이스, BMS 보드 방열</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ev-thermal-gapfiller')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('배터리 열관리용 방열 갭필러 & 방열 겔')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="ess-ev" data-sub="ev-ctp-adhesive">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80" alt="셀-투-팩(CTP) 구조용 접착제" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">ESS</span>
          </div>
          <div class="app-body">
            <h3>셀-투-팩(CTP) 구조용 접착제</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Cell-to-Pack (CTP) Structural Adhesive</span>
            <p>배터리 셀과 트레이를 모듈 없이 직접 영구 결합하여 에너지 밀도를 극대화하고 주행 진동 충격을 흡수하는 고강도 탄성 접착제.</p>
            <div class="app-specs">
              <div><span class="label">인장 전단 강도:</span> <span class="val">> 8.0 MPa, 우수한 피로 내구성</span></div><div><span class="label">주요 제품:</span> <span class="val">High Modulus Structural Silicone / Epoxy</span></div><div><span class="label">적용 부위:</span> <span class="val">원통형/각형 셀 하우징 고정, CTP/CTC 팩 접착</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ev-ctp-adhesive')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('셀-투-팩(CTP) 구조용 접착제')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="ess-ev" data-sub="ev-silicone-foam">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" alt="난연 실리콘 폼 & 스펀지 가스켓" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">ESS</span>
          </div>
          <div class="app-body">
            <h3>난연 실리콘 폼 & 스펀지 가스켓</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Flame Retardant Silicone Foam & Gasket</span>
            <p>배터리 셀 충·방전 팽창(Swelling)을 완벽 흡수하고 셀 간 화염 전이를 물리적으로 격리하는 초경량 난연 실리콘 폼.</p>
            <div class="app-specs">
              <div><span class="label">압축 복원률:</span> <span class="val">< 5% Compression Set (영구 탄성 유지)</span></div><div><span class="label">주요 제품:</span> <span class="val">Low-density Silicone Foam Sheet</span></div><div><span class="label">적용 부위:</span> <span class="val">셀 간 단열 쿠션 패드, 배터리 팩 엔클로저 가스켓</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ev-silicone-foam')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('난연 실리콘 폼 & 스펀지 가스켓')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="ess-ev" data-sub="ess-immersion-coolant">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1742899273038-67ff67477663?auto=format&fit=crop&w=800&q=80" alt="대용량 ESS용 침지식 실리콘 쿨런트 & 씰" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">ESS</span>
          </div>
          <div class="app-body">
            <h3>대용량 ESS용 침지식 실리콘 쿨런트 & 씰</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Immersion Silicone Coolant & Seal for ESS</span>
            <p>대용량 컨테이너형 ESS 랙의 액침 냉각(Immersion Cooling)에 최적화된 초저점도 무독성 절연 실리콘 유체 및 내화학 침지 씰링.</p>
            <div class="app-specs">
              <div><span class="label">절연 파괴 전압:</span> <span class="val">> 40 kV/2.5mm, 불연성</span></div><div><span class="label">주요 제품:</span> <span class="val">Dielectric Immersion Coolant & FVMQ Seal</span></div><div><span class="label">적용 부위:</span> <span class="val">ESS 배터리 랙 직접 침지 냉각, 냉매 배관 씰링</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ess-immersion-coolant')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('대용량 ESS용 침지식 실리콘 쿨런트 & 씰')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="ess-ev" data-sub="ev-thermal-barrier">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1717386255773-1e3037c81788?auto=format&fit=crop&w=800&q=80" alt="배터리 모듈 내화 단열시트 & 절연 테이프" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">ESS</span>
          </div>
          <div class="app-body">
            <h3>배터리 모듈 내화 단열시트 & 절연 테이프</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Battery Thermal Barrier Sheet & PI Tape</span>
            <p>1,000℃ 이상의 화염 제트 분사에도 관통되지 않는 세라믹/실리콘 복합 단열시트 및 고전압 배터리 절연 테이프.</p>
            <div class="app-specs">
              <div><span class="label">내열 온도:</span> <span class="val">최대 1,200℃ 순간 화염 저항</span></div><div><span class="label">주요 제품:</span> <span class="val">Ceramic-Silicone Barrier Sheet, PI Tape</span></div><div><span class="label">적용 부위:</span> <span class="val">배터리 팩 상부 방화 시트, 모듈 층간 방화벽</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ev-thermal-barrier')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('배터리 모듈 내화 단열시트 & 절연 테이프')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="electronics" data-sub="elec-aerospace">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" alt="항공/우주용 실리콘" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">전자</span>
          </div>
          <div class="app-body">
            <h3>항공/우주용 실리콘</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Silicone for Aerospace</span>
            <p>극한의 고온·저온 및 방사선, 진공 환경을 견디는 항공우주 및 위성 부품 전용 특수 실링·포팅재.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">극저온/초고온 안정성 (-100℃ ~ 300℃)</span></div><div><span class="label">주요 제품:</span> <span class="val">DavHave 특수 항공 실리콘</span></div><div><span class="label">적용 부위:</span> <span class="val">인공위성 전자 모듈, 항공기 엔진 실링, 센서 포팅</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('elec-aerospace')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('항공/우주용 실리콘')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="electronics" data-sub="elec-telecom">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80" alt="통신장비용 실리콘" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">전자</span>
          </div>
          <div class="app-body">
            <h3>통신장비용 실리콘</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Silicones for Telecommunication</span>
            <p>5G/6G 기지국 및 중계기의 고발열 해소, 수분 차단 및 전자기파 간섭(EMI) 차폐 실링 솔루션.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">고방열 열전도율 (Thermal Conductivity)</span></div><div><span class="label">주요 제품:</span> <span class="val">방열 겔(Gel), 방열 그리스, RTV 실란트</span></div><div><span class="label">적용 부위:</span> <span class="val">5G 안테나 모듈, 통신 중계기 케이스 방수 실링</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('elec-telecom')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('통신장비용 실리콘')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="electronics" data-sub="elec-auto-elec">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80" alt="자동차 전장용 실리콘" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">전자</span>
          </div>
          <div class="app-body">
            <h3>자동차 전장용 실리콘</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Automotive Electronics Silicone</span>
            <p>전기차 배터리 팩, 인버터, 자율주행 센서(LiDAR/Radar)의 내진동 접착 및 방열 포팅.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">난연 UL 94 V-0 인증, 절연 내력 우수</span></div><div><span class="label">주요 제품:</span> <span class="val">Dav DavHave 2액형 방열 포팅재</span></div><div><span class="label">적용 부위:</span> <span class="val">EV 배터리 모듈 실링, ECU 케이스 접착</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('elec-auto-elec')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('자동차 전장용 실리콘')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="electronics" data-sub="elec-appliances">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80" alt="가전제품용 실리콘" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">전자</span>
          </div>
          <div class="app-body">
            <h3>가전제품용 실리콘</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Home Appliances Silicone</span>
            <p>세탁기, 냉장고, 식기세척기, 오븐 등 백색 가전의 고내열 가스켓 및 방수 실링 접착제.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">FDA 식품접촉 안전 등급, 무독성 무취</span></div><div><span class="label">주요 제품:</span> <span class="val">LSR 사출 실리콘, RTV 가스켓</span></div><div><span class="label">적용 부위:</span> <span class="val">스팀오븐 도어 실링, 세탁기 드럼 댐퍼, 냉장고 도어</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('elec-appliances')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('가전제품용 실리콘')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="electronics" data-sub="elec-semiconductor">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80" alt="반도체용 실리콘" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">전자</span>
          </div>
          <div class="app-body">
            <h3>반도체용 실리콘</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Silicones for Semiconductor</span>
            <p>초미세 반도체 패키징, 다이 캐리어, 웨이퍼 이송용 초순도 실리콘 엘라스토머 및 겔.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">초저이온 불순물, 아웃가스(Outgassing) 최소화</span></div><div><span class="label">주요 제품:</span> <span class="val">Semiconductor Die Carrier, SiC 부품 코팅</span></div><div><span class="label">적용 부위:</span> <span class="val">웨이퍼 이송 캐리어, 반도체 칩 보호 코팅</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('elec-semiconductor')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('반도체용 실리콘')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="electronics" data-sub="elec-led">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1572249930263-64fc5bbdb14b?auto=format&fit=crop&w=800&q=80" alt="LED용 실리콘" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">전자</span>
          </div>
          <div class="app-body">
            <h3>LED용 실리콘</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Silicones for LED Encapsulant</span>
            <p>고출력 LED 및 자동차 조명용 고투명 봉지재(Encapsulant) 및 고반사 화이트 실리콘.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">고굴절률 (Refractive Index > 1.5), 내황변성</span></div><div><span class="label">주요 제품:</span> <span class="val">LED 봉지재, White Reflector 실리콘</span></div><div><span class="label">적용 부위:</span> <span class="val">헤드램프 LED 패키지, 마이크로 LED 디스플레이</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('elec-led')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('LED용 실리콘')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="automotive" data-sub="auto-elec-devices">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80" alt="자동차 전자 기기용 실리콘" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">자동차</span>
          </div>
          <div class="app-body">
            <h3>자동차 전자 기기용 실리콘</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Silicones for Automotive Devices</span>
            <p>차량용 네비게이션, 인포테인먼트 디스플레이 OCR 광학 접착 및 카메라 모듈 실링.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">고투명 광학 접착(LOCA), 충격 흡수</span></div><div><span class="label">주요 제품:</span> <span class="val">Optical Clear Silicone Gel</span></div><div><span class="label">적용 부위:</span> <span class="val">CID 디스플레이 접합, ADAS 전방 카메라 실링</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('auto-elec-devices')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('자동차 전자 기기용 실리콘')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="automotive" data-sub="auto-elastomer">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80" alt="자동차용 실리콘 엘라스토머" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">자동차</span>
          </div>
          <div class="app-body">
            <h3>자동차용 실리콘 엘라스토머</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Automotive Silicone Elastomers</span>
            <p>터보차저 호스, 점화 플러그 부트, 와이어링 하네스 커넥터 실링용 고인열 실리콘 고무.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">엔진오일/냉각수 저항성, 고탄성 복원율</span></div><div><span class="label">주요 제품:</span> <span class="val">FVMQ(불소실리콘), HTV 고무</span></div><div><span class="label">적용 부위:</span> <span class="val">인터쿨러 호스, 커넥터 방수 씰, O-링</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('auto-elastomer')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('자동차용 실리콘 엘라스토머')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="automotive" data-sub="auto-hardcoat">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" alt="자동차용 하드코팅" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">자동차</span>
          </div>
          <div class="app-body">
            <h3>자동차용 하드코팅</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Automotive Hardcoat</span>
            <p>폴리카보네이트(PC) 헤드램프 렌즈 및 글레이징의 스크래치 방지, 자외선 내후성 실록산 하드코팅.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">내스크래치성 연필경도 > 4H, UV 차단</span></div><div><span class="label">주요 제품:</span> <span class="val">Thermal-cure Siloxane Hardcoat</span></div><div><span class="label">적용 부위:</span> <span class="val">자동차 헤드램프 커버, PC 윈도우 글레이징</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('auto-hardcoat')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('자동차용 하드코팅')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="automotive" data-sub="auto-urethane-additive">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80" alt="자동차용 우레탄 첨가제" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">자동차</span>
          </div>
          <div class="app-body">
            <h3>자동차용 우레탄 첨가제</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Urethane Additives for Automotive</span>
            <p>차량용 시트 쿠션, 헤드레스트, 흡차음재의 균일한 셀 구조 형성을 돕는 실리콘 계면활성제.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">저VOC / 저냄새 친환경 폼 안정제</span></div><div><span class="label">주요 제품:</span> <span class="val">Silicone Surfactant for PU Foam</span></div><div><span class="label">적용 부위:</span> <span class="val">자동차 시트 폼, 핸들 성형, 소음 흡음재</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('auto-urethane-additive')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('자동차용 우레탄 첨가제')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="beauty" data-sub="beauty-color">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80" alt="컬러 코스메틱" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">뷰티</span>
          </div>
          <div class="app-body">
            <h3>컬러 코스메틱</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Color Cosmetics</span>
            <p>파운데이션, 립스틱, 마스카라의 롱래스팅(지속력), 피지 저항성 및 뭉침 방지 레진 블렌드.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">피막 형성능, 우수한 내수성 및 색소 분산력</span></div><div><span class="label">주요 제품:</span> <span class="val">Silicone Resin Blend, Alkyl Silicone</span></div><div><span class="label">적용 부위:</span> <span class="val">쿠션 팩트, 립스틱, 아이라이너</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('beauty-color')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('컬러 코스메틱')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="beauty" data-sub="beauty-hair">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80" alt="헤어 케어" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">뷰티</span>
          </div>
          <div class="app-body">
            <h3>헤어 케어</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Hair Care</span>
            <p>샴푸, 린스, 헤어 에센스의 모발 부드러움, 열 보호, 윤기 및 정전기 방지 아미노 실리콘 에멀전.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">손상모 케어, 뛰어난 컨디셔닝 효과</span></div><div><span class="label">주요 제품:</span> <span class="val">Amino Silicone Fluid, Gum Blend</span></div><div><span class="label">적용 부위:</span> <span class="val">헤어 세럼, 트리트먼트, 염색약</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('beauty-hair')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('헤어 케어')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="beauty" data-sub="beauty-skin">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80" alt="스킨 케어" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">뷰티</span>
          </div>
          <div class="app-body">
            <h3>스킨 케어</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Skin Care</span>
            <p>수분크림, 로션, 세럼의 실크처럼 매끄러운 발림성과 벨벳 피니시를 선사하는 엘라스토머 겔.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">매트한 마무리감, 모공 블러 효과</span></div><div><span class="label">주요 제품:</span> <span class="val">Silicone Elastomer Gel, Powder</span></div><div><span class="label">적용 부위:</span> <span class="val">수분 프라이머, 안티에이징 크림, BB크림</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('beauty-skin')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('스킨 케어')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="beauty" data-sub="beauty-sun">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" alt="선 케어" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">뷰티</span>
          </div>
          <div class="app-body">
            <h3>선 케어</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Sun Care</span>
            <p>자외선 차단제의 백탁 현상 방지, 유기/무기 자외선 차단 필터 균일 분산 및 워터프루프 유지.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">땀/물에 강한 방수막, 백탁 억제</span></div><div><span class="label">주요 제품:</span> <span class="val">Acrylate Silicone, W/Si 유화제</span></div><div><span class="label">적용 부위:</span> <span class="val">선크림, 선스틱, 워터프루프 선스프레이</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('beauty-sun')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('선 케어')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-interior-hygiene">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80" alt="실내 인테리어 & 타일 바이오 실란트" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>실내 인테리어 & 타일 바이오 실란트</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Premium Interior & Tile Hygiene Silicone (ARDEX SN+ Grade)</span>
            <p>위생이 중요한 욕실, 주방, 거실 타일 및 천연 대리석 코너 조인트용 비초산형 프리미엄 하이진 실란트. 자극적인 냄새가 없고 변색/황변이 없으며 14가지 타일 줄눈 매칭 색상 지원.</p>
            <div class="app-specs">
              <div><span class="label">경화 방식 / 특성:</span> <span class="val">비초산형 중성경화, 무취, 곰팡이 저항성 최고 등급</span></div><div><span class="label">주요 제품:</span> <span class="val">ARDEX SN PLUS / KCT Interior Hygiene Bio</span></div><div><span class="label">적용 부위:</span> <span class="val">욕실 코너 줄눈, 타일-타일 조인트, 욕조·싱크대·세면대 실링, 이질재 접합부</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-interior-hygiene')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('실내 인테리어 & 타일 바이오 실란트')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-general">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" alt="범용, 유리글레이징" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>범용, 유리글레이징</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">General Glass Glazing</span>
            <p>유리와 알루미늄/스틸 프레임 간의 표준 글레이징 접착 및 기밀 수밀 유지 실란트.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">무초산 중성경화, 우수한 접착력</span></div><div><span class="label">주요 제품:</span> <span class="val">Dav DavHave 789 / KCT Neutral</span></div><div><span class="label">적용 부위:</span> <span class="val">상가 유리, 파티션, 창호 유리 테두리</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-general')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('범용, 유리글레이징')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-ig">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80" alt="복층유리용" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>복층유리용</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Insulating Glass Secondary Seal</span>
            <p>아르곤 단열 가스 누출을 막고 유리의 구조적 일체성을 보장하는 고탄성 2차 실란트.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">가스 투과도 최저, EN 1279 인증</span></div><div><span class="label">주요 제품:</span> <span class="val">Dav DavHave 3362 / 3363</span></div><div><span class="label">적용 부위:</span> <span class="val">로이 복층유리, 3중 복층유리 에지 실링</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-ig')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('복층유리용')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-structural">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1523477593243-78bbf626fd3b?auto=format&fit=crop&w=800&q=80" alt="구조 글레이징용 (SSG)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>구조 글레이징용 (SSG)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Structural Glazing Sealant</span>
            <p>프레임 없이 유리와 메탈을 영구 접착하여 외풍압과 지진 하중을 견디는 초고강도 실리콘.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">인장강도 2.4 MPa, ASTM C1184</span></div><div><span class="label">주요 제품:</span> <span class="val">Dav DavHave 983 / 895</span></div><div><span class="label">적용 부위:</span> <span class="val">초고층 빌딩 4면 지지 커튼월 시스템</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-structural')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('구조 글레이징용 (SSG)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-window">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" alt="창호용" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>창호용</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Window Perimeter Sealant</span>
            <p>알루미늄/PVC 창호와 콘크리트 골조 사이의 빗물 누수를 차단하고 신축을 흡수하는 창호 전용 실란트.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">변위추종 ±35%, 우수한 내후성</span></div><div><span class="label">주요 제품:</span> <span class="val">Dav 791 / KCT Window Perimeter</span></div><div><span class="label">적용 부위:</span> <span class="val">아파트/빌딩 외벽 창호 주위 조인트</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-window')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('창호용')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-weather">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=800&q=80" alt="웨더용 (내후성)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>웨더용 (내후성)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Weatherproofing Silicone</span>
            <p>석재, 알루미늄 복합패널 외벽의 오염(Staining)을 방지하고 자외선을 영구 견디는 외장 실란트.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">비오염성 (Non-staining), ±50% 변위</span></div><div><span class="label">주요 제품:</span> <span class="val">Dav DavHave 991 / 791</span></div><div><span class="label">적용 부위:</span> <span class="val">석재 외벽 줄눈, 복합판넬 익스팬션 조인트</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-weather')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('웨더용 (내후성)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-sanitary">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80" alt="욕실용, 방균" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>욕실용, 방균</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Sanitary & Anti-fungal</span>
            <p>강력한 항균 배합으로 물때와 곰팡이 번식을 원천 차단하는 위생 실리콘.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">곰팡이 저항성 최고 0등급 (ASTM G21)</span></div><div><span class="label">주요 제품:</span> <span class="val">KCT Bio Sanitary Silicone</span></div><div><span class="label">적용 부위:</span> <span class="val">욕조 테두리, 세면대, 싱크대, 클린룸</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-sanitary')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('욕실용, 방균')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-fire">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80" alt="방화용" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>방화용</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Firestop Silicone</span>
            <p>화재 발생 시 최대 4시간 내화 차단 성능으로 화염과 유독가스를 차단하는 건축법 필수 자재.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">KS F 2257 2~4시간 내화 인증</span></div><div><span class="label">주요 제품:</span> <span class="val">KCT Firestop 700</span></div><div><span class="label">적용 부위:</span> <span class="val">방화벽 파이프 관통부, 엘리베이터 방화구획</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-fire')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('방화용')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-civil">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80" alt="토목용" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>토목용</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Civil Engineering Joint</span>
            <p>콘크리트 고속도로, 공항 활주로, 교량 신축이음부의 자가수평(Self-leveling) 토목 실란트.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">중차량 하중 저항, 염화칼슘 내약품성</span></div><div><span class="label">주요 제품:</span> <span class="val">KCT Highway SL Joint</span></div><div><span class="label">적용 부위:</span> <span class="val">고속도로 슬래브 줄눈, 교량 접속부</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-civil')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('토목용')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-ind-adh">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80" alt="산업용(접착제 外)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>산업용(접착제 外)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Industrial Structural Adhesive</span>
            <p>건축용 금속 브라켓, 승강기 패널, 복합재 부착을 위한 고강도 탄성 접착제.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">진동 흡수 및 고전단 접착력</span></div><div><span class="label">주요 제품:</span> <span class="val">KCT Industrial MS / Silicone</span></div><div><span class="label">적용 부위:</span> <span class="val">엘리베이터 카 벽체 접착, 금속 외장재 조립</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-ind-adh')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('산업용(접착제 外)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-water-repellent">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1711291067433-7de89a073168?auto=format&fit=crop&w=800&q=80" alt="발수제" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>발수제</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Silicone Water Repellent</span>
            <p>적벽돌, 콘크리트, 석재 외벽 내부로 빗물 침투를 막고 통기성을 유지하는 실리콘 침투성 발수제.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">무색 투명, 백화 방지, 통기성 유지</span></div><div><span class="label">주요 제품:</span> <span class="val">KCT Silane/Siloxane Water Repellent</span></div><div><span class="label">적용 부위:</span> <span class="val">벽돌 조적조 외벽, 노출 콘크리트 외벽</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-water-repellent')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('발수제')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-gasket">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" alt="가스켓" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>가스켓</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Silicone Gasket</span>
            <p>커튼월 및 고급 알루미늄 창호의 영구 기밀을 유지하는 고내후성 압출 실리콘 가스켓.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">영구 압축줄음률(Compression Set) 최소화</span></div><div><span class="label">주요 제품:</span> <span class="val">Extruded Silicone Gasket Profile</span></div><div><span class="label">적용 부위:</span> <span class="val">커튼월 프레임 완충재, 시스템 창호 수밀 씰</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-gasket')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('가스켓')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="building" data-sub="bldg-roof-coating">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" alt="실리콘 방수 코팅" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">건축</span>
          </div>
          <div class="app-body">
            <h3>실리콘 방수 코팅</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Silicone Waterproof Coating</span>
            <p>기존 우레탄 방수 대비 수명이 2배 이상 긴 옥상 및 외벽 100% 무이음 실리콘 도막 방수제.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">자외선 분해 없음, 고반사 쿨루프 효과</span></div><div><span class="label">주요 제품:</span> <span class="val">KCT Silicone Liquid Roof Coating</span></div><div><span class="label">적용 부위:</span> <span class="val">공장 지붕, 빌딩 옥상, 노후 방수면 리모델링</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('bldg-roof-coating')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('실리콘 방수 코팅')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="industrial-other" data-sub="ind-consumer">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80" alt="소비재 (Consumer Goods)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">산업</span>
          </div>
          <div class="app-body">
            <h3>소비재 (Consumer Goods)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Silicone for Consumer Goods</span>
            <p>유아용 젖꼭지, 주방 조리도구, 친환경 식품 밀폐용기 가스켓용 무독성 액상 실리콘(LSR).</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">BPA Free, FDA / LFGB 유럽 식품용기 인증</span></div><div><span class="label">주요 제품:</span> <span class="val">LSR Injection Grade</span></div><div><span class="label">적용 부위:</span> <span class="val">유아용품, 친환경 조리도구, 식품 패키징</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ind-consumer')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('소비재 (Consumer Goods)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="industrial-other" data-sub="ind-healthcare">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80" alt="헬스케어 (Healthcare)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">산업</span>
          </div>
          <div class="app-body">
            <h3>헬스케어 (Healthcare)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Medical & Healthcare Silicone</span>
            <p>의료용 튜브, 인공호흡기 마스크, 피부 부착용 소프트 실리콘 접착제(PSA).</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">생체 적합성 ISO 10993, 무자극 피부접착</span></div><div><span class="label">주요 제품:</span> <span class="val">Medical Grade Silicone</span></div><div><span class="label">적용 부위:</span> <span class="val">카테터, 산소마스크, 창상피복재 드레싱</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ind-healthcare')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('헬스케어 (Healthcare)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="industrial-other" data-sub="ind-oilgas">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" alt="오일 및 가스 (Oil & Gas)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">산업</span>
          </div>
          <div class="app-body">
            <h3>오일 및 가스 (Oil & Gas)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Oil & Gas Solutions</span>
            <p>해양 플랜트 및 정유시설의 가혹한 탄화수소 환경을 견디는 소포제 및 내유성 실리콘 씰.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">고온 고압 내약품성, 황화수소 저항</span></div><div><span class="label">주요 제품:</span> <span class="val">Fluorosilicone & Silicone Defoamer</span></div><div><span class="label">적용 부위:</span> <span class="val">원유 추출 설비 소포, 밸브 내화학 가스켓</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ind-oilgas')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('오일 및 가스 (Oil & Gas)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="industrial-other" data-sub="ind-textile">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80" alt="섬유 및 가죽 (Textile & Leather)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">산업</span>
          </div>
          <div class="app-body">
            <h3>섬유 및 가죽 (Textile & Leather)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Textile & Leather Softener</span>
            <p>원단 및 천연/합성 피혁에 부드러운 감촉, 발수성, 신축성 및 내구성을 부여하는 가공제.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">극세사 터치감, 세탁 내구성 유지</span></div><div><span class="label">주요 제품:</span> <span class="val">Hydrophilic Silicone Softener</span></div><div><span class="label">적용 부위:</span> <span class="val">기능성 아웃도어 의류, 고급 가죽 시트</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ind-textile')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('섬유 및 가죽 (Textile & Leather)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="industrial-other" data-sub="ind-agriculture">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80" alt="농업용 (Agriculture)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">산업</span>
          </div>
          <div class="app-body">
            <h3>농업용 (Agriculture)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Agricultural Adjuvant</span>
            <p>농약 및 엽면시비 영양제의 잎 표면 흡수를 10배 이상 촉진하는 초확산(Super-spreading) 실리콘 전착제.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">표면장력 초저하 (< 22 mN/m), 기공 침투</span></div><div><span class="label">주요 제품:</span> <span class="val">Organosilicone Surfactant</span></div><div><span class="label">적용 부위:</span> <span class="val">작물 보호제 전착제, 스마트팜 영양액</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ind-agriculture')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('농업용 (Agriculture)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="industrial-other" data-sub="ind-renewable">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=800&q=80" alt="재생에너지 (Renewable Energy)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">산업</span>
          </div>
          <div class="app-body">
            <h3>재생에너지 (Renewable Energy)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Solar & Renewable Energy</span>
            <p>태양광 PV 모듈 알루미늄 프레임 실링, 정션박스 포팅 및 풍력 발전기 터빈 블레이드 보호 코팅.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">25년 옥외 수명 보증, PID 억제</span></div><div><span class="label">주요 제품:</span> <span class="val">PV Module Frame Sealant</span></div><div><span class="label">적용 부위:</span> <span class="val">태양광 모듈 테두리, 풍력 발전기 씰</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ind-renewable')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('재생에너지 (Renewable Energy)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="industrial-other" data-sub="ind-furniture">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80" alt="가구·침구 및 카펫 (Furniture & Bedding)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">산업</span>
          </div>
          <div class="app-body">
            <h3>가구·침구 및 카펫 (Furniture & Bedding)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Furniture, Bedding & Carpet</span>
            <p>메모리폼 매트리스, 소파 폼 및 발수 카펫 섬유 코팅용 친환경 실리콘 첨가제.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">고탄성 반발력 조절, 오염 방지</span></div><div><span class="label">주요 제품:</span> <span class="val">PU Foam Stabilizer, Stain Release</span></div><div><span class="label">적용 부위:</span> <span class="val">매트리스 폼, 방오 카펫 코팅</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ind-furniture')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('가구·침구 및 카펫 (Furniture & Bedding)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="industrial-other" data-sub="ind-power">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80" alt="송전 및 배전 (Electrical Transmission)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">산업</span>
          </div>
          <div class="app-body">
            <h3>송전 및 배전 (Electrical Transmission)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Electrical Transmission & Insulators</span>
            <p>초고압 송전선 폴리머 애자(Insulator), 케이블 접속재용 내트래킹 실리콘 고무.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">발수성 유지(HC Class 1), 내염해 아크 저항</span></div><div><span class="label">주요 제품:</span> <span class="val">High Voltage HTV / LSR</span></div><div><span class="label">적용 부위:</span> <span class="val">초고압 송전 애자, 변전소 케이블 조인트</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ind-power')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('송전 및 배전 (Electrical Transmission)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="industrial-other" data-sub="ind-production">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80" alt="산업용 생산 (Industrial Production)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">산업</span>
          </div>
          <div class="app-body">
            <h3>산업용 생산 (Industrial Production)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Industrial Production & Release</span>
            <p>플라스틱/다이캐스팅 성형용 실리콘 이형제, 정밀 기계 윤활유 및 소포제.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">고온 안정성, 우수한 이형성 및 윤활력</span></div><div><span class="label">주요 제품:</span> <span class="val">Silicone Release Agent, Grease</span></div><div><span class="label">적용 부위:</span> <span class="val">금형 이형, 산업용 기계 윤활</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ind-production')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('산업용 생산 (Industrial Production)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="industrial-other" data-sub="ind-tapes">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80" alt="테이프 & 라벨 (Tapes & Labels)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">산업</span>
          </div>
          <div class="app-body">
            <h3>테이프 & 라벨 (Tapes & Labels)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Pressure Sensitive Adhesives & Release</span>
            <p>점착 테이프(PSA) 및 라벨 이형지(Release Liner) 코팅용 실리콘 솔루션.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">고온 점착력 유지, 정밀 박리력 제어</span></div><div><span class="label">주요 제품:</span> <span class="val">Silicone PSA, Solventless Release Coating</span></div><div><span class="label">적용 부위:</span> <span class="val">내열 마스킹 테이프, 라벨 이형 라이너</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ind-tapes')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('테이프 & 라벨 (Tapes & Labels)')">견적 요청</a>
            </div>
          </div>
        </div>
        

        <div class="app-card" data-cat="industrial-other" data-sub="ind-tire">
          <div class="app-img-wrap">
            <img src="https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=800&q=80" alt="타이어 및 고무 (Tire & Rubber)" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80';" />
            <span class="app-badge">산업</span>
          </div>
          <div class="app-body">
            <h3>타이어 및 고무 (Tire & Rubber)</h3>
            <span style="font-size:0.78rem; color:var(--gray-400); font-family:var(--font-en); margin-bottom:0.5rem; display:block;">Silane Coupling Agents for Tire</span>
            <p>친환경 에코 타이어의 연비와 젖은 노면 제동력을 획기적으로 향상시키는 실란 커플링제.</p>
            <div class="app-specs">
              <div><span class="label">핵심 특성:</span> <span class="val">실리카-고무 결합력 증대, 회전저항 감소</span></div><div><span class="label">주요 제품:</span> <span class="val">Sulfur Silane Coupling Agent</span></div><div><span class="label">적용 부위:</span> <span class="val">고성능 친환경 타이어 트레드 고무</span></div>
            </div>
            <div class="btn-card-action">
              <button class="btn-detail" onclick="openFullModal('ind-tire')"><i class="bi bi-info-circle"></i> 시방 상세</button>
              <a href="/projects/kct#b2b-form" class="btn-quote" style="flex:1; justify-content:center;" onclick="prefillQuote('타이어 및 고무 (Tire & Rubber)')">견적 요청</a>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  </section>

  <!-- ─── Promo Banners Grid ─── -->
  <section class="section-banners">
    <div class="container">
      <div class="banners-grid">
        <!-- 1. Color Samples Banner -->
        <div class="promo-card highlight">
          <div>
            <div style="display:inline-flex; align-items:center; gap:0.4rem; background:#FFEDD5; color:#C2410C; padding:0.3rem 0.8rem; border-radius:50px; font-size:0.78rem; font-weight:700; margin-bottom:0.85rem;">
              <i class="bi bi-palette-fill"></i> NEW 시편 요청 & 색상 비교기
            </div>
            <h4>색상칩 시편 비교 & 실물 샘플 요청</h4>
            <p>
              외장 웨더 실리콘 및 ARDEX SN PLUS 인테리어 타일 매칭 14종 색상칩을 웹에서 나란히 비교하고, 현장 검토용 실물 시편 및 샘플 카트리지를 무료 신청하세요.
            </p>
          </div>
          <div>
            <a href="/projects/kct/color-samples" class="btn-quote" style="background:var(--accent); display:inline-flex;">
              <i class="bi bi-palette"></i> 색상칩 비교 및 샘플 신청하기
            </a>
          </div>
        </div>

        <!-- 2. Tech Center Banner -->
        <div class="promo-card">
          <div>
            <div style="display:inline-flex; align-items:center; gap:0.4rem; background:var(--primary-light); color:var(--primary); padding:0.3rem 0.8rem; border-radius:50px; font-size:0.78rem; font-weight:700; margin-bottom:0.85rem;">
              <i class="bi bi-file-earmark-arrow-down-fill"></i> 기술자료 센터 전용관
            </div>
            <h4>기술자료 검색 및 이메일 전송 센터</h4>
            <p>
              DavHave 엔지니어링 다차원 검색 필터를 통해 TDS, MSDS, 시험성적서, UL94 V-0/MED 인증서 PDF를 이메일로 5분 내 즉시 수신하실 수 있습니다.
            </p>
          </div>
          <div>
            <a href="/projects/kct/technical" class="btn-quote" style="display:inline-flex;">
              <i class="bi bi-search"></i> 기술자료 검색센터 입장
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ─── Products & Spec Comparison Matrix ─── -->
  <section id="products" class="section-prod">
    <div class="container">
      <div class="sec-header">
        <span class="sec-badge">Product Specifications</span>
        <h2 class="sec-title">주력 실란트 제품군 & 물성 비교표</h2>
        <p class="sec-desc">프리미엄 인테리어 하이진 실란트(ARDEX SN+급), 선박/철도 실란트, EV 배터리 난연 실란트, Dav DavHave 제품군의 주요 물리적 특성치 비교표입니다.</p>
      </div>

      <div class="prod-table-wrap">
        <table class="prod-table">
          <thead>
            <tr>
              <th>제품명 (Product Name)</th>
              <th>카테고리</th>
              <th>경화방식</th>
              <th>인증 규격 / 특성</th>
              <th>인장/전단강도</th>
              <th>포장 단위</th>
              <th>샘플/시편</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background:#FDF2F8;">
              <td><strong>ARDEX SN PLUS / KCT Hygiene</strong><br/><span style="font-size:0.75rem; color:var(--gray-600);">Premium Tile & Sanitary Silicone</span></td>
              <td><span class="badge-prod badge-hygiene">인테리어 하이진</span></td>
              <td>1액형 비초산 중성경화 (무취)</td>
              <td><strong>최고등급 항곰팡이 / 14종 컬러매칭</strong></td>
              <td>1.5 MPa</td>
              <td>300ml 카트리지 (25개/박스)</td>
              <td><a href="/projects/kct/color-samples" class="btn-detail" style="padding:0.35rem 0.8rem; font-size:0.78rem; background:#FFF7ED; color:var(--accent); border-color:#FDBA74;"><i class="bi bi-palette"></i> 시편 신청</a></td>
            </tr>
            <tr style="background:#F0FDF4;">
              <td><strong>KCT Marine-Seal MED</strong><br/><span style="font-size:0.75rem; color:var(--gray-600);">Shipbuilding & Offshore Sealant</span></td>
              <td><span class="badge-prod badge-spec">조선 & 해양</span></td>
              <td>1액형 중성 수분경화</td>
              <td><strong>MED / IMO 선박 형식승인</strong></td>
              <td>2.0 MPa</td>
              <td>310ml 카트리지 / 600ml 소시지</td>
              <td><a href="/projects/kct/color-samples" class="btn-detail" style="padding:0.35rem 0.8rem; font-size:0.78rem;"><i class="bi bi-box"></i> 샘플 신청</a></td>
            </tr>
            <tr style="background:#F0FDF4;">
              <td><strong>KCT Rail-Guard 45545</strong><br/><span style="font-size:0.75rem; color:var(--gray-600);">Railway Glazing Sealant</span></td>
              <td><span class="badge-prod badge-spec">철도 & 고속차량</span></td>
              <td>1액형 고탄성 변성실리콘</td>
              <td><strong>EN 45545-2 HL3 (철도화재)</strong></td>
              <td>2.5 MPa</td>
              <td>310ml 카트리지 / 600ml 소시지</td>
              <td><a href="/projects/kct/color-samples" class="btn-detail" style="padding:0.35rem 0.8rem; font-size:0.78rem;"><i class="bi bi-box"></i> 샘플 신청</a></td>
            </tr>
            <tr style="background:#FFFBEB;">
              <td><strong>KCT EV-Guard 94V0</strong><br/><span style="font-size:0.75rem; color:var(--gray-600);">EV Battery Pack Sealant</span></td>
              <td><span class="badge-prod badge-ev">ESS & EV 난연</span></td>
              <td>1액형 / 2액형 난연 RTV</td>
              <td><strong>UL 94 V-0 (10초 자소)</strong></td>
              <td>2.2 MPa</td>
              <td>330ml 카트리지 / 20kg 페일</td>
              <td><a href="/projects/kct/color-samples" class="btn-detail" style="padding:0.35rem 0.8rem; font-size:0.78rem; background:#FFF7ED; color:var(--accent); border-color:#FDBA74;"><i class="bi bi-palette"></i> 시편 신청</a></td>
            </tr>
            <tr style="background:#FFFBEB;">
              <td><strong>KCT Thermal-Gap 300</strong><br/><span style="font-size:0.75rem; color:var(--gray-600);">Thermal Conductive Gap Filler</span></td>
              <td><span class="badge-prod badge-ev">배터리 방열</span></td>
              <td>2액형 상온/가열 화학경화</td>
              <td><strong>열전도율 3.0 W/m·K</strong></td>
              <td>1.8 MPa</td>
              <td>50ml 듀얼카트리지 / 25kg 드럼</td>
              <td><a href="/projects/kct/color-samples" class="btn-detail" style="padding:0.35rem 0.8rem; font-size:0.78rem;"><i class="bi bi-box"></i> 샘플 신청</a></td>
            </tr>
            <tr>
              <td><strong>Dav DavHave 791</strong><br/><span style="font-size:0.75rem; color:var(--gray-600);">Weatherproofing Silicone</span></td>
              <td><span class="badge-prod badge-weather">내후성 웨더</span></td>
              <td>1액형 중성 수분경화</td>
              <td><strong>±50% 변위추종 (Class 50)</strong></td>
              <td>1.2 MPa</td>
              <td>300ml 카트리지 / 500ml 소시지</td>
              <td><a href="/projects/kct/color-samples" class="btn-detail" style="padding:0.35rem 0.8rem; font-size:0.78rem; background:#FFF7ED; color:var(--accent); border-color:#FDBA74;"><i class="bi bi-palette"></i> 색상칩 신청</a></td>
            </tr>
            <tr>
              <td><strong>Dav DavHave 983</strong><br/><span style="font-size:0.75rem; color:var(--gray-600);">Structural Glazing Sealant</span></td>
              <td><span class="badge-prod badge-struct">구조용 SSG</span></td>
              <td>2액형 급속 화학경화</td>
              <td><strong>ASTM C1184 (고강도 구조접착)</strong></td>
              <td>2.4 MPa</td>
              <td>250kg 드럼 + 19kg 캔</td>
              <td><a href="/projects/kct/technical" class="btn-detail" style="padding:0.35rem 0.8rem; font-size:0.78rem;"><i class="bi bi-file-earmark-pdf"></i> 시방서 센터</a></td>
            </tr>
            <tr>
              <td><strong>KCT Firestop 700</strong><br/><span style="font-size:0.75rem; color:var(--gray-600);">Fire-rated Silicone</span></td>
              <td><span class="badge-prod badge-fire">건축 방화</span></td>
              <td>1액형 난연 수분경화</td>
              <td><strong>KS F 2257 (4시간 내화)</strong></td>
              <td>1.0 MPa</td>
              <td>300ml 카트리지 / 500ml 소시지</td>
              <td><a href="/projects/kct/color-samples" class="btn-detail" style="padding:0.35rem 0.8rem; font-size:0.78rem;"><i class="bi bi-box"></i> 샘플 신청</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- ─── Silicone Construction Calculators Hub (Dav Standards) ─── -->
  <section id="calculator" class="section-calc">
    <div class="container">
      <div class="sec-header">
        <span class="sec-badge">Dav Standards Engineering Hub</span>
        <h2 class="sec-title">실리콘 건설 공학 계산기 허브 (Calculators Hub)</h2>
        <p class="sec-desc">
          Dav Chemical 글로벌 표준 엔지니어링 가이드라인을 기반으로 실란트·프라이머 소요량, 구조용 바이트, 패널 자중 지지, 글루라인 규격 및 ASTM C1472 열팽창 변위를 실시간 산출합니다.
        </p>
      </div>

      <!-- 6 Calculator Navigation Tabs -->
      <div class="calc-hub-tabs">
        <button class="calc-hub-tab-btn active" onclick="switchCalcTab('sealant', this)">
          <i class="bi bi-calculator-fill"></i> 1. 실란트 소요량 (Sealant Usage)
        </button>
        <button class="calc-hub-tab-btn" onclick="switchCalcTab('primer', this)">
          <i class="bi bi-droplet-half"></i> 2. 프라이머 도포량 (Primer)
        </button>
        <button class="calc-hub-tab-btn" onclick="switchCalcTab('bite', this)">
          <i class="bi bi-building-fill-gear"></i> 3. 풍하중 구조 바이트 (Structural Bite)
        </button>
        <button class="calc-hub-tab-btn" onclick="switchCalcTab('deadload', this)">
          <i class="bi bi-layers-fill"></i> 4. 패널 자중 지지 (Deadload)
        </button>
        <button class="calc-hub-tab-btn" onclick="switchCalcTab('glueline', this)">
          <i class="bi bi-table"></i> 5. 글루라인 두께표 (Glueline Table)
        </button>
        <button class="calc-hub-tab-btn" onclick="switchCalcTab('thermal', this)">
          <i class="bi bi-thermometer-half"></i> 6. ASTM 열팽창 변위 (Thermal Movement)
        </button>
      </div>

      <!-- 1. Sealant Usage Panel -->
      <div class="calc-panel active" id="calc-panel-sealant">
        <div class="calc-container">
          <div class="calc-inputs">
            <h3>📐 실란트 조인트 소요량 계산 (Sealant Usage)</h3>
            <p>외장 커튼월, 창호, 석재 줄눈의 치수와 길이를 입력하여 필요 수량을 산출합니다.</p>

            <div class="calc-grid">
              <div class="form-group">
                <label for="jointWidth">조인트 폭 (Joint Width, mm)</label>
                <input type="number" id="jointWidth" value="15" min="3" max="100" oninput="calculateSealantUsage()" />
              </div>
              <div class="form-group">
                <label for="jointDepth">조인트 깊이 (Joint Depth, mm)</label>
                <input type="number" id="jointDepth" value="10" min="3" max="100" oninput="calculateSealantUsage()" />
              </div>
            </div>

            <div class="calc-grid">
              <div class="form-group">
                <label for="jointLength">총 시공 길이 (Total Length, Meter)</label>
                <input type="number" id="jointLength" value="100" min="1" max="50000" oninput="calculateSealantUsage()" />
              </div>
              <div class="form-group">
                <label for="lossRate">현장 할증/손실률 (Waste %)</label>
                <select id="lossRate" onchange="calculateSealantUsage()">
                  <option value="1.10" selected>10% (표준 현장 권장치)</option>
                  <option value="1.05">5% (정밀 자동화/숙련공)</option>
                  <option value="1.15">15% (고소/비정형 조인트)</option>
                  <option value="1.20">20% (조적 및 거친 석재)</option>
                </select>
              </div>
            </div>

            <div style="background:var(--gray-100); border-radius:8px; padding:1rem; font-size:0.85rem; color:var(--gray-600);">
              💡 <strong>표준 설계 원칙:</strong> 웨더실링 조인트의 이상적인 폭:깊이 비율은 <strong>2:1</strong> (폭 10~20mm 기준 깊이 6~10mm)입니다.
            </div>
          </div>

          <div class="calc-results">
            <div>
              <h4>📊 실란트 산출 결과 (Estimated Result)</h4>
              <div class="res-metric">
                <div class="res-label">총 소요 실리콘 부피 (Total Volume)</div>
                <div class="res-num" id="resVolume">16.50 <span>L (Liter)</span></div>
              </div>
              <div class="res-metric">
                <div class="res-label">300ml 카트리지 필요 수량</div>
                <div class="res-num" id="resCartridge">55 <span>개 (약 2.2 박스 / 25개入)</span></div>
              </div>
              <div class="res-metric">
                <div class="res-label">500ml / 600ml 소시지 필요 수량</div>
                <div class="res-num" id="resSausage">33 / 28 <span>개 (소시지 포장)</span></div>
              </div>
              <div class="res-metric" style="background:rgba(56,189,248,0.1); border-color:rgba(56,189,248,0.3);">
                <div class="res-label" style="color:#BAE6FD;">권장 백업재(Backer Rod) 규격</div>
                <div class="res-num" id="resBacker" style="font-size:1.35rem; color:#FFFFFF;">Ø 20 <span>mm (폭 대비 +25% 압축삽입)</span></div>
              </div>
            </div>
            <a href="#b2b-form" class="btn-transfer" onclick="transferCalcResult('실란트 소요량')">
              <i class="bi bi-clipboard2-check"></i> 산출 수량으로 B2B 견적 자동 입력
            </a>
          </div>
        </div>
      </div>

      <!-- 2. Primer Usage Panel -->
      <div class="calc-panel" id="calc-panel-primer">
        <div class="calc-container">
          <div class="calc-inputs">
            <h3>🧪 프라이머 도포 소요량 계산 (Primer Usage)</h3>
            <p>다공성 피착재(콘크리트, 석재) 및 특수 금속 도포면의 면적에 따른 프라이머 캔 수량을 산출합니다.</p>

            <div class="calc-grid">
              <div class="form-group">
                <label for="substrateType">바탕면/피착재 유형 (Substrate)</label>
                <select id="substrateType" onchange="calculatePrimerUsage()">
                  <option value="porous" selected>다공성 바탕면 (콘크리트, 화강석, 조적, 몰탈)</option>
                  <option value="nonporous">비다공성 바탕면 (알루미늄, 스테인리스, 유리, 코팅금속)</option>
                  <option value="plastics">특수 플라스틱 & 분체도장 (PVDF, 아크릴, 폴리카보네이트)</option>
                </select>
              </div>
              <div class="form-group">
                <label for="primerWidth">프라이머 도포 폭 (각 면 폭, mm)</label>
                <input type="number" id="primerWidth" value="15" min="5" max="100" oninput="calculatePrimerUsage()" />
              </div>
            </div>

            <div class="calc-grid">
              <div class="form-group">
                <label for="primerLength">시공 조인트 총 길이 (Joint Length, Meter)</label>
                <input type="number" id="primerLength" value="500" min="1" max="50000" oninput="calculatePrimerUsage()" />
              </div>
              <div class="form-group">
                <label for="primerSides">도포 면수 (Sides per Joint)</label>
                <select id="primerSides" onchange="calculatePrimerUsage()">
                  <option value="2" selected>양면 도포 (2면 접착 - 표준)</option>
                  <option value="1">단면 도포 (1면 접착)</option>
                </select>
              </div>
            </div>

            <div style="background:var(--gray-100); border-radius:8px; padding:1rem; font-size:0.85rem; color:var(--gray-600);">
              💡 <strong>프라이머 시공 지침:</strong> 프라이머 도포 후 15~30분간 지촉건조(Flash-off) 후 실리콘을 충진해야 최적의 접착 강도가 발현됩니다.
            </div>
          </div>

          <div class="calc-results">
            <div>
              <h4>📊 프라이머 산출 결과 (Estimated Result)</h4>
              <div class="res-metric">
                <div class="res-label">총 프라이머 도포 면적 (Coating Area)</div>
                <div class="res-num" id="resPrimerArea">15.00 <span>m²</span></div>
              </div>
              <div class="res-metric">
                <div class="res-label">필요 프라이머 예상 부피 (Volume)</div>
                <div class="res-num" id="resPrimerVol">3.00 <span>L (Liter)</span></div>
              </div>
              <div class="res-metric">
                <div class="res-label">500ml 캔 필요 수량</div>
                <div class="res-num" id="resPrimerCans">6 <span>Can (500ml 포장단위)</span></div>
              </div>
              <div class="res-metric" style="background:rgba(56,189,248,0.1); border-color:rgba(56,189,248,0.3);">
                <div class="res-label" style="color:#BAE6FD;">추천 프라이머 제품군</div>
                <div class="res-num" id="resPrimerRec" style="font-size:1.15rem; color:#FFFFFF;">Dav Primer-C / 1200 OS</div>
              </div>
            </div>
            <a href="#b2b-form" class="btn-transfer" onclick="transferCalcResult('프라이머 소요량')">
              <i class="bi bi-clipboard2-check"></i> 프라이머 수량 견적서 반영
            </a>
          </div>
        </div>
      </div>

      <!-- 3. Structural Bite Panel -->
      <div class="calc-panel" id="calc-panel-bite">
        <div class="calc-container">
          <div class="calc-inputs">
            <h3>🏗️ 풍하중 구조용 실리콘 바이트 계산 (Structural Bite)</h3>
            <p>SSG(Structural Silicone Glazing) 공법에서 풍하중에 저항하기 위한 최소 접착 폭(Bite)을 산출합니다.</p>

            <div class="calc-grid">
              <div class="form-group">
                <label for="windLoad">설계 풍하중 (Design Wind Load, kPa)</label>
                <input type="number" id="windLoad" value="2.5" step="0.1" min="0.5" max="15" oninput="calculateBite()" />
              </div>
              <div class="form-group">
                <label for="panelShape">유리/패널 형상 (Panel Shape)</label>
                <select id="panelShape" onchange="calculateBite()">
                  <option value="rect" selected>직사각형 (Rectangular 4변 지지)</option>
                  <option value="square">정사각형 (Square)</option>
                  <option value="circular">원형 패널 (Circular)</option>
                </select>
              </div>
            </div>

            <div class="calc-grid">
              <div class="form-group">
                <label for="panelWidth">패널 단변 길이 (Short Span, mm)</label>
                <input type="number" id="panelWidth" value="1500" min="200" max="10000" oninput="calculateBite()" />
              </div>
              <div class="form-group">
                <label for="panelHeight">패널 장변 길이 (Long Span, mm)</label>
                <input type="number" id="panelHeight" value="2400" min="200" max="10000" oninput="calculateBite()" />
              </div>
            </div>

            <div style="background:var(--gray-100); border-radius:8px; padding:1rem; font-size:0.85rem; color:var(--gray-600);">
              💡 <strong>구조설계 허용응력:</strong> Dav 구조용 실리콘(DavHave 983 / 995)의 설계 허용 동적 인장응력은 <strong>140 kPa (20 psi)</strong>이며, 최소 구조 바이트는 <strong>6.4 mm (1/4 in)</strong> 이상이어야 합니다.
            </div>
          </div>

          <div class="calc-results">
            <div>
              <h4>📊 구조 바이트 산출 결과 (Structural Result)</h4>
              <div class="res-metric">
                <div class="res-label">이론 최소 구조 바이트 (Calculated Bite)</div>
                <div class="res-num" id="resBiteCalc">13.39 <span>mm</span></div>
              </div>
              <div class="res-metric" style="background:rgba(56,189,248,0.15); border-color:rgba(56,189,248,0.4);">
                <div class="res-label" style="color:#BAE6FD;">설계 권장 최소 구조 바이트 (Design Bite)</div>
                <div class="res-num" id="resBiteFinal" style="color:#38BDF8; font-size:2rem;">14 <span>mm (안전율 적용)</span></div>
              </div>
              <div class="res-metric">
                <div class="res-label">적용 구조용 실리콘 추천</div>
                <div class="res-num" style="font-size:1.15rem; color:#FFFFFF;">Dav DavHave 995 / 983 Structural</div>
              </div>
            </div>
            <a href="#b2b-form" class="btn-transfer" onclick="transferCalcResult('구조용 바이트')">
              <i class="bi bi-clipboard2-check"></i> 구조 바이트 검토 견적 요청
            </a>
          </div>
        </div>
      </div>

      <!-- 4. Deadload Panel -->
      <div class="calc-panel" id="calc-panel-deadload">
        <div class="calc-container">
          <div class="calc-inputs">
            <h3>⚖️ 패널 자중 지지 계산 (Deadload Calculator)</h3>
            <p>하단 세팅 블록이 없는 완전 구조 글레이징에서 실리콘이 지지해야 하는 유리 무게 및 전단 접착 치수를 검토합니다.</p>

            <div class="calc-grid">
              <div class="form-group">
                <label for="glassThickness">유리 총 두께 (Glass Thickness, mm)</label>
                <input type="number" id="glassThickness" value="24" min="5" max="100" oninput="calculateDeadload()" />
              </div>
              <div class="form-group">
                <label for="deadloadBite">적용 구조 바이트 (Structural Bite, mm)</label>
                <input type="number" id="deadloadBite" value="15" min="6" max="100" oninput="calculateDeadload()" />
              </div>
            </div>

            <div class="calc-grid">
              <div class="form-group">
                <label for="deadloadWidth">유리 가로 너비 (Width, m)</label>
                <input type="number" id="deadloadWidth" value="1.5" step="0.1" min="0.3" max="10" oninput="calculateDeadload()" />
              </div>
              <div class="form-group">
                <label for="deadloadHeight">유리 세로 높이 (Height, m)</label>
                <input type="number" id="deadloadHeight" value="2.4" step="0.1" min="0.3" max="10" oninput="calculateDeadload()" />
              </div>
            </div>

            <div style="background:var(--gray-100); border-radius:8px; padding:1rem; font-size:0.85rem; color:var(--gray-600);">
              💡 <strong>자중 허용 전단응력:</strong> 지속하중(자중)에 대한 실리콘 허용 전단응력은 <strong>7.0 kPa (1.0 psi)</strong> 기준을 적용합니다.
            </div>
          </div>

          <div class="calc-results">
            <div>
              <h4>📊 자중 지지 산출 결과 (Deadload Result)</h4>
              <div class="res-metric">
                <div class="res-label">유리 패널 총 중량 (Panel Weight)</div>
                <div class="res-num" id="resGlassWeight">216.0 <span>kg</span></div>
              </div>
              <div class="res-metric">
                <div class="res-label">자중에 의한 지속 전단 하중</div>
                <div class="res-num" id="resDeadloadForce">2.12 <span>kN</span></div>
              </div>
              <div class="res-metric" style="background:rgba(56,189,248,0.15); border-color:rgba(56,189,248,0.4);">
                <div class="res-label" style="color:#BAE6FD;">필요 최소 수직 접착 연장 (Min Contact Length)</div>
                <div class="res-num" id="resReqLength" style="font-size:1.65rem; color:#38BDF8;">20.16 <span>m (양측 7.8m 초과시 세팅블록 필수)</span></div>
              </div>
            </div>
            <a href="#b2b-form" class="btn-transfer" onclick="transferCalcResult('자중 지지 계산')">
              <i class="bi bi-clipboard2-check"></i> 자중 구조 검토 견적 요청
            </a>
          </div>
        </div>
      </div>

      <!-- 5. Glueline Table Panel -->
      <div class="calc-panel" id="calc-panel-glueline">
        <div class="calc-container" style="grid-template-columns: 1fr;">
          <div class="calc-inputs" style="padding: 2.5rem 3rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1.5rem;">
              <div>
                <h3>📐 글루라인 접착 두께 규격표 (Glueline Thickness Table)</h3>
                <p style="margin-bottom:0;">구조 바이트(Bite) 크기에 따른 최소 및 최대 글루라인 두께 (Dav Engineering Standard 매핑)</p>
              </div>
              <div style="background:var(--primary-light); color:var(--primary); font-weight:700; padding:0.4rem 1rem; border-radius:50px; font-size:0.85rem;">
                ASTM C1401 표준 규격 준수
              </div>
            </div>

            <table class="glueline-table">
              <thead>
                <tr>
                  <th>구조 바이트 (Bite, mm)</th>
                  <th>구조 바이트 (Bite, Inch)</th>
                  <th>최소 글루라인 (Min Glueline, mm)</th>
                  <th>최대 글루라인 (Max Glueline, mm)</th>
                  <th>적용 권장 용도</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>6.4 mm</strong></td>
                  <td>0.25 in</td>
                  <td>6.4 mm (1/4 in)</td>
                  <td>6.4 mm (1/4 in)</td>
                  <td>소형 창호 & 내부 간접 접착</td>
                </tr>
                <tr>
                  <td><strong>9.6 mm</strong></td>
                  <td>0.375 in</td>
                  <td>6.4 mm (1/4 in)</td>
                  <td>9.6 mm (3/8 in)</td>
                  <td>표준 상업용 커튼월 4변 지지</td>
                </tr>
                <tr>
                  <td><strong>12.7 mm</strong></td>
                  <td>0.50 in</td>
                  <td>6.4 mm (1/4 in)</td>
                  <td>12.7 mm (1/2 in)</td>
                  <td>중대형 유리 & 복합판넬 외벽</td>
                </tr>
                <tr>
                  <td><strong>15.9 mm</strong></td>
                  <td>0.625 in</td>
                  <td>6.4 mm (1/4 in)</td>
                  <td>12.7 mm (1/2 in)</td>
                  <td>고층 풍하중 외벽 커튼월</td>
                </tr>
                <tr>
                  <td><strong>19.1 mm</strong></td>
                  <td>0.75 in</td>
                  <td>6.4 mm (1/4 in)</td>
                  <td>12.7 mm (1/2 in)</td>
                  <td>초고층 및 강풍지역 대형 유리</td>
                </tr>
                <tr>
                  <td><strong>22.3 mm</strong></td>
                  <td>0.875 in</td>
                  <td>7.6 mm (0.30 in)</td>
                  <td>12.7 mm (1/2 in)</td>
                  <td>대형 스팬 캐노피 & 아트리움</td>
                </tr>
                <tr>
                  <td><strong>25.4 mm</strong></td>
                  <td>1.00 in</td>
                  <td>8.7 mm (0.34 in)</td>
                  <td>12.7 mm (1/2 in)</td>
                  <td>특수 지진/내진 설계 조인트</td>
                </tr>
                <tr>
                  <td><strong>31.8 mm</strong></td>
                  <td>1.25 in</td>
                  <td>10.7 mm (0.42 in)</td>
                  <td>12.7 mm (1/2 in)</td>
                  <td>초대형 비정형 파사드 유닛</td>
                </tr>
              </tbody>
            </table>

            <div style="margin-top:1.5rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
              <div style="font-size:0.85rem; color:var(--gray-600);">
                ※ 글루라인 두께가 6.4mm 미만일 경우 실리콘 건식 노즐 진입 불량 및 응력 집중 파단 위험이 있습니다.
              </div>
              <a href="#b2b-form" class="btn-quote" style="padding:0.75rem 1.5rem;">
                <i class="bi bi-file-earmark-text"></i> 구조 글레이징 맞춤 견적 문의
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- 6. Thermal Movement Panel -->
      <div class="calc-panel" id="calc-panel-thermal">
        <div class="calc-container">
          <div class="calc-inputs">
            <h3>🌡️ ASTM C1472 열팽창 변위 및 조인트폭 계산 (Thermal Movement)</h3>
            <p>이종 자재의 열팽창계수와 계절별 극한 온도차에 따른 수축/팽창량 및 필요 최소 조인트 폭을 산출합니다.</p>

            <div class="calc-grid">
              <div class="form-group">
                <label for="mat1">피착재 자재 1 (Substrate 1)</label>
                <select id="mat1" onchange="calculateThermal()">
                  <option value="23" selected>알루미늄 (Aluminum, 23 × 10⁻⁶ / °C)</option>
                  <option value="9">유리 (Glass, 9 × 10⁻⁶ / °C)</option>
                  <option value="12">콘크리트 (Concrete, 12 × 10⁻⁶ / °C)</option>
                  <option value="8">화강석 (Granite, 8 × 10⁻⁶ / °C)</option>
                  <option value="11">구조용 강재 (Steel, 11 × 10⁻⁶ / °C)</option>
                </select>
              </div>
              <div class="form-group">
                <label for="mat2">피착재 자재 2 (Substrate 2)</label>
                <select id="mat2" onchange="calculateThermal()">
                  <option value="9" selected>유리 (Glass, 9 × 10⁻⁶ / °C)</option>
                  <option value="23">알루미늄 (Aluminum, 23 × 10⁻⁶ / °C)</option>
                  <option value="12">콘크리트 (Concrete, 12 × 10⁻⁶ / °C)</option>
                  <option value="8">화강석 (Granite, 8 × 10⁻⁶ / °C)</option>
                  <option value="11">구조용 강재 (Steel, 11 × 10⁻⁶ / °C)</option>
                </select>
              </div>
            </div>

            <div class="calc-grid">
              <div class="form-group">
                <label for="tempDelta">연간 표면 극단 온도차 (ΔT, °C)</label>
                <input type="number" id="tempDelta" value="80" min="20" max="150" oninput="calculateThermal()" />
              </div>
              <div class="form-group">
                <label for="panelDim">패널 길이 (Span Length, Meter)</label>
                <input type="number" id="panelDim" value="3.0" step="0.1" min="0.5" max="30" oninput="calculateThermal()" />
              </div>
            </div>

            <div class="form-group">
              <label for="sealantMovement">실란트 허용 신축 변위능력 (Movement Capability, %)</label>
              <select id="sealantMovement" onchange="calculateThermal()">
                <option value="50" selected>±50% (Dav 791 / 991 초고신축 프리미엄)</option>
                <option value="25">±25% (표준 중신축 실란트)</option>
                <option value="15">±15% (보급형 실란트)</option>
              </select>
            </div>
          </div>

          <div class="calc-results">
            <div>
              <h4>📊 열팽창 산출 결과 (ASTM C1472)</h4>
              <div class="res-metric">
                <div class="res-label">이종 자재간 상대 열팽창 변위 (ΔL)</div>
                <div class="res-num" id="resDeltaL">3.36 <span>mm</span></div>
              </div>
              <div class="res-metric" style="background:rgba(56,189,248,0.15); border-color:rgba(56,189,248,0.4);">
                <div class="res-label" style="color:#BAE6FD;">설계 필수 최소 조인트 폭 (Min Joint Width)</div>
                <div class="res-num" id="resMinJointWidth" style="font-size:1.85rem; color:#38BDF8;">12 <span>mm (공차 및 안전율 반영)</span></div>
              </div>
              <div class="res-metric">
                <div class="res-label">추천 비오염/초고신축 실란트</div>
                <div class="res-num" style="font-size:1.1rem; color:#FFFFFF;">Dav DavHave 791 / 991 (±50%)</div>
              </div>
            </div>
            <a href="#b2b-form" class="btn-transfer" onclick="transferCalcResult('열팽창 조인트 폭')">
              <i class="bi bi-clipboard2-check"></i> 열팽창 설계값 견적서 반영
            </a>
          </div>
        </div>
      </div>

    </div>
  </section>

  <!-- ─── Quick Footer Calculator Hub Strip ─── -->
  <div class="calc-footer-strip">
    <div class="container">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
        <div>
          <span style="font-size:0.8rem; font-weight:700; color:#38BDF8; letter-spacing:0.1em; text-transform:uppercase;">
            Engineering Hub Quick Access
          </span>
          <h3 style="font-size:1.5rem; font-weight:800; color:var(--white); margin-top:0.25rem;">
            Dav 기준 실리콘 공학 계산기 6대 핵심 모듈
          </h3>
        </div>
        <a href="#calculator" class="btn-quote" style="background:#38BDF8; color:var(--dark);" onclick="switchCalcTab('sealant')">
          <i class="bi bi-calculator"></i> 전체 계산기 허브 열기
        </a>
      </div>

      <div class="calc-strip-grid">
        <a href="#calculator" class="calc-strip-card" onclick="switchCalcTab('sealant')">
          <div>
            <h6><i class="bi bi-calculator-fill"></i> 실란트 소요량</h6>
            <p>폭·깊이·길이별 카트리지/소시지 수량 및 백업재 산출</p>
          </div>
          <span style="font-size:0.75rem; color:#38BDF8; font-weight:700; margin-top:0.75rem;">계산하기 →</span>
        </a>

        <a href="#calculator" class="calc-strip-card" onclick="switchCalcTab('primer')">
          <div>
            <h6><i class="bi bi-droplet-half"></i> 프라이머 도포량</h6>
            <p>다공성/비다공성 면적별 소요 리터 및 캔 수량</p>
          </div>
          <span style="font-size:0.75rem; color:#38BDF8; font-weight:700; margin-top:0.75rem;">계산하기 →</span>
        </a>

        <a href="#calculator" class="calc-strip-card" onclick="switchCalcTab('bite')">
          <div>
            <h6><i class="bi bi-building-fill-gear"></i> 풍하중 구조 바이트</h6>
            <p>설계 풍하중(kPa) 및 단변 길이별 구조 접착폭(mm)</p>
          </div>
          <span style="font-size:0.75rem; color:#38BDF8; font-weight:700; margin-top:0.75rem;">계산하기 →</span>
        </a>

        <a href="#calculator" class="calc-strip-card" onclick="switchCalcTab('deadload')">
          <div>
            <h6><i class="bi bi-layers-fill"></i> 패널 자중 지지</h6>
            <p>유리 무게 전단 하중 및 최소 수직 접착 길이 검토</p>
          </div>
          <span style="font-size:0.75rem; color:#38BDF8; font-weight:700; margin-top:0.75rem;">계산하기 →</span>
        </a>

        <a href="#calculator" class="calc-strip-card" onclick="switchCalcTab('glueline')">
          <div>
            <h6><i class="bi bi-table"></i> 글루라인 두께표</h6>
            <p>ASTM C1401 바이트별 글루라인 최소/최대 규격표</p>
          </div>
          <span style="font-size:0.75rem; color:#38BDF8; font-weight:700; margin-top:0.75rem;">규격표 보기 →</span>
        </a>

        <a href="#calculator" class="calc-strip-card" onclick="switchCalcTab('thermal')">
          <div>
            <h6><i class="bi bi-thermometer-half"></i> ASTM 열팽창 변위</h6>
            <p>자재간 ΔT 온도차에 따른 최소 조인트 설계 폭(mm)</p>
          </div>
          <span style="font-size:0.75rem; color:#38BDF8; font-weight:700; margin-top:0.75rem;">계산하기 →</span>
        </a>
      </div>
    </div>
  </div>

  <!-- ─── 4-Step Process ─── -->
  <section id="process" class="section-process">
    <div class="container">
      <div class="sec-header">
        <span class="sec-badge">Order & Delivery Process</span>
        <h2 class="sec-title">신속하고 투명한 4단계 B2B 프로세스</h2>
        <p class="sec-desc">문의 접수부터 24시간 내 단가 견적, 세금계산서 발행 및 현장 분할 직납까지 안심 거래를 보장합니다.</p>
      </div>

      <div class="process-grid">
        <div class="process-card">
          <div class="process-num">01</div>
          <h4>문의 접수 & 시편 요청</h4>
          <p>현장 위치, 필요 자재 규격 및 샘플/색상칩 시편을 온라인 폼 또는 전화로 접수합니다.</p>
        </div>
        <div class="process-card">
          <div class="process-num">02</div>
          <h4>맞춤 견적서 회신</h4>
          <p>24시간 이내 현장 특별 B2B 단가표, 시방서 및 납기 일정을 맞춤 견적서로 신속히 발송합니다.</p>
        </div>
        <div class="process-card">
          <div class="process-num">03</div>
          <h4>발주 & 세금계산서</h4>
          <p>결제 조건 협의 후 전자세금계산서 발행 및 물량 출고 일정을 확정합니다.</p>
        </div>
        <div class="process-card">
          <div class="process-num">04</div>
          <h4>전국 현장 직납</h4>
          <p>수도권 당일/익일, 전국 2~3일 내 직납 및 다중 현장 분할 배송을 완수합니다.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ─── B2B Quote Form Section ─── -->
  <section id="b2b-form" class="section-b2b">
    <div class="container">
      <div class="sec-header">
        <span class="sec-badge">B2B Direct Inquiry</span>
        <h2 class="sec-title">B2B 대량 견적 및 자재 납품 요청</h2>
        <p class="sec-desc">프로젝트 현장 위치와 필요하신 자재를 남겨주시면 24시간 이내 최적의 단가표와 납품 일정을 안내해 드립니다.</p>
      </div>

      <div class="b2b-wrap">
        <form action="https://api.web3forms.com/submit" method="POST">
          <input type="hidden" name="access_key" value="f67c63de-f948-4e2f-8928-12d4b29ed572" />
          <input type="hidden" name="subject" value="New B2B Silicone Quote Request - KCT Platform" />

          <div class="b2b-form-grid">
            <div class="form-group">
              <label>회사명 / 상호</label>
              <input type="text" name="company" placeholder="예: (주)한국인테리어디자인 / (주)한국건설" required />
            </div>

            <div class="form-group">
              <label>담당자명 / 직책</label>
              <input type="text" name="name" placeholder="예: 홍길동 인테리어실장 / 현장소장" required />
            </div>

            <div class="form-group">
              <label>연락처 (휴대전화)</label>
              <input type="tel" name="phone" placeholder="010-1234-5678" required />
            </div>

            <div class="form-group">
              <label>이메일 주소</label>
              <input type="email" name="email" placeholder="sales@company.com" required />
            </div>

            <div class="form-group full">
              <label>납품 희망 지역 / 공장 현장 위치</label>
              <input type="text" name="location" placeholder="예: 서울 강남 아파트 인테리어 현장 / 경기 판교 상가 리모델링" required />
            </div>

            <div class="form-group full">
              <label>필요 자재 및 견적 요청 상세</label>
              <textarea id="quoteMessage" name="message" rows="5" placeholder="필요하신 실란트 품목(예: ARDEX SN+급 인테리어 타일 하이진 실란트 화이트/라이트그레이 10박스 / Dav 791 흑색 50박스), 희망 납기일 등을 자세히 적어주세요." style="width:100%; padding:0.85rem; border:1px solid var(--gray-200); border-radius:8px; font-family:var(--font); background:var(--gray-50);" required></textarea>
            </div>

            <div class="form-group full" style="margin-top:1rem;">
              <button type="submit" class="btn-quote" style="width:100%; padding:1.1rem; font-size:1.05rem; justify-content:center; border-radius:8px;">
                <i class="bi bi-send-check"></i> 맞춤 견적 요청서 발송하기 (24시간 내 회신)
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </section>

  <!-- ─── Company & Map (About) ─── -->
  <section id="about" style="padding:6.5rem 0; background:var(--white);">
    <div class="container">
      <div class="sec-header">
        <span class="sec-badge">About KCT</span>
        <h2 class="sec-title">DAvHAvE 본사 및 오시는 길</h2>
        <p class="sec-desc">Juan Sebastián Elcano 2033 본사 및 글로벌 무역 네트워크 센터 안내입니다.</p>
      </div>

      <div style="border-radius:var(--radius-lg); overflow:hidden; border:1px solid var(--gray-200); box-shadow:var(--shadow-md);">
        <iframe src="https://maps.google.com/maps?q=37.478626,127.1192753&amp;hl=ko&amp;z=16&amp;output=embed" width="100%" height="420" style="border:0; display:block;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Google Map KCT"></iframe>
      </div>
    </div>
  </section>

  <!-- ─── Full Solution Detail Modal ─── -->
  <div class="modal-backdrop" id="appModal">
    <div class="modal-box">
      <button class="modal-close" onclick="closeAppModal()">✕</button>
      <span class="modal-category-tag" id="modalCat">적용산업 솔루션</span>
      <h3 id="modalTitle">솔루션 상세 시방</h3>
      <p id="modalDesc">상세 시공 가이드 및 추천 자재 스펙입니다.</p>
      <div class="modal-specs">
        <ul id="modalList">
        </ul>
      </div>
      <a href="#b2b-form" class="btn-quote" style="width:100%; justify-content:center;" onclick="closeAppModal()">이 솔루션으로 견적 요청하기</a>
    </div>
  </div>

  <!-- ─── Footer ─── -->
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h4 style="color:var(--white); font-size:1.3rem; font-weight:800; margin-bottom:1rem;">KCT <span style="font-size:0.95rem; font-weight:400; color:rgba(255,255,255,0.7);">DAvHAvE</span></h4>
          <p style="color:rgba(255,255,255,0.7); line-height:1.75; margin-bottom:1.5rem;">
            Dav Chemical 및 프리미엄 인테리어·특수실란트·ESS/EV배터리·건축 실리콘 전문 소싱·유통 기업.<br/>
            색상칩 시편/샘플 지원, TDS/MSDS 기술자료 실시간 발송 및 전국 2~3일 배송.
          </p>
          <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
            <a href="/projects/kct/color-samples" style="background:rgba(255,255,255,0.1); padding:0.45rem 0.9rem; border-radius:4px; font-size:0.78rem; color:var(--white);"><i class="bi bi-palette-fill text-accent"></i> 색상칩 & 샘플요청</a>
            <a href="/projects/kct/technical" style="background:rgba(255,255,255,0.1); padding:0.45rem 0.9rem; border-radius:4px; font-size:0.78rem; color:var(--white);"><i class="bi bi-file-earmark-pdf"></i> 기술자료 센터 전용관</a>
            <a href="https://smartstore.naver.com/kconstrade/" target="_blank" rel="noopener" style="background:rgba(255,255,255,0.1); padding:0.45rem 0.9rem; border-radius:4px; font-size:0.78rem; color:var(--white);"><i class="bi bi-shop"></i> 네이버 스마트스토어</a>
          </div>
        </div>

        <div class="footer-col">
          <h5>17대 적용분야</h5>
          <ul>
            <li><a href="#applications" onclick="filterByCat('building')">건축 & 실내 인테리어 (13개)</a></li>
            <li><a href="#applications" onclick="filterByCat('specialty-silicone')">특수모빌리티·하이테크 (8개)</a></li>
            <li><a href="#applications" onclick="filterByCat('ess-ev')">ESS & EV 배터리 (6개)</a></li>
            <li><a href="#applications" onclick="filterByCat('electronics')">전자·반도체 (6개)</a></li>
            <li><a href="#applications" onclick="filterByCat('automotive')">자동차 (4개)</a></li>
            <li><a href="#applications" onclick="filterByCat('industrial-other')">산업 & 에너지 (11개)</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>실리콘 공학 계산기 허브</h5>
          <ul>
            <li><a href="#calculator" onclick="switchCalcTab('sealant')"><i class="bi bi-calculator-fill" style="color:#38BDF8;"></i> 1. 실란트 소요량 계산기</a></li>
            <li><a href="#calculator" onclick="switchCalcTab('primer')"><i class="bi bi-droplet-half" style="color:#38BDF8;"></i> 2. 프라이머 도포량 계산기</a></li>
            <li><a href="#calculator" onclick="switchCalcTab('bite')"><i class="bi bi-building-fill-gear" style="color:#38BDF8;"></i> 3. 풍하중 구조 바이트 산출</a></li>
            <li><a href="#calculator" onclick="switchCalcTab('deadload')"><i class="bi bi-layers-fill" style="color:#38BDF8;"></i> 4. 패널 자중(Deadload) 지지</a></li>
            <li><a href="#calculator" onclick="switchCalcTab('glueline')"><i class="bi bi-table" style="color:#38BDF8;"></i> 5. 글루라인 두께 규격표</a></li>
            <li><a href="#calculator" onclick="switchCalcTab('thermal')"><i class="bi bi-thermometer-half" style="color:#38BDF8;"></i> 6. ASTM 열팽창 변위 계산기</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>고객 지원 & 주요 링크</h5>
          <ul>
            <li><a href="/projects/kct/color-samples" style="color:#FB923C; font-weight:700;"><i class="bi bi-palette-fill"></i> 색상칩 시편 & 샘플 요청관</a></li>
            <li><a href="/projects/kct/technical" style="color:#38BDF8; font-weight:700;"><i class="bi bi-file-earmark-arrow-down"></i> 기술자료 센터 (TDS·MSDS)</a></li>
            <li><a href="#products">제품 스펙 비교표</a></li>
            <li><a href="#b2b-form">B2B 대량 견적 요청</a></li>
            <li><a href="https://smartstore.naver.com/kconstrade/" target="_blank" rel="noopener">스마트스토어 바로가기</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h5>Contact & 본사 안내</h5>
          <p style="margin-bottom:0.5rem;"><i class="bi bi-geo-alt-fill text-primary"></i> Juan Sebastián Elcano 2033, Asunción, Paraguay</p>
          <p style="margin-bottom:0.5rem;"><i class="bi bi-telephone-x-fill text-primary"></i> 유선 연락처: <strong style="color:#38BDF8;">비공개</strong> (온라인 견적 및 폼 접수)</p>
          <p style="margin-bottom:0.5rem;"><i class="bi bi-envelope-fill text-primary"></i> 문의 이메일: 비공개</p>
          <p><i class="bi bi-clock-fill text-primary"></i> 업무 시간: 평일 09:00 ~ 18:00 (온라인 24시간 접수)</p>
        </div>
      </div>

      <div class="footer-bottom">
        <div>
          상호명: DAvHAvE | 대표: DavE | 사업자등록번호: 비공개 | 본사: Juan Sebastián Elcano 2033, Asunción, Paraguay | 연락처: 비공개
        </div>
        <div style="display:flex; gap:1.5rem; align-items:center; flex-wrap:wrap;">
          <span>홈페이지 제작 및 유지보수: <a href="https://davhave.com" target="_blank" rel="noopener" style="color:#38BDF8; font-weight:700; text-decoration:underline;">davhave.com</a></span>
          <span>© 2026 Korea Construction Trading (KCT). All rights reserved.</span>
        </div>
      </div>
    </div>
  </footer>

  <script>
    const fullModalData = {"spec-marine": {"title": "조선·해양 선박용 실란트 (Marine & Offshore Sealant (MED/IMO))", "desc": "염분 해수, 강자외선, 선체 비틀림 진동을 견디며 선박 데크 코킹 및 수밀 해치를 밀봉하는 국제선박용품(MED/IMO) 형식승인 실란트.", "catName": "특수 모빌리티 & 하이테크 실란트 (Specialty & High-Tech)", "specs": [["인증 규격", "MED / IMO 해사기구 난연 및 수밀 형식승인"], ["주요 제품", "Dav DavHave Marine / Marine Polyurethane"], ["적용 부위", "선박 티크 데크 줄눈, 수밀 해치 커버, 선체 글레이징"]]}, "spec-railway": {"title": "철도 & 고속차량용 실란트 (Railway & Rolling Stock Sealant (EN 45545-2))", "desc": "KTX/SRT 고속철도 및 지하철 전동차의 창문 직접 접합(Direct Glazing) 및 유럽 철도 화재안전 규격을 충족하는 고탄성 난연 실란트.", "catName": "특수 모빌리티 & 하이테크 실란트 (Specialty & High-Tech)", "specs": [["화재안전 등급", "EN 45545-2 HL3 (최고 위험등급 인증)"], ["주요 제품", "High Modulus Rail Silicone / MS Polymer"], ["적용 부위", "고속철 전면 유리 접합, 승강문 기밀 씰, 지붕 공조부"]]}, "spec-cleanroom": {"title": "반도체 FAB & 제약 클린룸 실란트 (Cleanroom & Pharma Outgas-Free Sealant)", "desc": "가소제 및 저분자 실록산 방출이 전혀 없어 초미세 웨이퍼 오염을 막고, VHP(과산화수소 훈증 소독)에 내성을 지닌 초저VOC 무기 실란트.", "catName": "특수 모빌리티 & 하이테크 실란트 (Specialty & High-Tech)", "specs": [["청정도 대응", "ISO 14644-1 Class 1, Zero-Outgassing"], ["주요 제품", "Ultra-pure Cleanroom Neutral Silicone"], ["적용 부위", "반도체 FAB 패널 조인트, 제약/바이오 무균실 벽체 줄눈"]]}, "spec-hydrogen": {"title": "수소 모빌리티 & 연료전지 실란트 (Hydrogen Fuel Cell & Stack Gasket)", "desc": "가장 미세한 수소(H2) 기체의 극미세 누출을 완벽 차단하고 강산성 전해질 환경을 견디는 연료전지 스택 분리판 전용 액상 실리콘 가스켓.", "catName": "특수 모빌리티 & 하이테크 실란트 (Specialty & High-Tech)", "specs": [["기밀 성능", "수소 투과 계수 최소화, 내열·내산성"], ["주요 제품", "Liquid Silicone Rubber (LSR) for Bipolar Plate"], ["적용 부위", "FCEV 수소차 스택 분리판 가스켓, 수소 배관 씰링"]]}, "spec-bipv": {"title": "BIPV(건물일체형태양광) & 스마트 글래스 실란트 (BIPV & Smart Electrochromic Glazing Sealant)", "desc": "건물일체형 태양광(BIPV) 파사드 및 스마트 틴팅 글래스(PDLC/EC)의 전극 부식을 막고 30년 이상의 옥외 절연 기밀을 유지하는 특수 실란트.", "catName": "특수 모빌리티 & 하이테크 실란트 (Specialty & High-Tech)", "specs": [["절연 내력", "> 20 kV/mm, 전극 부식 방지 중성 배합"], ["주요 제품", "Solar BIPV Edge Sealant & Potting"], ["적용 부위", "BIPV 모듈 테두리, 스마트 글래스 전극 엣지 실링"]]}, "spec-cold-storage": {"title": "극저온 콜드체인 & 냉동물류창고 실란트 (Deep Freeze & Cold Storage Joint Sealant)", "desc": "영하 -40℃ ~ -60℃의 급속 냉동 물류 환경에서도 경화 균열 없이 100% 탄성을 유지하여 냉기 유출과 결로를 차단하는 저온 전용 실란트.", "catName": "특수 모빌리티 & 하이테크 실란트 (Specialty & High-Tech)", "specs": [["사용 온도 범위", "-60℃ ~ 150℃ (극저온 탄성 유지)"], ["주요 제품", "Low-temperature Elastic Silicone Sealant"], ["적용 부위", "냉동/냉장창고 샌드위치 패널 조인트, 급속동결실 바닥"]]}, "spec-timber": {"title": "친환경 목조 건축 & CLT 패널 실란트 (Mass Timber & CLT Construction Sealant)", "desc": "목재의 습도 팽창·수축을 유연하게 추종하며 목재 표면에 오일 오염을 남기지 않고 수증기 통기성(Breathable)을 제공하는 친환경 실란트.", "catName": "특수 모빌리티 & 하이테크 실란트 (Specialty & High-Tech)", "specs": [["통기성/비오염", "수증기 투과성 우수, 목재 비오염 무변색"], ["주요 제품", "Breathable Hybrid Polymer / Timber Sealant"], ["적용 부위", "대단면 CLT 목조 빌딩 접합부, 중목구조 기둥/보 줄눈"]]}, "spec-aerospace-defense": {"title": "방산·항공우주 초저휘발 실란트 (Aerospace & Defense Space-Grade Low Outgassing)", "desc": "우주 진공 환경에서 휘발성 응축 물질이 방출되지 않아 광학 센서 오염을 방지하는 NASA 규격 우주항공·방위산업 전용 초순도 실란트.", "catName": "특수 모빌리티 & 하이테크 실란트 (Specialty & High-Tech)", "specs": [["NASA 규격", "ASTM E595 (CVCM < 0.1%, TML < 1.0%)"], ["주요 제품", "Space-Grade Ultra-Low Outgassing RTV Silicone"], ["적용 부위", "인공위성 광학 페이로드 마운팅, 군용 레이더 돔 실링"]]}, "ev-ul94-sealant": {"title": "EV 배터리 팩용 UL 94 V-0 난연 실란트 (UL-94 V0 Flame Retardant Battery Pack Sealant)", "desc": "화재 시 10초 이내 자기소화 및 보호 차르(Char) 층을 형성하여 열폭주 전파를 차단하고 IP67/IP68 방수를 완벽 보장하는 1액형/2액형 난연 RTV 실리콘.", "catName": "ESS & EV 배터리 (Battery & Energy Storage)", "specs": [["난연 등급", "UL 94 V-0 인증 (화염 방울 없음)"], ["주요 제품", "Dav DavHave / KCT EV-Guard 94V0"], ["적용 부위", "배터리 팩 상하부 커버 하우징 실링, 부스바 절연"]]}, "ev-thermal-gapfiller": {"title": "배터리 열관리용 방열 갭필러 & 방열 겔 (Thermal Conductive Gap Filler & Gel)", "desc": "배터리 셀과 냉각 플레이트(Chiller Plate) 사이의 공극을 완벽 충진하여 초고속 열전도를 실현하고 셀 수명을 연장하는 액상 방열 갭필러.", "catName": "ESS & EV 배터리 (Battery & Energy Storage)", "specs": [["열전도율", "1.5 ~ 4.0 W/m·K (고열전도 세라믹 필러)"], ["주요 제품", "2-Part Silicone Thermal Gap Filler"], ["적용 부위", "셀-냉각판 사이 인터페이스, BMS 보드 방열"]]}, "ev-ctp-adhesive": {"title": "셀-투-팩(CTP) 구조용 접착제 (Cell-to-Pack (CTP) Structural Adhesive)", "desc": "배터리 셀과 트레이를 모듈 없이 직접 영구 결합하여 에너지 밀도를 극대화하고 주행 진동 충격을 흡수하는 고강도 탄성 접착제.", "catName": "ESS & EV 배터리 (Battery & Energy Storage)", "specs": [["인장 전단 강도", "> 8.0 MPa, 우수한 피로 내구성"], ["주요 제품", "High Modulus Structural Silicone / Epoxy"], ["적용 부위", "원통형/각형 셀 하우징 고정, CTP/CTC 팩 접착"]]}, "ev-silicone-foam": {"title": "난연 실리콘 폼 & 스펀지 가스켓 (Flame Retardant Silicone Foam & Gasket)", "desc": "배터리 셀 충·방전 팽창(Swelling)을 완벽 흡수하고 셀 간 화염 전이를 물리적으로 격리하는 초경량 난연 실리콘 폼.", "catName": "ESS & EV 배터리 (Battery & Energy Storage)", "specs": [["압축 복원률", "< 5% Compression Set (영구 탄성 유지)"], ["주요 제품", "Low-density Silicone Foam Sheet"], ["적용 부위", "셀 간 단열 쿠션 패드, 배터리 팩 엔클로저 가스켓"]]}, "ess-immersion-coolant": {"title": "대용량 ESS용 침지식 실리콘 쿨런트 & 씰 (Immersion Silicone Coolant & Seal for ESS)", "desc": "대용량 컨테이너형 ESS 랙의 액침 냉각(Immersion Cooling)에 최적화된 초저점도 무독성 절연 실리콘 유체 및 내화학 침지 씰링.", "catName": "ESS & EV 배터리 (Battery & Energy Storage)", "specs": [["절연 파괴 전압", "> 40 kV/2.5mm, 불연성"], ["주요 제품", "Dielectric Immersion Coolant & FVMQ Seal"], ["적용 부위", "ESS 배터리 랙 직접 침지 냉각, 냉매 배관 씰링"]]}, "ev-thermal-barrier": {"title": "배터리 모듈 내화 단열시트 & 절연 테이프 (Battery Thermal Barrier Sheet & PI Tape)", "desc": "1,000℃ 이상의 화염 제트 분사에도 관통되지 않는 세라믹/실리콘 복합 단열시트 및 고전압 배터리 절연 테이프.", "catName": "ESS & EV 배터리 (Battery & Energy Storage)", "specs": [["내열 온도", "최대 1,200℃ 순간 화염 저항"], ["주요 제품", "Ceramic-Silicone Barrier Sheet, PI Tape"], ["적용 부위", "배터리 팩 상부 방화 시트, 모듈 층간 방화벽"]]}, "elec-aerospace": {"title": "항공/우주용 실리콘 (Silicone for Aerospace)", "desc": "극한의 고온·저온 및 방사선, 진공 환경을 견디는 항공우주 및 위성 부품 전용 특수 실링·포팅재.", "catName": "전자 (Electronics)", "specs": [["핵심 특성", "극저온/초고온 안정성 (-100℃ ~ 300℃)"], ["주요 제품", "DavHave 특수 항공 실리콘"], ["적용 부위", "인공위성 전자 모듈, 항공기 엔진 실링, 센서 포팅"]]}, "elec-telecom": {"title": "통신장비용 실리콘 (Silicones for Telecommunication)", "desc": "5G/6G 기지국 및 중계기의 고발열 해소, 수분 차단 및 전자기파 간섭(EMI) 차폐 실링 솔루션.", "catName": "전자 (Electronics)", "specs": [["핵심 특성", "고방열 열전도율 (Thermal Conductivity)"], ["주요 제품", "방열 겔(Gel), 방열 그리스, RTV 실란트"], ["적용 부위", "5G 안테나 모듈, 통신 중계기 케이스 방수 실링"]]}, "elec-auto-elec": {"title": "자동차 전장용 실리콘 (Automotive Electronics Silicone)", "desc": "전기차 배터리 팩, 인버터, 자율주행 센서(LiDAR/Radar)의 내진동 접착 및 방열 포팅.", "catName": "전자 (Electronics)", "specs": [["핵심 특성", "난연 UL 94 V-0 인증, 절연 내력 우수"], ["주요 제품", "Dav DavHave 2액형 방열 포팅재"], ["적용 부위", "EV 배터리 모듈 실링, ECU 케이스 접착"]]}, "elec-appliances": {"title": "가전제품용 실리콘 (Home Appliances Silicone)", "desc": "세탁기, 냉장고, 식기세척기, 오븐 등 백색 가전의 고내열 가스켓 및 방수 실링 접착제.", "catName": "전자 (Electronics)", "specs": [["핵심 특성", "FDA 식품접촉 안전 등급, 무독성 무취"], ["주요 제품", "LSR 사출 실리콘, RTV 가스켓"], ["적용 부위", "스팀오븐 도어 실링, 세탁기 드럼 댐퍼, 냉장고 도어"]]}, "elec-semiconductor": {"title": "반도체용 실리콘 (Silicones for Semiconductor)", "desc": "초미세 반도체 패키징, 다이 캐리어, 웨이퍼 이송용 초순도 실리콘 엘라스토머 및 겔.", "catName": "전자 (Electronics)", "specs": [["핵심 특성", "초저이온 불순물, 아웃가스(Outgassing) 최소화"], ["주요 제품", "Semiconductor Die Carrier, SiC 부품 코팅"], ["적용 부위", "웨이퍼 이송 캐리어, 반도체 칩 보호 코팅"]]}, "elec-led": {"title": "LED용 실리콘 (Silicones for LED Encapsulant)", "desc": "고출력 LED 및 자동차 조명용 고투명 봉지재(Encapsulant) 및 고반사 화이트 실리콘.", "catName": "전자 (Electronics)", "specs": [["핵심 특성", "고굴절률 (Refractive Index > 1.5), 내황변성"], ["주요 제품", "LED 봉지재, White Reflector 실리콘"], ["적용 부위", "헤드램프 LED 패키지, 마이크로 LED 디스플레이"]]}, "auto-elec-devices": {"title": "자동차 전자 기기용 실리콘 (Silicones for Automotive Devices)", "desc": "차량용 네비게이션, 인포테인먼트 디스플레이 OCR 광학 접착 및 카메라 모듈 실링.", "catName": "자동차 (Automotive)", "specs": [["핵심 특성", "고투명 광학 접착(LOCA), 충격 흡수"], ["주요 제품", "Optical Clear Silicone Gel"], ["적용 부위", "CID 디스플레이 접합, ADAS 전방 카메라 실링"]]}, "auto-elastomer": {"title": "자동차용 실리콘 엘라스토머 (Automotive Silicone Elastomers)", "desc": "터보차저 호스, 점화 플러그 부트, 와이어링 하네스 커넥터 실링용 고인열 실리콘 고무.", "catName": "자동차 (Automotive)", "specs": [["핵심 특성", "엔진오일/냉각수 저항성, 고탄성 복원율"], ["주요 제품", "FVMQ(불소실리콘), HTV 고무"], ["적용 부위", "인터쿨러 호스, 커넥터 방수 씰, O-링"]]}, "auto-hardcoat": {"title": "자동차용 하드코팅 (Automotive Hardcoat)", "desc": "폴리카보네이트(PC) 헤드램프 렌즈 및 글레이징의 스크래치 방지, 자외선 내후성 실록산 하드코팅.", "catName": "자동차 (Automotive)", "specs": [["핵심 특성", "내스크래치성 연필경도 > 4H, UV 차단"], ["주요 제품", "Thermal-cure Siloxane Hardcoat"], ["적용 부위", "자동차 헤드램프 커버, PC 윈도우 글레이징"]]}, "auto-urethane-additive": {"title": "자동차용 우레탄 첨가제 (Urethane Additives for Automotive)", "desc": "차량용 시트 쿠션, 헤드레스트, 흡차음재의 균일한 셀 구조 형성을 돕는 실리콘 계면활성제.", "catName": "자동차 (Automotive)", "specs": [["핵심 특성", "저VOC / 저냄새 친환경 폼 안정제"], ["주요 제품", "Silicone Surfactant for PU Foam"], ["적용 부위", "자동차 시트 폼, 핸들 성형, 소음 흡음재"]]}, "beauty-color": {"title": "컬러 코스메틱 (Color Cosmetics)", "desc": "파운데이션, 립스틱, 마스카라의 롱래스팅(지속력), 피지 저항성 및 뭉침 방지 레진 블렌드.", "catName": "뷰티 & 퍼스널 케어 (Beauty & Personal Care)", "specs": [["핵심 특성", "피막 형성능, 우수한 내수성 및 색소 분산력"], ["주요 제품", "Silicone Resin Blend, Alkyl Silicone"], ["적용 부위", "쿠션 팩트, 립스틱, 아이라이너"]]}, "beauty-hair": {"title": "헤어 케어 (Hair Care)", "desc": "샴푸, 린스, 헤어 에센스의 모발 부드러움, 열 보호, 윤기 및 정전기 방지 아미노 실리콘 에멀전.", "catName": "뷰티 & 퍼스널 케어 (Beauty & Personal Care)", "specs": [["핵심 특성", "손상모 케어, 뛰어난 컨디셔닝 효과"], ["주요 제품", "Amino Silicone Fluid, Gum Blend"], ["적용 부위", "헤어 세럼, 트리트먼트, 염색약"]]}, "beauty-skin": {"title": "스킨 케어 (Skin Care)", "desc": "수분크림, 로션, 세럼의 실크처럼 매끄러운 발림성과 벨벳 피니시를 선사하는 엘라스토머 겔.", "catName": "뷰티 & 퍼스널 케어 (Beauty & Personal Care)", "specs": [["핵심 특성", "매트한 마무리감, 모공 블러 효과"], ["주요 제품", "Silicone Elastomer Gel, Powder"], ["적용 부위", "수분 프라이머, 안티에이징 크림, BB크림"]]}, "beauty-sun": {"title": "선 케어 (Sun Care)", "desc": "자외선 차단제의 백탁 현상 방지, 유기/무기 자외선 차단 필터 균일 분산 및 워터프루프 유지.", "catName": "뷰티 & 퍼스널 케어 (Beauty & Personal Care)", "specs": [["핵심 특성", "땀/물에 강한 방수막, 백탁 억제"], ["주요 제품", "Acrylate Silicone, W/Si 유화제"], ["적용 부위", "선크림, 선스틱, 워터프루프 선스프레이"]]}, "bldg-interior-hygiene": {"title": "실내 인테리어 & 타일 바이오 실란트 (Premium Interior & Tile Hygiene Silicone (ARDEX SN+ Grade))", "desc": "위생이 중요한 욕실, 주방, 거실 타일 및 천연 대리석 코너 조인트용 비초산형 프리미엄 하이진 실란트. 자극적인 냄새가 없고 변색/황변이 없으며 14가지 타일 줄눈 매칭 색상 지원.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["경화 방식 / 특성", "비초산형 중성경화, 무취, 곰팡이 저항성 최고 등급"], ["주요 제품", "ARDEX SN PLUS / KCT Interior Hygiene Bio"], ["적용 부위", "욕실 코너 줄눈, 타일-타일 조인트, 욕조·싱크대·세면대 실링, 이질재 접합부"]]}, "bldg-general": {"title": "범용, 유리글레이징 (General Glass Glazing)", "desc": "유리와 알루미늄/스틸 프레임 간의 표준 글레이징 접착 및 기밀 수밀 유지 실란트.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "무초산 중성경화, 우수한 접착력"], ["주요 제품", "Dav DavHave 789 / KCT Neutral"], ["적용 부위", "상가 유리, 파티션, 창호 유리 테두리"]]}, "bldg-ig": {"title": "복층유리용 (Insulating Glass Secondary Seal)", "desc": "아르곤 단열 가스 누출을 막고 유리의 구조적 일체성을 보장하는 고탄성 2차 실란트.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "가스 투과도 최저, EN 1279 인증"], ["주요 제품", "Dav DavHave 3362 / 3363"], ["적용 부위", "로이 복층유리, 3중 복층유리 에지 실링"]]}, "bldg-structural": {"title": "구조 글레이징용 (SSG) (Structural Glazing Sealant)", "desc": "프레임 없이 유리와 메탈을 영구 접착하여 외풍압과 지진 하중을 견디는 초고강도 실리콘.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "인장강도 2.4 MPa, ASTM C1184"], ["주요 제품", "Dav DavHave 983 / 895"], ["적용 부위", "초고층 빌딩 4면 지지 커튼월 시스템"]]}, "bldg-window": {"title": "창호용 (Window Perimeter Sealant)", "desc": "알루미늄/PVC 창호와 콘크리트 골조 사이의 빗물 누수를 차단하고 신축을 흡수하는 창호 전용 실란트.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "변위추종 ±35%, 우수한 내후성"], ["주요 제품", "Dav 791 / KCT Window Perimeter"], ["적용 부위", "아파트/빌딩 외벽 창호 주위 조인트"]]}, "bldg-weather": {"title": "웨더용 (내후성) (Weatherproofing Silicone)", "desc": "석재, 알루미늄 복합패널 외벽의 오염(Staining)을 방지하고 자외선을 영구 견디는 외장 실란트.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "비오염성 (Non-staining), ±50% 변위"], ["주요 제품", "Dav DavHave 991 / 791"], ["적용 부위", "석재 외벽 줄눈, 복합판넬 익스팬션 조인트"]]}, "bldg-sanitary": {"title": "욕실용, 방균 (Sanitary & Anti-fungal)", "desc": "강력한 항균 배합으로 물때와 곰팡이 번식을 원천 차단하는 위생 실리콘.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "곰팡이 저항성 최고 0등급 (ASTM G21)"], ["주요 제품", "KCT Bio Sanitary Silicone"], ["적용 부위", "욕조 테두리, 세면대, 싱크대, 클린룸"]]}, "bldg-fire": {"title": "방화용 (Firestop Silicone)", "desc": "화재 발생 시 최대 4시간 내화 차단 성능으로 화염과 유독가스를 차단하는 건축법 필수 자재.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "KS F 2257 2~4시간 내화 인증"], ["주요 제품", "KCT Firestop 700"], ["적용 부위", "방화벽 파이프 관통부, 엘리베이터 방화구획"]]}, "bldg-civil": {"title": "토목용 (Civil Engineering Joint)", "desc": "콘크리트 고속도로, 공항 활주로, 교량 신축이음부의 자가수평(Self-leveling) 토목 실란트.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "중차량 하중 저항, 염화칼슘 내약품성"], ["주요 제품", "KCT Highway SL Joint"], ["적용 부위", "고속도로 슬래브 줄눈, 교량 접속부"]]}, "bldg-ind-adh": {"title": "산업용(접착제 外) (Industrial Structural Adhesive)", "desc": "건축용 금속 브라켓, 승강기 패널, 복합재 부착을 위한 고강도 탄성 접착제.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "진동 흡수 및 고전단 접착력"], ["주요 제품", "KCT Industrial MS / Silicone"], ["적용 부위", "엘리베이터 카 벽체 접착, 금속 외장재 조립"]]}, "bldg-water-repellent": {"title": "발수제 (Silicone Water Repellent)", "desc": "적벽돌, 콘크리트, 석재 외벽 내부로 빗물 침투를 막고 통기성을 유지하는 실리콘 침투성 발수제.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "무색 투명, 백화 방지, 통기성 유지"], ["주요 제품", "KCT Silane/Siloxane Water Repellent"], ["적용 부위", "벽돌 조적조 외벽, 노출 콘크리트 외벽"]]}, "bldg-gasket": {"title": "가스켓 (Silicone Gasket)", "desc": "커튼월 및 고급 알루미늄 창호의 영구 기밀을 유지하는 고내후성 압출 실리콘 가스켓.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "영구 압축줄음률(Compression Set) 최소화"], ["주요 제품", "Extruded Silicone Gasket Profile"], ["적용 부위", "커튼월 프레임 완충재, 시스템 창호 수밀 씰"]]}, "bldg-roof-coating": {"title": "실리콘 방수 코팅 (Silicone Waterproof Coating)", "desc": "기존 우레탄 방수 대비 수명이 2배 이상 긴 옥상 및 외벽 100% 무이음 실리콘 도막 방수제.", "catName": "건축 & 실내 인테리어 (Building & Interior)", "specs": [["핵심 특성", "자외선 분해 없음, 고반사 쿨루프 효과"], ["주요 제품", "KCT Silicone Liquid Roof Coating"], ["적용 부위", "공장 지붕, 빌딩 옥상, 노후 방수면 리모델링"]]}, "ind-consumer": {"title": "소비재 (Consumer Goods) (Silicone for Consumer Goods)", "desc": "유아용 젖꼭지, 주방 조리도구, 친환경 식품 밀폐용기 가스켓용 무독성 액상 실리콘(LSR).", "catName": "산업 & 기타 특수 분야 (Industrial & Specialty)", "specs": [["핵심 특성", "BPA Free, FDA / LFGB 유럽 식품용기 인증"], ["주요 제품", "LSR Injection Grade"], ["적용 부위", "유아용품, 친환경 조리도구, 식품 패키징"]]}, "ind-healthcare": {"title": "헬스케어 (Healthcare) (Medical & Healthcare Silicone)", "desc": "의료용 튜브, 인공호흡기 마스크, 피부 부착용 소프트 실리콘 접착제(PSA).", "catName": "산업 & 기타 특수 분야 (Industrial & Specialty)", "specs": [["핵심 특성", "생체 적합성 ISO 10993, 무자극 피부접착"], ["주요 제품", "Medical Grade Silicone"], ["적용 부위", "카테터, 산소마스크, 창상피복재 드레싱"]]}, "ind-oilgas": {"title": "오일 및 가스 (Oil & Gas) (Oil & Gas Solutions)", "desc": "해양 플랜트 및 정유시설의 가혹한 탄화수소 환경을 견디는 소포제 및 내유성 실리콘 씰.", "catName": "산업 & 기타 특수 분야 (Industrial & Specialty)", "specs": [["핵심 특성", "고온 고압 내약품성, 황화수소 저항"], ["주요 제품", "Fluorosilicone & Silicone Defoamer"], ["적용 부위", "원유 추출 설비 소포, 밸브 내화학 가스켓"]]}, "ind-textile": {"title": "섬유 및 가죽 (Textile & Leather) (Textile & Leather Softener)", "desc": "원단 및 천연/합성 피혁에 부드러운 감촉, 발수성, 신축성 및 내구성을 부여하는 가공제.", "catName": "산업 & 기타 특수 분야 (Industrial & Specialty)", "specs": [["핵심 특성", "극세사 터치감, 세탁 내구성 유지"], ["주요 제품", "Hydrophilic Silicone Softener"], ["적용 부위", "기능성 아웃도어 의류, 고급 가죽 시트"]]}, "ind-agriculture": {"title": "농업용 (Agriculture) (Agricultural Adjuvant)", "desc": "농약 및 엽면시비 영양제의 잎 표면 흡수를 10배 이상 촉진하는 초확산(Super-spreading) 실리콘 전착제.", "catName": "산업 & 기타 특수 분야 (Industrial & Specialty)", "specs": [["핵심 특성", "표면장력 초저하 (< 22 mN/m), 기공 침투"], ["주요 제품", "Organosilicone Surfactant"], ["적용 부위", "작물 보호제 전착제, 스마트팜 영양액"]]}, "ind-renewable": {"title": "재생에너지 (Renewable Energy) (Solar & Renewable Energy)", "desc": "태양광 PV 모듈 알루미늄 프레임 실링, 정션박스 포팅 및 풍력 발전기 터빈 블레이드 보호 코팅.", "catName": "산업 & 기타 특수 분야 (Industrial & Specialty)", "specs": [["핵심 특성", "25년 옥외 수명 보증, PID 억제"], ["주요 제품", "PV Module Frame Sealant"], ["적용 부위", "태양광 모듈 테두리, 풍력 발전기 씰"]]}, "ind-furniture": {"title": "가구·침구 및 카펫 (Furniture & Bedding) (Furniture, Bedding & Carpet)", "desc": "메모리폼 매트리스, 소파 폼 및 발수 카펫 섬유 코팅용 친환경 실리콘 첨가제.", "catName": "산업 & 기타 특수 분야 (Industrial & Specialty)", "specs": [["핵심 특성", "고탄성 반발력 조절, 오염 방지"], ["주요 제품", "PU Foam Stabilizer, Stain Release"], ["적용 부위", "매트리스 폼, 방오 카펫 코팅"]]}, "ind-power": {"title": "송전 및 배전 (Electrical Transmission) (Electrical Transmission & Insulators)", "desc": "초고압 송전선 폴리머 애자(Insulator), 케이블 접속재용 내트래킹 실리콘 고무.", "catName": "산업 & 기타 특수 분야 (Industrial & Specialty)", "specs": [["핵심 특성", "발수성 유지(HC Class 1), 내염해 아크 저항"], ["주요 제품", "High Voltage HTV / LSR"], ["적용 부위", "초고압 송전 애자, 변전소 케이블 조인트"]]}, "ind-production": {"title": "산업용 생산 (Industrial Production) (Industrial Production & Release)", "desc": "플라스틱/다이캐스팅 성형용 실리콘 이형제, 정밀 기계 윤활유 및 소포제.", "catName": "산업 & 기타 특수 분야 (Industrial & Specialty)", "specs": [["핵심 특성", "고온 안정성, 우수한 이형성 및 윤활력"], ["주요 제품", "Silicone Release Agent, Grease"], ["적용 부위", "금형 이형, 산업용 기계 윤활"]]}, "ind-tapes": {"title": "테이프 & 라벨 (Tapes & Labels) (Pressure Sensitive Adhesives & Release)", "desc": "점착 테이프(PSA) 및 라벨 이형지(Release Liner) 코팅용 실리콘 솔루션.", "catName": "산업 & 기타 특수 분야 (Industrial & Specialty)", "specs": [["핵심 특성", "고온 점착력 유지, 정밀 박리력 제어"], ["주요 제품", "Silicone PSA, Solventless Release Coating"], ["적용 부위", "내열 마스킹 테이프, 라벨 이형 라이너"]]}, "ind-tire": {"title": "타이어 및 고무 (Tire & Rubber) (Silane Coupling Agents for Tire)", "desc": "친환경 에코 타이어의 연비와 젖은 노면 제동력을 획기적으로 향상시키는 실란 커플링제.", "catName": "산업 & 기타 특수 분야 (Industrial & Specialty)", "specs": [["핵심 특성", "실리카-고무 결합력 증대, 회전저항 감소"], ["주요 제품", "Sulfur Silane Coupling Agent"], ["적용 부위", "고성능 친환경 타이어 트레드 고무"]]}};

    // Header Scroll State
    window.addEventListener('scroll', () => {
      const header = document.querySelector('header');
      if (header) {
        header.classList.toggle('scrolled', window.scrollY > 40);
      }
    });

    // Mobile Drawer Logic
    const drawerToggle = document.getElementById('kctNavToggle');
    const drawer = document.getElementById('kctMobileDrawer');
    const drawerBackdrop = document.getElementById('kctDrawerBackdrop');
    const drawerClose = document.getElementById('kctDrawerClose');

    function openKctDrawer() {
      if (drawer) drawer.classList.add('open');
      if (drawerBackdrop) drawerBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeKctDrawer() {
      if (drawer) drawer.classList.remove('open');
      if (drawerBackdrop) drawerBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (drawerToggle) drawerToggle.addEventListener('click', openKctDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeKctDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeKctDrawer);

    function filterByCat(catId, btnEl) {
      const cards = document.querySelectorAll('.app-card');
      const btns = document.querySelectorAll('.main-tab-btn');
      
      if (btnEl) {
        btns.forEach(b => b.classList.remove('active'));
        btnEl.classList.add('active');
      }

      cards.forEach(card => {
        if (catId === 'all' || card.getAttribute('data-cat') === catId) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    }

    function filterBySub(subId) {
      const cards = document.querySelectorAll('.app-card');
      const btns = document.querySelectorAll('.main-tab-btn');
      btns.forEach(b => b.classList.remove('active'));

      cards.forEach(card => {
        if (card.getAttribute('data-sub') === subId) {
          card.style.display = 'flex';
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.style.borderColor = 'var(--primary)';
          setTimeout(() => card.style.borderColor = '', 2000);
        } else {
          card.style.display = 'none';
        }
      });
    }

    function openFullModal(subId) {
      const data = fullModalData[subId];
      if (!data) return;
      document.getElementById('modalCat').innerText = data.catName;
      document.getElementById('modalTitle').innerText = data.title;
      document.getElementById('modalDesc').innerText = data.desc;
      
      let html = '';
      data.specs.forEach(item => {
        html += \`<li><strong>\${item[0]}:</strong> <span>\${item[1]}</span></li>\`;
      });
      document.getElementById('modalList').innerHTML = html;
      document.getElementById('appModal').classList.add('active');
    }

    function closeAppModal() {
      document.getElementById('appModal').classList.remove('active');
    }

    function prefillQuote(title) {
      document.getElementById('quoteMessage').value = \`[\${title} 솔루션 견적 문의]\\n- 필요 수량:\\n- 공장/현장 위치:\\n- 희망 납기일:\`;
    }

    /* ─── Silicone Engineering Calculators Hub Logic (Dav Standards) ─── */
    function switchCalcTab(tabKey, btnEl) {
      document.querySelectorAll('.calc-hub-tabs .calc-hub-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));

      const targetPanel = document.getElementById(\`calc-panel-\${tabKey}\`);
      if (targetPanel) targetPanel.classList.add('active');

      if (btnEl) {
        btnEl.classList.add('active');
      } else {
        const btnMap = {
          'sealant': 0, 'primer': 1, 'bite': 2, 'deadload': 3, 'glueline': 4, 'thermal': 5
        };
        const idx = btnMap[tabKey] !== undefined ? btnMap[tabKey] : 0;
        const allBtns = document.querySelectorAll('.calc-hub-tabs .calc-hub-tab-btn');
        if (allBtns[idx]) allBtns[idx].classList.add('active');
      }

      // Recalculate on tab switch
      if (tabKey === 'sealant') calculateSealantUsage();
      else if (tabKey === 'primer') calculatePrimerUsage();
      else if (tabKey === 'bite') calculateBite();
      else if (tabKey === 'deadload') calculateDeadload();
      else if (tabKey === 'thermal') calculateThermal();
    }

    // 1. Sealant Usage
    function calculateSealantUsage() {
      const width = parseFloat(document.getElementById('jointWidth').value) || 0;
      const depth = parseFloat(document.getElementById('jointDepth').value) || 0;
      const length = parseFloat(document.getElementById('jointLength').value) || 0;
      const lossRate = parseFloat(document.getElementById('lossRate').value) || 1.10;

      const totalLiters = ((width * depth * length) / 1000) * lossRate;
      const totalMl = totalLiters * 1000;

      const cartridges = Math.ceil(totalMl / 300);
      const sausages500 = Math.ceil(totalMl / 500);
      const sausages600 = Math.ceil(totalMl / 600);
      const recommendedBacker = Math.ceil(width * 1.25 / 5) * 5;

      document.getElementById('resVolume').innerHTML = \`\${totalLiters.toFixed(2)} <span>L (Liter)</span>\`;
      document.getElementById('resCartridge').innerHTML = \`\${cartridges.toLocaleString()} <span>개 (약 \${(cartridges/25).toFixed(1)} 박스 / 25개入)</span>\`;
      document.getElementById('resSausage').innerHTML = \`\${sausages500.toLocaleString()} / \${sausages600.toLocaleString()} <span>개 (500ml / 600ml)</span>\`;
      document.getElementById('resBacker').innerHTML = \`Ø \${recommendedBacker} <span>mm (폭 대비 +25% 압축삽입)</span>\`;
    }

    // 2. Primer Usage
    function calculatePrimerUsage() {
      const type = document.getElementById('substrateType').value;
      const widthMm = parseFloat(document.getElementById('primerWidth').value) || 15;
      const lengthM = parseFloat(document.getElementById('primerLength').value) || 500;
      const sides = parseInt(document.getElementById('primerSides').value) || 2;

      // Area in m2 = (width in m) * length * sides
      const areaM2 = (widthMm / 1000) * lengthM * sides;
      
      // Coverage rate: porous = 5 m2/L, nonporous = 10 m2/L, plastics = 8 m2/L
      let rate = 5;
      let recName = 'Dav Primer-C / 1200 OS';
      if (type === 'nonporous') {
        rate = 10;
        recName = 'Dav Primer 1200 OS / AP Clear';
      } else if (type === 'plastics') {
        rate = 8;
        recName = 'Dav 1205 Prime Coat / Primer-P';
      }

      const totalLiters = (areaM2 / rate) * 1.15; // 15% safety loss
      const cans500 = Math.ceil(totalLiters / 0.5);

      document.getElementById('resPrimerArea').innerHTML = \`\${areaM2.toFixed(2)} <span>m²</span>\`;
      document.getElementById('resPrimerVol').innerHTML = \`\${totalLiters.toFixed(2)} <span>L (Liter, 15% 할증)</span>\`;
      document.getElementById('resPrimerCans').innerHTML = \`\${cans500.toLocaleString()} <span>Can (500ml 캔 단위)</span>\`;
      document.getElementById('resPrimerRec').innerText = recName;
    }

    // 3. Structural Bite (Dav Standard Formula)
    function calculateBite() {
      const windKpa = parseFloat(document.getElementById('windLoad').value) || 2.5;
      const shortSpanMm = parseFloat(document.getElementById('panelWidth').value) || 1500;
      const shape = document.getElementById('panelShape').value;
      const designStressKpa = 140; // Dav standard allowable tensile stress = 140 kPa (20 psi)

      let biteMm = 0;
      if (shape === 'rect' || shape === 'square') {
        biteMm = (shortSpanMm * windKpa) / (2 * designStressKpa);
      } else if (shape === 'circular') {
        const radius = shortSpanMm / 2;
        biteMm = (windKpa * radius) / (2 * designStressKpa);
      }

      const calculatedBite = Math.max(6.4, biteMm);
      const designBite = Math.ceil(calculatedBite);

      document.getElementById('resBiteCalc').innerHTML = \`\${calculatedBite.toFixed(2)} <span>mm</span>\`;
      document.getElementById('resBiteFinal').innerHTML = \`\${designBite} <span>mm (최소 규격 충족)</span>\`;
    }

    // 4. Deadload Calculator
    function calculateDeadload() {
      const thicknessMm = parseFloat(document.getElementById('glassThickness').value) || 24;
      const widthM = parseFloat(document.getElementById('deadloadWidth').value) || 1.5;
      const heightM = parseFloat(document.getElementById('deadloadHeight').value) || 2.4;
      const biteMm = parseFloat(document.getElementById('deadloadBite').value) || 15;
      const allowableShearKpa = 7.0; // Dav standard allowable shear stress = 7 kPa (1 psi)

      // Glass density = 2500 kg/m3 -> 2.5 kg/m2 per 1mm thickness
      const glassWeightKg = widthM * heightM * thicknessMm * 2.5;
      const weightForceN = glassWeightKg * 9.80665; // N
      const weightForceKn = weightForceN / 1000;

      const reqAreaMm2 = weightForceN / (allowableShearKpa / 1000);
      const reqLengthM = (reqAreaMm2 / biteMm) / 1000;

      document.getElementById('resGlassWeight').innerHTML = \`\${glassWeightKg.toFixed(1)} <span>kg</span>\`;
      document.getElementById('resDeadloadForce').innerHTML = \`\${weightForceKn.toFixed(2)} <span>kN</span>\`;
      document.getElementById('resReqLength').innerHTML = \`\${reqLengthM.toFixed(2)} <span>m (양변 접착 길이)</span>\`;
    }

    // 6. ASTM C1472 Thermal Movement
    function calculateThermal() {
      const coeff1 = (parseFloat(document.getElementById('mat1').value) || 23) * 1e-6;
      const coeff2 = (parseFloat(document.getElementById('mat2').value) || 9) * 1e-6;
      const deltaT = parseFloat(document.getElementById('tempDelta').value) || 80;
      const lengthM = parseFloat(document.getElementById('panelDim').value) || 3.0;
      const movementCapPct = parseFloat(document.getElementById('sealantMovement').value) || 50;

      const deltaLMm = (lengthM * 1000) * Math.abs(coeff1 - coeff2) * deltaT;
      const minJointWidth = Math.max(6.0, (deltaLMm / (movementCapPct / 100)) * 1.25);
      const designWidth = Math.ceil(minJointWidth);

      document.getElementById('resDeltaL').innerHTML = \`\${deltaLMm.toFixed(2)} <span>mm</span>\`;
      document.getElementById('resMinJointWidth').innerHTML = \`\${designWidth} <span>mm (안전율 125% 반영)</span>\`;
    }

    function transferCalcResult(calcType) {
      let details = '';
      if (calcType === '실란트 소요량') {
        const w = document.getElementById('jointWidth').value;
        const d = document.getElementById('jointDepth').value;
        const l = document.getElementById('jointLength').value;
        const vol = document.getElementById('resVolume').innerText;
        const cart = document.getElementById('resCartridge').innerText;
        details = \`[실리콘 소요량 계산 결과]\\n- 조인트 치수: 폭 \${w}mm × 깊이 \${depth}mm × 총길이 \${l}m\\n- 산출 체적: \${vol}\\n- 예상 수량: \${cart}\`;
      } else if (calcType === '프라이머 소요량') {
        const area = document.getElementById('resPrimerArea').innerText;
        const vol = document.getElementById('resPrimerVol').innerText;
        const cans = document.getElementById('resPrimerCans').innerText;
        const rec = document.getElementById('resPrimerRec').innerText;
        details = \`[프라이머 소요량 계산 결과]\\n- 도포 총면적: \${area}\\n- 예상 필요량: \${vol} (\${cans})\\n- 추천 제품: \${rec}\`;
      } else if (calcType === '구조용 바이트') {
        const wind = document.getElementById('windLoad').value;
        const w = document.getElementById('panelWidth').value;
        const h = document.getElementById('panelHeight').value;
        const bite = document.getElementById('resBiteFinal').innerText;
        details = \`[구조용 실리콘 바이트 검토 견적]\\n- 설계 풍하중: \${wind} kPa\\n- 패널 치수: \${w}mm × \${h}mm\\n- 권장 최소 바이트: \${bite}\`;
      } else if (calcType === '자중 지지 계산') {
        const wt = document.getElementById('resGlassWeight').innerText;
        const len = document.getElementById('resReqLength').innerText;
        details = \`[패널 자중 지지 구조 검토]\\n- 유리 총중량: \${wt}\\n- 자중 지지 필요 접착연장: \${len}\`;
      } else if (calcType === '열팽창 조인트 폭') {
        const dl = document.getElementById('resDeltaL').innerText;
        const minW = document.getElementById('resMinJointWidth').innerText;
        details = \`[ASTM C1472 열팽창 조인트 설계 검토]\\n- 상대 열팽창 변위: \${dl}\\n- 권장 최소 조인트 폭: \${minW}\`;
      }

      document.getElementById('quoteMessage').value = \`\${details}\\n\\n[추가 요청사항]\\n- 현장 납기일:\\n- 시험성적서/TDS 첨부 희망\`;
      document.getElementById('b2b-form').scrollIntoView({ behavior: 'smooth' });
    }

    window.addEventListener('DOMContentLoaded', () => {
      calculateSealantUsage();
      calculatePrimerUsage();
      calculateBite();
      calculateDeadload();
      calculateThermal();
    });
  </script>
</body>
</html>
`;
}
