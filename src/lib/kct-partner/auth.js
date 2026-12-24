// Step 1: DAV Partner System Authentication, RBAC & Tenant Isolation Engine
const COOKIE_NAME = "kp_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours
const REAUTH_TTL_MS = 1000 * 60 * 15; // 15 minutes
const LOCKOUT_Duration_MS = 1000 * 60 * 15; // 15 minutes after 5 failed attempts
const MAX_FAILED_ATTEMPTS = 5;

export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  SALES_ADMIN: "SALES_ADMIN",
  LOGISTICS_ADMIN: "LOGISTICS_ADMIN",
  FINANCE_ADMIN: "FINANCE_ADMIN",
  AGENCY_ADMIN: "AGENCY_ADMIN",
  AGENCY_USER: "AGENCY_USER",
};

export const ADMIN_ROLES = new Set([
  ROLES.SUPER_ADMIN,
  ROLES.SALES_ADMIN,
  ROLES.LOGISTICS_ADMIN,
  ROLES.FINANCE_ADMIN,
]);

export const AGENCY_ROLES = new Set([
  ROLES.AGENCY_ADMIN,
  ROLES.AGENCY_USER,
]);

function toHex(buffer) {
  return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function fromHex(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

function timingSafeEqualStr(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function hashPassword(password, saltHex) {
  const enc = new TextEncoder();
  const salt = saltHex
    ? fromHex(saltHex)
    : crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    enc.encode(String(password)),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: 50000,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );
  return `pbkdf2$${toHex(salt)}$${toHex(derivedBits)}`;
}

export async function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.startsWith("pbkdf2$")) return false;
  const parts = storedHash.split("$");
  if (parts.length !== 3) return false;
  const computed = await hashPassword(password, parts[1]);
  return timingSafeEqualStr(computed, storedHash);
}

async function hmacSign(payloadStr, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret || "kct-partner-default-secret-2026"),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payloadStr));
  return toHex(sig);
}

function base64UrlEncode(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecode(b64) {
  const padded = b64.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export async function signPartnerToken(user, secret, extra = {}) {
  const payload = {
    sub: user.id,
    loginId: user.login_id,
    name: user.name,
    role: user.role,
    agencyId: user.agency_id || null,
    iat: Date.now(),
    exp: Date.now() + SESSION_TTL_MS,
    ...extra,
  };
  const encoded = base64UrlEncode(JSON.stringify(payload));
  const sig = await hmacSign(encoded, secret);
  return `${encoded}.${sig}`;
}

export async function verifyPartnerToken(token, secret) {
  if (!token || typeof token !== "string" || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const expected = await hmacSign(encoded, secret);
  if (!timingSafeEqualStr(sig, expected)) return null;
  try {
    const payload = JSON.parse(base64UrlDecode(encoded));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export function extractTokenFromRequest(request) {
  const authHeader = request.headers.get("Authorization") || "";
  if (authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function buildPartnerSessionCookie(token) {
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`;
}

export function clearPartnerSessionCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export function isAdminRole(role) {
  return ADMIN_ROLES.has(role);
}

export function isAgencyRole(role) {
  return AGENCY_ROLES.has(role);
}

/**
 * RBAC Permission Matrix Check
 */
export function hasPermission(role, domain, action = "read") {
  if (role === ROLES.SUPER_ADMIN) return true;
  if (isAgencyRole(role)) {
    const agencyAllowed = new Set([
      "dashboard:agency",
      "products:read",
      "cart:write",
      "orders:agency",
      "inquiries:agency",
      "docs:agency",
      "account:self",
      "support:agency",
      "notifications:self",
    ]);
    return agencyAllowed.has(`${domain}:${action}`) || agencyAllowed.has(domain);
  }
  // DAV Sub-admin permissions
  if (role === ROLES.SALES_ADMIN) {
    if (domain === "system" && action === "users") return false;
    return true; // Sales manages agencies, prices, orders, notices, dashboard
  }
  if (role === ROLES.LOGISTICS_ADMIN) {
    return ["dashboard", "orders", "shipments", "products", "inquiries", "docs", "notifications", "support"].includes(domain);
  }
  if (role === ROLES.FINANCE_ADMIN) {
    return ["dashboard", "receivables", "payments", "orders", "agencies", "inquiries", "docs", "notifications"].includes(domain);
  }
  return false;
}

/**
 * Strict Tenant Isolation Guard
 * Ensures an agency user can NEVER query or mutate another agency's data even by forging query/header/body agencyId.
 */
export function enforceTenantScope({ user, url, request, requestedAgencyId = null }) {
  if (!user) {
    return { ok: false, status: 401, error: "로그인이 필요합니다." };
  }
  const queryAgencyId = url?.searchParams?.get("agencyId") || null;
  const headerAgencyId = request?.headers?.get("X-View-As-Agency") || null;
  const targetAgencyId = requestedAgencyId || queryAgencyId || headerAgencyId || null;

  if (isAgencyRole(user.role)) {
    if (!user.agencyId) {
      return { ok: false, status: 403, error: "소속 대리점 정보가 없는 계정입니다." };
    }
    if (targetAgencyId && targetAgencyId !== user.agencyId) {
      return {
        ok: false,
        status: 403,
        error: "권한 오류: 다른 대리점의 데이터에 접근할 수 없습니다.",
        code: "TENANT_ISOLATION_VIOLATION",
      };
    }
    return {
      ok: true,
      isAdmin: false,
      agencyId: user.agencyId,
      viewAsAgencyId: null,
    };
  }

  if (isAdminRole(user.role)) {
    return {
      ok: true,
      isAdmin: true,
      agencyId: targetAgencyId || null, // null means all agencies for admin, or filtered to specific agency
      viewAsAgencyId: headerAgencyId || queryAgencyId || null,
    };
  }

  return { ok: false, status: 403, error: "유효하지 않은 역할입니다." };
}

export function isReauthValid(reauthVerifiedUntil) {
  if (!reauthVerifiedUntil) return false;
  const ts = new Date(reauthVerifiedUntil).getTime();
  return !Number.isNaN(ts) && ts > Date.now();
}

export function getNextReauthExpiryIso() {
  return new Date(Date.now() + REAUTH_TTL_MS).toISOString();
}

export function getLockoutExpiryIso() {
  return new Date(Date.now() + LOCKOUT_Duration_MS).toISOString();
}

export { MAX_FAILED_ATTEMPTS };
