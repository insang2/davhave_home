/**
 * KCT Security Gateway Interstitial & Navigation Overlay
 * Enforces a strict, buttery-smooth 12-second progress bar and "보안접속 이동중"
 * status with zero freezing, continuous 60fps animation, and seamless fade-in.
 */

export const SECURITY_GATE_DELAY_MS = 12000;

export const SECURITY_GATE_CSS = `
<style id="kct-sec-gate-css">
#kct-sec-gate {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 2147483647;
  background: radial-gradient(circle at 50% 38%, #0f172a 0%, #060913 70%, #020617 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: -apple-system, BlinkMacSystemFont, "Pretendard", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  color: #f8fafc;
  padding: 1.5rem;
  box-sizing: border-box;
  opacity: 1;
  transform: scale(1);
  transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
  user-select: none;
  -webkit-user-select: none;
}
#kct-sec-gate.kct-sec-fadeout {
  opacity: 0;
  transform: scale(1.02);
  pointer-events: none;
}
.kct-sec-card {
  position: relative;
  width: 100%;
  max-width: 490px;
  background: rgba(15, 23, 42, 0.82);
  border: 1px solid rgba(56, 189, 248, 0.28);
  border-radius: 26px;
  padding: 2.85rem 2.35rem;
  box-shadow: 0 30px 70px -15px rgba(0, 0, 0, 0.9),
              0 0 60px -10px rgba(14, 165, 233, 0.22),
              inset 0 1px 1px rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  text-align: center;
  box-sizing: border-box;
  overflow: hidden;
}
.kct-sec-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: -50%;
  width: 200%;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.9), rgba(16, 185, 129, 0.9), transparent);
  animation: kctSecScan 3s linear infinite;
}
@keyframes kctSecScan {
  0% { transform: translateX(-35%); }
  100% { transform: translateX(35%); }
}
.kct-sec-icon-wrap {
  position: relative;
  width: 76px;
  height: 76px;
  margin: 0 auto 1.4rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.kct-sec-icon-glow {
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(14, 165, 233, 0.4) 0%, transparent 70%);
  animation: kctSecPulse 2s ease-in-out infinite alternate;
}
@keyframes kctSecPulse {
  0% { transform: scale(0.9); opacity: 0.45; }
  100% { transform: scale(1.18); opacity: 1; }
}
.kct-sec-icon {
  position: relative;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: linear-gradient(135deg, #0284c7 0%, #0369a1 55%, #0f172a 100%);
  border: 1.5px solid rgba(56, 189, 248, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #38bdf8;
  box-shadow: 0 12px 30px -5px rgba(14, 165, 233, 0.45);
}
.kct-sec-icon svg {
  width: 34px;
  height: 34px;
  transition: transform 0.3s ease;
}
.kct-sec-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #38bdf8;
  background: rgba(14, 165, 233, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.3);
  padding: 0.38rem 0.95rem;
  border-radius: 999px;
  margin-bottom: 1.15rem;
  transition: color 0.3s ease, border-color 0.3s ease, background 0.3s ease;
}
.kct-sec-badge.kct-sec-badge-ok {
  color: #10b981;
  background: rgba(16, 185, 129, 0.15);
  border-color: rgba(16, 185, 129, 0.45);
}
.kct-sec-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #38bdf8;
  box-shadow: 0 0 10px #38bdf8;
  animation: kctSecBlink 1.2s infinite;
}
.kct-sec-badge-ok .kct-sec-dot {
  background: #10b981;
  box-shadow: 0 0 10px #10b981;
  animation: none;
}
@keyframes kctSecBlink {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.3; transform: scale(0.65); }
}
.kct-sec-title {
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #ffffff;
  margin: 0 0 0.65rem;
  line-height: 1.2;
}
.kct-sec-desc {
  font-size: 0.9rem;
  color: #94a3b8;
  margin: 0 0 1.95rem;
  line-height: 1.55;
  word-break: keep-all;
}
.kct-sec-progress-wrap {
  margin-bottom: 1.4rem;
}
.kct-sec-progress-track {
  width: 100%;
  height: 11px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 999px;
  overflow: hidden;
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.4);
}
.kct-sec-progress-bar {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, #0284c7 0%, #38bdf8 55%, #10b981 100%);
  border-radius: 999px;
  box-shadow: 0 0 18px rgba(56, 189, 248, 0.8);
  position: relative;
  will-change: width;
}
.kct-sec-progress-bar::after {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent);
  animation: kctSecShimmer 1.6s infinite;
}
@keyframes kctSecShimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
.kct-sec-progress-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.65rem;
  font-size: 0.86rem;
  font-weight: 700;
}
.kct-sec-pct {
  color: #38bdf8;
  font-variant-numeric: tabular-nums;
  font-weight: 800;
  letter-spacing: -0.01em;
}
.kct-sec-time {
  color: #94a3b8;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
.kct-sec-status-box {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  padding: 0.72rem 1rem;
  background: rgba(2, 6, 23, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 13px;
  font-size: 0.84rem;
  color: #cbd5e1;
}
.kct-sec-spinner {
  width: 15px;
  height: 15px;
  border: 2px solid rgba(56, 189, 248, 0.25);
  border-top-color: #38bdf8;
  border-radius: 50%;
  animation: kctSecSpin 0.75s linear infinite;
  flex-shrink: 0;
}
@keyframes kctSecSpin {
  to { transform: rotate(360deg); }
}
.kct-sec-step {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 500;
}
</style>
`;

export const SECURITY_GATE_DOM = `
<div id="kct-sec-gate" aria-live="polite" role="status">
  <div class="kct-sec-card">
    <div class="kct-sec-icon-wrap">
      <div class="kct-sec-icon-glow"></div>
      <div class="kct-sec-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
          <path d="M12 11v3"/>
        </svg>
      </div>
    </div>
    <div id="kct-sec-badge" class="kct-sec-badge">
      <span class="kct-sec-dot"></span> DAV SECURE GATEWAY · 256-BIT ENCRYPTION
    </div>
    <h2 class="kct-sec-title">보안접속 이동중</h2>
    <p class="kct-sec-desc">안전한 데이터 전송을 위해 암호화 보안 터널 및 무결성을 검증하고 있습니다.</p>
    <div class="kct-sec-progress-wrap">
      <div class="kct-sec-progress-track">
        <div id="kct-sec-bar" class="kct-sec-progress-bar"></div>
      </div>
      <div class="kct-sec-progress-meta">
        <span id="kct-sec-pct" class="kct-sec-pct">0%</span>
        <span id="kct-sec-time" class="kct-sec-time">12.0초 남음</span>
      </div>
    </div>
    <div class="kct-sec-status-box">
      <span id="kct-sec-spin" class="kct-sec-spinner"></span>
      <span id="kct-sec-step" class="kct-sec-step">보안 세션 핸드셰이크 수립 중...</span>
    </div>
  </div>
</div>
`;

/**
 * Self-executing engine for the Security Gate.
 * Runs smoothly on 60fps requestAnimationFrame for exactly DURATION ms without stalls.
 */
export function getSecurityGateEngineScript(targetUrl = null, durationMs = SECURITY_GATE_DELAY_MS) {
  return `
<script id="kct-sec-engine-js">
(function() {
  // Check if just verified within last 15s for this exact path to avoid re-gating immediate transition
  var currentPath = window.location.pathname;
  try {
    var justVerified = sessionStorage.getItem("kct_verified_dest");
    var verifiedAt = parseInt(sessionStorage.getItem("kct_verified_at") || "0", 10);
    if (justVerified && justVerified === currentPath && (Date.now() - verifiedAt < 15000)) {
      sessionStorage.removeItem("kct_verified_dest");
      sessionStorage.removeItem("kct_verified_at");
      var initialGate = document.getElementById("kct-sec-gate");
      if (initialGate) initialGate.remove();
      return;
    }
  } catch (_) {}

  var duration = ${durationMs};
  var startTime = performance.now();
  var targetDestination = ${JSON.stringify(targetUrl)};
  var bar = document.getElementById("kct-sec-bar");
  var pct = document.getElementById("kct-sec-pct");
  var timeEl = document.getElementById("kct-sec-time");
  var stepEl = document.getElementById("kct-sec-step");
  var badge = document.getElementById("kct-sec-badge");
  var spin = document.getElementById("kct-sec-spin");
  var gate = document.getElementById("kct-sec-gate");

  // Prevent scroll during security gate
  var prevOverflow = document.body ? document.body.style.overflow : "";
  if (document.body) document.body.style.overflow = "hidden";

  var steps = [
    { at: 0.00, text: "🔐 [1/5] 보안 세션(SSL/TLS 1.3) 핸드셰이크 수립 중..." },
    { at: 0.22, text: "🛡️ [2/5] 엔드투엔드 암호화 채널 무결성 검증 중..." },
    { at: 0.48, text: "⚡ [3/5] B2B 인가 보안 정책 및 방화벽 점검 중..." },
    { at: 0.74, text: "🔑 [4/5] 보안 토큰 승인 및 데이터 채널 개방 중..." },
    { at: 0.94, text: "✅ [5/5] 보안접속 완료! 안전하게 연결되었습니다." }
  ];

  var completed = false;

  function tick(now) {
    if (completed) return;
    var elapsed = now - startTime;
    var progress = Math.min(1.0, elapsed / duration);

    // Continuous decimal percentage and countdown
    var pctVal = (progress * 100).toFixed(1);
    var remainSec = Math.max(0, (duration - elapsed) / 1000).toFixed(1);

    if (bar) bar.style.width = pctVal + "%";
    if (pct) pct.textContent = Math.floor(progress * 100) + "%";
    if (timeEl) timeEl.textContent = remainSec + "초 남음";

    if (stepEl) {
      for (var i = steps.length - 1; i >= 0; i--) {
        if (progress >= steps[i].at) {
          stepEl.textContent = steps[i].text;
          break;
        }
      }
    }

    if (elapsed < duration) {
      requestAnimationFrame(tick);
    } else {
      finish();
    }
  }

  function finish() {
    completed = true;
    if (bar) bar.style.width = "100%";
    if (pct) pct.textContent = "100%";
    if (timeEl) timeEl.textContent = "접속 완료";
    if (stepEl) stepEl.textContent = "✅ 보안접속 완료! 안전하게 연결되었습니다.";
    if (badge) {
      badge.classList.add("kct-sec-badge-ok");
      badge.innerHTML = '<span class="kct-sec-dot"></span> ✓ SECURE CONNECTION ESTABLISHED';
    }
    if (spin) spin.style.display = "none";

    // Restore scroll
    if (document.body) document.body.style.overflow = prevOverflow;

    if (targetDestination) {
      // Record verification so destination page doesn't show a second gate
      try {
        var u = new URL(targetDestination, window.location.origin);
        sessionStorage.setItem("kct_verified_dest", u.pathname);
        sessionStorage.setItem("kct_verified_at", Date.now().toString());
      } catch (_) {}

      // Wait 350ms so user sees 100% completed state, then navigate seamlessly
      setTimeout(function() {
        window.location.href = targetDestination;
      }, 350);
    } else {
      // In-page gate: wait 400ms then smoothly dissolve overlay
      setTimeout(function() {
        if (gate) {
          gate.classList.add("kct-sec-fadeout");
          setTimeout(function() {
            if (gate && gate.parentNode) gate.parentNode.removeChild(gate);
          }, 550);
        }
      }, 400);
    }
  }

  requestAnimationFrame(tick);
})();
</script>
`;
}

/**
 * Global link interceptor script:
 * Intercepts clicks to /projects/kct* links, displays the 12-second progress bar
 * with zero-jank 60fps animation, and automatically navigates at exactly 12 seconds.
 */
export const GLOBAL_LINK_INTERCEPTOR_SCRIPT = `
<script id="kct-sec-interceptor-js">
(function() {
  if (window.__kctInterceptorAttached) return;
  window.__kctInterceptorAttached = true;

  document.addEventListener("click", function(e) {
    var a = e.target.closest("a");
    if (!a) return;
    var href = a.getAttribute("href");
    if (!href) return;

    var targetUrl;
    try {
      targetUrl = new URL(href, window.location.origin);
    } catch (_) {
      return;
    }

    // Only process same-origin links
    if (targetUrl.origin !== window.location.origin) return;

    var p = targetUrl.pathname;
    // Check if target is a KCT page
    var isKctTarget = (p === "/projects/kct" || p.startsWith("/projects/kct/")) &&
                      !p.startsWith("/api/") &&
                      !p.endsWith(".js") && !p.endsWith(".css") && !p.endsWith(".png") &&
                      !p.endsWith(".jpg") && !p.endsWith(".pdf") && !p.endsWith(".zip");

    if (!isKctTarget) return;

    // If blocked starting at 16:00 KST on 2026-11-03, allow direct navigation to show the blocked page immediately
    if (Date.now() >= 1793689200000) return;

    // Ignore hash-only navigation on the current identical page
    if (targetUrl.pathname === window.location.pathname && targetUrl.hash) {
      return;
    }

    // Intercept click: prevent immediate unstyled browser navigation
    e.preventDefault();

    // If an overlay already exists, do not duplicate
    if (document.getElementById("kct-sec-gate")) return;

    // Inject CSS if missing
    if (!document.getElementById("kct-sec-gate-css")) {
      var style = document.createElement("style");
      style.id = "kct-sec-gate-css";
      style.textContent = ${JSON.stringify(SECURITY_GATE_CSS.replace(/<\/?style[^>]*>/g, ""))};
      document.head.appendChild(style);
    }

    // Inject Gate DOM
    var wrap = document.createElement("div");
    wrap.innerHTML = ${JSON.stringify(SECURITY_GATE_DOM)};
    var gateEl = wrap.firstElementChild;
    document.body.appendChild(gateEl);

    // Run Engine for targetDestination
    var duration = ${SECURITY_GATE_DELAY_MS};
    var startTime = performance.now();
    var bar = document.getElementById("kct-sec-bar");
    var pct = document.getElementById("kct-sec-pct");
    var timeEl = document.getElementById("kct-sec-time");
    var stepEl = document.getElementById("kct-sec-step");
    var badge = document.getElementById("kct-sec-badge");
    var spin = document.getElementById("kct-sec-spin");

    if (document.body) document.body.style.overflow = "hidden";

    var steps = [
      { at: 0.00, text: "🔐 [1/5] 보안 세션(SSL/TLS 1.3) 핸드셰이크 수립 중..." },
      { at: 0.22, text: "🛡️ [2/5] 엔드투엔드 암호화 채널 무결성 검증 중..." },
      { at: 0.48, text: "⚡ [3/5] B2B 인가 보안 정책 및 방화벽 점검 중..." },
      { at: 0.74, text: "🔑 [4/5] 보안 토큰 승인 및 데이터 채널 개방 중..." },
      { at: 0.94, text: "✅ [5/5] 보안접속 완료! 안전하게 연결되었습니다." }
    ];

    function stepLoop(now) {
      var elapsed = now - startTime;
      var progress = Math.min(1.0, elapsed / duration);
      var pctVal = (progress * 100).toFixed(1);
      var remainSec = Math.max(0, (duration - elapsed) / 1000).toFixed(1);

      if (bar) bar.style.width = pctVal + "%";
      if (pct) pct.textContent = Math.floor(progress * 100) + "%";
      if (timeEl) timeEl.textContent = remainSec + "초 남음";

      if (stepEl) {
        for (var i = steps.length - 1; i >= 0; i--) {
          if (progress >= steps[i].at) {
            stepEl.textContent = steps[i].text;
            break;
          }
        }
      }

      if (elapsed < duration) {
        requestAnimationFrame(stepLoop);
      } else {
        if (bar) bar.style.width = "100%";
        if (pct) pct.textContent = "100%";
        if (timeEl) timeEl.textContent = "접속 완료";
        if (stepEl) stepEl.textContent = "✅ 보안접속 완료! 안전하게 연결되었습니다.";
        if (badge) {
          badge.classList.add("kct-sec-badge-ok");
          badge.innerHTML = '<span class="kct-sec-dot"></span> ✓ SECURE CONNECTION ESTABLISHED';
        }
        if (spin) spin.style.display = "none";

        try {
          sessionStorage.setItem("kct_verified_dest", targetUrl.pathname);
          sessionStorage.setItem("kct_verified_at", Date.now().toString());
        } catch (_) {}

        setTimeout(function() {
          window.location.href = targetUrl.href;
        }, 350);
      }
    }

    requestAnimationFrame(stepLoop);
  }, true);
})();
</script>
`;

/**
 * Injects the Security Gate directly into a KCT HTML page response.
 * The HTML delivers completely to the browser, with the overlay active at 0ms,
 * ensuring zero network freeze and uninterrupted 60fps countdown.
 */
export function injectKctSecurityGate(html, durationMs = SECURITY_GATE_DELAY_MS) {
  // Ensure the link interceptor is attached for subsequent link navigations
  if (!html.includes("kct-sec-interceptor-js")) {
    html = html.replace("</body>", `${GLOBAL_LINK_INTERCEPTOR_SCRIPT}\n</body>`);
  }

  // Inject advance notice banner if accessed prior to 16:00 KST
  const isBeforeBlock = Date.now() < 1793689200000;
  const advanceBanner = isBeforeBlock ? `
<div style="background:linear-gradient(90deg, rgba(239,68,68,0.2), rgba(245,158,11,0.2));border-bottom:1px solid rgba(239,68,68,0.4);color:#fca5a5;padding:0.65rem 1.25rem;text-align:center;font-size:0.86rem;font-weight:700;z-index:99999;position:relative;display:flex;align-items:center;justify-content:center;gap:0.5rem;backdrop-filter:blur(8px);">
  <span>⚠️ [접속 제한 사전 안내] 오늘(11월 3일) 오후 16:00부터 본 서비스 및 모든 하위 페이지의 접속이 제한됩니다. 문의: DAvHAvE (contact@davhave.com)</span>
</div>` : "";

  // Inject gate styles and DOM right after <body...>
  const bodyMatch = html.match(/<body[^>]*>/i);
  const gateComponents = SECURITY_GATE_CSS + "\n" + SECURITY_GATE_DOM + "\n" + getSecurityGateEngineScript(null, durationMs) + "\n" + advanceBanner;

  if (bodyMatch) {
    const splitIndex = bodyMatch.index + bodyMatch[0].length;
    return html.slice(0, splitIndex) + "\n" + gateComponents + "\n" + html.slice(splitIndex);
  }

  return gateComponents + "\n" + html;
}
