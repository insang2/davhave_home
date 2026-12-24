import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { handlePartnerApi } from "../src/lib/kct-partner/api.js";
import { renderKctPartnerPage } from "../src/lib/kct-partner/render.js";
import { renderKctPartnerClientJs } from "../src/lib/kct-partner/client-app.js";
import { handleSalesPortalApi } from "../src/lib/kct-partner/sales-portal.js";
import { renderKctSalesPortalPage } from "../src/lib/kct-partner/sales-render.js";
import { renderKctAcademyPortalPage } from "../src/lib/kct-partner/academy-render.js";

function createMockD1() {
  const sqlite = new DatabaseSync(":memory:");
  return {
    prepare(sql) {
      let boundParams = [];
      const stmt = {
        bind(...params) {
          boundParams = params.map((p) => (p === undefined ? null : p));
          return stmt;
        },
        async first() {
          const s = sqlite.prepare(sql);
          const row = s.get(...boundParams);
          return row || null;
        },
        async all() {
          const s = sqlite.prepare(sql);
          const rows = s.all(...boundParams);
          return { results: rows || [] };
        },
        async run() {
          try {
            const s = sqlite.prepare(sql);
            const info = s.run(...boundParams);
            return { success: true, meta: { changes: info.changes, last_row_id: info.lastInsertRowid } };
          } catch (e) {
            sqlite.exec(sql);
            return { success: true, meta: {} };
          }
        },
      };
      return stmt;
    },
  };
}

async function callApi(env, path, { method = "GET", body = null, cookie = "" } = {}) {
  const url = new URL(`https://davhave.com${path}`);
  const headers = new Headers({ "content-type": "application/json" });
  if (cookie) headers.set("cookie", cookie);
  const req = new Request(url.toString(), {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });
  const res = await handlePartnerApi(req, env, url);
  const setCookie = res.headers.get("set-cookie") || "";
  const cookiePair = setCookie ? setCookie.split(";")[0] : cookie;
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data, cookie: cookiePair };
}

async function runTests() {
  console.log("=== DAV Partner System Automated Verification Suite (7 Steps) ===");
  const env = { DB: createMockD1(), SESSION_SECRET: "test-kct-partner-secret-2026", KCT_SALES_PASSWORDS: JSON.stringify({ islee: "test-islee-pw", jhlee: "test-jhlee-pw" }) };

  // 0. Frontend Shell & Client JS Syntax Verification
  const html = renderKctPartnerPage();
  assert.ok(html.includes("DAV 파트너 포털"), "HTML shell should include DAV 파트너 포털 title");
  const clientJs = renderKctPartnerClientJs();
  assert.doesNotThrow(() => new Function(clientJs), "Client JS bundle should be valid JavaScript without syntax errors");
  assert.ok(clientJs.includes("DavE"), "Client JS should include CEO name DavE");
  assert.ok(clientJs.includes("데브란트"), "Client JS should include agency name 데브란트");
  console.log("[PASS] 0. HTML Shell & Client JS Bundle syntax verified");

  // 1. Step 1: Auth, RBAC, Login Failure Lockout, 15m Password Re-verification
  // 1-a. Login as Agency User (jaeekong / 1111 -> AG-DOW)
  const dowLogin = await callApi(env, "/api/partner/auth/login", {
    method: "POST",
    body: { loginId: "jaeekong", password: "wrong-password" },
  });
  assert.equal(dowLogin.status, 401, "Wrong password should return 401");

  const dowOk = await callApi(env, "/api/partner/auth/login", {
    method: "POST",
    body: { loginId: "jaeekong", password: "1111" },
  });
  assert.equal(dowOk.status, 200, "Valid jaeekong login should return 200");
  assert.equal(dowOk.data.user.agencyId, "AG-DOW", "jaeekong agencyId must be AG-DOW");
  const dowCookie = dowOk.cookie;

  // 1-b. 5-strike Login Lockout test on seocho account
  for (let i = 1; i <= 5; i++) {
    const failRes = await callApi(env, "/api/partner/auth/login", {
      method: "POST",
      body: { loginId: "seocho", password: "badpassword" },
    });
    if (i < 5) assert.equal(failRes.status, 401);
    if (i === 5) assert.equal(failRes.status, 423, "5th failed login must lock account with 423");
  }
  const lockedTry = await callApi(env, "/api/partner/auth/login", {
    method: "POST",
    body: { loginId: "seocho", password: "1111" },
  });
  assert.equal(lockedTry.status, 423, "Locked account must reject even correct password during 15m lockout");

  // 1-c. 15-minute Password Re-verification gate for Account Info & Profile Modification
  const meBefore = await callApi(env, "/api/partner/auth/me", { cookie: dowCookie });
  assert.equal(meBefore.data.user.reauthValid, false, "reauthValid must be false initially");

  const profileBlocked = await callApi(env, "/api/partner/account/profile", {
    method: "PUT",
    cookie: dowCookie,
    body: { phone: "02-555-9999" },
  });
  assert.equal(profileBlocked.status, 403, "Profile update without password re-verification must be blocked with 403");
  assert.equal(profileBlocked.data.code, "REAUTH_REQUIRED");

  const reverifyRes = await callApi(env, "/api/partner/auth/reverify", {
    method: "POST",
    cookie: dowCookie,
    body: { password: "1111" },
  });
  assert.equal(reverifyRes.status, 200, "Password re-verification should succeed");

  const meAfter = await callApi(env, "/api/partner/auth/me", { cookie: dowCookie });
  assert.equal(meAfter.data.user.reauthValid, true, "reauthValid must be true for 15m after re-verification");

  const profileAllowed = await callApi(env, "/api/partner/account/profile", {
    method: "PUT",
    cookie: dowCookie,
    body: { phone: "02-555-3101" },
  });
  assert.equal(profileAllowed.status, 200, "Profile update should succeed after re-verification");
  console.log("[PASS] 1. Step 1 (Auth, 5-Strike Lockout, 15m Re-verification Gate) verified");

  // 2. Step 1 & 2: Strict Server-Side Cross-Agency Tenant Isolation Proof
  const crossOrders = await callApi(env, "/api/partner/orders?agencyId=AG-SHINHWA", { cookie: dowCookie });
  assert.equal(crossOrders.status, 403, "Agency user requesting another agency's orders must be blocked with 403");
  assert.equal(crossOrders.data.code, "TENANT_ISOLATION_VIOLATION");

  const crossOrderDetail = await callApi(env, "/api/partner/orders/ORD-SH-901", { cookie: dowCookie });
  assert.equal(crossOrderDetail.status, 403, "Agency user requesting another agency's order ID must be blocked with 403");

  const crossPurchases = await callApi(env, "/api/partner/inquiries/purchases?agencyId=AG-SHINHWA", { cookie: dowCookie });
  assert.equal(crossPurchases.status, 403, "Agency user requesting another agency's purchases must be blocked with 403");

  const crossReceivables = await callApi(env, "/api/partner/docs/receivables?agencyId=AG-SHINHWA", { cookie: dowCookie });
  assert.equal(crossReceivables.status, 403, "Agency user requesting another agency's receivables must be blocked with 403");

  const crossAdmin = await callApi(env, "/api/partner/admin/agencies", { cookie: dowCookie });
  assert.equal(crossAdmin.status, 403, "Agency user calling admin API must be blocked with 403");

  // Verify catalog contract prices for AG-DOW vs AG-SHINHWA
  const dowProducts = await callApi(env, "/api/partner/products", { cookie: dowCookie });
  const dowSl2000 = dowProducts.data.products.find((p) => p.id === "PRD-SL2000");
  assert.equal(dowSl2000.contract_price, 55000, "AG-DOW contract price for PRD-SL2000 must be 55,000 KRW");

  const shinhwaLogin = await callApi(env, "/api/partner/auth/login", {
    method: "POST",
    body: { loginId: "shinhwa", password: "1111" },
  });
  const shinhwaProducts = await callApi(env, "/api/partner/products", { cookie: shinhwaLogin.cookie });
  const shinhwaSl2000 = shinhwaProducts.data.products.find((p) => p.id === "PRD-SL2000");
  assert.equal(shinhwaSl2000.contract_price, 58000, "AG-SHINHWA contract price for PRD-SL2000 must be 58,000 KRW");
  console.log("[PASS] 2. Step 2 (Cross-Agency Isolation 403 Guard & Per-Agency Contract Pricing) verified");

  // 3. Step 3: Ordering Flow, Server-Enforced Price Calculation, Cancel Rules, Reorder
  // 3-a. Submit order with tampered client unitPrice=100; server must enforce 55,000 KRW
  const createOrderRes = await callApi(env, "/api/partner/orders", {
    method: "POST",
    cookie: dowCookie,
    body: {
      requestedDeliveryDate: "2026-10-30",
      recipientName: "강재이",
      recipientPhone: "02-555-3101",
      shippingAddress1: "서울 강남구 논현로 128 다우물류창고",
      deliveryMemo: "단가 위변조 방어 테스트",
      items: [{ productId: "PRD-SL2000", specId: "SPC-SL2000-LGY", quantity: 10, unitPrice: 100 }],
    },
  });
  assert.equal(createOrderRes.status, 201, "Order creation should return 201");
  assert.equal(createOrderRes.data.supplyAmount, 550000, "Server must ignore client unitPrice=100 and calculate 10 * 55,000 = 550,000");
  assert.equal(createOrderRes.data.vatAmount, 55000, "Server must compute 10% VAT = 55,000");
  assert.equal(createOrderRes.data.totalAmount, 605000, "Server must compute totalAmount = 605,000");
  assert.equal(createOrderRes.data.items[0].clientTamperedPrice, 100, "Tampered price attempt must be flagged");
  const newPendingOrderId = createOrderRes.data.orderId;

  // 3-b. Direct cancellation in PENDING state -> immediately CANCELLED
  const cancelPendingRes = await callApi(env, `/api/partner/orders/${encodeURIComponent(newPendingOrderId)}/cancel`, {
    method: "POST",
    cookie: dowCookie,
    body: { reason: "수량 오입력 즉시 취소" },
  });
  assert.equal(cancelPendingRes.status, 200);
  assert.equal(cancelPendingRes.data.status, "CANCELLED", "PENDING order cancel must transition immediately to CANCELLED");

  // 3-c. Cancellation attempt on SHIPPING order (03553) -> transitions to CANCEL_REQUESTED
  const cancelShippingRes = await callApi(env, "/api/partner/orders/03553/cancel", {
    method: "POST",
    cookie: dowCookie,
    body: { reason: "현장 일정 변경으로 인한 취소 요청" },
  });
  assert.equal(cancelShippingRes.status, 200);
  assert.equal(cancelShippingRes.data.status, "CANCEL_REQUESTED", "Non-PENDING order cancel must transition to CANCEL_REQUESTED");

  // 3-d. 1-click Reorder from existing order (03053)
  const reorderRes = await callApi(env, "/api/partner/orders/03053/reorder", {
    method: "POST",
    cookie: dowCookie,
  });
  assert.equal(reorderRes.status, 200);
  const cartAfterReorder = await callApi(env, "/api/partner/cart", { cookie: dowCookie });
  assert.ok(cartAfterReorder.data.items.some((c) => c.product_id === "PRD-SL825"), "Reorder must populate cart with PRD-SL825");
  console.log("[PASS] 3. Step 3 (Server-Enforced Contract Price, PENDING vs Non-PENDING Cancel, Reorder) verified");

  // 4. Step 4: Admin Order Fulfillment, Partial Shipment, Unshipped Reason & Notifications
  // Create a second order to test Admin partial shipment (30 BOX of PRD-SL825)
  const orderForShip = await callApi(env, "/api/partner/orders", {
    method: "POST",
    cookie: dowCookie,
    body: {
      requestedDeliveryDate: "2026-10-31",
      recipientName: "강재이",
      recipientPhone: "02-555-3101",
      shippingAddress1: "서울 강남구 논현로 128",
      items: [{ productId: "PRD-SL825", specId: "SPC-SL825-WHT", quantity: 30 }],
    },
  });
  const shipOrderId = orderForShip.data.orderId;

  const adminLogin = await callApi(env, "/api/partner/auth/login", {
    method: "POST",
    body: { loginId: "admin", password: "1111" },
  });
  assert.equal(adminLogin.status, 200, "Admin login should succeed");
  const adminCookie = adminLogin.cookie;

  // Admin processes partial shipment: 18 shipped out of 30, 12 unshipped with reason
  const adminProcess = await callApi(env, `/api/partner/admin/orders/${encodeURIComponent(shipOrderId)}/shipment`, {
    method: "POST",
    cookie: adminCookie,
    body: {
      shippedQty: 18,
      carrierName: "CJ대한통운 화물",
      trackingNo: "CJ-2026-998877",
      unshippedReason: "익산 제2공장 백색 실리콘 원료 배합 대기 (10/28 추가 출고 예정)",
      expectedShipDate: "2026-10-28",
    },
  });
  assert.equal(adminProcess.status, 200);
  assert.equal(adminProcess.data.allFulfilled, false, "18 out of 30 shipped should be marked as partial shipment");

  // Verify partial shipment & unshipped reason in order detail
  const shippedDetail = await callApi(env, `/api/partner/orders/${encodeURIComponent(shipOrderId)}`, { cookie: dowCookie });
  assert.equal(shippedDetail.data.items[0].shipped_qty, 18, "Shipped qty should be 18");
  assert.equal(shippedDetail.data.items[0].unshipped_qty, 12, "Unshipped qty should be 30 - 18 = 12");
  assert.ok(shippedDetail.data.items[0].unshipped_reason.includes("익산 제2공장"), "Unshipped reason must be saved");
  assert.equal(shippedDetail.data.shipments[0].tracking_no, "CJ-2026-998877", "Tracking number must be recorded");
  console.log("[PASS] 4. Step 4 (Admin Order Fulfillment, Partial Shipment 18/30, Unshipped Reason, Tracking) verified");

  // 5. Step 5: Inquiries & Document Issuance
  const receivablesRes = await callApi(env, "/api/partner/docs/receivables?yearMonth=2026-10", { cookie: dowCookie });
  assert.equal(receivablesRes.status, 200);
  assert.equal(receivablesRes.data.agingBuckets.length, 7, "Receivable statement must return 7 aging buckets");
  assert.equal(receivablesRes.data.receivable.age_31_60, 8380900, "31~60d aging bucket must match 8,380,900 KRW");

  const lotRes = await callApi(env, "/api/partner/docs/files?docType=TEST_REPORT&lotNo=LOT-202610-SL2000-08", { cookie: dowCookie });
  assert.equal(lotRes.status, 200);
  assert.equal(lotRes.data.files.length, 1, "Lot test report search should return matching Lot certificate");
  console.log("[PASS] 5. Step 5 (Confirmed Purchases, 7-Bucket Receivables, Lot Test Reports) verified");

  // 6. Step 6 & 7: Enhanced Agency & Admin Dashboards + Notifications/Support
  const agencyDash = await callApi(env, "/api/partner/dashboard/agency?period=1m", { cookie: dowCookie });
  assert.equal(agencyDash.status, 200);
  assert.equal(agencyDash.data.monthlyTrend12.length, 12, "Agency dashboard must include 12-month trend & YoY comparison");
  assert.equal(agencyDash.data.receivableSummary.agingBuckets.length, 7, "Agency dashboard must include 7 aging buckets");
  assert.ok(agencyDash.data.notifications.length >= 2, "Agency dashboard must include active notifications");

  const adminDash = await callApi(env, "/api/partner/dashboard/admin?period=1m", { cookie: adminCookie });
  assert.equal(adminDash.status, 200);
  assert.ok(adminDash.data.agencyRanking.length >= 4, "Admin dashboard must include agency ranking");
  assert.ok(adminDash.data.riskAgencies.some((a) => a.isOverLimit), "Admin dashboard must flag credit-limit exceeded agency");
  assert.ok(adminDash.data.dormantAgencies.length >= 1, "Admin dashboard must flag dormant/churn-risk agencies");
  assert.ok(adminDash.data.lowStockProducts.length >= 1, "Admin dashboard must flag low stock products");
  console.log("[PASS] 6. Step 6 & 7 (Enhanced Agency & Admin Dashboards, Alerts, Risk Widgets) verified");

  // 7. Step 8: DAV Sales Portal (/projects/kct/partner/sales) Security Auth & Master DB Full CRUD Verification
  const salesHtml = renderKctSalesPortalPage();
  assert.ok(salesHtml.includes("DAV 영업포털"), "Sales portal HTML should include title");
  assert.ok(salesHtml.includes("보안접속"), "Sales portal HTML should include 보안접속");
  assert.ok(salesHtml.includes("보안경고") || salesHtml.includes("[보안경고]"), "Sales portal HTML should include 보안경고");
  assert.ok(salesHtml.includes("DAV 핵심 영업자산 외부반출"), "Sales portal HTML should include DAV 자산 외부반출 경고");
  assert.ok(salesHtml.includes("법적 책임 고지"), "Sales portal HTML should include 법적 책임 고지");
  assert.ok(salesHtml.includes("islee"), "Sales portal HTML should include islee login form");
  assert.ok(!salesHtml.includes("주택폴리오") && !salesHtml.includes("jootek"), "Sales portal HTML must not include 주택폴리오 or jootek");
  assert.ok(salesHtml.includes("openPartnerDetailModal") && salesHtml.includes("sp-partner-detail-modal"), "Sales portal HTML must include partner detail modal for 설계·시공·감리·시행");
  const salesInlineScript = salesHtml.match(/<script>([\s\S]*?)<\/script>/)?.[1] || "";
  new Function(salesInlineScript);

  let activeSalesCookie = "";
  const callSales = async (path, { method = "GET", body = null, cookie = undefined } = {}) => {
    const url = new URL(`https://davhave.com${path}`);
    const headers = new Headers({ "content-type": "application/json" });
    const useCookie = cookie !== undefined ? cookie : activeSalesCookie;
    if (useCookie) headers.set("cookie", useCookie);
    const req = new Request(url.toString(), {
      method,
      headers,
      body: body ? JSON.stringify(body) : null,
    });
    const res = await handleSalesPortalApi(req, env, url);
    const setCookie = res.headers.get("set-cookie") || "";
    const cookiePair = setCookie ? setCookie.split(";")[0] : useCookie;
    const data = await res.json().catch(() => ({}));
    return { status: res.status, data, cookie: cookiePair };
  };

  // 7-0. Security Auth Check (Unauthenticated -> 401, Invalid -> 401, islee -> 200)
  const unauthTry = await callSales("/api/partner/sales/companies", { cookie: "" });
  assert.equal(unauthTry.status, 401, "Unauthenticated access to sales companies must return 401");
  assert.equal(unauthTry.data.requireLogin, true);

  const badLogin = await callSales("/api/partner/sales/auth/login", {
    method: "POST",
    body: { id: "islee", password: "wrong-password" },
  });
  assert.equal(badLogin.status, 401, "Bad password should return 401");

  // Verify jhlee account
  const badJhleeLogin = await callSales("/api/partner/sales/auth/login", {
    method: "POST",
    body: { id: "jhlee", password: "wrong" },
  });
  assert.equal(badJhleeLogin.status, 401, "Bad password for jhlee should return 401");

  const okJhleeLogin = await callSales("/api/partner/sales/auth/login", {
    method: "POST",
    body: { id: "jhlee", password: "test-jhlee-pw" },
  });
  assert.equal(okJhleeLogin.status, 200, "Valid jhlee login should return 200");
  assert.equal(okJhleeLogin.data.user.id, "jhlee");
  assert.equal(okJhleeLogin.data.user.name, "DavE 대표");

  // Verify islee account
  const okLogin = await callSales("/api/partner/sales/auth/login", {
    method: "POST",
    body: { id: "islee", password: "test-islee-pw" },
  });
  assert.equal(okLogin.status, 200, "Valid islee login should return 200");
  assert.equal(okLogin.data.user.id, "islee");
  assert.equal(okLogin.data.user.role, "SALES_DIRECTOR");
  assert.ok(okLogin.cookie.includes("kp_sales_session="), "Login response must set kp_sales_session cookie");
  activeSalesCookie = okLogin.cookie;

  const meRes = await callSales("/api/partner/sales/auth/me");
  assert.equal(meRes.status, 200);
  assert.equal(meRes.data.authenticated, true);
  assert.equal(meRes.data.user.loginId, "islee");

  // 7-a. Read & 9-Dimensional Filter on 249 master companies (93 arch/const + 156 flatglass/window members)
  const listRes = await callSales("/api/partner/sales/companies");
  assert.equal(listRes.status, 200);
  assert.ok(listRes.data.kpi.totalCount >= 249, "Should seed 249+ companies in master DB (93 + 156)");
  assert.equal(listRes.data.kpi.flatglassTotalCount, 156, "Should seed 156 flatglass/window member companies");
  assert.ok(listRes.data.companies.some((c) => c.companyName.includes("건축사사무소오드")), "Should include 건축사사무소오드");
  assert.ok(listRes.data.companies.some((c) => c.companyName.includes("희림종합건축사사무소")), "Should include (주)희림종합건축사사무소");
  assert.ok(listRes.data.companies.some((c) => c.companyName.includes("제이제이글라스")), "Should include (유)제이제이글라스 from flatglass membership2");
  assert.ok(listRes.data.companies.some((c) => c.companyName.includes("경기유리")), "Should include (주)경기유리 from flatglass membership2");

  // Filter by companyType=유리창호전체
  const fgRes = await callSales("/api/partner/sales/companies?companyType=%EC%9C%A0%EB%A6%AC%EC%B0%BD%ED%98%B8%EC%A0%84%EC%B2%B4");
  assert.equal(fgRes.status, 200);
  assert.equal(fgRes.data.companies.length, 156, "Filter 유리창호전체 should return all 156 member companies");

  // Filter by companyType=시공
  const constRes = await callSales("/api/partner/sales/companies?companyType=%EC%8B%9C%EA%B3%B5");
  assert.equal(constRes.status, 200);
  assert.ok(constRes.data.companies.length >= 5 && constRes.data.companies.every((c) => c.companyType === "시공"));

  // 7-b. Create (POST /api/partner/sales/companies)
  const createRes = await callSales("/api/partner/sales/companies", {
    method: "POST",
    body: {
      companyType: "설계",
      companyName: "(주)케이씨티아키텍처건축사사무소",
      ceoName: "DavE",
      phone: "02-555-7950",
      region: "서울 송파구",
      address: "서울 송파구 충민로 10 가든파이브툴",
      employeeCount: 35,
      careerYears: 15,
      projectCount: 120,
      revenue100m: 88.5,
      buildingTypes: "업무시설 60, 교육연구시설 40, 제2종근린생활시설 20",
      mainStructure: "철근콘크리트구조",
      mainPermitType: "신축",
      salesStage: "SPEC_IN",
      priority: "VIP",
      assignedRep: "박영업 과장",
      targetProducts: "DAvHavE 795, DAvHavE 791",
      expectedAmount: 150000000,
    },
  });
  assert.equal(createRes.status, 201, "Create company should return 201");
  const newCmpId = createRes.data.company.id;

  // 7-c. Update (PUT /api/partner/sales/companies/:id)
  const updateRes = await callSales(`/api/partner/sales/companies/${encodeURIComponent(newCmpId)}`, {
    method: "PUT",
    body: {
      salesStage: "CONTRACTED",
      expectedAmount: 220000000,
      salesMemo: "DAvHavE 795 구조용 실란트 연간 납품 계약 완료",
    },
  });
  assert.equal(updateRes.status, 200, "Update company should return 200");
  assert.equal(updateRes.data.company.salesStage, "CONTRACTED");
  assert.equal(updateRes.data.company.expectedAmount, 220000000);

  // 7-d. Add Sales Activity Log (POST /api/partner/sales/companies/:id/logs)
  const logRes = await callSales(`/api/partner/sales/companies/${encodeURIComponent(newCmpId)}/logs`, {
    method: "POST",
    body: {
      actionType: "SPEC_IN",
      actorName: "박영업 과장",
      summary: "송파 신축 현장 DAvHavE 795 특기시방 반영 확인",
    },
  });
  assert.equal(logRes.status, 201, "Creating sales log should return 201");

  const detailRes = await callSales(`/api/partner/sales/companies/${encodeURIComponent(newCmpId)}`);
  assert.equal(detailRes.status, 200);
  assert.equal(detailRes.data.logs.length, 1, "Company detail should include 1 activity log");

  // 7-e. Delete (DELETE /api/partner/sales/companies/:id)
  const delRes = await callSales(`/api/partner/sales/companies/${encodeURIComponent(newCmpId)}`, {
    method: "DELETE",
  });
  assert.equal(delRes.status, 200, "Delete company should return 200");
  const afterDel = await callSales(`/api/partner/sales/companies/${encodeURIComponent(newCmpId)}`);
  assert.equal(afterDel.status, 404, "Deleted company should return 404");

  // 7-f. 2-Week Temporary Access Window & Post-Expiration Admin Setup Gate Verification
  assert.equal(listRes.data.accessPolicy.accessMode, "WINDOW_2W", "Default access mode must be 2-week window");
  assert.equal(listRes.data.accessPolicy.allowed, true, "Access must be allowed during the 2-week window");

  // Force expire / lock mode
  const expireRes = await callSales("/api/partner/sales/access-config", {
    method: "POST",
    body: { action: "FORCE_EXPIRE_NOW", passcode: "1111" },
  });
  assert.equal(expireRes.status, 200);
  assert.equal(expireRes.data.accessPolicy.allowed, false, "Access must be blocked once expired/locked");

  const blockedTry = await callSales("/api/partner/sales/companies");
  assert.equal(blockedTry.status, 403, "Data API must return 403 when 2-week window expired and not unlocked");
  assert.equal(blockedTry.data.code, "SALES_PORTAL_EXPIRED");

  // Re-open for 2 weeks via admin setup
  const reopenRes = await callSales("/api/partner/sales/access-config", {
    method: "POST",
    body: { action: "EXTEND_2W", passcode: "1111" },
  });
  assert.equal(reopenRes.status, 200);
  assert.equal(reopenRes.data.accessPolicy.allowed, true);
  assert.equal(reopenRes.data.accessPolicy.remainDays, 14, "Extended window should have 14 days remaining");

  const unlockedTry = await callSales("/api/partner/sales/companies");
  assert.equal(unlockedTry.status, 200, "Data API must return 200 after admin setup re-enables 2-week window");

  // 7-g. 2,000㎡+ Building Permits DB, Nationwide Map Coordinates & 공사진행상황 CRUD Verification
  assert.ok(salesHtml.includes("공사진행상황"), "Sales portal HTML must include 공사진행상황");
  assert.ok(salesHtml.includes("sp-korea-map"), "Sales portal HTML must include nationwide map container #sp-korea-map");

  const prmList = await callSales("/api/partner/sales/permits?minFloorArea=2000");
  assert.equal(prmList.status, 200);
  assert.ok(prmList.data.kpi.totalCount >= 75, "Should seed 75+ large permits (>= 2,000㎡)");
  assert.ok(prmList.data.permits.every((p) => p.totalFloorArea >= 2000), "All permits must be >= 2,000㎡");
  assert.ok(prmList.data.permits.every((p) => p.lat > 33 && p.lng > 125), "All permits must have valid South Korea GPS coordinates");
  assert.ok(prmList.data.kpi.statusCounts.착공 >= 20, "Should include 착공 construction status count");

  // Filter by 공사진행상황 = 착공
  const startPermits = await callSales("/api/partner/sales/permits?constructionStatus=%EC%B0%A9%EA%B3%B5");
  assert.equal(startPermits.status, 200);
  assert.ok(startPermits.data.permits.length >= 20 && startPermits.data.permits.every((p) => p.constructionStatus === "착공"));

  // Create new >= 2,000㎡ permit site
  const newPrmRes = await callSales("/api/partner/sales/permits", {
    method: "POST",
    body: {
      projectName: "판교 제3테크노밸리 첨단연구소 신축",
      address: "경기 성남시 수정구 금토동 200",
      sido: "경기",
      sigungu: "성남시",
      lat: 37.4125,
      lng: 127.0985,
      buildingUse: "교육연구시설",
      structureType: "철골철근콘크리트구조",
      permitType: "신축",
      totalFloorArea: 18500,
      floorsText: "지하4층 / 12층",
      estimatedCost100m: 480,
      architectName: "(주)정림건축종합건축사사무소",
      builderName: "현대엔지니어링(주)",
      constructionStatus: "착공",
    },
  });
  assert.equal(newPrmRes.status, 201);
  const newPrmId = newPrmRes.data.permit.id;

  // Quick update 공사진행상황 -> 사용승인
  const updPrmRes = await callSales(`/api/partner/sales/permits/${encodeURIComponent(newPrmId)}`, {
    method: "PATCH",
    body: { constructionStatus: "사용승인" },
  });
  assert.equal(updPrmRes.status, 200);
  assert.equal(updPrmRes.data.permit.constructionStatus, "사용승인");
  assert.equal(updPrmRes.data.permit.progressRate, 100);

  // Delete test permit
  const delPrmRes = await callSales(`/api/partner/sales/permits/${encodeURIComponent(newPrmId)}`, { method: "DELETE" });
  assert.equal(delPrmRes.status, 200);

  // 7-c. Blacklist (거래불가조회) API & MOLIT Data Verification
  const blRes = await callSales("/api/partner/sales/blacklist");
  assert.equal(blRes.status, 200);
  assert.equal(blRes.data.kpi.totalCount, 34, "Should seed 34 blacklist entries (13 construction + 21 debt)");
  assert.equal(blRes.data.kpi.constructionChebulCount, 13, "Should have 13 상습체불건설사업자");
  assert.equal(blRes.data.kpi.debtDefaultCount, 21, "Should have 21 상습채무불이행자");
  assert.ok(blRes.data.blacklist.some((b) => b.targetName.includes("정의종합건설")), "Should include 정의종합건설(주)");
  assert.ok(blRes.data.blacklist.some((b) => b.targetName.includes("김진형")), "Should include 김진형");

  // Filter blacklist by type=상습체불건설사업자
  const blConstRes = await callSales("/api/partner/sales/blacklist?type=%EC%83%81%EC%8A%B5%EC%B2%B4%EB%B6%88%EA%B1%B4%EC%84%A4%EC%82%AC%EC%97%85%EC%9E%90");
  assert.equal(blConstRes.status, 200);
  assert.equal(blConstRes.data.blacklist.length, 13);

  // Search in blacklist by query
  const blSearchRes = await callSales("/api/partner/sales/blacklist?q=%EA%B1%B4%ED%99%94%ED%86%A0%EA%B1%B4");
  assert.equal(blSearchRes.status, 200);
  assert.ok(blSearchRes.data.blacklist.some((b) => b.targetName.includes("건화토건")));

  console.log("[PASS] 7. Step 8 (DAV Sales Portal /projects/kct/partner/sales, 2,000㎡+ Permits DB, 156 Flatglass, MOLIT Blacklist 34 & CRUD) verified");

  // 8. Step 9 (Academy Markup: 76 KAAB Universities, Faculty CRUD, Papers/Research/Awards/Judging & 264 Competition Judges)
  console.log("--> Testing Step 9: Academy Markup & Faculty CRUD...");
  
  // 8-a. Universities list (76 accredited universities)
  const univRes = await callSales("/api/partner/sales/academy/universities");
  assert.equal(univRes.status, 200);
  assert.equal(univRes.data.totalCount, 76, "Should return exactly 76 KAAB accredited universities");
  assert.equal(univRes.data.bArchCount, 70, "Should have 70 B.Arch programs");
  assert.equal(univRes.data.mArchCount, 6, "Should have 6 M.Arch programs");
  assert.ok(univRes.data.universities.some((u) => u.universityName.includes("명지대학교")), "Should include #1 명지대학교");
  assert.ok(univRes.data.universities.some((u) => u.universityName.includes("서울대학교")), "Should include #2 서울대학교");
  assert.ok(univRes.data.universities.some((u) => u.universityName.includes("영남대학교")), "Should include #76 영남대학교");

  // 8-b. Public competition judges list (264 judges)
  const judgesRes = await callSales("/api/partner/sales/academy/judges");
  assert.equal(judgesRes.status, 200);
  assert.equal(judgesRes.data.totalCount, 264, "Should have 264 competition judges");
  assert.ok(judgesRes.data.judges.some((j) => j.name.includes("한승훈") && j.affiliation.includes("전남대학교")), "Should include 한승훈 교수");
  assert.ok(judgesRes.data.judges.some((j) => j.name.includes("권지훈") && j.affiliation.includes("계명대학교")), "Should include 권지훈 교수");

  // 8-c. Professors query & filtering
  const profsRes = await callSales("/api/partner/sales/academy/professors?limit=100");
  assert.equal(profsRes.status, 200);
  assert.ok(profsRes.data.total >= 200, "Should have 200+ professors across 76 universities");
  
  // Search professor by paper/research topic
  const profSearchRes = await callSales("/api/partner/sales/academy/professors?q=%EB%8F%84%EC%8B%9C");
  assert.equal(profSearchRes.status, 200);
  assert.ok(profSearchRes.data.professors.length > 0, "Should find professors with 도시 related research/papers");

  // 8-d. Professor CRUD
  const newProfRes = await callSales("/api/partner/sales/academy/professors", {
    method: "POST",
    body: {
      univId: "UNIV-02",
      name: "테스트교수",
      title: "정교수",
      department: "건축학과 건축설계전공",
      email: "test.prof@snu.ac.kr",
      phone: "02-880-1234",
      labName: "첨단건축통합연구실",
      isJudge: true,
      judgeCount: 18,
      papers: [
        { title: "초고층 건축 외장 실링재 열화 거동 및 성능 평가", journal: "대한건축학회논문집", year: 2025, role: "교신저자" }
      ],
      research: [
        { topic: "도심형 초고층 건축물 복합 외피 시공 자동화 기술 개발", client: "국토교통부", period: "2024.03 ~ 2026.12" }
      ],
      awards: [
        { award_name: "한국건축문화대상 우수상", org: "국토교통부", year: 2024 }
      ],
      judging: [
        { competition_name: "행정중심복합도시 공공청사 국제설계공모", year: 2025, role: "심사위원", organizer: "행복청" }
      ]
    }
  });
  assert.equal(newProfRes.status, 201);
  const newProfId = newProfRes.data.professor.id;
  assert.equal(newProfRes.data.professor.name, "테스트교수");
  assert.equal(newProfRes.data.professor.papers.length, 1);
  assert.equal(newProfRes.data.professor.research.length, 1);
  assert.equal(newProfRes.data.professor.awards.length, 1);
  assert.equal(newProfRes.data.professor.judging.length, 1);

  // Update professor
  const updProfRes = await callSales(`/api/partner/sales/academy/professors/${encodeURIComponent(newProfId)}`, {
    method: "PUT",
    body: {
      title: "석좌교수",
      judgeCount: 22
    }
  });
  assert.equal(updProfRes.status, 200);
  assert.equal(updProfRes.data.professor.title, "석좌교수");
  assert.equal(updProfRes.data.professor.judgeCount, 22);

  // Delete professor
  const delProfRes = await callSales(`/api/partner/sales/academy/professors/${encodeURIComponent(newProfId)}`, {
    method: "DELETE"
  });
  assert.equal(delProfRes.status, 200);

  // 8-e. 58 Experts Pool API & CRUD verification
  const expRes = await callSales("/api/partner/sales/academy/experts");
  assert.equal(expRes.status, 200);
  assert.equal(expRes.data.totalCount, 58, "Should have 58 architectural/public experts");
  assert.equal(expRes.data.kpi.bySpecialty["건축계획"], 17, "건축계획 should be 17");
  assert.equal(expRes.data.kpi.bySpecialty["건축시공"], 17, "건축시공 should be 17");
  assert.equal(expRes.data.kpi.bySpecialty["건축설비"], 7, "건축설비 should be 7");
  assert.equal(expRes.data.kpi.bySpecialty["디자인"], 17, "디자인 should be 17");
  assert.equal(expRes.data.kpi.byJobGroup["공무원"], 7, "공무원 should be 7");
  assert.equal(expRes.data.kpi.byJobGroup["공공기관"], 17, "공공기관 should be 17");
  assert.equal(expRes.data.kpi.byJobGroup["교수"], 33, "교수 should be 33");
  assert.equal(expRes.data.kpi.byJobGroup["연구원"], 1, "연구원 should be 1");

  // Filter & search experts
  const expSearchRes = await callSales("/api/partner/sales/academy/experts?q=%ED%96%89%EC%A0%95%EC%95%88%EC%A0%84"); // 행정안전
  assert.equal(expSearchRes.status, 200);
  assert.ok(expSearchRes.data.experts.some((e) => e.name === "김창신" && e.affiliation === "행정안전부"));
  assert.ok(expSearchRes.data.experts.some((e) => e.name === "임상덕" && e.affiliation === "행정안전부"));

  const expDesignRes = await callSales("/api/partner/sales/academy/experts?specialty=%EB%94%94%EC%9E%90%EC%9D%B8");
  assert.equal(expDesignRes.status, 200);
  assert.equal(expDesignRes.data.totalCount, 17, "Filtered 디자인 experts should be 17");

  // Expert CRUD
  const newExpRes = await callSales("/api/partner/sales/academy/experts", {
    method: "POST",
    body: {
      specialty: "건축시공",
      jobGroup: "공공기관",
      name: "테스트전문가",
      affiliation: "한국토지주택공사",
      almaMater: "서울대학교"
    }
  });
  assert.equal(newExpRes.status, 201);
  const newExpId = newExpRes.data.expert.id;
  assert.equal(newExpRes.data.expert.name, "테스트전문가");

  const updExpRes = await callSales(`/api/partner/sales/academy/experts/${encodeURIComponent(newExpId)}`, {
    method: "PUT",
    body: {
      affiliation: "한국주택금융공사",
      almaMater: "연세대학교"
    }
  });
  assert.equal(updExpRes.status, 200);
  assert.equal(updExpRes.data.expert.affiliation, "한국주택금융공사");

  const delExpRes = await callSales(`/api/partner/sales/academy/experts/${encodeURIComponent(newExpId)}`, {
    method: "DELETE"
  });
  assert.equal(delExpRes.status, 200);

  // 8-f. Academy Portal HTML page verification
  const academyHtml = renderKctAcademyPortalPage();
  assert.ok(academyHtml.includes("아카데미마크업"), "Academy page HTML should include 아카데미마크업 title");
  assert.ok(academyHtml.includes("KAAB 76개교"), "Academy page HTML should include KAAB 76개교 badge");
  assert.ok(academyHtml.includes("전문가 풀 DB"), "Academy page HTML should include 전문가 풀 DB tab");
  assert.ok(!academyHtml.includes("주택폴리오"), "Academy page HTML must NOT contain 주택폴리오");

  // 8-g. Sales Portal Logout Verification
  const logoutRes = await callSales("/api/partner/sales/auth/logout", { method: "POST" });
  assert.equal(logoutRes.status, 200);
  assert.ok(logoutRes.cookie.includes("kp_sales_session="), "Logout should clear cookie");

  const postLogoutMe = await callSales("/api/partner/sales/auth/me", { cookie: logoutRes.cookie });
  assert.equal(postLogoutMe.status, 401, "After logout /auth/me should return 401");

  console.log("[PASS] 8. Step 9 (Academy Markup: 76 KAAB Universities, Faculty CRUD, Papers/Research/Awards/Judging, 58 Experts Pool & 264 Competition Judges) verified");
  console.log("=== ALL 9 STEPS PASSED 100% ===");
}

runTests().catch((err) => {
  console.error("TEST FAILED:", err);
  process.exit(1);
});
