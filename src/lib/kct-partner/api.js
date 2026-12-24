// Steps 1~7: DAV Partner System REST API Engine (/api/partner/*)
import {
  ROLES,
  verifyPassword,
  hashPassword,
  signPartnerToken,
  verifyPartnerToken,
  extractTokenFromRequest,
  buildPartnerSessionCookie,
  clearPartnerSessionCookie,
  isAdminRole,
  isAgencyRole,
  hasPermission,
  enforceTenantScope,
  isReauthValid,
  getNextReauthExpiryIso,
  getLockoutExpiryIso,
  MAX_FAILED_ATTEMPTS,
} from "./auth.js";
import { ensurePartnerSeed } from "./seed.js";

function jsonRes(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export function formatMillionLabel(krw) {
  const n = Number(krw || 0);
  const mil = n / 1_000_000;
  if (Math.abs(mil) >= 1) {
    return `약 ${mil.toFixed(1).replace(/\.0$/, "")}백만원`;
  }
  return `약 ${Math.round(n / 10_000).toLocaleString()}만원`;
}

async function logAudit(db, { actor, agencyId = null, action, entityType, entityId, summary, detail = {}, ip = "127.0.0.1" }) {
  await db
    .prepare(
      `INSERT INTO kp_audit_logs (id, actor_id, actor_name, actor_role, agency_id, action, entity_type, entity_id, summary, detail_json, ip_address, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      uid("AUD"),
      actor?.id || null,
      actor?.name || "시스템",
      actor?.role || "SYSTEM",
      agencyId,
      action,
      entityType,
      entityId || null,
      summary,
      JSON.stringify(detail),
      ip,
      new Date().toISOString()
    )
    .run();
}

async function createNotification(db, { agencyId = null, targetRole = null, notifType, severity = "INFO", title, message, linkTab = "orders" }) {
  await db
    .prepare(
      `INSERT INTO kp_notifications (id, agency_id, target_role, notif_type, severity, title, message, link_tab, is_read, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?)`
    )
    .bind(uid("NTF"), agencyId, targetRole, notifType, severity, title, message, linkTab, new Date().toISOString())
    .run();
}

const userRowCache = new Map();
const apiReadCache = new Map();

export function invalidatePartnerCache() {
  userRowCache.clear();
  apiReadCache.clear();
}

async function runBatch(db, stmts) {
  if (typeof db.batch === "function") {
    return db.batch(stmts);
  }
  return Promise.all(stmts.map((s) => s.all()));
}

async function getAuthenticatedUser(request, env, needFullProfile = false) {
  const token = extractTokenFromRequest(request);
  if (!token) return null;
  const secret = env.SESSION_SECRET || "kct-partner-default-secret-2026";
  const payload = await verifyPartnerToken(token, secret);
  if (!payload || !payload.sub) return null;

  if (!needFullProfile) {
    return {
      id: payload.sub,
      loginId: payload.loginId,
      name: payload.name,
      role: payload.role,
      agencyId: payload.agencyId || null,
      reauthValid: false,
      preferences: {},
    };
  }

  const row = await env.DB.prepare("SELECT * FROM kp_users WHERE id = ? AND is_active = 1").bind(payload.sub).first();
  if (!row) return null;
  return {
    id: row.id,
    loginId: row.login_id,
    name: row.name,
    department: row.department,
    position: row.position,
    role: row.role,
    agencyId: row.agency_id || null,
    phone: row.phone,
    email: row.email,
    reauthVerifiedUntil: row.reauth_verified_until,
    reauthValid: isReauthValid(row.reauth_verified_until),
    preferences: (() => {
      try {
        return JSON.parse(row.preferences_json || "{}");
      } catch {
        return {};
      }
    })(),
  };
}

function getPeriodRange(period, fromParam, toParam) {
  const now = new Date("2026-10-25T23:59:59Z");
  if (period === "custom" && fromParam && toParam) {
    return { from: fromParam, to: toParam };
  }
  if (period === "1w") {
    return { from: "2026-10-18", to: "2026-10-25" };
  }
  if (period === "quarter") {
    return { from: "2026-08-01", to: "2026-10-31" };
  }
  // default 1m (October 2026)
  return { from: fromParam || "2026-10-01", to: toParam || "2026-10-31" };
}

export async function handlePartnerApi(request, env, url) {
  const method = request.method.toUpperCase();
  if (method !== "GET") {
    invalidatePartnerCache();
    return handlePartnerApiInner(request, env, url);
  }
  const isCfD1 = typeof env.DB?.batch === "function";
  if (isCfD1) {
    const token = extractTokenFromRequest(request) || "anon";
    const viewAs = request.headers.get("X-View-As-Agency") || "";
    const cacheKey = `${token}:${viewAs}:${url.pathname}${url.search}`;
    const hit = apiReadCache.get(cacheKey);
    if (hit && Date.now() - hit.ts < 25000) {
      return new Response(hit.body, {
        status: hit.status,
        headers: { "content-type": "application/json; charset=utf-8", "x-kp-cache": "HIT" },
      });
    }
    const res = await handlePartnerApiInner(request, env, url);
    if (res.status === 200) {
      const cloneText = await res.clone().text();
      apiReadCache.set(cacheKey, { body: cloneText, status: 200, ts: Date.now() });
    }
    return res;
  }
  return handlePartnerApiInner(request, env, url);
}

async function handlePartnerApiInner(request, env, url) {
  await ensurePartnerSeed(env.DB);
  const path = url.pathname.replace(/^\/api\/partner/, "") || "/";
  const method = request.method.toUpperCase();
  const secret = env.SESSION_SECRET || "kct-partner-default-secret-2026";
  const clientIp = request.headers.get("CF-Connecting-IP") || "127.0.0.1";

  // =========================================================================
  // STEP 1: AUTHENTICATION & RBAC & RE-VERIFICATION
  // =========================================================================
  if (path === "/auth/reseed" && method === "POST") {
    await ensurePartnerSeed(env.DB, true);
    return jsonRes({ ok: true, message: "DAV 파트너 포털 데모 데이터 재시딩 완료 (데브란트 / DavHave / DavE 대표)" });
  }

  if (path === "/auth/login" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    const loginId = String(body.loginId || body.username || "").trim();
    const password = String(body.password || "");
    if (!loginId || !password) {
      return jsonRes({ error: "아이디와 비밀번호를 모두 입력해 주세요." }, 400);
    }

    const userRow = await env.DB.prepare("SELECT * FROM kp_users WHERE login_id = ?").bind(loginId).first();
    if (!userRow) {
      return jsonRes({ error: "아이디 또는 비밀번호가 올바르지 않습니다." }, 401);
    }
    if (!userRow.is_active) {
      return jsonRes({ error: "비활성화되었거나 정지된 계정입니다. 본사 관리자에게 문의하세요." }, 403);
    }

    // Check account lockout
    if (userRow.locked_until) {
      const lockTs = new Date(userRow.locked_until).getTime();
      if (!Number.isNaN(lockTs) && lockTs > Date.now()) {
        const remainMin = Math.ceil((lockTs - Date.now()) / 60000);
        return jsonRes(
          {
            error: `비밀번호 ${MAX_FAILED_ATTEMPTS}회 오류로 계정이 잠겼습니다. ${remainMin}분 후 다시 시도하거나 본사에 초기화를 요청하세요.`,
            code: "ACCOUNT_LOCKED",
          },
          423
        );
      }
    }

    const pwValid = await verifyPassword(password, userRow.password_hash);
    if (!pwValid) {
      const nextCount = Number(userRow.failed_login_count || 0) + 1;
      const lockUntil = nextCount >= MAX_FAILED_ATTEMPTS ? getLockoutExpiryIso() : null;
      await env.DB.prepare("UPDATE kp_users SET failed_login_count = ?, locked_until = ? WHERE id = ?")
        .bind(nextCount, lockUntil, userRow.id)
        .run();

      await logAudit(env.DB, {
        actor: { id: userRow.id, name: userRow.name, role: userRow.role },
        agencyId: userRow.agency_id,
        action: "LOGIN_FAILED",
        entityType: "kp_users",
        entityId: userRow.id,
        summary: `로그인 실패 (${nextCount}/${MAX_FAILED_ATTEMPTS}회)`,
        detail: { failedCount: nextCount, locked: Boolean(lockUntil) },
        ip: clientIp,
      });

      if (lockUntil) {
        return jsonRes(
          {
            error: `비밀번호 ${MAX_FAILED_ATTEMPTS}회 연속 오류로 15분간 로그인이 제한됩니다.`,
            code: "ACCOUNT_LOCKED",
            failedCount: nextCount,
          },
          423
        );
      }
      return jsonRes(
        {
          error: `비밀번호가 일치하지 않습니다. (실패 ${nextCount}/${MAX_FAILED_ATTEMPTS}회)`,
          failedCount: nextCount,
        },
        401
      );
    }

    // Check agency status if agency user
    let agency = null;
    if (userRow.agency_id) {
      agency = await env.DB.prepare("SELECT * FROM kp_agencies WHERE id = ?").bind(userRow.agency_id).first();
      if (agency && agency.status !== "ACTIVE") {
        return jsonRes({ error: `현재 대리점 상태(${agency.status})로는 로그인할 수 없습니다.` }, 403);
      }
    }

    await env.DB.prepare("UPDATE kp_users SET failed_login_count = 0, locked_until = NULL WHERE id = ?")
      .bind(userRow.id)
      .run();

    const token = await signPartnerToken(userRow, secret);
    await logAudit(env.DB, {
      actor: { id: userRow.id, name: userRow.name, role: userRow.role },
      agencyId: userRow.agency_id,
      action: "LOGIN_SUCCESS",
      entityType: "kp_users",
      entityId: userRow.id,
      summary: `${userRow.name} (${userRow.login_id}) 로그인 성공`,
      ip: clientIp,
    });

    return jsonRes(
      {
        ok: true,
        token,
        user: {
          id: userRow.id,
          loginId: userRow.login_id,
          name: userRow.name,
          role: userRow.role,
          agencyId: userRow.agency_id,
          department: userRow.department,
          position: userRow.position,
        },
        agency,
      },
      200,
      { "Set-Cookie": buildPartnerSessionCookie(token) }
    );
  }

  if (path === "/auth/logout" && method === "POST") {
    return jsonRes({ ok: true }, 200, { "Set-Cookie": clearPartnerSessionCookie() });
  }

  if (path === "/auth/register-agency" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    if (!body.name || !body.bizNo || !body.ceoName || !body.phone) {
      return jsonRes({ error: "상호명, 사업자등록번호, 대표자명, 연락처는 필수입니다." }, 400);
    }
    const id = uid("AG");
    const code = `DAV-AG-${Math.floor(100 + Math.random() * 900)}`;
    await env.DB.prepare(
      `INSERT INTO kp_agencies (id, code, name, biz_no, ceo_name, phone, email, address, status, credit_limit, payment_terms, branch_name, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', 30000000, '신규심사중', '서울본사 영업부', ?)`
    )
      .bind(id, code, body.name, body.bizNo, body.ceoName, body.phone, body.email || "", body.address || "", new Date().toISOString())
      .run();

    await createNotification(env.DB, {
      targetRole: "ADMIN",
      notifType: "ADMIN_TODO",
      severity: "WARN",
      title: `[신규 대리점 가입신청] ${body.name} (${body.bizNo})`,
      message: `대표자: ${body.ceoName} / 연락처: ${body.phone} — 대리점 관리에서 심사 후 승인해 주세요.`,
      linkTab: "admin-agencies",
    });

    return jsonRes({ ok: true, agencyId: id, code, status: "PENDING" }, 201);
  }

  // Require Authentication for all subsequent endpoints
  const needFullProfile = path === "/auth/me" || path === "/auth/preferences" || path === "/account/profile";
  const user = await getAuthenticatedUser(request, env, needFullProfile);
  if (!user) {
    return jsonRes({ error: "인증이 필요합니다. 다시 로그인해 주세요." }, 401);
  }

  if (path === "/auth/me" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);

    const effectiveAgencyId = scope.agencyId || (scope.isAdmin ? "AG-DOW" : user.agencyId);
    const [agencyRes, allAgenciesRes, cartCountRes, unreadNotifRes] = await runBatch(env.DB, [
      env.DB.prepare("SELECT * FROM kp_agencies WHERE id = ?").bind(effectiveAgencyId || ""),
      env.DB.prepare("SELECT id, code, name, status, credit_limit, branch_name, sales_rep_name FROM kp_agencies ORDER BY code ASC"),
      env.DB.prepare("SELECT COUNT(*) as cnt FROM kp_carts WHERE agency_id = ? AND cart_type = 'ACTIVE'").bind(effectiveAgencyId || ""),
      scope.isAdmin
        ? env.DB.prepare("SELECT COUNT(*) as cnt FROM kp_notifications WHERE (target_role = 'ADMIN' OR agency_id = ?) AND is_read = 0").bind(effectiveAgencyId || "")
        : env.DB.prepare("SELECT COUNT(*) as cnt FROM kp_notifications WHERE agency_id = ? AND is_read = 0").bind(user.agencyId || ""),
    ]);
    const agency = agencyRes.results?.[0] || null;
    const allAgencies = scope.isAdmin ? (allAgenciesRes.results || []) : [];
    const cartCountRow = cartCountRes.results?.[0] || { cnt: 0 };
    const unreadNotifRow = unreadNotifRes.results?.[0] || { cnt: 0 };

    return jsonRes({
      user,
      agency,
      effectiveAgencyId,
      isAdmin: scope.isAdmin,
      allAgencies,
      cartCount: Number(cartCountRow?.cnt || 0),
      unreadNotificationCount: Number(unreadNotifRow?.cnt || 0),
    });
  }

  if (path === "/auth/reverify" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    const row = await env.DB.prepare("SELECT password_hash FROM kp_users WHERE id = ?").bind(user.id).first();
    const ok = await verifyPassword(body.password || "", row?.password_hash);
    if (!ok) {
      return jsonRes({ error: "비밀번호가 일치하지 않습니다." }, 401);
    }
    const reauthUntil = getNextReauthExpiryIso();
    await env.DB.prepare("UPDATE kp_users SET reauth_verified_until = ? WHERE id = ?")
      .bind(reauthUntil, user.id)
      .run();

    await logAudit(env.DB, {
      actor: user,
      agencyId: user.agencyId,
      action: "REAUTH_VERIFIED",
      entityType: "kp_users",
      entityId: user.id,
      summary: "민감정보(계정정보) 접근을 위한 비밀번호 재확인 완료 (15분 유효)",
      ip: clientIp,
    });
    return jsonRes({ ok: true, reauthVerifiedUntil: reauthUntil });
  }

  if (path === "/auth/preferences" && method === "PUT") {
    const body = await request.json().catch(() => ({}));
    const merged = { ...user.preferences, ...body };
    await env.DB.prepare("UPDATE kp_users SET preferences_json = ? WHERE id = ?")
      .bind(JSON.stringify(merged), user.id)
      .run();
    return jsonRes({ ok: true, preferences: merged });
  }

  // =========================================================================
  // STEP 2: MASTER DATA (PRODUCTS, SPECS, AGENCY CONTRACT PRICES, AGENCIES)
  // =========================================================================
  if (path === "/products" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);
    const priceAgencyId = scope.agencyId || "AG-DOW";

    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const inResultQ = (url.searchParams.get("inResultQ") || "").trim().toLowerCase();
    const stockType = url.searchParams.get("stockType") || "ALL";
    const categoryId = url.searchParams.get("categoryId") || "";
    const specFilter = url.searchParams.get("spec") || "";
    const sort = url.searchParams.get("sort") || "accuracy";
    const favoriteOnly = url.searchParams.get("favoriteOnly") === "1";
    const recentOnly = url.searchParams.get("recentOnly") === "1";

    const [productsRes, specsRes, pricesRes, favsRes, catsRes, recentRes] = await runBatch(env.DB, [
      env.DB.prepare("SELECT p.*, c.name as category_name, c.division FROM kp_products p LEFT JOIN kp_categories c ON p.category_id = c.id WHERE p.is_active = 1"),
      env.DB.prepare("SELECT * FROM kp_product_specs"),
      env.DB.prepare("SELECT product_id, contract_price FROM kp_agency_prices WHERE agency_id = ?").bind(priceAgencyId),
      env.DB.prepare("SELECT product_id FROM kp_carts WHERE agency_id = ? AND cart_type = 'FAVORITE'").bind(priceAgencyId),
      env.DB.prepare("SELECT * FROM kp_categories ORDER BY sort_order ASC"),
      env.DB.prepare(
        `SELECT DISTINCT oi.product_id FROM kp_order_items oi
         JOIN kp_orders o ON oi.order_id = o.id
         WHERE o.agency_id = ? ORDER BY o.ordered_at DESC LIMIT 20`
      ).bind(priceAgencyId),
    ]);

    const priceMap = new Map((pricesRes.results || []).map((r) => [r.product_id, Number(r.contract_price)]));
    const favSet = new Set((favsRes.results || []).map((r) => r.product_id));
    const recentSet = new Set((recentRes.results || []).map((r) => r.product_id));
    const specsByProduct = new Map();
    for (const sp of specsRes.results || []) {
      if (!specsByProduct.has(sp.product_id)) specsByProduct.set(sp.product_id, []);
      specsByProduct.get(sp.product_id).push(sp);
    }

    let items = (productsRes.results || []).map((p) => {
      const contractPrice = priceMap.has(p.id) ? priceMap.get(p.id) : null;
      const effectivePrice = contractPrice !== null ? contractPrice : Number(p.standard_price);
      return {
        ...p,
        standard_price: Number(p.standard_price),
        contract_price: contractPrice,
        unit_price: effectivePrice,
        discount_rate: contractPrice ? Math.round((1 - contractPrice / Number(p.standard_price)) * 100) : 0,
        is_favorite: favSet.has(p.id),
        is_recent: recentSet.has(p.id),
        specs: specsByProduct.get(p.id) || [],
      };
    });

    // Counts by stock_type before stockType filter
    const baseFiltered = items.filter((p) => {
      if (categoryId && p.category_id !== categoryId) return false;
      if (favoriteOnly && !p.is_favorite) return false;
      if (recentOnly && !p.is_recent) return false;
      if (q) {
        const hay = `${p.code} ${p.name} ${p.brand} ${p.spec_summary} ${p.description || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (inResultQ) {
        const hay = `${p.code} ${p.name} ${p.spec_summary}`.toLowerCase();
        if (!hay.includes(inResultQ)) return false;
      }
      if (specFilter) {
        const hasSpec = p.specs.some((s) => s.spec_name.includes(specFilter) || s.color_name.includes(specFilter)) || p.spec_summary.includes(specFilter);
        if (!hasSpec) return false;
      }
      return true;
    });

    const stockCounts = {
      ALL: baseFiltered.length,
      WAREHOUSE: baseFiltered.filter((p) => p.stock_type === "WAREHOUSE").length,
      FACTORY: baseFiltered.filter((p) => p.stock_type === "FACTORY").length,
      MADE_TO_ORDER: baseFiltered.filter((p) => p.stock_type === "MADE_TO_ORDER").length,
    };

    let finalItems = stockType !== "ALL" ? baseFiltered.filter((p) => p.stock_type === stockType) : baseFiltered;
    if (sort === "sales") {
      finalItems.sort((a, b) => Number(b.sales_count) - Number(a.sales_count));
    } else if (sort === "popularity") {
      finalItems.sort((a, b) => Number(b.popularity_score) - Number(a.popularity_score));
    } else {
      finalItems.sort((a, b) => (b.is_favorite ? 1 : 0) - (a.is_favorite ? 1 : 0) || a.code.localeCompare(b.code));
    }

    return jsonRes({
      products: finalItems,
      categories: catsRes.results || [],
      stockCounts,
      agencyId: priceAgencyId,
    });
  }

  const favMatch = path.match(/^\/products\/([^/]+)\/favorite$/);
  if (favMatch && method === "POST") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);
    const agencyId = scope.agencyId || "AG-DOW";
    const productId = decodeURIComponent(favMatch[1]);

    const existing = await env.DB.prepare(
      "SELECT id FROM kp_carts WHERE agency_id = ? AND product_id = ? AND cart_type = 'FAVORITE'"
    )
      .bind(agencyId, productId)
      .first();

    if (existing) {
      await env.DB.prepare("DELETE FROM kp_carts WHERE id = ?").bind(existing.id).run();
      return jsonRes({ ok: true, isFavorite: false });
    } else {
      await env.DB.prepare(
        "INSERT INTO kp_carts (id, agency_id, user_id, cart_type, bundle_name, product_id, quantity) VALUES (?, ?, ?, 'FAVORITE', '관심품목', ?, 1)"
      )
        .bind(uid("FAV"), agencyId, user.id, productId)
        .run();
      return jsonRes({ ok: true, isFavorite: true });
    }
  }

  // Admin: Agencies Management
  if (path === "/admin/agencies" && method === "GET") {
    if (!isAdminRole(user.role)) return jsonRes({ error: "관리자 권한이 필요합니다." }, 403);
    const agencies = await env.DB.prepare(
      `SELECT a.*,
        (SELECT COALESCE(accounts_payable + notes_payable + accrued_payable, 0) FROM kp_receivables r WHERE r.agency_id = a.id ORDER BY r.year_month DESC LIMIT 1) as current_receivable,
        (SELECT COUNT(*) FROM kp_orders o WHERE o.agency_id = a.id) as total_orders
       FROM kp_agencies a ORDER BY a.code ASC`
    ).all();
    const users = await env.DB.prepare("SELECT id, agency_id, login_id, name, role, department, position, phone, email, is_active, failed_login_count, locked_until FROM kp_users ORDER BY created_at ASC").all();
    return jsonRes({ agencies: agencies.results || [], users: users.results || [] });
  }

  if (path === "/admin/agencies" && method === "POST") {
    if (!isAdminRole(user.role) || !hasPermission(user.role, "agencies", "write")) {
      return jsonRes({ error: "대리점 관리 권한이 없습니다." }, 403);
    }
    const body = await request.json().catch(() => ({}));
    if (!body.name || !body.bizNo || !body.ceoName) {
      return jsonRes({ error: "대리점명, 사업자번호, 대표자명은 필수입니다." }, 400);
    }
    const id = body.id || uid("AG");
    const code = body.code || `DAV-AG-${Math.floor(100 + Math.random() * 900)}`;
    await env.DB.prepare(
      `INSERT INTO kp_agencies (id, code, name, biz_no, ceo_name, phone, email, address, status, credit_limit, payment_terms, sales_rep_name, branch_name, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        id,
        code,
        body.name,
        body.bizNo,
        body.ceoName,
        body.phone || "",
        body.email || "",
        body.address || "",
        body.status || "ACTIVE",
        Number(body.creditLimit || 50000000),
        body.paymentTerms || "월마감 익월말 현금",
        body.salesRepName || "박영업 과장",
        body.branchName || "서울본사 영업부",
        new Date().toISOString()
      )
      .run();

    await logAudit(env.DB, {
      actor: user,
      agencyId: id,
      action: "AGENCY_CREATED",
      entityType: "kp_agencies",
      entityId: id,
      summary: `신규 대리점 등록: ${body.name} (${code})`,
      detail: body,
      ip: clientIp,
    });
    return jsonRes({ ok: true, id, code }, 201);
  }

  const agencyAdminMatch = path.match(/^\/admin\/agencies\/([^/]+)$/);
  if (agencyAdminMatch && method === "PUT") {
    if (!isAdminRole(user.role) || !hasPermission(user.role, "agencies", "write")) {
      return jsonRes({ error: "대리점 수정 권한이 없습니다." }, 403);
    }
    const agencyId = decodeURIComponent(agencyAdminMatch[1]);
    const body = await request.json().catch(() => ({}));
    const existing = await env.DB.prepare("SELECT * FROM kp_agencies WHERE id = ?").bind(agencyId).first();
    if (!existing) return jsonRes({ error: "대리점을 찾을 수 없습니다." }, 404);

    await env.DB.prepare(
      `UPDATE kp_agencies
       SET name = ?, ceo_name = ?, phone = ?, email = ?, address = ?, status = ?, credit_limit = ?, payment_terms = ?, sales_rep_name = ?, branch_name = ?
       WHERE id = ?`
    )
      .bind(
        body.name ?? existing.name,
        body.ceoName ?? existing.ceo_name,
        body.phone ?? existing.phone,
        body.email ?? existing.email,
        body.address ?? existing.address,
        body.status ?? existing.status,
        body.creditLimit !== undefined ? Number(body.creditLimit) : existing.credit_limit,
        body.paymentTerms ?? existing.payment_terms,
        body.salesRepName ?? existing.sales_rep_name,
        body.branchName ?? existing.branch_name,
        agencyId
      )
      .run();

    await logAudit(env.DB, {
      actor: user,
      agencyId,
      action: "AGENCY_UPDATED",
      entityType: "kp_agencies",
      entityId: agencyId,
      summary: `대리점 정보/상태 변경: ${existing.name} (상태: ${body.status ?? existing.status}, 한도: ${Number(body.creditLimit ?? existing.credit_limit).toLocaleString()}원)`,
      detail: { before: existing, after: body },
      ip: clientIp,
    });
    return jsonRes({ ok: true });
  }

  // Admin: Products & Contract Prices
  if (path === "/admin/products" && method === "POST") {
    if (!isAdminRole(user.role)) return jsonRes({ error: "관리자 권한이 필요합니다." }, 403);
    const body = await request.json().catch(() => ({}));
    if (!body.code || !body.name || !body.standardPrice) {
      return jsonRes({ error: "제품코드, 제품명, 표준단가는 필수입니다." }, 400);
    }
    const id = body.id || uid("PRD");
    await env.DB.prepare(
      `INSERT OR REPLACE INTO kp_products (id, category_id, code, name, brand, stock_type, spec_summary, unit, standard_price, stock_qty, safety_stock_qty, is_active, description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        id,
        body.categoryId || "CAT-ARCH",
        body.code,
        body.name,
        body.brand || "DAV",
        body.stockType || "WAREHOUSE",
        body.specSummary || "300ml*25EA/BOX",
        body.unit || "BOX",
        Number(body.standardPrice),
        Number(body.stockQty ?? 100),
        Number(body.safetyStockQty ?? 30),
        body.isActive !== undefined ? (body.isActive ? 1 : 0) : 1,
        body.description || ""
      )
      .run();

    await logAudit(env.DB, {
      actor: user,
      action: "PRODUCT_UPSERT",
      entityType: "kp_products",
      entityId: id,
      summary: `제품 마스터 등록/수정: ${body.code} (${body.name}) — 표준단가 ${Number(body.standardPrice).toLocaleString()}원`,
      detail: body,
      ip: clientIp,
    });
    return jsonRes({ ok: true, id }, 201);
  }

  if (path === "/admin/prices" && method === "GET") {
    if (!isAdminRole(user.role)) return jsonRes({ error: "관리자 권한이 필요합니다." }, 403);
    const agencyId = url.searchParams.get("agencyId") || "AG-DOW";
    const [products, prices] = await Promise.all([
      env.DB.prepare("SELECT id, code, name, brand, spec_summary, unit, standard_price, stock_type FROM kp_products ORDER BY code ASC").all(),
      env.DB.prepare("SELECT * FROM kp_agency_prices WHERE agency_id = ?").bind(agencyId).all(),
    ]);
    const priceMap = new Map((prices.results || []).map((r) => [r.product_id, r]));
    const rows = (products.results || []).map((p) => {
      const cp = priceMap.get(p.id);
      return {
        ...p,
        contract_price: cp ? Number(cp.contract_price) : null,
        effective_price: cp ? Number(cp.contract_price) : Number(p.standard_price),
        valid_from: cp?.valid_from || "2026-01-01",
        valid_to: cp?.valid_to || "2026-12-31",
      };
    });
    return jsonRes({ agencyId, rows });
  }

  if (path === "/admin/prices" && method === "PUT") {
    if (!isAdminRole(user.role) || (user.role !== ROLES.SUPER_ADMIN && user.role !== ROLES.SALES_ADMIN)) {
      return jsonRes({ error: "계약 단가 수정은 최고관리자 또는 영업담당만 가능합니다." }, 403);
    }
    const body = await request.json().catch(() => ({}));
    const { agencyId, productId, contractPrice } = body;
    if (!agencyId || !productId || contractPrice === undefined) {
      return jsonRes({ error: "대리점, 품목, 계약단가가 필요합니다." }, 400);
    }
    const id = `APR-${agencyId}-${productId}`;
    await env.DB.prepare(
      `INSERT INTO kp_agency_prices (id, agency_id, product_id, contract_price, updated_by, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(agency_id, product_id) DO UPDATE SET contract_price = excluded.contract_price, updated_by = excluded.updated_by, updated_at = excluded.updated_at`
    )
      .bind(id, agencyId, productId, Number(contractPrice), user.id, new Date().toISOString())
      .run();

    await logAudit(env.DB, {
      actor: user,
      agencyId,
      action: "CONTRACT_PRICE_UPDATED",
      entityType: "kp_agency_prices",
      entityId: id,
      summary: `대리점(${agencyId}) 품목(${productId}) 계약단가 변경 -> ${Number(contractPrice).toLocaleString()}원`,
      detail: body,
      ip: clientIp,
    });
    return jsonRes({ ok: true, agencyId, productId, contractPrice: Number(contractPrice) });
  }

  // =========================================================================
  // STEP 3: ORDERING FLOW (CART, BUNDLES, CHECKOUT, CANCEL, REORDER)
  // =========================================================================
  if (path === "/cart" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);
    const agencyId = scope.agencyId || "AG-DOW";

    const [cartRows, priceRows, addrRows, agencyRes] = await runBatch(env.DB, [
      env.DB.prepare(
        `SELECT c.*, p.code as product_code, p.name as product_name, p.spec_summary, p.unit, p.standard_price, p.stock_type, p.stock_qty,
                s.spec_name, s.color_name, s.price_delta
         FROM kp_carts c
         JOIN kp_products p ON c.product_id = p.id
         LEFT JOIN kp_product_specs s ON c.spec_id = s.id
         WHERE c.agency_id = ? AND c.cart_type IN ('ACTIVE', 'SAVED')
         ORDER BY c.updated_at DESC`
      ).bind(agencyId),
      env.DB.prepare("SELECT product_id, contract_price FROM kp_agency_prices WHERE agency_id = ?").bind(agencyId),
      env.DB.prepare("SELECT * FROM kp_addresses WHERE agency_id = ? ORDER BY is_default DESC, created_at ASC").bind(agencyId),
      env.DB.prepare("SELECT * FROM kp_agencies WHERE id = ?").bind(agencyId),
    ]);
    const agencyRow = agencyRes.results?.[0] || null;

    const priceMap = new Map((priceRows.results || []).map((r) => [r.product_id, Number(r.contract_price)]));
    const activeItems = [];
    const savedBundlesMap = new Map();

    for (const r of cartRows.results || []) {
      const basePrice = priceMap.has(r.product_id) ? priceMap.get(r.product_id) : Number(r.standard_price);
      const unitPrice = basePrice + Number(r.price_delta || 0);
      const qty = Number(r.quantity || 1);
      const supplyAmount = unitPrice * qty;
      const vatAmount = Math.round(supplyAmount * 0.1);
      const enriched = {
        ...r,
        unit_price: unitPrice,
        supply_amount: supplyAmount,
        vat_amount: vatAmount,
        total_amount: supplyAmount + vatAmount,
      };
      if (r.cart_type === "ACTIVE") {
        activeItems.push(enriched);
      } else if (r.cart_type === "SAVED") {
        const bName = r.bundle_name || "기본 보관함";
        if (!savedBundlesMap.has(bName)) savedBundlesMap.set(bName, []);
        savedBundlesMap.get(bName).push(enriched);
      }
    }

    const summary = activeItems.reduce(
      (acc, item) => {
        acc.totalQty += Number(item.quantity);
        acc.supplyAmount += item.supply_amount;
        acc.vatAmount += item.vat_amount;
        acc.totalAmount += item.total_amount;
        return acc;
      },
      { itemCount: activeItems.length, totalQty: 0, supplyAmount: 0, vatAmount: 0, totalAmount: 0 }
    );

    return jsonRes({
      agencyId,
      agency: agencyRow,
      items: activeItems,
      summary,
      savedBundles: Array.from(savedBundlesMap.entries()).map(([bundleName, items]) => ({
        bundleName,
        itemCount: items.length,
        totalAmount: items.reduce((s, x) => s + x.total_amount, 0),
        items,
      })),
      addresses: addrRows.results || [],
    });
  }

  if (path === "/cart" && method === "PUT") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);
    const agencyId = scope.agencyId || "AG-DOW";
    const body = await request.json().catch(() => ({}));
    const { action, productId, specId, quantity, cartId, cartIds } = body;

    if (action === "upsert") {
      const qty = Math.max(1, Number(quantity || 1));
      const existing = await env.DB.prepare(
        "SELECT id, quantity FROM kp_carts WHERE agency_id = ? AND cart_type = 'ACTIVE' AND product_id = ? AND COALESCE(spec_id, '') = COALESCE(?, '')"
      )
        .bind(agencyId, productId, specId || null)
        .first();

      if (existing) {
        const newQty = body.replaceQty ? qty : Number(existing.quantity) + qty;
        await env.DB.prepare("UPDATE kp_carts SET quantity = ?, updated_at = ? WHERE id = ?")
          .bind(newQty, new Date().toISOString(), existing.id)
          .run();
      } else {
        await env.DB.prepare(
          "INSERT INTO kp_carts (id, agency_id, user_id, cart_type, bundle_name, product_id, spec_id, quantity, updated_at) VALUES (?, ?, ?, 'ACTIVE', '기본', ?, ?, ?, ?)"
        )
          .bind(uid("CRT"), agencyId, user.id, productId, specId || null, qty, new Date().toISOString())
          .run();
      }
    } else if (action === "updateQty" && cartId) {
      const qty = Math.max(1, Number(quantity || 1));
      await env.DB.prepare("UPDATE kp_carts SET quantity = ?, updated_at = ? WHERE id = ? AND agency_id = ?")
        .bind(qty, new Date().toISOString(), cartId, agencyId)
        .run();
    } else if (action === "remove" && Array.isArray(cartIds)) {
      for (const cid of cartIds) {
        await env.DB.prepare("DELETE FROM kp_carts WHERE id = ? AND agency_id = ?").bind(cid, agencyId).run();
      }
    } else if (action === "clear") {
      await env.DB.prepare("DELETE FROM kp_carts WHERE agency_id = ? AND cart_type = 'ACTIVE'").bind(agencyId).run();
    }

    return jsonRes({ ok: true });
  }

  if (path === "/cart/bundles" && method === "POST") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);
    const agencyId = scope.agencyId || "AG-DOW";
    const body = await request.json().catch(() => ({}));
    const { action, bundleName } = body;

    if (action === "save") {
      const name = String(bundleName || `임시보관함 (${new Date().toISOString().slice(0, 10)})`).trim();
      const active = await env.DB.prepare("SELECT * FROM kp_carts WHERE agency_id = ? AND cart_type = 'ACTIVE'").bind(agencyId).all();
      if (!(active.results || []).length) {
        return jsonRes({ error: "장바구니에 담긴 품목이 없습니다." }, 400);
      }
      await env.DB.prepare("DELETE FROM kp_carts WHERE agency_id = ? AND cart_type = 'SAVED' AND bundle_name = ?").bind(agencyId, name).run();
      for (const item of active.results) {
        await env.DB.prepare(
          "INSERT INTO kp_carts (id, agency_id, user_id, cart_type, bundle_name, product_id, spec_id, quantity, memo, updated_at) VALUES (?, ?, ?, 'SAVED', ?, ?, ?, ?, ?, ?)"
        )
          .bind(uid("SAV"), agencyId, user.id, name, item.product_id, item.spec_id, item.quantity, item.memo, new Date().toISOString())
          .run();
      }
      return jsonRes({ ok: true, bundleName: name });
    }

    if (action === "load" && bundleName) {
      const saved = await env.DB.prepare("SELECT * FROM kp_carts WHERE agency_id = ? AND cart_type = 'SAVED' AND bundle_name = ?")
        .bind(agencyId, bundleName)
        .all();
      for (const item of saved.results || []) {
        await env.DB.prepare(
          "INSERT INTO kp_carts (id, agency_id, user_id, cart_type, bundle_name, product_id, spec_id, quantity, memo, updated_at) VALUES (?, ?, ?, 'ACTIVE', '기본', ?, ?, ?, ?, ?)"
        )
          .bind(uid("CRT"), agencyId, user.id, item.product_id, item.spec_id, item.quantity, item.memo, new Date().toISOString())
          .run();
      }
      return jsonRes({ ok: true, loadedCount: (saved.results || []).length });
    }

    if (action === "delete" && bundleName) {
      await env.DB.prepare("DELETE FROM kp_carts WHERE agency_id = ? AND cart_type = 'SAVED' AND bundle_name = ?")
        .bind(agencyId, bundleName)
        .run();
      return jsonRes({ ok: true });
    }
    return jsonRes({ error: "잘못된 보관함 요청입니다." }, 400);
  }

  // Submit Order (Server-side contract price calculation — NEVER trust client unitPrice!)
  if (path === "/orders" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    const scope = enforceTenantScope({ user, url, request, requestedAgencyId: body.agencyId });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);
    const agencyId = scope.agencyId || "AG-DOW";

    // Obtain items either from request body or from active cart
    let rawItems = Array.isArray(body.items) && body.items.length > 0 ? body.items : null;
    if (!rawItems) {
      const cartRes = await env.DB.prepare("SELECT * FROM kp_carts WHERE agency_id = ? AND cart_type = 'ACTIVE'").bind(agencyId).all();
      rawItems = (cartRes.results || []).map((c) => ({
        productId: c.product_id,
        specId: c.spec_id,
        quantity: c.quantity,
        cartId: c.id,
      }));
    }
    if (!rawItems || rawItems.length === 0) {
      return jsonRes({ error: "주문할 품목이 없습니다." }, 400);
    }

    if (!body.requestedDeliveryDate || !body.recipientName || !body.recipientPhone || !body.shippingAddress1) {
      return jsonRes({ error: "납품요청일, 수령인, 연락처, 배송지 주소는 필수 입력 항목입니다." }, 400);
    }

    // Fetch server-side products, specs, and contract prices for this agency
    const [productsRes, specsRes, pricesRes, agencyRow, rcvRow] = await Promise.all([
      env.DB.prepare("SELECT p.*, c.name as category_name FROM kp_products p LEFT JOIN kp_categories c ON p.category_id = c.id").all(),
      env.DB.prepare("SELECT * FROM kp_product_specs").all(),
      env.DB.prepare("SELECT product_id, contract_price FROM kp_agency_prices WHERE agency_id = ?").bind(agencyId).all(),
      env.DB.prepare("SELECT * FROM kp_agencies WHERE id = ?").bind(agencyId).first(),
      env.DB.prepare("SELECT * FROM kp_receivables WHERE agency_id = ? ORDER BY year_month DESC LIMIT 1").bind(agencyId).first(),
    ]);

    const productMap = new Map((productsRes.results || []).map((p) => [p.id, p]));
    const specMap = new Map((specsRes.results || []).map((s) => [s.id, s]));
    const priceMap = new Map((pricesRes.results || []).map((r) => [r.product_id, Number(r.contract_price)]));

    let totalSupply = 0;
    let totalVat = 0;
    const computedItems = [];

    for (const reqItem of rawItems) {
      const product = productMap.get(reqItem.productId);
      if (!product || !product.is_active) {
        return jsonRes({ error: `유효하지 않거나 판매 중지된 품목입니다: ${reqItem.productId}` }, 400);
      }
      const spec = reqItem.specId ? specMap.get(reqItem.specId) : null;
      const qty = Math.max(1, Number(reqItem.quantity || 1));

      // SERVER-ENFORCED PRICE CALCULATION (Client unitPrice is completely ignored!)
      const baseUnitPrice = priceMap.has(product.id) ? priceMap.get(product.id) : Number(product.standard_price);
      const serverUnitPrice = baseUnitPrice + Number(spec?.price_delta || 0);
      const itemSupply = serverUnitPrice * qty;
      const itemVat = Math.round(itemSupply * 0.1);
      const itemTotal = itemSupply + itemVat;

      totalSupply += itemSupply;
      totalVat += itemVat;

      computedItems.push({
        id: uid("OIT"),
        productId: product.id,
        specId: spec?.id || null,
        productCode: product.code,
        productName: product.name,
        categoryName: product.category_name || "실란트",
        specName: spec ? `${spec.spec_name} / ${spec.color_name}` : product.spec_summary,
        unit: product.unit || "BOX",
        orderedQty: qty,
        unitPrice: serverUnitPrice,
        clientTamperedPrice: reqItem.unitPrice !== undefined && Number(reqItem.unitPrice) !== serverUnitPrice ? Number(reqItem.unitPrice) : null,
        supplyAmount: itemSupply,
        vatAmount: itemVat,
        totalAmount: itemTotal,
      });
    }

    const grandTotal = totalSupply + totalVat;
    const currentReceivable = Number(rcvRow?.accounts_payable || 0) + Number(rcvRow?.notes_payable || 0);
    const creditLimit = Number(agencyRow?.credit_limit || 50000000);
    const creditExceeded = currentReceivable + grandTotal > creditLimit ? 1 : 0;

    const orderId = uid("ORD");
    const orderNo = String(Math.floor(3630 + (Date.now() % 6000))).padStart(5, "0");
    const nowIso = new Date().toISOString();

    await env.DB.prepare(
      `INSERT INTO kp_orders (id, order_no, agency_id, ordered_by, order_type, branch_name, status, supply_amount, vat_amount, total_amount, requested_delivery_date, recipient_name, recipient_phone, zip_code, shipping_address1, shipping_address2, delivery_memo, attachment_name, credit_exceeded, ordered_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, 'PENDING', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        orderId,
        orderNo,
        agencyId,
        user.id,
        body.orderType || "일반주문",
        agencyRow?.branch_name || "서울남부영업소",
        totalSupply,
        totalVat,
        grandTotal,
        body.requestedDeliveryDate,
        body.recipientName,
        body.recipientPhone,
        body.zipCode || "",
        body.shippingAddress1,
        body.shippingAddress2 || "",
        body.deliveryMemo || "",
        body.attachmentName || null,
        creditExceeded,
        nowIso,
        nowIso
      )
      .run();

    for (const ci of computedItems) {
      await env.DB.prepare(
        `INSERT INTO kp_order_items (id, order_id, product_id, spec_id, product_code, product_name, category_name, spec_name, unit, ordered_qty, shipped_qty, unshipped_qty, unit_price, supply_amount, vat_amount, total_amount, unshipped_reason, expected_ship_date)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?, '접수대기', ?)`
      )
        .bind(
          ci.id,
          orderId,
          ci.productId,
          ci.specId,
          ci.productCode,
          ci.productName,
          ci.categoryName,
          ci.specName,
          ci.unit,
          ci.orderedQty,
          ci.orderedQty,
          ci.unitPrice,
          ci.supplyAmount,
          ci.vatAmount,
          ci.totalAmount,
          body.requestedDeliveryDate
        )
        .run();
    }

    await env.DB.prepare(
      `INSERT INTO kp_order_history (id, order_id, from_status, to_status, changed_by, changed_by_name, note, created_at)
       VALUES (?, ?, NULL, 'PENDING', ?, ?, ?, ?)`
    )
      .bind(uid("HST"), orderId, user.id, user.name, creditExceeded ? "신규 주문 접수 (여신한도 초과 검토 대상)" : "신규 주문 접수 완료", nowIso)
      .run();

    await env.DB.prepare("UPDATE kp_agencies SET last_order_at = ? WHERE id = ?").bind(nowIso, agencyId).run();

    // Clear active cart if ordered from cart
    if (body.clearCart !== false) {
      await env.DB.prepare("DELETE FROM kp_carts WHERE agency_id = ? AND cart_type = 'ACTIVE'").bind(agencyId).run();
    }

    if (creditExceeded) {
      await createNotification(env.DB, {
        targetRole: "ADMIN",
        notifType: "CREDIT_ALERT",
        severity: "WARN",
        title: `[여신한도 초과 주문] ${agencyRow?.name} 주문 #${orderNo}`,
        message: `주문합계 ${grandTotal.toLocaleString()}원 포함 시 채권액이 한도(${creditLimit.toLocaleString()}원)를 초과합니다.`,
        linkTab: "admin-orders",
      });
    }

    await logAudit(env.DB, {
      actor: user,
      agencyId,
      action: "ORDER_SUBMITTED",
      entityType: "kp_orders",
      entityId: orderId,
      summary: `신규 발주 제출 #${orderNo} (공급가 ${totalSupply.toLocaleString()}원 / 합계 ${grandTotal.toLocaleString()}원)`,
      detail: { orderNo, totalSupply, totalVat, grandTotal, creditExceeded, items: computedItems },
      ip: clientIp,
    });

    return jsonRes(
      {
        ok: true,
        orderId,
        orderNo,
        status: "PENDING",
        supplyAmount: totalSupply,
        vatAmount: totalVat,
        totalAmount: grandTotal,
        creditExceeded: Boolean(creditExceeded),
        items: computedItems,
      },
      201
    );
  }

  // Cancel Order (Agency: direct cancel ONLY if PENDING, else CANCEL_REQUESTED)
  const cancelMatch = path.match(/^\/orders\/([^/]+)\/cancel$/);
  if (cancelMatch && method === "POST") {
    const orderId = decodeURIComponent(cancelMatch[1]);
    const body = await request.json().catch(() => ({}));
    const order = await env.DB.prepare("SELECT * FROM kp_orders WHERE id = ? OR order_no = ?").bind(orderId, orderId).first();
    if (!order) return jsonRes({ error: "주문을 찾을 수 없습니다." }, 404);

    // Tenant Isolation Check
    const scope = enforceTenantScope({ user, url, request, requestedAgencyId: order.agency_id });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);

    if (order.status === "CANCELLED" || order.status === "DELIVERED") {
      return jsonRes({ error: `이미 ${order.status === "CANCELLED" ? "취소" : "배송완료"}된 주문은 취소할 수 없습니다.` }, 400);
    }

    const reason = String(body.reason || "대리점 요청 취소").trim();
    const nowIso = new Date().toISOString();
    let nextStatus = "CANCEL_REQUESTED";

    if (order.status === "PENDING" || isAdminRole(user.role)) {
      nextStatus = "CANCELLED";
      await env.DB.prepare("UPDATE kp_order_items SET unshipped_qty = 0, unshipped_reason = ? WHERE order_id = ?")
        .bind(`주문취소 (${reason})`, order.id)
        .run();
    } else {
      await createNotification(env.DB, {
        targetRole: "ADMIN",
        notifType: "ADMIN_TODO",
        severity: "WARN",
        title: `[주문 취소요청] 주문 #${order.order_no}`,
        message: `진행중(${order.status}) 주문에 대한 대리점 취소 요청이 접수되었습니다. 사유: ${reason}`,
        linkTab: "admin-orders",
      });
    }

    await env.DB.prepare("UPDATE kp_orders SET status = ?, cancel_reason = ?, updated_at = ? WHERE id = ?")
      .bind(nextStatus, reason, nowIso, order.id)
      .run();

    await env.DB.prepare(
      `INSERT INTO kp_order_history (id, order_id, from_status, to_status, changed_by, changed_by_name, note, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        uid("HST"),
        order.id,
        order.status,
        nextStatus,
        user.id,
        user.name,
        nextStatus === "CANCELLED" ? `접수대기 상태 즉시 취소 (${reason})` : `진행중 주문 취소 요청 등록 (${reason})`,
        nowIso
      )
      .run();

    await logAudit(env.DB, {
      actor: user,
      agencyId: order.agency_id,
      action: nextStatus === "CANCELLED" ? "ORDER_CANCELLED" : "ORDER_CANCEL_REQUESTED",
      entityType: "kp_orders",
      entityId: order.id,
      summary: `주문 #${order.order_no} ${nextStatus === "CANCELLED" ? "즉시 취소" : "취소 요청"} (이전상태: ${order.status})`,
      detail: { fromStatus: order.status, toStatus: nextStatus, reason },
      ip: clientIp,
    });

    return jsonRes({ ok: true, orderId: order.id, orderNo: order.order_no, previousStatus: order.status, status: nextStatus });
  }

  // Reorder (Copy past order items to cart)
  const reorderMatch = path.match(/^\/orders\/([^/]+)\/reorder$/);
  if (reorderMatch && method === "POST") {
    const orderId = decodeURIComponent(reorderMatch[1]);
    const order = await env.DB.prepare("SELECT * FROM kp_orders WHERE id = ? OR order_no = ?").bind(orderId, orderId).first();
    if (!order) return jsonRes({ error: "주문을 찾을 수 없습니다." }, 404);

    const scope = enforceTenantScope({ user, url, request, requestedAgencyId: order.agency_id });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);

    const items = await env.DB.prepare("SELECT * FROM kp_order_items WHERE order_id = ?").bind(order.id).all();
    for (const it of items.results || []) {
      const existing = await env.DB.prepare(
        "SELECT id, quantity FROM kp_carts WHERE agency_id = ? AND cart_type = 'ACTIVE' AND product_id = ? AND COALESCE(spec_id, '') = COALESCE(?, '')"
      )
        .bind(order.agency_id, it.product_id, it.spec_id || null)
        .first();
      if (existing) {
        await env.DB.prepare("UPDATE kp_carts SET quantity = ?, updated_at = ? WHERE id = ?")
          .bind(Number(existing.quantity) + Number(it.ordered_qty), new Date().toISOString(), existing.id)
          .run();
      } else {
        await env.DB.prepare(
          "INSERT INTO kp_carts (id, agency_id, user_id, cart_type, bundle_name, product_id, spec_id, quantity, memo, updated_at) VALUES (?, ?, ?, 'ACTIVE', '기본', ?, ?, ?, ?, ?)"
        )
          .bind(uid("CRT"), order.agency_id, user.id, it.product_id, it.spec_id, it.ordered_qty, `재주문(#${order.order_no})`, new Date().toISOString())
          .run();
      }
    }
    return jsonRes({ ok: true, copiedCount: (items.results || []).length, orderNo: order.order_no });
  }

  // =========================================================================
  // STEP 4: ADMIN ORDER FULFILLMENT, STATUS TRANSITION & PARTIAL SHIPMENT
  // =========================================================================
  if (path === "/admin/orders/status" && method === "PATCH") {
    if (!isAdminRole(user.role) || !hasPermission(user.role, "orders", "write")) {
      return jsonRes({ error: "주문 상태 변경 권한이 없습니다." }, 403);
    }
    const body = await request.json().catch(() => ({}));
    const orderIds = Array.isArray(body.orderIds) ? body.orderIds : body.orderId ? [body.orderId] : [];
    const { toStatus, note, trackingNo, carrierName, unshippedReason, expectedShipDate } = body;

    if (!orderIds.length || !toStatus) {
      return jsonRes({ error: "대상 주문과 변경할 상태값이 필요합니다." }, 400);
    }

    const nowIso = new Date().toISOString();
    const updated = [];
    for (const oid of orderIds) {
      const order = await env.DB.prepare("SELECT * FROM kp_orders WHERE id = ? OR order_no = ?").bind(oid, oid).first();
      if (!order) continue;

      await env.DB.prepare("UPDATE kp_orders SET status = ?, updated_at = ? WHERE id = ?").bind(toStatus, nowIso, order.id).run();
      if (unshippedReason || expectedShipDate) {
        await env.DB.prepare(
          "UPDATE kp_order_items SET unshipped_reason = COALESCE(?, unshipped_reason), expected_ship_date = COALESCE(?, expected_ship_date) WHERE order_id = ?"
        )
          .bind(unshippedReason || null, expectedShipDate || null, order.id)
          .run();
      }

      await env.DB.prepare(
        `INSERT INTO kp_order_history (id, order_id, from_status, to_status, changed_by, changed_by_name, note, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          uid("HST"),
          order.id,
          order.status,
          toStatus,
          user.id,
          user.name,
          note || `관리자 상태 변경 (${order.status} → ${toStatus})${trackingNo ? ` / 운송장: ${trackingNo}` : ""}`,
          nowIso
        )
        .run();

      await createNotification(env.DB, {
        agencyId: order.agency_id,
        notifType: toStatus === "CANCELLED" ? "CANCELLED" : "SHIPPED",
        severity: toStatus === "CANCELLED" ? "WARN" : "SUCCESS",
        title: `[주문상태 변경] 주문 #${order.order_no} → ${toStatus}`,
        message: `${note || `주문 상태가 ${toStatus} 단계로 변경되었습니다.`}${trackingNo ? ` (${carrierName || "화물"}: ${trackingNo})` : ""}`,
        linkTab: "orders",
      });

      await logAudit(env.DB, {
        actor: user,
        agencyId: order.agency_id,
        action: "ORDER_STATUS_CHANGE",
        entityType: "kp_orders",
        entityId: order.id,
        summary: `주문 #${order.order_no} 상태 변경 (${order.status} → ${toStatus})`,
        detail: { fromStatus: order.status, toStatus, note, trackingNo, carrierName },
        ip: clientIp,
      });

      updated.push(order.order_no);
    }

    return jsonRes({ ok: true, updatedOrders: updated, toStatus });
  }

  // Partial / Full Shipment Creation
  const shipMatch = path.match(/^\/admin\/orders\/([^/]+)\/shipment$/);
  if (shipMatch && method === "POST") {
    if (!isAdminRole(user.role) || !hasPermission(user.role, "orders", "write")) {
      return jsonRes({ error: "출고 지시 권한이 없습니다." }, 403);
    }
    const orderId = decodeURIComponent(shipMatch[1]);
    const body = await request.json().catch(() => ({}));
    const order = await env.DB.prepare("SELECT * FROM kp_orders WHERE id = ? OR order_no = ?").bind(orderId, orderId).first();
    if (!order) return jsonRes({ error: "주문을 찾을 수 없습니다." }, 404);

    const itemsRes = await env.DB.prepare("SELECT * FROM kp_order_items WHERE order_id = ?").bind(order.id).all();
    const orderItems = itemsRes.results || [];
    if (!orderItems.length) return jsonRes({ error: "주문 품목이 없습니다." }, 400);

    const shippedDate = body.shippedDate || "2026-10-25";
    const carrierName = body.carrierName || "대신화물";
    const trackingNo = body.trackingNo || `DS-${Date.now().toString().slice(-8)}`;
    const lotNo = body.lotNo || `LOT-202610-${orderItems[0].product_code.split("-")[0]}-99`;
    const unshippedReason = body.unshippedReason || "잔량 차주 순차 출고 예정";
    const expectedShipDate = body.expectedShipDate || "2026-10-29";

    let allFulfilled = true;
    let totalShippedAmount = 0;
    const createdShipments = [];

    for (const oi of orderItems) {
      const requestedShipQty =
        body.itemQuantities && body.itemQuantities[oi.id] !== undefined
          ? Number(body.itemQuantities[oi.id])
          : body.shippedQty !== undefined
          ? Number(body.shippedQty)
          : Number(oi.unshipped_qty || oi.ordered_qty);

      const maxAvail = Number(oi.ordered_qty) - Number(oi.shipped_qty);
      const actualShipQty = Math.max(0, Math.min(requestedShipQty, maxAvail));
      const newShippedTotal = Number(oi.shipped_qty) + actualShipQty;
      const newUnshipped = Math.max(0, Number(oi.ordered_qty) - newShippedTotal);

      if (newUnshipped > 0) allFulfilled = false;

      await env.DB.prepare(
        `UPDATE kp_order_items
         SET shipped_qty = ?, unshipped_qty = ?, unshipped_reason = ?, expected_ship_date = ?
         WHERE id = ?`
      )
        .bind(
          newShippedTotal,
          newUnshipped,
          newUnshipped > 0 ? unshippedReason : null,
          newUnshipped > 0 ? expectedShipDate : null,
          oi.id
        )
        .run();

      if (actualShipQty > 0) {
        const shpSupply = actualShipQty * Number(oi.unit_price);
        const shpVat = Math.round(shpSupply * 0.1);
        const shpTotal = shpSupply + shpVat;
        totalShippedAmount += shpTotal;

        const shpId = uid("SHP");
        const shpNo = `SHP-${shippedDate.replace(/-/g, "").slice(2)}-${Math.floor(100 + Math.random() * 899)}`;
        await env.DB.prepare(
          `INSERT INTO kp_shipments (id, shipment_no, order_id, agency_id, order_item_id, shipped_date, order_type, branch_name, product_code, product_name, division_name, category_name, spec_name, unit, shipped_qty, unit_price, supply_amount, vat_amount, total_amount, carrier_name, tracking_no, shipping_address1, shipping_address2, delivery_memo, lot_no)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Construction Sealants', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            shpId,
            shpNo,
            order.id,
            order.agency_id,
            oi.id,
            shippedDate,
            newUnshipped > 0 ? "부분출고" : "정상출고",
            order.branch_name || "서울본사 물류센터",
            oi.product_code,
            oi.product_name,
            oi.category_name,
            oi.spec_name,
            oi.unit,
            actualShipQty,
            oi.unit_price,
            shpSupply,
            shpVat,
            shpTotal,
            carrierName,
            trackingNo,
            order.shipping_address1,
            order.shipping_address2,
            order.delivery_memo,
            lotNo
          )
          .run();
        createdShipments.push({ shipmentNo: shpNo, productCode: oi.product_code, shippedQty: actualShipQty, unshippedQty: newUnshipped, totalAmount: shpTotal });
      }
    }

    const nextOrderStatus = body.markDelivered ? "DELIVERED" : allFulfilled ? "SHIPPING" : "READY_TO_SHIP";
    await env.DB.prepare("UPDATE kp_orders SET status = ?, updated_at = ? WHERE id = ?")
      .bind(nextOrderStatus, new Date().toISOString(), order.id)
      .run();

    // Update current month receivables with confirmed shipment amount
    if (totalShippedAmount > 0) {
      const ym = shippedDate.slice(0, 7);
      await env.DB.prepare(
        `UPDATE kp_receivables
         SET accounts_payable = accounts_payable + ?, age_1_30 = age_1_30 + ?, updated_at = ?
         WHERE agency_id = ? AND year_month = ?`
      )
        .bind(totalShippedAmount, totalShippedAmount, new Date().toISOString(), order.agency_id, ym)
        .run();
    }

    await env.DB.prepare(
      `INSERT INTO kp_order_history (id, order_id, from_status, to_status, changed_by, changed_by_name, note, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        uid("HST"),
        order.id,
        order.status,
        nextOrderStatus,
        user.id,
        user.name,
        `${allFulfilled ? "전량 출고 지시" : `부분 출고 처리 (미출고 사유: ${unshippedReason})`} / 운송장: ${carrierName} ${trackingNo}`,
        new Date().toISOString()
      )
      .run();

    await createNotification(env.DB, {
      agencyId: order.agency_id,
      notifType: "SHIPPED",
      severity: "SUCCESS",
      title: `[${allFulfilled ? "출고완료" : "부분출고 안내"}] 주문 #${order.order_no}`,
      message: `${carrierName} (${trackingNo}) 출고 확정되었습니다.${allFulfilled ? "" : ` 미출고 잔량 사유: ${unshippedReason}`}`,
      linkTab: "shipments",
    });

    await logAudit(env.DB, {
      actor: user,
      agencyId: order.agency_id,
      action: allFulfilled ? "SHIPMENT_FULL" : "SHIPMENT_PARTIAL",
      entityType: "kp_orders",
      entityId: order.id,
      summary: `주문 #${order.order_no} ${allFulfilled ? "전량 출고" : "부분 출고"} 확정 (출고액 ${totalShippedAmount.toLocaleString()}원)`,
      detail: { createdShipments, carrierName, trackingNo, unshippedReason },
      ip: clientIp,
    });

    return jsonRes({
      ok: true,
      orderNo: order.order_no,
      status: nextOrderStatus,
      allFulfilled,
      totalShippedAmount,
      shipments: createdShipments,
    });
  }

  // =========================================================================
  // STEP 5: INQUIRIES (ORDERS, PURCHASES, SHIPMENTS/UNSHIPPED, PAYMENTS) & DOCS
  // =========================================================================
  if (path === "/orders" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);

    const status = url.searchParams.get("status") || "ALL";
    const viewMode = url.searchParams.get("viewMode") || "order"; // 'order' | 'item'
    const from = url.searchParams.get("from") || "";
    const to = url.searchParams.get("to") || "";
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const page = Math.max(1, Number(url.searchParams.get("page") || 1));
    const pageSize = Math.min(100, Math.max(5, Number(url.searchParams.get("pageSize") || 20)));

    let sql = `SELECT o.*, a.name as agency_name, a.code as agency_code, a.sales_rep_name
               FROM kp_orders o
               JOIN kp_agencies a ON o.agency_id = a.id
               WHERE 1=1`;
    const binds = [];

    if (scope.agencyId) {
      sql += " AND o.agency_id = ?";
      binds.push(scope.agencyId);
    }
    if (status && status !== "ALL") {
      if (status === "PREPARING_GROUP") {
        sql += " AND o.status IN ('PREPARING', 'READY_TO_SHIP')";
      } else {
        sql += " AND o.status = ?";
        binds.push(status);
      }
    }
    if (from) {
      sql += " AND substr(o.ordered_at, 1, 10) >= ?";
      binds.push(from);
    }
    if (to) {
      sql += " AND substr(o.ordered_at, 1, 10) <= ?";
      binds.push(to);
    }
    sql += " ORDER BY o.ordered_at DESC";

    const [ordersRes, itemsRes] = await runBatch(env.DB, [
      env.DB.prepare(sql).bind(...binds),
      env.DB.prepare("SELECT * FROM kp_order_items"),
    ]);
    const allOrders = ordersRes.results || [];
    const itemsByOrder = new Map();
    for (const it of itemsRes.results || []) {
      if (!itemsByOrder.has(it.order_id)) itemsByOrder.set(it.order_id, []);
      itemsByOrder.get(it.order_id).push(it);
    }

    let enrichedOrders = allOrders
      .map((o) => {
        const items = itemsByOrder.get(o.id) || [];
        const firstItemName = items[0] ? items[0].product_code : "-";
        const itemSummary = items.length > 1 ? `${firstItemName} 외 ${items.length - 1}건` : firstItemName;
        return {
          ...o,
          item_summary: itemSummary,
          items,
        };
      })
      .filter((o) => {
        if (!q) return true;
        const hay = `${o.order_no} ${o.agency_name} ${o.shipping_address1} ${o.shipping_address2} ${o.recipient_name} ${o.items.map((i) => `${i.product_code} ${i.product_name}`).join(" ")}`.toLowerCase();
        return hay.includes(q);
      });

    if (viewMode === "item") {
      const flatItems = [];
      for (const o of enrichedOrders) {
        for (const it of o.items) {
          flatItems.push({
            ...it,
            order_no: o.order_no,
            ordered_at: o.ordered_at,
            requested_delivery_date: o.requested_delivery_date,
            order_status: o.status,
            agency_id: o.agency_id,
            agency_name: o.agency_name,
            shipping_address1: o.shipping_address1,
            shipping_address2: o.shipping_address2,
          });
        }
      }
      const total = flatItems.length;
      const paged = flatItems.slice((page - 1) * pageSize, page * pageSize);
      return jsonRes({ viewMode: "item", total, page, pageSize, items: paged, allItems: flatItems });
    }

    const total = enrichedOrders.length;
    const paged = enrichedOrders.slice((page - 1) * pageSize, page * pageSize);
    return jsonRes({ viewMode: "order", total, page, pageSize, orders: paged, allOrders: enrichedOrders });
  }

  // Single Order Detail with History (Strict Tenant Isolation!)
  const orderDetailMatch = path.match(/^\/orders\/([^/]+)$/);
  if (orderDetailMatch && method === "GET") {
    const orderId = decodeURIComponent(orderDetailMatch[1]);
    const order = await env.DB.prepare(
      `SELECT o.*, a.name as agency_name, a.code as agency_code
       FROM kp_orders o JOIN kp_agencies a ON o.agency_id = a.id
       WHERE o.id = ? OR o.order_no = ?`
    )
      .bind(orderId, orderId)
      .first();
    if (!order) return jsonRes({ error: "주문을 찾을 수 없습니다." }, 404);

    // STRICT TENANT ISOLATION CHECK
    const scope = enforceTenantScope({ user, url, request, requestedAgencyId: order.agency_id });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);

    const [itemsRes, historyRes, shipmentsRes] = await runBatch(env.DB, [
      env.DB.prepare("SELECT * FROM kp_order_items WHERE order_id = ?").bind(order.id),
      env.DB.prepare("SELECT * FROM kp_order_history WHERE order_id = ? ORDER BY created_at ASC").bind(order.id),
      env.DB.prepare("SELECT * FROM kp_shipments WHERE order_id = ? ORDER BY shipped_date DESC").bind(order.id),
    ]);

    return jsonRes({
      order,
      items: itemsRes.results || [],
      history: historyRes.results || [],
      shipments: shipmentsRes.results || [],
    });
  }

  // Confirmed Purchases (매입 현황 - 출고 확정 기준)
  if (path === "/inquiries/purchases" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);

    const from = url.searchParams.get("from") || "2026-10-01";
    const to = url.searchParams.get("to") || "2026-10-31";
    const division = url.searchParams.get("division") || "";
    const category = url.searchParams.get("category") || "";
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();

    let sql = `SELECT s.*, a.name as agency_name
               FROM kp_shipments s
               JOIN kp_agencies a ON s.agency_id = a.id
               WHERE s.shipped_date >= ? AND s.shipped_date <= ?`;
    const binds = [from, to];
    if (scope.agencyId) {
      sql += " AND s.agency_id = ?";
      binds.push(scope.agencyId);
    }
    sql += " ORDER BY s.shipped_date DESC, s.created_at DESC";

    const res = await env.DB.prepare(sql).bind(...binds).all();
    const rows = (res.results || []).filter((r) => {
      if (division && r.division_name !== division) return false;
      if (category && !r.category_name.includes(category)) return false;
      if (q) {
        const hay = `${r.product_code} ${r.product_name} ${r.shipping_address1} ${r.shipping_address2} ${r.delivery_memo} ${r.lot_no || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const totals = rows.reduce(
      (acc, r) => {
        acc.totalQty += Number(r.shipped_qty);
        acc.supplyAmount += Number(r.supply_amount);
        acc.vatAmount += Number(r.vat_amount);
        acc.totalAmount += Number(r.total_amount);
        return acc;
      },
      { count: rows.length, totalQty: 0, supplyAmount: 0, vatAmount: 0, totalAmount: 0 }
    );

    return jsonRes({ from, to, totals, rows });
  }

  // Shipments & Unshipped Orders (출고현황 & 미생산/미출고 주문현황)
  if (path === "/inquiries/shipments" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);

    let shpSql = `SELECT s.*, o.order_no, a.name as agency_name
                  FROM kp_shipments s
                  LEFT JOIN kp_orders o ON s.order_id = o.id
                  JOIN kp_agencies a ON s.agency_id = a.id WHERE 1=1`;
    let unshpSql = `SELECT oi.*, o.order_no, o.ordered_at, o.requested_delivery_date, o.status as order_status,
                           o.shipping_address1, o.shipping_address2, o.agency_id, a.name as agency_name
                    FROM kp_order_items oi
                    JOIN kp_orders o ON oi.order_id = o.id
                    JOIN kp_agencies a ON o.agency_id = a.id
                    WHERE oi.unshipped_qty > 0 AND o.status != 'CANCELLED'`;
    const binds = [];
    if (scope.agencyId) {
      shpSql += " AND s.agency_id = ?";
      unshpSql += " AND o.agency_id = ?";
      binds.push(scope.agencyId);
    }
    shpSql += " ORDER BY s.shipped_date DESC";
    unshpSql += " ORDER BY o.requested_delivery_date ASC";

    const [shpRes, unshpRes] = await runBatch(env.DB, [
      env.DB.prepare(shpSql).bind(...binds),
      env.DB.prepare(unshpSql).bind(...binds),
    ]);

    return jsonRes({
      shipments: shpRes.results || [],
      unshippedItems: unshpRes.results || [],
    });
  }

  // Payments / Card Trade History & Admin Payment Recording
  if (path === "/inquiries/payments" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);

    const paymentType = url.searchParams.get("paymentType") || "";
    let sql = `SELECT p.*, a.name as agency_name
               FROM kp_payments p
               JOIN kp_agencies a ON p.agency_id = a.id WHERE 1=1`;
    const binds = [];
    if (scope.agencyId) {
      sql += " AND p.agency_id = ?";
      binds.push(scope.agencyId);
    }
    if (paymentType) {
      sql += " AND p.payment_type = ?";
      binds.push(paymentType);
    }
    sql += " ORDER BY p.payment_date DESC";
    const res = await env.DB.prepare(sql).bind(...binds).all();
    return jsonRes({ payments: res.results || [] });
  }

  if (path === "/admin/payments" && method === "POST") {
    if (!isAdminRole(user.role) || !hasPermission(user.role, "payments", "write")) {
      return jsonRes({ error: "입금 등록 권한이 없습니다." }, 403);
    }
    const body = await request.json().catch(() => ({}));
    const { agencyId, paymentDate, paymentType, amount, noteNo, maturityDate, bankOrIssuer, payablePlace, memo } = body;
    if (!agencyId || !paymentDate || !paymentType || !amount) {
      return jsonRes({ error: "대리점, 입금일자, 입금구분, 금액은 필수입니다." }, 400);
    }
    const payId = uid("PAY");
    const ym = paymentDate.slice(0, 7);
    const amt = Number(amount);

    await env.DB.prepare(
      `INSERT INTO kp_payments (id, agency_id, payment_date, year_month, payment_type, amount, note_no, maturity_date, bank_or_issuer, payable_place, memo, recorded_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(payId, agencyId, paymentDate, ym, paymentType, amt, noteNo || null, maturityDate || null, bankOrIssuer || "", payablePlace || "", memo || "", user.id)
      .run();

    // Deduct from agency receivables
    const col = paymentType === "CASH" ? "cash_paid" : paymentType === "NOTE" ? "note_paid" : "other_paid";
    await env.DB.prepare(
      `UPDATE kp_receivables
       SET ${col} = ${col} + ?,
           accounts_payable = MAX(0, accounts_payable - ?),
           age_31_60 = MAX(0, age_31_60 - ?),
           updated_at = ?
       WHERE agency_id = ? AND year_month = ?`
    )
      .bind(amt, amt, amt, new Date().toISOString(), agencyId, "2026-10")
      .run();

    await logAudit(env.DB, {
      actor: user,
      agencyId,
      action: "PAYMENT_RECORDED",
      entityType: "kp_payments",
      entityId: payId,
      summary: `입금 등록 (${paymentType}): ${amt.toLocaleString()}원`,
      detail: body,
      ip: clientIp,
    });

    return jsonRes({ ok: true, id: payId, amount: amt }, 201);
  }

  // Receivables & 7-Bucket Aging Statement (채권채무조회서)
  if (path === "/docs/receivables" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);
    const yearMonth = url.searchParams.get("yearMonth") || "2026-10";

    if (scope.isAdmin && !scope.agencyId) {
      const allRcv = await env.DB.prepare(
        `SELECT r.*, a.code as agency_code, a.name as agency_name, a.credit_limit, a.payment_terms, a.sales_rep_name
         FROM kp_receivables r
         JOIN kp_agencies a ON r.agency_id = a.id
         WHERE r.year_month = ?
         ORDER BY (r.accounts_payable + r.notes_payable) DESC`
      )
        .bind(yearMonth)
        .all();
      return jsonRes({ yearMonth, isAllAgencies: true, rows: allRcv.results || [] });
    }

    const targetAgencyId = scope.agencyId || "AG-DOW";
    const [rcvRes, agencyRes, notesRes] = await runBatch(env.DB, [
      env.DB.prepare("SELECT * FROM kp_receivables WHERE agency_id = ? AND year_month = ?").bind(targetAgencyId, yearMonth),
      env.DB.prepare("SELECT * FROM kp_agencies WHERE id = ?").bind(targetAgencyId),
      env.DB.prepare("SELECT * FROM kp_payments WHERE agency_id = ? AND payment_type = 'NOTE' ORDER BY payment_date DESC").bind(targetAgencyId),
    ]);
    const rcvRow = rcvRes.results?.[0] || null;
    const agencyRow = agencyRes.results?.[0] || null;

    const rcv = rcvRow || {
      agency_id: targetAgencyId,
      year_month: yearMonth,
      accounting_unit: "영업본부(A60)",
      division_name: "실란트(B2)",
      cash_paid: 0,
      note_paid: 0,
      other_paid: 0,
      accounts_payable: 0,
      notes_payable: 0,
      accrued_payable: 0,
      unpaid_receivable: 0,
      advance_payment: 0,
      age_1_30: 0,
      age_31_60: 0,
      age_61_90: 0,
      age_91_120: 0,
      age_121_150: 0,
      age_151_180: 0,
      age_over_180: 0,
    };

    const agingBuckets = [
      { label: "1~30일", key: "age_1_30", amount: Number(rcv.age_1_30 || 0), risk: "normal" },
      { label: "31~60일", key: "age_31_60", amount: Number(rcv.age_31_60 || 0), risk: "caution" },
      { label: "61~90일", key: "age_61_90", amount: Number(rcv.age_61_90 || 0), risk: "warning" },
      { label: "91~120일", key: "age_91_120", amount: Number(rcv.age_91_120 || 0), risk: "warning" },
      { label: "121~150일", key: "age_121_150", amount: Number(rcv.age_121_150 || 0), risk: "danger" },
      { label: "151~180일", key: "age_151_180", amount: Number(rcv.age_151_180 || 0), risk: "danger" },
      { label: "180일 초과", key: "age_over_180", amount: Number(rcv.age_over_180 || 0), risk: "critical" },
    ];

    return jsonRes({
      yearMonth,
      agency: agencyRow,
      receivable: rcv,
      totalPayable: Number(rcv.accounts_payable || 0) + Number(rcv.notes_payable || 0) + Number(rcv.accrued_payable || 0) + Number(rcv.unpaid_receivable || 0),
      agingBuckets,
      notesList: notesRes.results || [],
    });
  }

  // Technical Documents & Lot Test Reports (기술자료 & 로트번호 시험성적서)
  if (path === "/docs/files" && method === "GET") {
    const docType = url.searchParams.get("docType") || "";
    const lotNo = (url.searchParams.get("lotNo") || "").trim().toLowerCase();
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();

    const res = await env.DB.prepare("SELECT * FROM kp_files ORDER BY created_at DESC").all();
    const files = (res.results || []).filter((f) => {
      if (docType && f.doc_type !== docType) return false;
      if (lotNo && !(f.lot_no || "").toLowerCase().includes(lotNo)) return false;
      if (q) {
        const hay = `${f.product_code || ""} ${f.product_name || ""} ${f.lot_no || ""} ${f.title || ""} ${f.spec_summary || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return jsonRes({ files });
  }

  // =========================================================================
  // STEP 6: ENHANCED AGENCY & ADMIN DASHBOARDS
  // =========================================================================
  if (path === "/dashboard/agency" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);
    const agencyId = scope.agencyId || "AG-DOW";
    const period = url.searchParams.get("period") || "1m";
    const { from, to } = getPeriodRange(period, url.searchParams.get("from"), url.searchParams.get("to"));

    const [agencyRes, ordersRes, shipmentsRes, rcvRes, notifsRes, noticesRes, frequentRes] = await runBatch(env.DB, [
      env.DB.prepare("SELECT * FROM kp_agencies WHERE id = ?").bind(agencyId),
      env.DB.prepare("SELECT * FROM kp_orders WHERE agency_id = ? ORDER BY ordered_at DESC").bind(agencyId),
      env.DB.prepare("SELECT * FROM kp_shipments WHERE agency_id = ? ORDER BY shipped_date DESC").bind(agencyId),
      env.DB.prepare("SELECT * FROM kp_receivables WHERE agency_id = ? ORDER BY year_month DESC LIMIT 1").bind(agencyId),
      env.DB.prepare("SELECT * FROM kp_notifications WHERE agency_id = ? ORDER BY created_at DESC LIMIT 10").bind(agencyId),
      env.DB.prepare("SELECT * FROM kp_notices WHERE target_agency_id IS NULL OR target_agency_id = ? ORDER BY is_pinned DESC, created_at DESC LIMIT 5").bind(agencyId),
      env.DB.prepare(
        `SELECT oi.product_id, oi.product_code, oi.product_name, oi.spec_id, oi.spec_name, oi.unit_price,
                SUM(oi.ordered_qty) as total_qty, COUNT(*) as order_freq
         FROM kp_order_items oi
         JOIN kp_orders o ON oi.order_id = o.id
         WHERE o.agency_id = ? AND o.status != 'CANCELLED'
         GROUP BY oi.product_id
         ORDER BY total_qty DESC LIMIT 5`
      ).bind(agencyId),
    ]);
    const agency = agencyRes.results?.[0] || null;
    const rcvRow = rcvRes.results?.[0] || null;

    const allOrders = ordersRes.results || [];
    const periodOrders = allOrders.filter((o) => {
      const d = (o.ordered_at || "").slice(0, 10);
      return d >= from && d <= to;
    });

    const allShipments = shipmentsRes.results || [];
    const octShipments = allShipments.filter((s) => s.shipped_date.startsWith("2026-10"));
    const sepShipments = allShipments.filter((s) => s.shipped_date.startsWith("2026-09"));
    const periodShipments = allShipments.filter((s) => s.shipped_date >= from && s.shipped_date <= to);

    const currentMonthPurchase = octShipments.reduce((sum, s) => sum + Number(s.total_amount), 0);
    const prevMonthPurchase = sepShipments.reduce((sum, s) => sum + Number(s.total_amount), 0) || 8410900;
    const momGrowthRate = prevMonthPurchase > 0 ? Number((((currentMonthPurchase - prevMonthPurchase) / prevMonthPurchase) * 100).toFixed(1)) : 0;

    const totalReceivable = Number(rcvRow?.accounts_payable || 0) + Number(rcvRow?.notes_payable || 0) + Number(rcvRow?.accrued_payable || 0);

    // 5-stage pipeline + cancelled
    const pipeline = {
      PENDING: periodOrders.filter((o) => o.status === "PENDING").length,
      PREPARING: periodOrders.filter((o) => o.status === "PREPARING").length,
      READY_TO_SHIP: periodOrders.filter((o) => o.status === "READY_TO_SHIP").length,
      SHIPPING: periodOrders.filter((o) => o.status === "SHIPPING").length,
      DELIVERED: periodOrders.filter((o) => o.status === "DELIVERED").length,
      CANCELLED: periodOrders.filter((o) => o.status === "CANCELLED" || o.status === "CANCEL_REQUESTED").length,
      TOTAL: periodOrders.filter((o) => o.status !== "CANCELLED").length,
    };

    const inProgressCount = pipeline.PENDING + pipeline.PREPARING + pipeline.READY_TO_SHIP + pipeline.SHIPPING;

    // 12-Month Purchase Trend + YoY Comparison
    const months12 = [
      { ym: "2025-11", label: "25.11", current: 7850000, prevYear: 7100000 },
      { ym: "2025-12", label: "25.12", current: 6420000, prevYear: 6050000 },
      { ym: "2026-01", label: "26.01", current: 5900000, prevYear: 5400000 },
      { ym: "2026-02", label: "26.02", current: 6800000, prevYear: 6200000 },
      { ym: "2026-03", label: "26.03", current: 9400000, prevYear: 8300000 },
      { ym: "2026-04", label: "26.04", current: 10200000, prevYear: 9100000 },
      { ym: "2026-05", label: "26.05", current: 10752500, prevYear: 9500000 },
      { ym: "2026-06", label: "26.06", current: 11495000, prevYear: 10100000 },
      { ym: "2026-07", label: "26.07", current: 10648000, prevYear: 9800000 },
      { ym: "2026-08", label: "26.08", current: 9108000, prevYear: 8700000 },
      { ym: "2026-09", label: "26.09", current: prevMonthPurchase, prevYear: 8100000 },
      { ym: "2026-10", label: "26.10", current: currentMonthPurchase, prevYear: 10400000 },
    ];

    // Category Share & Top 5 Products
    const catMap = new Map();
    const prodMap = new Map();
    const sourceShipments = periodShipments.length > 0 ? periodShipments : allShipments;
    for (const s of sourceShipments) {
      const cName = s.category_name || "건축외장/창호 실란트";
      catMap.set(cName, (catMap.get(cName) || 0) + Number(s.total_amount));
      const pKey = s.product_code;
      const prev = prodMap.get(pKey) || { productCode: s.product_code, productName: s.product_name, qty: 0, amount: 0 };
      prev.qty += Number(s.shipped_qty);
      prev.amount += Number(s.total_amount);
      prodMap.set(pKey, prev);
    }
    const totalCatAmt = Array.from(catMap.values()).reduce((a, b) => a + b, 0) || 1;
    const categoryShare = Array.from(catMap.entries()).map(([name, amount]) => ({
      name,
      amount,
      sharePct: Number(((amount / totalCatAmt) * 100).toFixed(1)),
    }));
    const topProducts = Array.from(prodMap.values())
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    // 7-bucket aging
    const agingBuckets = [
      { label: "1~30일", amount: Number(rcvRow?.age_1_30 || 0), risk: "normal" },
      { label: "31~60일", amount: Number(rcvRow?.age_31_60 || 0), risk: "caution" },
      { label: "61~90일", amount: Number(rcvRow?.age_61_90 || 0), risk: "warning" },
      { label: "91~120일", amount: Number(rcvRow?.age_91_120 || 0), risk: "warning" },
      { label: "121~150일", amount: Number(rcvRow?.age_121_150 || 0), risk: "danger" },
      { label: "151~180일", amount: Number(rcvRow?.age_151_180 || 0), risk: "danger" },
      { label: "180일 초과", amount: Number(rcvRow?.age_over_180 || 0), risk: "critical" },
    ];

    return jsonRes({
      agency,
      period,
      range: { from, to },
      kpis: {
        monthlyPurchaseAmount: currentMonthPurchase,
        monthlyPurchaseLabel: formatMillionLabel(currentMonthPurchase),
        momGrowthRate,
        unpaidReceivableAmount: totalReceivable,
        unpaidReceivableLabel: formatMillionLabel(totalReceivable),
        creditLimit: Number(agency?.credit_limit || 50000000),
        creditUsagePct: Math.round((totalReceivable / Number(agency?.credit_limit || 50000000)) * 100),
        monthlyOrderCount: allOrders.filter((o) => (o.ordered_at || "").startsWith("2026-10") && o.status !== "CANCELLED").length,
        inProgressOrderCount: inProgressCount,
      },
      pipeline,
      monthlyTrend12: months12,
      categoryShare,
      topProducts,
      receivableSummary: {
        totalPayable: totalReceivable,
        nextDueDate: rcvRow?.next_due_date || "2026-10-31",
        nextDueAmount: Number(rcvRow?.next_due_amount || 0),
        agingBuckets,
      },
      notifications: notifsRes.results || [],
      recentOrders: allOrders.slice(0, 5),
      frequentProducts: frequentRes.results || [],
      notices: noticesRes.results || [],
    });
  }

  // DAV HQ Admin Integrated Dashboard
  if (path === "/dashboard/admin" && method === "GET") {
    if (!isAdminRole(user.role)) return jsonRes({ error: "관리자 권한이 필요합니다." }, 403);

    const period = url.searchParams.get("period") || "1m";
    const filterAgencyId = url.searchParams.get("agencyId") || "";
    const filterCategoryId = url.searchParams.get("categoryId") || "";
    const filterSalesRep = url.searchParams.get("salesRep") || "";
    const { from, to } = getPeriodRange(period, url.searchParams.get("from"), url.searchParams.get("to"));

    const [agenciesRes, ordersRes, shipmentsRes, rcvRes, productsRes, requestsRes] = await runBatch(env.DB, [
      env.DB.prepare("SELECT * FROM kp_agencies ORDER BY code ASC"),
      env.DB.prepare("SELECT o.*, a.name as agency_name, a.sales_rep_name FROM kp_orders o JOIN kp_agencies a ON o.agency_id = a.id ORDER BY o.ordered_at DESC"),
      env.DB.prepare("SELECT s.*, a.name as agency_name, a.sales_rep_name FROM kp_shipments s JOIN kp_agencies a ON s.agency_id = a.id ORDER BY s.shipped_date DESC"),
      env.DB.prepare("SELECT r.*, a.name as agency_name, a.code as agency_code, a.credit_limit, a.sales_rep_name FROM kp_receivables r JOIN kp_agencies a ON r.agency_id = a.id WHERE r.year_month = '2026-10'"),
      env.DB.prepare("SELECT p.*, c.name as category_name FROM kp_products p LEFT JOIN kp_categories c ON p.category_id = c.id ORDER BY p.stock_qty ASC"),
      env.DB.prepare("SELECT * FROM kp_requests WHERE status = 'OPEN' ORDER BY created_at DESC"),
    ]);

    const agencies = (agenciesRes.results || []).filter((a) => (!filterAgencyId || a.id === filterAgencyId) && (!filterSalesRep || a.sales_rep_name === filterSalesRep));
    const agencyIdsSet = new Set(agencies.map((a) => a.id));

    const allOrders = (ordersRes.results || []).filter((o) => agencyIdsSet.has(o.agency_id));
    const allShipments = (shipmentsRes.results || []).filter((s) => agencyIdsSet.has(s.agency_id));
    const allRcv = (rcvRes.results || []).filter((r) => agencyIdsSet.has(r.agency_id));

    const todayOrders = allOrders.filter((o) => (o.ordered_at || "").slice(0, 10) >= "2026-10-24" && o.status !== "CANCELLED");
    const weekOrders = allOrders.filter((o) => (o.ordered_at || "").slice(0, 10) >= "2026-10-18" && o.status !== "CANCELLED");
    const monthOrders = allOrders.filter((o) => (o.ordered_at || "").startsWith("2026-10") && o.status !== "CANCELLED");
    const monthShipments = allShipments.filter((s) => s.shipped_date.startsWith("2026-10"));

    const totalReceivables = allRcv.reduce((s, r) => s + Number(r.accounts_payable) + Number(r.notes_payable), 0);
    const overdueReceivables = allRcv.reduce(
      (s, r) => s + Number(r.age_61_90) + Number(r.age_91_120) + Number(r.age_121_150) + Number(r.age_151_180) + Number(r.age_over_180),
      0
    );

    // Company-wide pipeline + delayed orders
    const delayedOrders = allOrders.filter(
      (o) => !["DELIVERED", "CANCELLED"].includes(o.status) && o.requested_delivery_date <= "2026-10-26"
    );

    const pipeline = {
      PENDING: allOrders.filter((o) => o.status === "PENDING").length,
      PREPARING: allOrders.filter((o) => o.status === "PREPARING").length,
      READY_TO_SHIP: allOrders.filter((o) => o.status === "READY_TO_SHIP").length,
      SHIPPING: allOrders.filter((o) => o.status === "SHIPPING").length,
      DELIVERED: allOrders.filter((o) => o.status === "DELIVERED").length,
      CANCEL_REQUESTED: allOrders.filter((o) => o.status === "CANCEL_REQUESTED").length,
      DELAYED: delayedOrders.length,
    };

    // Agency Sales Ranking (Period + MoM comparison)
    const agencyRanking = agencies
      .filter((a) => a.status === "ACTIVE")
      .map((a) => {
        const octAmt = allShipments.filter((s) => s.agency_id === a.id && s.shipped_date.startsWith("2026-10")).reduce((sum, s) => sum + Number(s.total_amount), 0);
        const sepAmt = allShipments.filter((s) => s.agency_id === a.id && s.shipped_date.startsWith("2026-09")).reduce((sum, s) => sum + Number(s.total_amount), 0);
        const ordAmt = allOrders.filter((o) => o.agency_id === a.id && (o.ordered_at || "").startsWith("2026-10") && o.status !== "CANCELLED").reduce((sum, o) => sum + Number(o.total_amount), 0);
        const growthPct = sepAmt > 0 ? Number((((octAmt - sepAmt) / sepAmt) * 100).toFixed(1)) : octAmt > 0 ? 100 : -100;
        return {
          agencyId: a.id,
          code: a.code,
          name: a.name,
          branchName: a.branch_name,
          salesRepName: a.sales_rep_name,
          octShipmentAmount: octAmt,
          sepShipmentAmount: sepAmt,
          octOrderAmount: ordAmt,
          growthPct,
          lastOrderAt: a.last_order_at,
        };
      })
      .sort((a, b) => b.octOrderAmount - a.octOrderAmount || b.octShipmentAmount - a.octShipmentAmount);

    // Receivable Risk & Over-limit / Overdue Agencies
    const riskAgencies = allRcv.map((r) => {
      const totalDebt = Number(r.accounts_payable) + Number(r.notes_payable);
      const overdueAmt = Number(r.age_61_90) + Number(r.age_91_120) + Number(r.age_121_150) + Number(r.age_151_180) + Number(r.age_over_180);
      const limit = Number(r.credit_limit || 50000000);
      return {
        agencyId: r.agency_id,
        agencyCode: r.agency_code,
        agencyName: r.agency_name,
        creditLimit: limit,
        totalDebt,
        usagePct: Math.round((totalDebt / limit) * 100),
        isOverLimit: totalDebt > limit,
        overdueAmt,
        ageOver180: Number(r.age_over_180),
        age_1_30: Number(r.age_1_30),
        age_31_60: Number(r.age_31_60),
        age_61_90: Number(r.age_61_90),
        age_over_90: Number(r.age_91_120) + Number(r.age_121_150) + Number(r.age_151_180) + Number(r.age_over_180),
      };
    });

    // Dormant / Churn-risk Agencies (No orders for >= 30 days or negative growth)
    const nowMs = new Date("2026-10-25T12:00:00Z").getTime();
    const dormantAgencies = agencies
      .filter((a) => a.status === "ACTIVE")
      .map((a) => {
        const lastMs = a.last_order_at ? new Date(a.last_order_at).getTime() : 0;
        const daysSinceOrder = lastMs ? Math.floor((nowMs - lastMs) / 86400000) : 999;
        const rk = agencyRanking.find((x) => x.agencyId === a.id);
        return {
          agencyId: a.id,
          code: a.code,
          name: a.name,
          lastOrderAt: a.last_order_at ? a.last_order_at.slice(0, 10) : "주문없음",
          daysSinceOrder,
          growthPct: rk?.growthPct || 0,
          status: daysSinceOrder >= 30 ? "휴면위험(30일+ 무주문)" : rk && rk.growthPct < -30 ? "발주급감 주의" : "정상",
        };
      })
      .filter((a) => a.daysSinceOrder >= 10 || a.growthPct < 0)
      .sort((a, b) => b.daysSinceOrder - a.daysSinceOrder);

    // Low Stock Warnings
    const lowStockProducts = (productsRes.results || []).filter(
      (p) => p.stock_type !== "MADE_TO_ORDER" && Number(p.stock_qty) < Number(p.safety_stock_qty)
    );

    // Admin To-do List
    const unconfirmedOrders = allOrders.filter((o) => o.status === "PENDING");
    const cancelRequests = allOrders.filter((o) => o.status === "CANCEL_REQUESTED");
    const pendingAgencies = (agenciesRes.results || []).filter((a) => a.status === "PENDING");
    const openRequests = requestsRes.results || [];

    return jsonRes({
      period,
      range: { from, to },
      kpis: {
        todayOrderAmount: todayOrders.reduce((s, o) => s + Number(o.total_amount), 0),
        todayOrderCount: todayOrders.length,
        weekOrderAmount: weekOrders.reduce((s, o) => s + Number(o.total_amount), 0),
        weekOrderCount: weekOrders.length,
        monthOrderAmount: monthOrders.reduce((s, o) => s + Number(o.total_amount), 0),
        monthOrderCount: monthOrders.length,
        monthShipmentAmount: monthShipments.reduce((s, sh) => s + Number(sh.total_amount), 0),
        monthShipmentCount: monthShipments.length,
        pendingOrderCount: unconfirmedOrders.length,
        totalReceivables,
        overdueReceivables,
      },
      pipeline,
      delayedOrders,
      agencyRanking,
      riskAgencies,
      dormantAgencies,
      lowStockProducts,
      todos: {
        unconfirmedOrders,
        cancelRequests,
        pendingAgencies,
        openRequests,
      },
    });
  }

  // =========================================================================
  // STEP 7: NOTIFICATIONS, NOTICES, SUPPORT Q&A, ACCOUNT SECURITY & AUDIT LOGS
  // =========================================================================
  if (path === "/notifications" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);

    let sql = "SELECT * FROM kp_notifications WHERE ";
    const binds = [];
    if (scope.isAdmin && !scope.agencyId) {
      sql += "(target_role = 'ADMIN' OR agency_id IS NOT NULL)";
    } else {
      sql += "agency_id = ?";
      binds.push(scope.agencyId || user.agencyId);
    }
    sql += " ORDER BY created_at DESC LIMIT 30";
    const res = await env.DB.prepare(sql).bind(...binds).all();
    return jsonRes({ notifications: res.results || [] });
  }

  if (path === "/notifications/read" && method === "PATCH") {
    const body = await request.json().catch(() => ({}));
    if (body.id) {
      await env.DB.prepare("UPDATE kp_notifications SET is_read = 1 WHERE id = ?").bind(body.id).run();
    } else if (user.agencyId) {
      await env.DB.prepare("UPDATE kp_notifications SET is_read = 1 WHERE agency_id = ?").bind(user.agencyId).run();
    } else if (isAdminRole(user.role)) {
      await env.DB.prepare("UPDATE kp_notifications SET is_read = 1").run();
    }
    return jsonRes({ ok: true });
  }

  // Notices
  if (path === "/notices" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);

    let sql = "SELECT * FROM kp_notices WHERE 1=1";
    const binds = [];
    if (!scope.isAdmin) {
      sql += " AND (target_agency_id IS NULL OR target_agency_id = ?)";
      binds.push(user.agencyId);
    }
    sql += " ORDER BY is_pinned DESC, created_at DESC";
    const res = await env.DB.prepare(sql).bind(...binds).all();
    return jsonRes({ notices: res.results || [] });
  }

  if (path === "/notices" && method === "POST") {
    if (!isAdminRole(user.role)) return jsonRes({ error: "공지 작성은 관리자만 가능합니다." }, 403);
    const body = await request.json().catch(() => ({}));
    if (!body.title || !body.content) return jsonRes({ error: "제목과 내용은 필수입니다." }, 400);
    const id = uid("NTC");
    await env.DB.prepare(
      `INSERT INTO kp_notices (id, board_type, title, content, is_pinned, target_agency_id, author_name, attachment_name, attachment_url, views, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)`
    )
      .bind(
        id,
        body.boardType || "NOTICE",
        body.title,
        body.content,
        body.isPinned ? 1 : 0,
        body.targetAgencyId || null,
        user.name,
        body.attachmentName || null,
        body.attachmentUrl || null,
        new Date().toISOString()
      )
      .run();

    await createNotification(env.DB, {
      agencyId: body.targetAgencyId || "AG-DOW",
      notifType: "NOTICE",
      severity: "INFO",
      title: `[신규공지] ${body.title}`,
      message: body.content.slice(0, 80),
      linkTab: "support",
    });

    await logAudit(env.DB, {
      actor: user,
      agencyId: body.targetAgencyId || null,
      action: "NOTICE_CREATED",
      entityType: "kp_notices",
      entityId: id,
      summary: `공지사항 등록: ${body.title}`,
      detail: body,
      ip: clientIp,
    });
    return jsonRes({ ok: true, id }, 201);
  }

  // System Q&A Requests
  if (path === "/requests" && method === "GET") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);

    let sql = `SELECT r.*, a.name as agency_name
               FROM kp_requests r
               JOIN kp_agencies a ON r.agency_id = a.id WHERE 1=1`;
    const binds = [];
    if (scope.agencyId) {
      sql += " AND r.agency_id = ?";
      binds.push(scope.agencyId);
    }
    sql += " ORDER BY r.created_at DESC";
    const res = await env.DB.prepare(sql).bind(...binds).all();
    return jsonRes({ requests: res.results || [] });
  }

  if (path === "/requests" && method === "POST") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);
    const agencyId = scope.agencyId || "AG-DOW";
    const body = await request.json().catch(() => ({}));
    if (!body.title || !body.content) return jsonRes({ error: "제목과 문의 내용을 입력해 주세요." }, 400);

    const id = uid("REQ");
    await env.DB.prepare(
      `INSERT INTO kp_requests (id, agency_id, author_id, author_name, category, title, content, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'OPEN', ?)`
    )
      .bind(id, agencyId, user.id, user.name, body.category || "SYSTEM", body.title, body.content, new Date().toISOString())
      .run();

    return jsonRes({ ok: true, id }, 201);
  }

  const reqAnswerMatch = path.match(/^\/requests\/([^/]+)\/answer$/);
  if (reqAnswerMatch && method === "POST") {
    if (!isAdminRole(user.role)) return jsonRes({ error: "답변 등록은 관리자만 가능합니다." }, 403);
    const reqId = decodeURIComponent(reqAnswerMatch[1]);
    const body = await request.json().catch(() => ({}));
    if (!body.answerContent) return jsonRes({ error: "답변 내용을 입력해 주세요." }, 400);

    await env.DB.prepare(
      "UPDATE kp_requests SET status = 'ANSWERED', answer_content = ?, answered_by_name = ?, answered_at = ? WHERE id = ?"
    )
      .bind(body.answerContent, user.name, new Date().toISOString(), reqId)
      .run();

    await logAudit(env.DB, {
      actor: user,
      action: "REQUEST_ANSWERED",
      entityType: "kp_requests",
      entityId: reqId,
      summary: `시스템 요청사항(${reqId}) 답변 등록 완료`,
      detail: body,
      ip: clientIp,
    });
    return jsonRes({ ok: true });
  }

  // Account Info & Delivery Addresses (Requires 15-min password re-verification for profile/password changes!)
  if (path === "/account/profile" && method === "PUT") {
    if (!user.reauthValid && !isAdminRole(user.role)) {
      return jsonRes({ error: "보안을 위해 비밀번호 재확인이 필요합니다. (유효시간 15분 만료)", code: "REAUTH_REQUIRED" }, 403);
    }
    const body = await request.json().catch(() => ({}));
    await env.DB.prepare("UPDATE kp_users SET name = COALESCE(?, name), phone = COALESCE(?, phone), email = COALESCE(?, email) WHERE id = ?")
      .bind(body.name || null, body.phone || null, body.email || null, user.id)
      .run();

    if (body.newPassword) {
      const newHash = await hashPassword(body.newPassword);
      await env.DB.prepare("UPDATE kp_users SET password_hash = ? WHERE id = ?").bind(newHash, user.id).run();
    }
    return jsonRes({ ok: true });
  }

  if (path === "/account/addresses" && method === "POST") {
    const scope = enforceTenantScope({ user, url, request });
    if (!scope.ok) return jsonRes({ error: scope.error, code: scope.code }, scope.status);
    const agencyId = scope.agencyId || "AG-DOW";
    const body = await request.json().catch(() => ({}));
    if (!body.alias || !body.recipientName || !body.phone || !body.address1) {
      return jsonRes({ error: "배송지 별칭, 수령인, 연락처, 주소는 필수입니다." }, 400);
    }
    const id = uid("ADDR");
    if (body.isDefault) {
      await env.DB.prepare("UPDATE kp_addresses SET is_default = 0 WHERE agency_id = ?").bind(agencyId).run();
    }
    await env.DB.prepare(
      `INSERT INTO kp_addresses (id, agency_id, alias, recipient_name, phone, zip_code, address1, address2, default_memo, is_default)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(id, agencyId, body.alias, body.recipientName, body.phone, body.zipCode || "", body.address1, body.address2 || "", body.defaultMemo || "", body.isDefault ? 1 : 0)
      .run();
    return jsonRes({ ok: true, id }, 201);
  }

  // Admin: Audit Logs
  if (path === "/admin/audit-logs" && method === "GET") {
    if (!isAdminRole(user.role)) return jsonRes({ error: "관리자 권한이 필요합니다." }, 403);
    const logs = await env.DB.prepare("SELECT * FROM kp_audit_logs ORDER BY created_at DESC LIMIT 100").all();
    return jsonRes({ logs: logs.results || [] });
  }

  return jsonRes({ error: `존재하지 않는 API 경로입니다: ${method} ${path}` }, 404);
}
