/**
 * DAvHAvE KCT Access Restricted Notice & Secret Bypass Gateway
 * 
 * Public block active starting 2026-11-03 16:00:00 KST.
 * Authorized Secret Access Credentials:
 *   ID: islee
 *   PW: Cloudflare 시크릿 KCT_BYPASS_PASS
 */

export const KCT_BLOCK_START_TIMESTAMP = new Date("2026-11-03T16:00:00+09:00").getTime();
export const SECRET_USER = "islee";
export const SECRET_COOKIE_NAME = "__dav_kct_secret_pass";
const DEFAULT_SECRET_SALT = "davhave-secret-kct-bypass-salt-2026";

/**
 * Helper to parse a specific cookie from the Request
 */
export function getCookie(request, name) {
  if (!request || !request.headers) return null;
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

/**
 * Generate a signed HMAC-SHA256 authentication token for secret bypass
 */
export async function createSecretToken(userId, secretKey = DEFAULT_SECRET_SALT) {
  const payload = {
    u: userId,
    iat: Date.now(),
    exp: Date.now() + 30 * 86400 * 1000 // 30 days validity
  };
  const payloadStr = JSON.stringify(payload);
  const payloadB64 = btoa(payloadStr).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secretKey),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payloadB64));
  const sigHex = Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, "0")).join("");
  return `${payloadB64}.${sigHex}`;
}

/**
 * Verify a secret bypass token
 */
export async function verifySecretToken(token, secretKey = DEFAULT_SECRET_SALT) {
  if (!token || typeof token !== "string" || !token.includes(".")) return false;
  const [payloadB64, sigHex] = token.split(".");
  if (!payloadB64 || !sigHex || sigHex.length !== 64) return false;

  try {
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secretKey),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    // Convert hex string to Uint8Array
    const sigBytes = new Uint8Array(sigHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
    const isValid = await crypto.subtle.verify("HMAC", key, sigBytes, new TextEncoder().encode(payloadB64));
    if (!isValid) return false;

    // Decode base64url payload
    const jsonStr = atob(payloadB64.replace(/-/g, "+").replace(/_/g, "/"));
    const data = JSON.parse(jsonStr);

    if (data.u !== SECRET_USER) return false;
    if (typeof data.exp === "number" && Date.now() > data.exp) return false;

    return true;
  } catch (_) {
    return false;
  }
}

/**
 * Check if a request to KCT paths should be blocked.
 * Returns true if blocked, false if allowed (either before 16:00 or authorized with secret bypass).
 */
export async function isKctBlocked(request, url, env = {}) {
  // Check if secret bypass cookie is present and valid
  const secret = env.SESSION_SECRET || DEFAULT_SECRET_SALT;
  const token = getCookie(request, SECRET_COOKIE_NAME);
  if (token) {
    const isAuthorized = await verifySecretToken(token, secret);
    if (isAuthorized) {
      return false; // Authorized secret user bypasses block completely!
    }
  }

  // Check if secret bypass header is present (useful for API/curl access)
  if (request && request.headers) {
    const headerId = request.headers.get("x-kct-secret-id");
    const headerPw = request.headers.get("x-kct-secret-pw");
    if (headerId === SECRET_USER && env?.KCT_BYPASS_PASS && headerPw === env.KCT_BYPASS_PASS) {
      return false;
    }
  }

  // Force test flag for testing
  if (url && (url.searchParams?.has("test_blocked") || url.searchParams?.has("blocked"))) {
    return true;
  }

  const now = Date.now();
  return now >= KCT_BLOCK_START_TIMESTAMP;
}

/**
 * Create a Set-Cookie header string for secret authorization
 */
export function buildSecretCookieHeader(token) {
  return `${SECRET_COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${30 * 86400}`;
}

/**
 * Create a clearing Set-Cookie header string to log out
 */
export function buildClearSecretCookieHeader() {
  return `${SECRET_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT`;
}

/**
 * Render the dedicated Secret Unlock Page (/projects/kct/unlock)
 */
export function renderSecretUnlockPage(redirectUrl = "/projects/kct", errorMsg = "") {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>비밀 인가 세션 인증 | DAvHAvE KCT</title>
  <meta name="robots" content="noindex, nofollow" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Pretendard:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      background: radial-gradient(circle at 50% 30%, #0f172a 0%, #060913 65%, #020617 100%);
      font-family: "Pretendard", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #f8fafc;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    .kct-auth-card {
      width: 100%;
      max-width: 440px;
      background: rgba(15, 23, 42, 0.88);
      border: 1px solid rgba(56, 189, 248, 0.35);
      border-radius: 24px;
      padding: 2.75rem 2.25rem;
      box-shadow: 0 30px 80px -15px rgba(0, 0, 0, 0.95),
                  0 0 50px -10px rgba(14, 165, 233, 0.25),
                  inset 0 1px 1px rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(24px);
      text-align: center;
      position: relative;
    }
    .kct-auth-badge {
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
      padding: 0.35rem 0.9rem;
      border-radius: 999px;
      margin-bottom: 1.25rem;
    }
    .kct-auth-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #38bdf8;
      box-shadow: 0 0 8px #38bdf8;
    }
    .kct-auth-title {
      font-size: 1.65rem;
      font-weight: 800;
      letter-spacing: -0.025em;
      color: #ffffff;
      margin-bottom: 0.5rem;
    }
    .kct-auth-desc {
      font-size: 0.88rem;
      color: #94a3b8;
      margin-bottom: 1.85rem;
      line-height: 1.5;
    }
    .kct-auth-form {
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
      text-align: left;
    }
    .kct-field-label {
      display: block;
      font-size: 0.82rem;
      font-weight: 600;
      color: #cbd5e1;
      margin-bottom: 0.4rem;
    }
    .kct-input {
      width: 100%;
      background: rgba(2, 6, 23, 0.7);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 12px;
      padding: 0.85rem 1rem;
      font-size: 0.95rem;
      color: #ffffff;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      font-family: inherit;
    }
    .kct-input:focus {
      border-color: #38bdf8;
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.25);
    }
    .kct-auth-btn {
      margin-top: 0.5rem;
      width: 100%;
      background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
      color: #ffffff;
      border: 1px solid rgba(56, 189, 248, 0.4);
      border-radius: 12px;
      padding: 0.95rem;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 10px 25px -5px rgba(14, 165, 233, 0.4);
      transition: transform 0.15s, background 0.2s;
    }
    .kct-auth-btn:hover {
      background: linear-gradient(135deg, #0369a1 0%, #075985 100%);
      transform: translateY(-1px);
    }
    .kct-error-msg {
      background: rgba(239, 68, 68, 0.15);
      border: 1px solid rgba(239, 68, 68, 0.35);
      color: #fca5a5;
      padding: 0.65rem 0.95rem;
      border-radius: 10px;
      font-size: 0.84rem;
      margin-bottom: 1.25rem;
      text-align: center;
    }
    .kct-back-link {
      margin-top: 1.5rem;
      font-size: 0.82rem;
      color: #64748b;
      text-decoration: none;
      display: inline-block;
      transition: color 0.2s;
    }
    .kct-back-link:hover { color: #94a3b8; }
    /* apple.com/kr 색상톤 */
    body{background:#f5f5f7;color:#1d1d1f;}
    .kct-auth-card,.kct-blocked-container,.kct-modal-card{background:#fff;border:0;border-radius:18px;box-shadow:none;color:#1d1d1f;}
    .kct-blocked-container::before,.kct-icon-glow{display:none;}
    .kct-auth-title,.kct-title,.kct-modal-title,.kct-desc strong,.kct-highlight-title{color:#1d1d1f;}
    .kct-auth-desc,.kct-desc,.kct-modal-desc,.kct-contact-label,.kct-footer-meta,.kct-field-label,.kct-back-link,.kct-modal-close{color:#6e6e73;}
    .kct-auth-badge,.kct-badge{background:#f5f5f7;border-color:transparent;color:#6e6e73;box-shadow:none;}
    .kct-auth-dot,.kct-badge-dot{background:#86868b;box-shadow:none;}
    .kct-icon{background:#f5f5f7;border-color:transparent;color:#1d1d1f;box-shadow:none;}
    .kct-icon svg{stroke:#1d1d1f;}
    .kct-highlight-card,.kct-contact-item{background:#f5f5f7;border-color:transparent;}
    .kct-input,.kct-modal-input{background:#fff;border:1px solid #d2d2d7;color:#1d1d1f;border-radius:12px;}
    .kct-input:focus,.kct-modal-input:focus{border-color:#0071e3;box-shadow:0 0 0 3px rgba(0,113,227,.25);}
    .kct-contact-email,.kct-contact-email:hover{color:#0066cc;text-shadow:none;}
    .kct-auth-btn,.kct-modal-btn,.kct-btn-primary,.kct-auth-btn:hover,.kct-btn-primary:hover{background:#0071e3;border-color:#0071e3;color:#fff;border-radius:980px;box-shadow:none;}
    .kct-btn-outline,.kct-btn-outline:hover{background:#fff;border:1px solid #0066cc;color:#0066cc;border-radius:980px;}
    .kct-error-msg,.kct-modal-err{color:#e30000;}
  </style>
</head>
<body>
  <div class="kct-auth-card">
    <div class="kct-auth-badge">
      <span class="kct-auth-dot"></span> CONFIDENTIAL SECURITY GATEWAY
    </div>
    <h1 class="kct-auth-title">비밀 인가 세션 인증</h1>
    <p class="kct-auth-desc">DAvHAvE 승인 인가자 전용 비밀 인증을 수행합니다.</p>

    ${errorMsg ? `<div class="kct-error-msg">⚠️ ${errorMsg}</div>` : ""}

    <form class="kct-auth-form" method="POST" action="/projects/kct/unlock">
      <input type="hidden" name="redirect" value="${redirectUrl}" />
      <div>
        <label class="kct-field-label" for="kct-id">인가 계정 (ID)</label>
        <input class="kct-input" id="kct-id" name="id" type="text" autocomplete="username" placeholder="아이디 입력" required autofocus />
      </div>
      <div>
        <label class="kct-field-label" for="kct-pw">비밀번호 (PW)</label>
        <input class="kct-input" id="kct-pw" name="pw" type="password" autocomplete="current-password" placeholder="비밀번호 입력" required />
      </div>
      <button class="kct-auth-btn" type="submit">비밀 인가 해제 및 접속</button>
    </form>

    <div>
      <a class="kct-back-link" href="https://davhave.com/">← DAvHAvE 메인으로 돌아가기</a>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Render the Access Blocked Notice Page (HTTP 403)
 * Embedded with secret unlock triggers:
 * 1) Clicking the lock icon 3 times opens the secret login modal
 * 2) Pressing Alt + L opens the secret login modal
 * 3) Clicking the hidden copyright footer dot opens the secret login modal
 * 4) Entering ?unlock=1 or visiting /projects/kct/unlock
 */
export function renderKctAccessBlockedPage(currentPath = "/projects/kct") {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>접속 제한 안내 | DAvHAvE</title>
  <meta name="robots" content="noindex, nofollow" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Pretendard:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      min-height: 100vh;
      background: radial-gradient(circle at 50% 30%, #0f172a 0%, #060913 65%, #020617 100%);
      font-family: "Pretendard", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #f8fafc;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      line-height: 1.6;
    }
    .kct-blocked-container {
      width: 100%;
      max-width: 580px;
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(239, 68, 68, 0.35);
      border-radius: 28px;
      padding: 3rem 2.5rem;
      box-shadow: 0 30px 80px -15px rgba(0, 0, 0, 0.95),
                  0 0 60px -10px rgba(239, 68, 68, 0.18),
                  inset 0 1px 1px rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .kct-blocked-container::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #ef4444, #f59e0b, #ef4444);
    }
    .kct-icon-wrapper {
      position: relative;
      width: 80px;
      height: 80px;
      margin: 0 auto 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      user-select: none;
    }
    .kct-icon-glow {
      position: absolute;
      inset: -10px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(239, 68, 68, 0.35) 0%, transparent 70%);
      animation: pulseGlow 2.5s ease-in-out infinite alternate;
    }
    @keyframes pulseGlow {
      0% { transform: scale(0.9); opacity: 0.5; }
      100% { transform: scale(1.15); opacity: 0.95; }
    }
    .kct-icon {
      position: relative;
      width: 72px;
      height: 72px;
      border-radius: 50%;
      background: linear-gradient(135deg, #7f1d1d 0%, #450a0a 60%, #1e1b4b 100%);
      border: 1.5px solid rgba(239, 68, 68, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fca5a5;
      box-shadow: 0 12px 30px -5px rgba(239, 68, 68, 0.4);
      transition: transform 0.2s;
    }
    .kct-icon-wrapper:active .kct-icon {
      transform: scale(0.94);
    }
    .kct-icon svg {
      width: 36px;
      height: 36px;
    }
    .kct-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.76rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #fca5a5;
      background: rgba(239, 68, 68, 0.12);
      border: 1px solid rgba(239, 68, 68, 0.35);
      padding: 0.35rem 0.95rem;
      border-radius: 999px;
      margin-bottom: 1.25rem;
    }
    .kct-badge-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #ef4444;
      box-shadow: 0 0 10px #ef4444;
    }
    .kct-title {
      font-size: 1.85rem;
      font-weight: 800;
      letter-spacing: -0.025em;
      color: #ffffff;
      margin-bottom: 0.85rem;
      line-height: 1.25;
    }
    .kct-desc {
      font-size: 0.98rem;
      color: #cbd5e1;
      margin-bottom: 1.75rem;
      line-height: 1.7;
      word-break: keep-all;
    }
    .kct-desc strong {
      color: #fca5a5;
      font-weight: 700;
    }
    .kct-highlight-card {
      background: rgba(2, 6, 23, 0.65);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      padding: 1.4rem 1.25rem;
      margin-bottom: 2rem;
      text-align: left;
    }
    .kct-highlight-title {
      font-size: 0.88rem;
      font-weight: 700;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.75rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .kct-contact-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }
    .kct-contact-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.92rem;
      padding: 0.4rem 0.6rem;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.03);
    }
    .kct-contact-label {
      color: #94a3b8;
      font-weight: 500;
    }
    .kct-contact-email {
      color: #38bdf8;
      text-decoration: none;
      font-weight: 600;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      transition: color 0.2s ease;
    }
    .kct-contact-email:hover {
      color: #7dd3fc;
      text-decoration: underline;
    }
    .kct-btn-group {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    @media (min-width: 480px) {
      .kct-btn-group {
        flex-direction: row;
      }
    }
    .kct-btn {
      flex: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.95rem 1.5rem;
      font-size: 0.95rem;
      font-weight: 700;
      border-radius: 12px;
      text-decoration: none;
      transition: all 0.2s ease;
      cursor: pointer;
    }
    .kct-btn-primary {
      background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
      color: #ffffff;
      border: 1px solid rgba(56, 189, 248, 0.4);
      box-shadow: 0 10px 25px -5px rgba(14, 165, 233, 0.4);
    }
    .kct-btn-primary:hover {
      background: linear-gradient(135deg, #0369a1 0%, #075985 100%);
      transform: translateY(-1px);
    }
    .kct-btn-outline {
      background: rgba(255, 255, 255, 0.05);
      color: #e2e8f0;
      border: 1px solid rgba(255, 255, 255, 0.15);
    }
    .kct-btn-outline:hover {
      background: rgba(255, 255, 255, 0.1);
      color: #ffffff;
      transform: translateY(-1px);
    }
    .kct-footer-meta {
      margin-top: 1.75rem;
      font-size: 0.8rem;
      color: #64748b;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.35rem;
    }
    .kct-secret-trigger {
      display: inline-block;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: transparent;
      cursor: pointer;
    }

    /* Secret Unlock Modal */
    #kct-secret-modal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 9999999;
      background: rgba(2, 6, 23, 0.85);
      backdrop-filter: blur(12px);
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    #kct-secret-modal.active {
      display: flex;
    }
    .kct-modal-card {
      width: 100%;
      max-width: 420px;
      background: #0f172a;
      border: 1px solid rgba(56, 189, 248, 0.4);
      border-radius: 20px;
      padding: 2.25rem 2rem;
      box-shadow: 0 25px 60px -10px rgba(0, 0, 0, 0.9), 0 0 40px rgba(14, 165, 233, 0.25);
      text-align: left;
      position: relative;
    }
    .kct-modal-title {
      font-size: 1.35rem;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 0.4rem;
    }
    .kct-modal-desc {
      font-size: 0.84rem;
      color: #94a3b8;
      margin-bottom: 1.5rem;
    }
    .kct-modal-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .kct-modal-input {
      width: 100%;
      background: rgba(2, 6, 23, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 10px;
      padding: 0.8rem 0.95rem;
      font-size: 0.95rem;
      color: #ffffff;
      outline: none;
    }
    .kct-modal-input:focus {
      border-color: #38bdf8;
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.2);
    }
    .kct-modal-btn {
      margin-top: 0.5rem;
      width: 100%;
      background: linear-gradient(135deg, #0284c7, #0369a1);
      color: #ffffff;
      border: 1px solid rgba(56, 189, 248, 0.5);
      border-radius: 10px;
      padding: 0.85rem;
      font-size: 0.98rem;
      font-weight: 700;
      cursor: pointer;
    }
    .kct-modal-close {
      position: absolute;
      top: 1rem;
      right: 1.15rem;
      background: none;
      border: none;
      color: #64748b;
      font-size: 1.5rem;
      cursor: pointer;
      line-height: 1;
    }
    .kct-modal-close:hover { color: #f8fafc; }
    .kct-modal-err {
      color: #fca5a5;
      font-size: 0.82rem;
      margin-top: 0.5rem;
      display: none;
      text-align: center;
    }
    /* apple.com/kr 색상톤 */
    body{background:#f5f5f7;color:#1d1d1f;}
    .kct-auth-card,.kct-blocked-container,.kct-modal-card{background:#fff;border:0;border-radius:18px;box-shadow:none;color:#1d1d1f;}
    .kct-blocked-container::before,.kct-icon-glow{display:none;}
    .kct-auth-title,.kct-title,.kct-modal-title,.kct-desc strong,.kct-highlight-title{color:#1d1d1f;}
    .kct-auth-desc,.kct-desc,.kct-modal-desc,.kct-contact-label,.kct-footer-meta,.kct-field-label,.kct-back-link,.kct-modal-close{color:#6e6e73;}
    .kct-auth-badge,.kct-badge{background:#f5f5f7;border-color:transparent;color:#6e6e73;box-shadow:none;}
    .kct-auth-dot,.kct-badge-dot{background:#86868b;box-shadow:none;}
    .kct-icon{background:#f5f5f7;border-color:transparent;color:#1d1d1f;box-shadow:none;}
    .kct-icon svg{stroke:#1d1d1f;}
    .kct-highlight-card,.kct-contact-item{background:#f5f5f7;border-color:transparent;}
    .kct-input,.kct-modal-input{background:#fff;border:1px solid #d2d2d7;color:#1d1d1f;border-radius:12px;}
    .kct-input:focus,.kct-modal-input:focus{border-color:#0071e3;box-shadow:0 0 0 3px rgba(0,113,227,.25);}
    .kct-contact-email,.kct-contact-email:hover{color:#0066cc;text-shadow:none;}
    .kct-auth-btn,.kct-modal-btn,.kct-btn-primary,.kct-auth-btn:hover,.kct-btn-primary:hover{background:#0071e3;border-color:#0071e3;color:#fff;border-radius:980px;box-shadow:none;}
    .kct-btn-outline,.kct-btn-outline:hover{background:#fff;border:1px solid #0066cc;color:#0066cc;border-radius:980px;}
    .kct-error-msg,.kct-modal-err{color:#e30000;}
  </style>
</head>
<body>
  <div class="kct-blocked-container">
    <div id="kct-lock-icon" class="kct-icon-wrapper" title="DAvHAvE Security Gate">
      <div class="kct-icon-glow"></div>
      <div class="kct-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
        </svg>
      </div>
    </div>

    <div class="kct-badge">
      <span class="kct-badge-dot"></span> ACCESS RESTRICTED · 403 FORBIDDEN
    </div>

    <h1 class="kct-title">서비스 접속 제한 안내</h1>

    <p class="kct-desc">
      오늘(2026년 11월 3일) <strong>오후 16:00</strong>부터 해당 서비스 및 모든 하위 경로의 접속이 차단되었습니다.<br />
      접속 및 이용 권한이 필요하신 경우 <strong>DAvHAvE</strong>로 문의해 주시기 바랍니다.
    </p>

    <div class="kct-highlight-card">
      <div class="kct-highlight-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
        DAvHAvE 공식 문의 채널
      </div>
      <ul class="kct-contact-list">
        <li class="kct-contact-item">
          <span class="kct-contact-label">공식 대표 문의</span>
          <a class="kct-contact-email" href="mailto:contact@davhave.com">contact@davhave.com</a>
        </li>
        <li class="kct-contact-item">
          <span class="kct-contact-label">개발 및 시스템 문의</span>
          <a class="kct-contact-email" href="mailto:dev@davhave.com">dev@davhave.com</a>
        </li>
        <li class="kct-contact-item">
          <span class="kct-contact-label">교육 및 제휴 문의</span>
          <a class="kct-contact-email" href="mailto:edu@davhave.com">edu@davhave.com</a>
        </li>
      </ul>
    </div>

    <div class="kct-btn-group">
      <a class="kct-btn kct-btn-primary" href="mailto:contact@davhave.com?subject=%5BDAvHAvE%20KCT%20%EC%A0%91%EC%86%8D%20%EB%AC%B8%EC%9D%98%5D&body=%EC%86%8C%EC%86%8D%20%EB%B0%8F%20%EC%84%B1%ED%95%A8:%0A%EC%97%B0%EB%9D%BD%EC%B2%98:%0A%EB%AC%B8%EC%9D%98%20%EB%82%B4%EC%9A%A9:">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
        DAvHAvE 문의 메일 발송
      </a>
      <a class="kct-btn kct-btn-outline" href="https://davhave.com/">
        DAvHAvE 메인으로 이동
      </a>
    </div>

    <div class="kct-footer-meta">
      <span>&copy; 2026 DAvHAvE. All rights reserved.</span>
      <span id="kct-secret-dot" class="kct-secret-trigger" title=""></span>
    </div>
  </div>

  <!-- Secret Unlock Modal -->
  <div id="kct-secret-modal">
    <div class="kct-modal-card">
      <button class="kct-modal-close" id="kct-modal-close-btn">&times;</button>
      <div style="font-size:0.75rem;font-weight:700;color:#38bdf8;letter-spacing:0.08em;margin-bottom:0.4rem;">DAvHAvE OVERRIDE</div>
      <h3 class="kct-modal-title">비밀 인가 세션 접속</h3>
      <p class="kct-modal-desc">인가된 관리자 계정 정보를 입력하십시오.</p>

      <div id="kct-modal-err" class="kct-modal-err">아이디 또는 비밀번호가 올바르지 않습니다.</div>

      <form id="kct-modal-form" class="kct-modal-form">
        <div>
          <label style="display:block;font-size:0.8rem;color:#94a3b8;margin-bottom:0.35rem;">아이디 (ID)</label>
          <input id="kct-sec-id" class="kct-modal-input" type="text" autocomplete="username" placeholder="islee" required />
        </div>
        <div>
          <label style="display:block;font-size:0.8rem;color:#94a3b8;margin-bottom:0.35rem;">비밀번호 (PW)</label>
          <input id="kct-sec-pw" class="kct-modal-input" type="password" autocomplete="current-password" placeholder="••••••••" required />
        </div>
        <button id="kct-sec-sub" class="kct-modal-btn" type="submit">비밀 인가 세션 시작</button>
      </form>
    </div>
  </div>

  <script>
    (function() {
      var modal = document.getElementById("kct-secret-modal");
      var closeBtn = document.getElementById("kct-modal-close-btn");
      var lockIcon = document.getElementById("kct-lock-icon");
      var secretDot = document.getElementById("kct-secret-dot");
      var form = document.getElementById("kct-modal-form");
      var errBox = document.getElementById("kct-modal-err");
      var idInput = document.getElementById("kct-sec-id");
      var pwInput = document.getElementById("kct-sec-pw");
      var subBtn = document.getElementById("kct-sec-sub");

      function openModal() {
        modal.classList.add("active");
        setTimeout(function() { idInput.focus(); }, 100);
      }
      function closeModal() {
        modal.classList.remove("active");
        errBox.style.display = "none";
      }

      closeBtn.onclick = closeModal;
      modal.onclick = function(e) { if (e.target === modal) closeModal(); };

      // Secret Trigger 1: Click lock icon 3 times
      var clickCount = 0;
      var clickTimer = null;
      lockIcon.addEventListener("click", function() {
        clickCount++;
        clearTimeout(clickTimer);
        clickTimer = setTimeout(function() { clickCount = 0; }, 1200);
        if (clickCount >= 3) {
          clickCount = 0;
          openModal();
        }
      });

      // Secret Trigger 2: Click footer dot
      if (secretDot) {
        secretDot.addEventListener("click", openModal);
      }

      // Secret Trigger 3: Hotkey (Alt + L or Ctrl + Shift + U)
      window.addEventListener("keydown", function(e) {
        if ((e.altKey && (e.key === "l" || e.key === "L")) ||
            (e.ctrlKey && e.shiftKey && (e.key === "u" || e.key === "U"))) {
          e.preventDefault();
          openModal();
        }
      });

      // Secret Trigger 4: URL ?unlock=1
      if (window.location.search.indexOf("unlock=1") !== -1) {
        openModal();
      }

      // Form submission
      form.onsubmit = function(e) {
        e.preventDefault();
        subBtn.disabled = true;
        subBtn.textContent = "인증 검증 중...";
        errBox.style.display = "none";

        fetch("/api/kct/secret/unlock", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: idInput.value.trim(),
            pw: pwInput.value.trim(),
            redirect: ${JSON.stringify(currentPath)}
          })
        })
        .then(function(res) { return res.json(); })
        .then(function(data) {
          if (data && data.success) {
            subBtn.textContent = "✓ 인가 완료! 이동 중...";
            window.location.href = data.redirect || ${JSON.stringify(currentPath)};
          } else {
            errBox.textContent = (data && data.error) || "아이디 또는 비밀번호가 올바르지 않습니다.";
            errBox.style.display = "block";
            subBtn.disabled = false;
            subBtn.textContent = "비밀 인가 세션 시작";
          }
        })
        .catch(function() {
          errBox.textContent = "인증 서버와 통신 중 오류가 발생했습니다.";
          errBox.style.display = "block";
          subBtn.disabled = false;
          subBtn.textContent = "비밀 인가 세션 시작";
        });
      };
    })();
  </script>
</body>
</html>`;
}

/**
 * Handle API authentication for Secret Bypass
 */
export async function handleSecretUnlockApi(request, env, url) {
  let id = "";
  let pw = "";
  let redirectUrl = "/projects/kct";

  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try {
      const body = await request.json();
      id = (body.id || "").trim();
      pw = (body.pw || "").trim();
      if (body.redirect) redirectUrl = body.redirect;
    } catch (_) {}
  } else if (contentType.includes("application/x-www-form-urlencoded")) {
    try {
      const formData = await request.formData();
      id = (formData.get("id") || "").trim();
      pw = (formData.get("pw") || "").trim();
      const r = formData.get("redirect");
      if (r) redirectUrl = r;
    } catch (_) {}
  }

  // Also support query param fallback (?u=아이디&p=비밀번호)
  if (!id && url.searchParams.get("u")) id = url.searchParams.get("u").trim();
  if (!pw && url.searchParams.get("p")) pw = url.searchParams.get("p").trim();

  // Validate credentials
  if (id !== SECRET_USER || !env?.KCT_BYPASS_PASS || pw !== env.KCT_BYPASS_PASS) {
    if (contentType.includes("application/x-www-form-urlencoded")) {
      return new Response(renderSecretUnlockPage(redirectUrl, "아이디 또는 비밀번호가 올바르지 않습니다."), {
        status: 401,
        headers: { "content-type": "text/html; charset=utf-8" }
      });
    }
    return new Response(JSON.stringify({ success: false, error: "아이디 또는 비밀번호가 일치하지 않습니다." }), {
      status: 401,
      headers: { "content-type": "application/json; charset=utf-8" }
    });
  }

  // Credentials match! Generate signed 30-day token
  const secret = env.SESSION_SECRET || DEFAULT_SECRET_SALT;
  const token = await createSecretToken(id, secret);
  const cookieHeader = buildSecretCookieHeader(token);

  // Return redirect or JSON response
  if (contentType.includes("application/x-www-form-urlencoded") || request.method === "GET") {
    return new Response(null, {
      status: 302,
      headers: {
        "Location": redirectUrl || "/projects/kct",
        "Set-Cookie": cookieHeader,
        "Cache-Control": "no-store, no-cache, must-revalidate"
      }
    });
  }

  return new Response(JSON.stringify({ success: true, redirect: redirectUrl || "/projects/kct" }), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "Set-Cookie": cookieHeader,
      "Cache-Control": "no-store, no-cache, must-revalidate"
    }
  });
}

/**
 * Handle secret logout / re-lock (/projects/kct/lock)
 */
export function handleSecretLock(request, url) {
  const clearCookieHeader = buildClearSecretCookieHeader();
  return new Response(null, {
    status: 302,
    headers: {
      "Location": "/projects/kct",
      "Set-Cookie": clearCookieHeader,
      "Cache-Control": "no-store, no-cache, must-revalidate"
    }
  });
}
