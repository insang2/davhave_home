// Step 2: DAV Partner System Database Initialization & Reference-Matched Seed Data
import { hashPassword, ROLES } from "./auth.js";

const initializedDbs = new WeakMap();
let cfD1Ready = false;

export const SCHEMA_Statements = [
  `CREATE TABLE IF NOT EXISTS kp_agencies (
    id TEXT PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    biz_no TEXT NOT NULL,
    ceo_name TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    address TEXT,
    status TEXT NOT NULL DEFAULT 'ACTIVE',
    credit_limit INTEGER NOT NULL DEFAULT 50000000,
    payment_terms TEXT NOT NULL DEFAULT '월마감 익월말 현금/어음',
    sales_rep_id TEXT,
    sales_rep_name TEXT,
    branch_name TEXT NOT NULL DEFAULT '서울본사 영업부',
    last_order_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_users (
    id TEXT PRIMARY KEY,
    agency_id TEXT,
    login_id TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    department TEXT,
    position TEXT,
    role TEXT NOT NULL,
    phone TEXT,
    email TEXT,
    is_active INTEGER NOT NULL DEFAULT 1,
    failed_login_count INTEGER NOT NULL DEFAULT 0,
    locked_until TEXT,
    reauth_verified_until TEXT,
    preferences_json TEXT NOT NULL DEFAULT '{"theme":"light","fontSize":"normal","lang":"ko","favorites":["/portal/order/new","/portal/orders","/portal/docs/receivables"],"recentViews":["/portal/purchases","/portal/orders","/portal/order/new"],"notifications":{"email":true,"alimtalk":true,"inApp":true}}',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_addresses (
    id TEXT PRIMARY KEY,
    agency_id TEXT NOT NULL,
    alias TEXT NOT NULL,
    recipient_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    zip_code TEXT,
    address1 TEXT NOT NULL,
    address2 TEXT,
    default_memo TEXT,
    is_default INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_categories (
    id TEXT PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    division TEXT NOT NULL DEFAULT 'Construction Sealants',
    sort_order INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS kp_products (
    id TEXT PRIMARY KEY,
    category_id TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    brand TEXT NOT NULL DEFAULT 'DAV',
    stock_type TEXT NOT NULL DEFAULT 'WAREHOUSE',
    spec_summary TEXT NOT NULL,
    unit TEXT NOT NULL DEFAULT 'BOX',
    standard_price INTEGER NOT NULL,
    stock_qty INTEGER NOT NULL DEFAULT 100,
    safety_stock_qty INTEGER NOT NULL DEFAULT 30,
    sales_count INTEGER NOT NULL DEFAULT 0,
    popularity_score INTEGER NOT NULL DEFAULT 0,
    is_active INTEGER NOT NULL DEFAULT 1,
    description TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_product_specs (
    id TEXT PRIMARY KEY,
    product_id TEXT NOT NULL,
    spec_name TEXT NOT NULL,
    color_name TEXT NOT NULL,
    color_hex TEXT DEFAULT '#E5E7EB',
    sku_code TEXT NOT NULL UNIQUE,
    stock_qty INTEGER NOT NULL DEFAULT 50,
    price_delta INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS kp_agency_prices (
    id TEXT PRIMARY KEY,
    agency_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    contract_price INTEGER NOT NULL,
    valid_from TEXT NOT NULL DEFAULT '2026-01-01',
    valid_to TEXT NOT NULL DEFAULT '2026-12-31',
    updated_by TEXT,
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE (agency_id, product_id)
  )`,
  `CREATE TABLE IF NOT EXISTS kp_carts (
    id TEXT PRIMARY KEY,
    agency_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    cart_type TEXT NOT NULL DEFAULT 'ACTIVE',
    bundle_name TEXT NOT NULL DEFAULT '기본',
    product_id TEXT NOT NULL,
    spec_id TEXT,
    quantity INTEGER NOT NULL DEFAULT 1,
    memo TEXT,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_orders (
    id TEXT PRIMARY KEY,
    order_no TEXT NOT NULL UNIQUE,
    agency_id TEXT NOT NULL,
    ordered_by TEXT NOT NULL,
    order_type TEXT NOT NULL DEFAULT '일반주문',
    branch_name TEXT NOT NULL DEFAULT '서울본사 영업부',
    status TEXT NOT NULL DEFAULT 'PENDING',
    supply_amount INTEGER NOT NULL DEFAULT 0,
    vat_amount INTEGER NOT NULL DEFAULT 0,
    total_amount INTEGER NOT NULL DEFAULT 0,
    requested_delivery_date TEXT NOT NULL,
    recipient_name TEXT NOT NULL,
    recipient_phone TEXT NOT NULL,
    zip_code TEXT,
    shipping_address1 TEXT NOT NULL,
    shipping_address2 TEXT,
    delivery_memo TEXT,
    attachment_name TEXT,
    cancel_reason TEXT,
    credit_exceeded INTEGER NOT NULL DEFAULT 0,
    ordered_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_order_items (
    id TEXT PRIMARY KEY,
    order_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    spec_id TEXT,
    product_code TEXT NOT NULL,
    product_name TEXT NOT NULL,
    category_name TEXT NOT NULL DEFAULT '실란트',
    spec_name TEXT NOT NULL,
    unit TEXT NOT NULL DEFAULT 'BOX',
    ordered_qty INTEGER NOT NULL,
    shipped_qty INTEGER NOT NULL DEFAULT 0,
    unshipped_qty INTEGER NOT NULL DEFAULT 0,
    unit_price INTEGER NOT NULL,
    supply_amount INTEGER NOT NULL,
    vat_amount INTEGER NOT NULL,
    total_amount INTEGER NOT NULL,
    unshipped_reason TEXT,
    expected_ship_date TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS kp_order_history (
    id TEXT PRIMARY KEY,
    order_id TEXT NOT NULL,
    from_status TEXT,
    to_status TEXT NOT NULL,
    changed_by TEXT NOT NULL,
    changed_by_name TEXT NOT NULL,
    note TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_shipments (
    id TEXT PRIMARY KEY,
    shipment_no TEXT NOT NULL UNIQUE,
    order_id TEXT NOT NULL,
    agency_id TEXT NOT NULL,
    order_item_id TEXT,
    shipped_date TEXT NOT NULL,
    order_type TEXT NOT NULL DEFAULT '정상출고',
    branch_name TEXT NOT NULL DEFAULT '서울본사 물류센터',
    product_code TEXT NOT NULL,
    product_name TEXT NOT NULL,
    division_name TEXT NOT NULL DEFAULT 'Construction Sealants',
    category_name TEXT NOT NULL DEFAULT '실란트',
    spec_name TEXT NOT NULL,
    unit TEXT NOT NULL DEFAULT 'BOX',
    shipped_qty INTEGER NOT NULL,
    unit_price INTEGER NOT NULL,
    supply_amount INTEGER NOT NULL,
    vat_amount INTEGER NOT NULL,
    total_amount INTEGER NOT NULL,
    carrier_name TEXT,
    tracking_no TEXT,
    shipping_address1 TEXT,
    shipping_address2 TEXT,
    delivery_memo TEXT,
    lot_no TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_payments (
    id TEXT PRIMARY KEY,
    agency_id TEXT NOT NULL,
    payment_date TEXT NOT NULL,
    year_month TEXT NOT NULL,
    payment_type TEXT NOT NULL,
    amount INTEGER NOT NULL,
    note_no TEXT,
    maturity_date TEXT,
    bank_or_issuer TEXT,
    payable_place TEXT,
    card_approval_no TEXT,
    memo TEXT,
    recorded_by TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_receivables (
    id TEXT PRIMARY KEY,
    agency_id TEXT NOT NULL,
    year_month TEXT NOT NULL,
    accounting_unit TEXT NOT NULL DEFAULT '영업본부(A60)',
    division_name TEXT NOT NULL DEFAULT '실란트(B2)',
    cash_paid INTEGER NOT NULL DEFAULT 0,
    note_paid INTEGER NOT NULL DEFAULT 0,
    other_paid INTEGER NOT NULL DEFAULT 0,
    accounts_payable INTEGER NOT NULL DEFAULT 0,
    notes_payable INTEGER NOT NULL DEFAULT 0,
    accrued_payable INTEGER NOT NULL DEFAULT 0,
    unpaid_receivable INTEGER NOT NULL DEFAULT 0,
    advance_payment INTEGER NOT NULL DEFAULT 0,
    age_1_30 INTEGER NOT NULL DEFAULT 0,
    age_31_60 INTEGER NOT NULL DEFAULT 0,
    age_61_90 INTEGER NOT NULL DEFAULT 0,
    age_91_120 INTEGER NOT NULL DEFAULT 0,
    age_121_150 INTEGER NOT NULL DEFAULT 0,
    age_151_180 INTEGER NOT NULL DEFAULT 0,
    age_over_180 INTEGER NOT NULL DEFAULT 0,
    next_due_date TEXT,
    next_due_amount INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE (agency_id, year_month)
  )`,
  `CREATE TABLE IF NOT EXISTS kp_notices (
    id TEXT PRIMARY KEY,
    board_type TEXT NOT NULL DEFAULT 'NOTICE',
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    is_pinned INTEGER NOT NULL DEFAULT 0,
    target_agency_id TEXT,
    author_name TEXT NOT NULL DEFAULT 'DAV 본사 관리팀',
    attachment_name TEXT,
    attachment_url TEXT,
    views INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_requests (
    id TEXT PRIMARY KEY,
    agency_id TEXT NOT NULL,
    author_id TEXT NOT NULL,
    author_name TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'SYSTEM',
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'OPEN',
    answer_content TEXT,
    answered_by_name TEXT,
    answered_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_files (
    id TEXT PRIMARY KEY,
    doc_type TEXT NOT NULL,
    product_id TEXT,
    product_code TEXT,
    product_name TEXT,
    lot_no TEXT,
    test_date TEXT,
    test_result TEXT DEFAULT 'PASS (적합)',
    spec_summary TEXT,
    title TEXT NOT NULL,
    file_url TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_notifications (
    id TEXT PRIMARY KEY,
    agency_id TEXT,
    target_role TEXT,
    notif_type TEXT NOT NULL,
    severity TEXT NOT NULL DEFAULT 'INFO',
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    link_tab TEXT,
    is_read INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS kp_audit_logs (
    id TEXT PRIMARY KEY,
    actor_id TEXT,
    actor_name TEXT NOT NULL,
    actor_role TEXT NOT NULL,
    agency_id TEXT,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT,
    summary TEXT NOT NULL,
    detail_json TEXT,
    ip_address TEXT DEFAULT '127.0.0.1',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
];

async function runInsert(db, sql, params = []) {
  await db.prepare(sql).bind(...params).run();
}

export async function ensurePartnerSeed(db, forceReseed = false) {
  if (!db) return;
  const isCfD1 = typeof db.batch === "function";
  if (isCfD1 && !forceReseed) {
    // Production Cloudflare D1 is already migrated and seeded
    return;
  }
  if (initializedDbs.get(db) && !forceReseed) {
    return;
  }

  for (const stmt of SCHEMA_Statements) {
    await db.prepare(stmt).run();
  }

  if (forceReseed) {
    const tables = [
      "kp_audit_logs", "kp_notifications", "kp_files", "kp_requests", "kp_notices",
      "kp_receivables", "kp_payments", "kp_shipments", "kp_order_history", "kp_order_items",
      "kp_orders", "kp_carts", "kp_agency_prices", "kp_product_specs", "kp_products",
      "kp_categories", "kp_addresses", "kp_users", "kp_agencies"
    ];
    for (const tbl of tables) {
      await db.prepare(`DELETE FROM ${tbl}`).run();
    }
  } else {
    const existing = await db.prepare("SELECT COUNT(*) as cnt FROM kp_agencies").first();
    if (existing && Number(existing.cnt) > 0) {
      if (isCfD1) cfD1Ready = true;
      else initializedDbs.set(db, true);
      return;
    }
  }

  // Deterministic password hash for "1111"
  const defaultPwHash = await hashPassword("1111", "a1b2c3d4e5f60718293a4b5c6d7e8f90");

  // 1. Agencies (8 Nationwide Demo Agencies)
  const agencies = [
    ["AG-DOW", "DAV-AG-001", "데브란트", "214-86-39201", "공재이", "02-3480-5811", "jaeekong@kconstrade.com", "서울특별시 송파구 문정로 33 (태성빌딩) 1층", "ACTIVE", 50000000, "월마감 익월말 현금/어음", "USR-SALES", "박영업 과장", "서울남부영업소", "2026-10-25T14:20:00Z", "2024-03-10T09:00:00Z"],
    ["AG-SHINHWA", "DAV-AG-002", "신화건재 실리콘", "120-81-77412", "김신화", "02-581-4400", "shinhwa@partner.kr", "경기도 하남시 조정대로 45 미사센텀비즈 B동 204호", "ACTIVE", 80000000, "월마감 익월 15일 현금", "USR-SALES", "박영업 과장", "경기동부영업소", "2026-10-24T11:10:00Z", "2024-05-15T09:00:00Z"],
    ["AG-SEOCHO", "DAV-AG-003", "서초시공비엔", "220-88-11904", "이시공", "02-522-8900", "seocho@sigongbn.co.kr", "서울특별시 서초구 서초대로52길 18 1층", "ACTIVE", 30000000, "월마감 익월말 어음(60일)", "USR-SALES", "박영업 과장", "서울남부영업소", "2026-10-15T16:00:00Z", "2024-07-01T09:00:00Z"],
    ["AG-CHUNGGYE", "DAV-AG-004", "청계종합자재", "101-86-55210", "박청계", "02-2266-3100", "cgmat@naver.com", "서울특별시 중구 충무로 63 수표임시상가 A동 17호", "ACTIVE", 40000000, "출고 후 30일 현금", "USR-SALES", "박영업 과장", "서울중부영업소", "2026-08-29T10:00:00Z", "2024-08-12T09:00:00Z"],
    ["AG-YEONGNAM", "DAV-AG-005", "영남특수건재", "605-81-44290", "정영남", "051-312-7788", "yeongnam@ynseal.co.kr", "부산광역시 사상구 낙동대로 1320 (삼락동) 물류1동", "ACTIVE", 70000000, "월마감 익월말 현금", "USR-SALES", "박영업 과장", "영남권영업소", "2026-10-24T16:40:00Z", "2024-09-01T09:00:00Z"],
    ["AG-SONGDO", "DAV-AG-006", "송도글라스텍", "131-86-90811", "한송도", "032-851-3390", "songdo@glasstech.kr", "인천광역시 연수구 송도과학로 56 커튼월테크센터 1층", "ACTIVE", 60000000, "월마감 익월 20일 현금/어음", "USR-SALES", "박영업 과장", "경인서부영업소", "2026-10-23T15:10:00Z", "2025-01-15T09:00:00Z"],
    ["AG-JUNGBU", "DAV-AG-007", "중부케미칼실란트", "314-81-66201", "강중부", "042-624-8800", "jungbu@jbchem.kr", "대전광역시 대덕구 산업단지로 88 (읍내동)", "ACTIVE", 45000000, "월마감 익월말 현금", "USR-SALES", "박영업 과장", "충청중부영업소", "2026-09-12T11:00:00Z", "2025-02-20T09:00:00Z"],
    ["AG-PENDING", "DAV-AG-008", "호남특수실란트 (승인대기)", "408-81-99321", "최호남", "062-951-7700", "honam@sealant.kr", "광주광역시 광산구 하남산단6번로 112", "PENDING", 30000000, "신규심사중", "USR-SALES", "박영업 과장", "호남영업소", null, "2026-10-25T08:30:00Z"],
  ];
  for (const a of agencies) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_agencies (id, code, name, biz_no, ceo_name, phone, email, address, status, credit_limit, payment_terms, sales_rep_id, sales_rep_name, branch_name, last_order_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      a
    );
  }

  // 2. Users (Admin 4 roles + 7 Agency accounts)
  const users = [
    ["USR-ADMIN", null, "admin", defaultPwHash, "DavE 대표 (최고관리자)", "경영총괄", "대표이사", ROLES.SUPER_ADMIN, "010-2000-0001", "useapp.davhave@gmail.com", 1],
    ["USR-SALES", null, "sales", defaultPwHash, "박영업 과장", "B2B영업본부", "과장", ROLES.SALES_ADMIN, "010-2000-0002", "비공개", 1],
    ["USR-LOGI", null, "logistics", defaultPwHash, "최물류 팀장", "출고물류팀", "팀장", ROLES.LOGISTICS_ADMIN, "010-2000-0003", "logistics@kconstrade.com", 1],
    ["USR-FIN", null, "finance", defaultPwHash, "정회계 대리", "재무경리팀", "대리", ROLES.FINANCE_ADMIN, "010-2000-0004", "finance@kconstrade.com", 1],
    ["USR-DOW-1", "AG-DOW", "jaeekong", defaultPwHash, "데브란트 (공재이)", "구매발주팀", "대표/총괄", ROLES.AGENCY_ADMIN, "010-3480-5811", "jaeekong@kconstrade.com", 1],
    ["USR-DOW-2", "AG-DOW", "dav_staff", defaultPwHash, "데브란트 (김발주 대리)", "자재관리팀", "대리", ROLES.AGENCY_USER, "010-3480-5812", "order@davhave.com", 1],
    ["USR-SHINHWA", "AG-SHINHWA", "shinhwa", defaultPwHash, "신화건재 (김신화)", "영업구매부", "대표", ROLES.AGENCY_ADMIN, "010-5810-4400", "shinhwa@partner.kr", 1],
    ["USR-SEOCHO", "AG-SEOCHO", "seocho", defaultPwHash, "서초시공비엔 (이시공)", "공무구매팀", "소장", ROLES.AGENCY_ADMIN, "010-5220-8900", "seocho@sigongbn.co.kr", 1],
    ["USR-CHUNGGYE", "AG-CHUNGGYE", "chunggye", defaultPwHash, "청계종합자재 (박청계)", "자재영업부", "대표", ROLES.AGENCY_ADMIN, "010-2266-3100", "cgmat@naver.com", 1],
    ["USR-YEONGNAM", "AG-YEONGNAM", "yeongnam", defaultPwHash, "영남특수건재 (정영남)", "부산물류부", "대표", ROLES.AGENCY_ADMIN, "010-3120-7788", "yeongnam@ynseal.co.kr", 1],
    ["USR-SONGDO", "AG-SONGDO", "songdo", defaultPwHash, "송도글라스텍 (한송도)", "커튼월자재부", "대표", ROLES.AGENCY_ADMIN, "010-8510-3390", "songdo@glasstech.kr", 1],
  ];
  for (const u of users) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_users (id, agency_id, login_id, password_hash, name, department, position, role, phone, email, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      u
    );
  }

  // 3. Addresses
  const addresses = [
    ["ADDR-DOW-1", "AG-DOW", "송파 문정 본사창고 (데브란트)", "신화담당자", "02-3480-5811", "05805", "서울특별시 송파구 문정로 33 (태성빌딩)", "1층 데브란트 물류부", "파레트 하차 요망 (오전 도착 필수)", 1],
    ["ADDR-DOW-2", "AG-DOW", "서초 현장창고 (시공비엔)", "시공비엔", "010-5220-8900", "06634", "서울특별시 서초구 서초대로52길 18", "받는이 : 시공비엔", "현장 도착 30분 전 연락 요망", 0],
    ["ADDR-DOW-3", "AG-DOW", "충무로 대신화물 청계컨테이너", "대신화물청계", "02-2266-3100", "04554", "서울특별시 중구 충무로 63 수표임시상가(컨테이너상가)", "A동17호 대신화물청계3가바로앞 컨테이너", "화물 직송건 파손 주의", 0],
    ["ADDR-DOW-4", "AG-DOW", "판교 제2테크노밸리 커튼월현장", "최현장 소장", "010-7712-3301", "13449", "경기도 성남시 수정구 창업로 42", "G2블록 외장공사 자재하치장", "5톤 크레인 하차 (오전 8시 입고)", 0],
    ["ADDR-SH-1", "AG-SHINHWA", "하남 미사 물류창고", "김신화", "02-581-4400", "12918", "경기도 하남시 조정대로 45", "미사센텀비즈 B동 지하1층 하역장", "지게차 대기중", 1],
    ["ADDR-SC-1", "AG-SEOCHO", "서초 본사 하역장", "이시공", "02-522-8900", "06634", "서울특별시 서초구 서초대로52길 18", "1층 자재보관소", "당일 오후 4시 이전 입고", 1],
    ["ADDR-YN-1", "AG-YEONGNAM", "부산 사상 본사물류센터", "정영남", "051-312-7788", "46908", "부산광역시 사상구 낙동대로 1320", "1동 하역장", "오전 입고 요망", 1],
    ["ADDR-SD-1", "AG-SONGDO", "송도 커튼월 가공공장", "한송도", "032-851-3390", "21984", "인천광역시 연수구 송도과학로 56", "가공1공장 자재부", "지게차 상시 대기", 1],
  ];
  for (const addr of addresses) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_addresses (id, agency_id, alias, recipient_name, phone, zip_code, address1, address2, default_memo, is_default)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      addr
    );
  }

  // 4. Categories
  const categories = [
    ["CAT-ARCH", "ARCH", "건축외장/창호 실란트", "Construction Sealants", 1],
    ["CAT-STRUCT", "STRUCT", "구조용/복층유리 실란트", "Structural & IG Sealants", 2],
    ["CAT-ECO", "ECO", "친환경/내장 바이오 실란트", "Interior & Eco Sealants", 3],
    ["CAT-FIRE", "FIRE", "방화/전장/EV배터리 특수 실란트", "Firestop & EV Specialty", 4],
    ["CAT-SUB", "SUB", "프라이머/백업재/노튼테이프", "Primers & Tapes", 5],
  ];
  for (const c of categories) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_categories (id, code, name, division, sort_order) VALUES (?, ?, ?, ?, ?)`,
      c
    );
  }

  // 5. Products (15 Full DAvHAvE & DAV B2B Flagship Products)
  const products = [
    ["PRD-SL2000", "CAT-ARCH", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 커튼월 웨더실 실란트 (연회)", "DAvHAvE", "WAREHOUSE", "500ml 소시지 * 20EA/BOX", "BOX", 62000, 420, 50, 1680, 99, 1, "±50% 움직임 수용 능력의 고모듈러스 비오염성 커튼월·알루미늄 패널 외장 조인트용"],
    ["PRD-SL825", "CAT-ECO", "DAvHAvE-798-백", "데브 DAvHAvE 798 친환경 클린룸·내장 항균 실란트 (백색)", "DAvHAvE", "WAREHOUSE", "300ml 카트리지 * 24EA/BOX", "BOX", 54000, 380, 50, 1420, 96, 1, "KS F 4910 F-25LM 및 친환경 저취형 창호·클린룸·병원 내장 조인트 실란트"],
    ["PRD-QS119R", "CAT-STRUCT", "DAvHAvE-995-회", "데브 DAvHAvE 995 구조용·복층유리 고성능 실리콘 실란트 (회색)", "DAvHAvE", "FACTORY", "500ml 소시지 * 20EA/BOX", "BOX", 84000, 190, 40, 1190, 94, 1, "ASTM C1184 구조용 글레이징 및 고강도 복층유리 2차 봉착용"],
    ["PRD-DOW795", "CAT-STRUCT", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "DAvHAvE", "WAREHOUSE", "500ml 소시지 * 16EA/BOX", "BOX", 128000, 210, 40, 1750, 99, 1, "ASTM C1184 구조용 실리콘 글레이징(SSG) 글로벌 표준 스펙"],
    ["PRD-DOW791", "CAT-ARCH", "DAvHAvE-791-회", "데브 DAvHAvE 791 커튼월 웨더실 실리콘 실란트 (회색)", "DAvHAvE", "WAREHOUSE", "500ml 소시지 * 20EA/BOX", "BOX", 96000, 175, 40, 1220, 95, 1, "고층 빌딩 커튼월 조인트 전용 프리미엄 중성 웨더실"],
    ["PRD-DOW792", "CAT-ARCH", "DAvHAvE-792-백", "데브 DAvHAvE 792 렉산/폴리카보네이트 전용 무프라이머 실란트", "DAvHAvE", "WAREHOUSE", "300ml 카트리지 * 24EA/BOX", "BOX", 78000, 240, 30, 980, 92, 1, "폴리카보네이트(렉산) 응력 크랙 방지 알콕시 경화형 실란트"],
    ["PRD-DOW789", "CAT-ARCH", "DAvHAvE-789-백", "데브 DAvHAvE 789 외장 창호용 웨더실 실리콘 (백색)", "DAvHAvE", "WAREHOUSE", "300ml 카트리지 * 24EA/BOX", "BOX", 68000, 18, 40, 1180, 91, 1, "외장 창호 및 일반 건축 조인트 방수 실링 (현재 안전재고 미달 경보 품목)"],
    ["PRD-SL907", "CAT-ARCH", "DAvHAvE-896-백", "데브 DAvHAvE 896 프리미엄 창호·패널 조립용 중성 실란트 (백색)", "DAvHAvE", "WAREHOUSE", "300ml 카트리지 * 24EA/BOX", "BOX", 52000, 510, 60, 1590, 96, 1, "알루미늄·PVC 창호 프레임 및 유리 다목적 속경화 중성 실란트"],
    ["PRD-SL811", "CAT-FIRE", "DAvHAvE-700-적회", "데브 DAvHAvE 700 방화구획 2시간 내화 실리콘 실란트 (적회색)", "DAvHAvE", "FACTORY", "300ml 카트리지 * 24EA/BOX", "BOX", 89000, 12, 30, 620, 88, 1, "2시간 내화구조 인정 방화구획 관통부 및 커튼월 선형 조인트용 (안전재고 부족)"],
    ["PRD-SL999", "CAT-STRUCT", "DAvHAvE-983-조색", "데브 DAvHAvE 983 프로젝트 지정 색상 주문조색 구조용 실란트", "DAvHAvE", "MADE_TO_ORDER", "500ml 소시지 * 20EA/BOX (MOQ 20BOX)", "BOX", 92000, 0, 10, 340, 82, 1, "건축 외장 루버/메탈패널 시편 맞춤 조색 비상비 주문생산 품목"],
    ["PRD-DOW756", "CAT-ARCH", "DAvHAvE-756-SMS", "데브 DAvHAvE 756 SMS 천연석재·화강석 무오염 웨더실 실란트", "DAvHAvE", "WAREHOUSE", "500ml 소시지 * 20EA/BOX", "BOX", 112000, 145, 30, 740, 90, 1, "다공성 천연 대리석·화강석 외벽 줄눈 백화 및 오염 완벽 방지 실란트"],
    ["PRD-DOWTC", "CAT-FIRE", "DAvHAvE-TC-5026", "데브 DAvHAvE TC-5026 EV 배터리팩 UL94 V-0 방열 갭필러", "DAvHAvE", "FACTORY", "400ml 투액형 카트리지 * 12SET/BOX", "BOX", 240000, 65, 20, 510, 93, 1, "전기차 배터리 모듈 및 ESS 열관리용 고열전도 난연 실리콘"],
    ["PRD-DOW7091", "CAT-FIRE", "DAvHAvE-7091-흑", "데브 DAvHAvE 7091 자동차 전장·와이어링 하네스 실링 접착제", "DAvHAvE", "WAREHOUSE", "310ml 카트리지 * 20EA/BOX", "BOX", 138000, 120, 25, 680, 89, 1, "자동차 와이어링 하네스 그로밋 및 전장 제어기 방수·방진 실링"],
    ["PRD-NORTON", "CAT-SUB", "NORTON-V2100-6.4", "생고뱅 노튼 구조용 스페이서 테이프 V2100 (6.4T*12M)", "SAINT-GOBAIN", "WAREHOUSE", "6.4mm * 9.5mm * 15.2M (12Roll/BOX)", "BOX", 145000, 85, 20, 490, 86, 1, "DAvHAvE 구조용 글레이징 SSG 시스템 열경화성 고밀도 폴리우레탄 폼 테이프"],
    ["PRD-PRIMER", "CAT-SUB", "DAvHAvE-1200-OS", "데브 DAvHAvE 1200 OS 금속/석재 전용 구조용 실리콘 프라이머", "DAvHAvE", "FACTORY", "500ml 캔 * 6EA/BOX", "BOX", 132000, 9, 25, 610, 88, 1, "DAvHAvE 구조용 및 웨더실 시공 전 피착면 접착력 극대화 프라이머 (재고부족)"],
  ];
  for (const p of products) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_products (id, category_id, code, name, brand, stock_type, spec_summary, unit, standard_price, stock_qty, safety_stock_qty, sales_count, popularity_score, is_active, description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      p
    );
  }

  // 6. Product Specs (20 Specs)
  const specs = [
    ["SPC-SL2000-LGY", "PRD-SL2000", "500ml*20EA 소시지", "연회(Light Gray)", "#D1D5DB", "DAV791-500-LGY", 260, 0],
    ["SPC-SL2000-BLK", "PRD-SL2000", "500ml*20EA 소시지", "흑색(Black)", "#1F2937", "DAV791-500-BLK", 160, 0],
    ["SPC-SL825-WHT", "PRD-SL825", "300ml*24EA 카트리지", "백색(White)", "#FFFFFF", "DAV798-300-WHT", 240, 0],
    ["SPC-SL825-GRY", "PRD-SL825", "300ml*24EA 카트리지", "회색(Gray)", "#9CA3AF", "DAV798-300-GRY", 140, 0],
    ["SPC-QS119R-GRY", "PRD-QS119R", "500ml*20EA 소시지", "회색(Gray)", "#6B7280", "DAV995-500-GRY", 110, 0],
    ["SPC-QS119R-BLK", "PRD-QS119R", "500ml*20EA 소시지", "흑색(Black)", "#111827", "DAV995-500-BLK", 80, 0],
    ["SPC-DOW795-BLK", "PRD-DOW795", "500ml*16EA 소시지", "흑색(Black)", "#111827", "DAV795-500-BLK", 130, 0],
    ["SPC-DOW795-GRY", "PRD-DOW795", "500ml*16EA 소시지", "회색(Gray)", "#6B7280", "DAV795-500-GRY", 80, 0],
    ["SPC-DOW791-GRY", "PRD-DOW791", "500ml*20EA 소시지", "회색(Gray)", "#6B7280", "DAV791-500-GRY", 175, 0],
    ["SPC-DOW792-WHT", "PRD-DOW792", "300ml*24EA 카트리지", "백색(White)", "#FFFFFF", "DAV792-300-WHT", 150, 0],
    ["SPC-DOW792-CLR", "PRD-DOW792", "300ml*24EA 카트리지", "투명(Clear)", "#E0F2FE", "DAV792-300-CLR", 90, 0],
    ["SPC-DOW789-WHT", "PRD-DOW789", "300ml*24EA 카트리지", "백색(White)", "#FFFFFF", "DAV789-300-WHT", 18, 0],
    ["SPC-SL907-WHT", "PRD-SL907", "300ml*24EA 카트리지", "백색(White)", "#FFFFFF", "DAV896-300-WHT", 310, 0],
    ["SPC-SL907-BLK", "PRD-SL907", "300ml*24EA 카트리지", "흑색(Black)", "#111827", "DAV896-300-BLK", 200, 0],
    ["SPC-SL811-RGY", "PRD-SL811", "300ml*24EA 카트리지", "적회색(Red Gray)", "#B91C1C", "DAV700-300-RGY", 12, 0],
    ["SPC-SL999-CUSTOM", "PRD-SL999", "500ml*20EA 주문조색", "지정색(Custom)", "#4F46E5", "DAV983-500-CST", 0, 5000],
    ["SPC-DOW756-BRZ", "PRD-DOW756", "500ml*20EA 소시지", "석재브론즈(Bronze)", "#78350F", "DAV756-500-BRZ", 145, 0],
    ["SPC-DOWTC-BLU", "PRD-DOWTC", "400ml*12SET 투액형", "방열블루(Thermal Blue)", "#2563EB", "DAVTC-400-BLU", 65, 0],
    ["SPC-DOW7091-BLK", "PRD-DOW7091", "310ml*20EA 카트리지", "전장흑색(Black)", "#0F172A", "DAV7091-310-BLK", 120, 0],
    ["SPC-NORTON-64", "PRD-NORTON", "6.4T*9.5W*15.2M", "흑색(Black)", "#1F2937", "NORTON-64-95", 85, 0],
    ["SPC-PRIMER-500", "PRD-PRIMER", "500ml*6CAN", "투명(Clear)", "#FEF3C7", "DAV1200-500", 9, 0],
  ];
  for (const s of specs) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_product_specs (id, product_id, spec_name, color_name, color_hex, sku_code, stock_qty, price_delta)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      s
    );
  }

  // 7. Agency Contract Prices (Server-enforced per-agency pricing)
  const agencyPrices = [
    // AG-DOW (데브란트 VIP 계약단가)
    ["APR-DOW-1", "AG-DOW", "PRD-SL2000", 55000],
    ["APR-DOW-2", "AG-DOW", "PRD-SL825", 48000],
    ["APR-DOW-3", "AG-DOW", "PRD-QS119R", 76000],
    ["APR-DOW-4", "AG-DOW", "PRD-DOW795", 115000],
    ["APR-DOW-5", "AG-DOW", "PRD-DOW791", 88000],
    ["APR-DOW-6", "AG-DOW", "PRD-DOW792", 71000],
    ["APR-DOW-7", "AG-DOW", "PRD-DOW789", 61000],
    ["APR-DOW-8", "AG-DOW", "PRD-SL907", 46000],
    ["APR-DOW-9", "AG-DOW", "PRD-SL811", 81000],
    ["APR-DOW-10", "AG-DOW", "PRD-NORTON", 132000],
    ["APR-DOW-11", "AG-DOW", "PRD-PRIMER", 120000],
    ["APR-DOW-12", "AG-DOW", "PRD-DOW756", 99000],
    ["APR-DOW-13", "AG-DOW", "PRD-DOWTC", 215000],
    ["APR-DOW-14", "AG-DOW", "PRD-DOW7091", 124000],
    // AG-SHINHWA (신화건재 단가 - AG-DOW와 다른 계약단가)
    ["APR-SH-1", "AG-SHINHWA", "PRD-SL2000", 58000],
    ["APR-SH-2", "AG-SHINHWA", "PRD-SL825", 50000],
    ["APR-SH-3", "AG-SHINHWA", "PRD-QS119R", 79000],
    ["APR-SH-4", "AG-SHINHWA", "PRD-DOW795", 119000],
    ["APR-SH-5", "AG-SHINHWA", "PRD-DOW791", 91000],
    // AG-SEOCHO
    ["APR-SC-1", "AG-SEOCHO", "PRD-SL2000", 59000],
    ["APR-SC-2", "AG-SEOCHO", "PRD-SL825", 51000],
    // AG-YEONGNAM
    ["APR-YN-1", "AG-YEONGNAM", "PRD-SL2000", 56000],
    ["APR-YN-2", "AG-YEONGNAM", "PRD-DOW795", 116000],
    // AG-SONGDO
    ["APR-SD-1", "AG-SONGDO", "PRD-DOW795", 114000],
    ["APR-SD-2", "AG-SONGDO", "PRD-QS119R", 75000],
  ];
  for (const ap of agencyPrices) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_agency_prices (id, agency_id, product_id, contract_price, updated_by) VALUES (?, ?, ?, ?, 'USR-SALES')`,
      ap
    );
  }

  // 8. Carts & Favorites for AG-DOW
  const carts = [
    ["CRT-1", "AG-DOW", "USR-DOW-1", "ACTIVE", "기본", "PRD-SL2000", "SPC-SL2000-LGY", 20, "송파 창고 보충분"],
    ["CRT-2", "AG-DOW", "USR-DOW-1", "ACTIVE", "기본", "PRD-DOW795", "SPC-DOW795-BLK", 10, "커튼월 현장 긴급분"],
    ["CRT-3", "AG-DOW", "USR-DOW-1", "SAVED", "월초 정기발주 세트 (송파창고)", "PRD-SL2000", "SPC-SL2000-LGY", 50, "매월 1일 정기발주"],
    ["CRT-4", "AG-DOW", "USR-DOW-1", "SAVED", "월초 정기발주 세트 (송파창고)", "PRD-SL825", "SPC-SL825-WHT", 40, "매월 1일 정기발주"],
    ["CRT-5", "AG-DOW", "USR-DOW-1", "FAVORITE", "관심품목", "PRD-SL2000", "SPC-SL2000-LGY", 1, ""],
    ["CRT-6", "AG-DOW", "USR-DOW-1", "FAVORITE", "관심품목", "PRD-SL825", "SPC-SL825-WHT", 1, ""],
    ["CRT-7", "AG-DOW", "USR-DOW-1", "FAVORITE", "관심품목", "PRD-DOW795", "SPC-DOW795-BLK", 1, ""],
    ["CRT-8", "AG-DOW", "USR-DOW-1", "FAVORITE", "관심품목", "PRD-QS119R", "SPC-QS119R-GRY", 1, ""],
    ["CRT-9", "AG-DOW", "USR-DOW-1", "FAVORITE", "관심품목", "PRD-DOW756", "SPC-DOW756-BRZ", 1, ""],
    ["CRT-10", "AG-DOW", "USR-DOW-1", "SAVED", "판교 테크노밸리 외장 세트", "PRD-DOW756", "SPC-DOW756-BRZ", 30, "판교 G2블록 석재구간"],
  ];
  for (const c of carts) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_carts (id, agency_id, user_id, cart_type, bundle_name, product_id, spec_id, quantity, memo)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      c
    );
  }

  // 9. Orders (16 Rich Demo Orders across AG-DOW & Nationwide Agencies)
  const orders = [
    ["ORD-03553", "03553", "AG-DOW", "USR-DOW-1", "일반주문", "서울남부영업소", "SHIPPING", 2750000, 275000, 3025000, "2026-10-30", "신화담당자", "02-3480-5811", "05805", "서울특별시 송파구 문정로 33 (태성빌딩)", "1층 데브란트", "오전 하차 요망", null, null, 0, "2026-10-23T10:15:00Z"],
    ["ORD-03053", "03053", "AG-DOW", "USR-DOW-1", "일반주문", "서울남부영업소", "DELIVERED", 2400000, 240000, 2640000, "2026-10-21", "시공비엔", "010-5220-8900", "06634", "서울특별시 서초구 서초대로52길 18", "받는이 : 시공비엔", "현장 도착 전 연락", null, null, 0, "2026-10-20T14:20:00Z"],
    ["ORD-03004", "03004", "AG-DOW", "USR-DOW-1", "일반주문", "서울남부영업소", "CANCELLED", 1440000, 144000, 1584000, "2026-10-30", "시공비엔", "010-5220-8900", "06634", "서울특별시 서초구 서초대로52길 18", "받는이 : 시공비엔", "색상 변경으로 취소 후 재발주", null, "대리점 요청 취소(색상 변경)", 0, "2026-10-20T11:05:00Z"],
    ["ORD-02910", "02910", "AG-DOW", "USR-DOW-1", "일반주문", "서울남부영업소", "DELIVERED", 3300000, 330000, 3630000, "2026-10-30", "신화담당자", "02-3480-5811", "05805", "서울특별시 송파구 문정로 33 (태성빌딩)", "1층 데브란트", "파레트 단위 납품", null, null, 0, "2026-10-20T09:30:00Z"],
    ["ORD-02652", "02652", "AG-DOW", "USR-DOW-1", "일반주문", "서울남부영업소", "DELIVERED", 5342000, 534200, 5876200, "2026-10-19", "대신화물청계", "02-2266-3100", "04554", "서울특별시 중구 충무로 63 수표임시상가(컨테이너상가)", "A동17호 대신화물청계3가바로앞 컨테이너", "대신화물 직송", null, null, 0, "2026-10-19T08:45:00Z"],
    ["ORD-03610", "03610", "AG-DOW", "USR-DOW-1", "일반주문", "서울남부영업소", "PENDING", 2300000, 230000, 2530000, "2026-10-28", "신화담당자", "02-3480-5811", "05805", "서울특별시 송파구 문정로 33 (태성빌딩)", "1층 데브란트", "긴급 현장 투입분", null, null, 0, "2026-10-24T14:20:00Z"],
    ["ORD-03590", "03590", "AG-DOW", "USR-DOW-1", "특수조색", "서울남부영업소", "PREPARING", 2640000, 264000, 2904000, "2026-10-25", "시공비엔", "010-5220-8900", "06634", "서울특별시 서초구 서초대로52길 18", "받는이 : 시공비엔", "납기 준수 요망 (지연위험)", null, null, 0, "2026-10-22T15:10:00Z"],
    ["ORD-03580", "03580", "AG-DOW", "USR-DOW-1", "일반주문", "서울남부영업소", "READY_TO_SHIP", 3040000, 304000, 3344000, "2026-10-27", "신화담당자", "02-3480-5811", "05805", "서울특별시 송파구 문정로 33 (태성빌딩)", "1층 데브란트", "선출고 가능분 우선 발송", null, null, 0, "2026-10-21T16:40:00Z"],
    ["ORD-03618", "03618", "AG-DOW", "USR-DOW-2", "긴급직송", "서울남부영업소", "PENDING", 2970000, 297000, 3267000, "2026-10-29", "최현장 소장", "010-7712-3301", "13449", "경기도 성남시 수정구 창업로 42", "판교 G2블록 외장하치장", "석재 무오염 실란트 긴급발주", null, null, 0, "2026-10-25T11:30:00Z"],
    // Other Agencies (AG-SHINHWA, AG-SEOCHO, AG-YEONGNAM, AG-SONGDO, AG-JUNGBU)
    ["ORD-SH-901", "03601", "AG-SHINHWA", "USR-SHINHWA", "일반주문", "경기동부영업소", "DELIVERED", 5800000, 580000, 6380000, "2026-10-22", "김신화", "02-581-4400", "12918", "경기도 하남시 조정대로 45", "미사센텀비즈 B동 하역장", "지게차 하차", null, null, 0, "2026-10-18T11:00:00Z"],
    ["ORD-SH-902", "03622", "AG-SHINHWA", "USR-SHINHWA", "일반주문", "경기동부영업소", "PENDING", 3570000, 357000, 3927000, "2026-10-29", "김신화", "02-581-4400", "12918", "경기도 하남시 조정대로 45", "미사센텀비즈 B동 하역장", "오전 입고 요청", null, null, 0, "2026-10-25T09:10:00Z"],
    ["ORD-SC-801", "03577", "AG-SEOCHO", "USR-SEOCHO", "일반주문", "서울남부영업소", "CANCEL_REQUESTED", 2950000, 295000, 3245000, "2026-10-26", "이시공", "02-522-8900", "06634", "서울특별시 서초구 서초대로52길 18", "1층 자재보관소", "현장 설계 변경으로 취소 요청", null, "발주처 설계변경에 따른 물량 축소", 1, "2026-10-21T10:00:00Z"],
    ["ORD-YN-701", "03608", "AG-YEONGNAM", "USR-YEONGNAM", "일반주문", "영남권영업소", "DELIVERED", 6960000, 696000, 7656000, "2026-10-23", "정영남", "051-312-7788", "46908", "부산광역시 사상구 낙동대로 1320", "물류1동 하역장", "해운대 커튼월 현장 투입분", null, null, 0, "2026-10-19T14:00:00Z"],
    ["ORD-YN-702", "03625", "AG-YEONGNAM", "USR-YEONGNAM", "일반주문", "영남권영업소", "SHIPPING", 4480000, 448000, 4928000, "2026-10-27", "정영남", "051-312-7788", "46908", "부산광역시 사상구 낙동대로 1320", "물류1동 하역장", "5톤 화물 직송", null, null, 0, "2026-10-24T16:40:00Z"],
    ["ORD-SD-601", "03612", "AG-SONGDO", "USR-SONGDO", "일반주문", "경인서부영업소", "DELIVERED", 9120000, 912000, 10032000, "2026-10-22", "한송도", "032-851-3390", "21984", "인천광역시 연수구 송도과학로 56", "가공1공장 자재부", "송도 바이오클러스터 복층유리 라인", null, null, 0, "2026-10-17T10:20:00Z"],
    ["ORD-SD-602", "03628", "AG-SONGDO", "USR-SONGDO", "일반주문", "경인서부영업소", "READY_TO_SHIP", 4500000, 450000, 4950000, "2026-10-28", "한송도", "032-851-3390", "21984", "인천광역시 연수구 송도과학로 56", "가공1공장 자재부", "복층유리 2차 실링재 정기발주", null, null, 0, "2026-10-23T15:10:00Z"],
  ];
  for (const o of orders) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_orders (id, order_no, agency_id, ordered_by, order_type, branch_name, status, supply_amount, vat_amount, total_amount, requested_delivery_date, recipient_name, recipient_phone, zip_code, shipping_address1, shipping_address2, delivery_memo, attachment_name, cancel_reason, credit_exceeded, ordered_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      o
    );
  }

  // 10. Order Items (100% DAvHAvE Lineup)
  const orderItems = [
    ["OIT-03553-1", "ORD-03553", "PRD-SL2000", "SPC-SL2000-LGY", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 커튼월 웨더실 실란트 (연회)", "건축외장/창호 실란트", "500ml*20EA 소시지 / 연회", "BOX", 50, 50, 0, 55000, 2750000, 275000, 3025000, null, null],
    ["OIT-03053-1", "ORD-03053", "PRD-SL825", "SPC-SL825-WHT", "DAvHAvE-798-백", "데브 DAvHAvE 798 친환경 클린룸·내장 항균 실란트 (백색)", "친환경/내장 바이오 실란트", "300ml*24EA 카트리지 / 백색", "BOX", 50, 50, 0, 48000, 2400000, 240000, 2640000, null, null],
    ["OIT-03004-1", "ORD-03004", "PRD-SL825", "SPC-SL825-WHT", "DAvHAvE-798-백", "데브 DAvHAvE 798 친환경 클린룸·내장 항균 실란트 (백색)", "친환경/내장 바이오 실란트", "300ml*24EA 카트리지 / 백색", "BOX", 30, 0, 0, 48000, 1440000, 144000, 1584000, "주문취소", null],
    ["OIT-02910-1", "ORD-02910", "PRD-SL2000", "SPC-SL2000-LGY", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 커튼월 웨더실 실란트 (연회)", "건축외장/창호 실란트", "500ml*20EA 소시지 / 연회", "BOX", 60, 60, 0, 55000, 3300000, 330000, 3630000, null, null],
    ["OIT-02652-1", "ORD-02652", "PRD-QS119R", "SPC-QS119R-GRY", "DAvHAvE-995-회", "데브 DAvHAvE 995 구조용·복층유리 고성능 실리콘 실란트 (회색)", "구조용/복층유리 실란트", "500ml*20EA 소시지 / 회색", "BOX", 40, 40, 0, 76000, 3040000, 304000, 3344000, null, null],
    ["OIT-02652-2", "ORD-02652", "PRD-DOW795", "SPC-DOW795-BLK", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "구조용/복층유리 실란트", "500ml*16EA 소시지 / 흑색", "BOX", 20, 20, 0, 115100, 2302000, 230200, 2532200, null, null],
    ["OIT-03610-1", "ORD-03610", "PRD-DOW795", "SPC-DOW795-BLK", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "구조용/복층유리 실란트", "500ml*16EA 소시지 / 흑색", "BOX", 20, 0, 20, 115000, 2300000, 230000, 2530000, "본사 접수 확인 대기", "2026-10-27"],
    ["OIT-03590-1", "ORD-03590", "PRD-DOW791", "SPC-DOW791-GRY", "DAvHAvE-791-회", "데브 DAvHAvE 791 커튼월 웨더실 실리콘 실란트 (회색)", "건축외장/창호 실란트", "500ml*20EA 소시지 / 회색", "BOX", 30, 0, 30, 88000, 2640000, 264000, 2904000, "공장 상비품 로트 배정 지연 (긴급출고 조율중)", "2026-10-26"],
    ["OIT-03580-1", "ORD-03580", "PRD-QS119R", "SPC-QS119R-GRY", "DAvHAvE-995-회", "데브 DAvHAvE 995 구조용·복층유리 고성능 실리콘 실란트 (회색)", "구조용/복층유리 실란트", "500ml*20EA 소시지 / 회색", "BOX", 40, 25, 15, 76000, 3040000, 304000, 3344000, "1차 25BOX 출고대기, 잔량 15BOX 음성공장 생산대기", "2026-10-28"],
    ["OIT-03618-1", "ORD-03618", "PRD-DOW756", "SPC-DOW756-BRZ", "DAvHAvE-756-SMS", "데브 DAvHAvE 756 SMS 천연석재·화강석 무오염 웨더실 실란트", "건축외장/창호 실란트", "500ml*20EA 소시지 / 석재브론즈", "BOX", 30, 0, 30, 99000, 2970000, 297000, 3267000, "본사 접수 확인 대기", "2026-10-28"],
    ["OIT-SH-901", "ORD-SH-901", "PRD-SL2000", "SPC-SL2000-LGY", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 커튼월 웨더실 실란트 (연회)", "건축외장/창호 실란트", "500ml*20EA 소시지 / 연회", "BOX", 100, 100, 0, 58000, 5800000, 580000, 6380000, null, null],
    ["OIT-SH-902", "ORD-SH-902", "PRD-DOW795", "SPC-DOW795-BLK", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "구조용/복층유리 실란트", "500ml*16EA 소시지 / 흑색", "BOX", 30, 0, 30, 119000, 3570000, 357000, 3927000, "접수대기", "2026-10-29"],
    ["OIT-SC-801", "ORD-SC-801", "PRD-SL2000", "SPC-SL2000-LGY", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 커튼월 웨더실 실란트 (연회)", "건축외장/창호 실란트", "500ml*20EA 소시지 / 연회", "BOX", 50, 0, 50, 59000, 2950000, 295000, 3245000, "대리점 취소 요청 접수", null],
    ["OIT-YN-701", "ORD-YN-701", "PRD-DOW795", "SPC-DOW795-BLK", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "구조용/복층유리 실란트", "500ml*16EA 소시지 / 흑색", "BOX", 60, 60, 0, 116000, 6960000, 696000, 7656000, null, null],
    ["OIT-YN-702", "ORD-YN-702", "PRD-SL2000", "SPC-SL2000-LGY", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 커튼월 웨더실 실란트 (연회)", "건축외장/창호 실란트", "500ml*20EA 소시지 / 연회", "BOX", 80, 80, 0, 56000, 4480000, 448000, 4928000, null, null],
    ["OIT-SD-601", "ORD-SD-601", "PRD-DOW795", "SPC-DOW795-BLK", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "구조용/복층유리 실란트", "500ml*16EA 소시지 / 흑색", "BOX", 80, 80, 0, 114000, 9120000, 912000, 10032000, null, null],
    ["OIT-SD-602", "ORD-SD-602", "PRD-QS119R", "SPC-QS119R-GRY", "DAvHAvE-995-회", "데브 DAvHAvE 995 구조용·복층유리 고성능 실리콘 실란트 (회색)", "구조용/복층유리 실란트", "500ml*20EA 소시지 / 회색", "BOX", 60, 40, 20, 75000, 4500000, 450000, 4950000, "1차 40BOX 상차 대기, 잔량 20BOX 익일 배차", "2026-10-28"],
  ];
  for (const oi of orderItems) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_order_items (id, order_id, product_id, spec_id, product_code, product_name, category_name, spec_name, unit, ordered_qty, shipped_qty, unshipped_qty, unit_price, supply_amount, vat_amount, total_amount, unshipped_reason, expected_ship_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      oi
    );
  }

  // 11. Order Status History
  const histories = [
    ["HST-1", "ORD-03553", null, "PENDING", "USR-DOW-1", "데브란트 (공재이)", "신규 주문 접수", "2026-10-23T10:15:00Z"],
    ["HST-2", "ORD-03553", "PENDING", "PREPARING", "USR-SALES", "박영업 과장", "영업본부 주문 확인 및 재고 배정", "2026-10-23T11:00:00Z"],
    ["HST-3", "ORD-03553", "PREPARING", "SHIPPING", "USR-LOGI", "최물류 팀장", "서울본사 물류센터 출고 완료 (운송장: DS-20261024-8812)", "2026-10-24T09:30:00Z"],
    ["HST-4", "ORD-03053", null, "PENDING", "USR-DOW-1", "데브란트 (공재이)", "신규 주문 접수", "2026-10-20T14:20:00Z"],
    ["HST-5", "ORD-03053", "PENDING", "DELIVERED", "USR-LOGI", "최물류 팀장", "서초 현장 납품 완료", "2026-10-21T15:10:00Z"],
    ["HST-6", "ORD-03004", null, "PENDING", "USR-DOW-1", "데브란트 (공재이)", "신규 주문 접수", "2026-10-20T11:05:00Z"],
    ["HST-7", "ORD-03004", "PENDING", "CANCELLED", "USR-DOW-1", "데브란트 (공재이)", "접수대기 상태 대리점 직접 취소 (사유: 색상 변경)", "2026-10-20T11:30:00Z"],
    ["HST-8", "ORD-YN-701", null, "PENDING", "USR-YEONGNAM", "영남특수건재 (정영남)", "부산 해운대 현장분 발주 접수", "2026-10-19T14:00:00Z"],
    ["HST-9", "ORD-YN-701", "PENDING", "DELIVERED", "USR-LOGI", "최물류 팀장", "부산 사상 물류센터 직송 입고 완료", "2026-10-23T11:20:00Z"],
    ["HST-10", "ORD-SD-601", null, "PENDING", "USR-SONGDO", "송도글라스텍 (한송도)", "송도 커튼월 복층유리 라인 정기발주", "2026-10-17T10:20:00Z"],
    ["HST-11", "ORD-SD-601", "PENDING", "DELIVERED", "USR-LOGI", "최물류 팀장", "인천 송도 가공공장 하차 완료", "2026-10-22T14:15:00Z"],
  ];
  for (const h of histories) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_order_history (id, order_id, from_status, to_status, changed_by, changed_by_name, note, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      h
    );
  }

  // 12. Shipments / Confirmed Purchases
  const shipments = [
    ["SHP-202610-01", "SHP-261021-01", "ORD-03053", "AG-DOW", "OIT-03053-1", "2026-10-21", "정상출고", "서울남부영업소", "DAvHAvE-798-백", "데브 DAvHAvE 798 친환경 클린룸·내장 항균 실란트 (백색)", "Construction Sealants", "실란트", "300ml*24EA 카트리지", "BOX", 50, 48000, 2400000, 240000, 2640000, "한진택배/용차", "HJ-8821-0091", "서울특별시 서초구 서초대로52길 18", "받는이 : 시공비엔", "현장 도착 전 연락", "LOT-202610-SL825-01"],
    ["SHP-202610-02", "SHP-261020-02", "ORD-02910", "AG-DOW", "OIT-02910-1", "2026-10-20", "정상출고", "서울남부영업소", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 커튼월 웨더실 실란트 (연회)", "Construction Sealants", "실란트", "500ml*20EA 소시지", "BOX", 60, 55000, 3300000, 330000, 3630000, "대신화물", "DS-9901-3321", "서울특별시 송파구 문정로 33 (태성빌딩)", "1층 데브란트", "파레트 단위 납품", "LOT-202610-SL2000-08"],
    ["SHP-202610-03", "SHP-261019-01", "ORD-02652", "AG-DOW", "OIT-02652-1", "2026-10-19", "정상출고", "서울남부영업소", "DAvHAvE-995-회", "데브 DAvHAvE 995 구조용·복층유리 고성능 실리콘 실란트 (회색)", "Construction Sealants", "실란트", "500ml*20EA 소시지", "BOX", 40, 76000, 3040000, 304000, 3344000, "대신화물", "DS-7741-1102", "서울특별시 중구 충무로 63 수표임시상가(컨테이너상가)", "A동17호 대신화물청계3가바로앞 컨테이너", "대신화물 직송", "LOT-202610-QS119R-03"],
    ["SHP-202610-04", "SHP-261019-02", "ORD-02652", "AG-DOW", "OIT-02652-2", "2026-10-19", "정상출고", "서울남부영업소", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "Construction Sealants", "실란트", "500ml*16EA 소시지", "BOX", 20, 115100, 2302000, 230200, 2532200, "대신화물", "DS-7741-1103", "서울특별시 중구 충무로 63 수표임시상가(컨테이너상가)", "A동17호 대신화물청계3가바로앞 컨테이너", "대신화물 직송", "LOT-202610-DOW795-11"],
    // Prior months shipments for AG-DOW
    ["SHP-202609-01", "SHP-260918-01", "ORD-02910", "AG-DOW", null, "2026-09-18", "정상출고", "서울남부영업소", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 커튼월 웨더실 실란트 (연회)", "Construction Sealants", "건축외장/창호 실란트", "500ml*20EA 소시지", "BOX", 80, 55000, 4400000, 440000, 4840000, "대신화물", "DS-2609-01", "서울특별시 송파구 문정로 33", "1층 데브란트", "9월 정기분", "LOT-202609-DOW791-02"],
    ["SHP-202609-02", "SHP-260925-01", "ORD-02910", "AG-DOW", null, "2026-09-25", "정상출고", "서울남부영업소", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "Structural & IG Sealants", "구조용/복층유리 실란트", "500ml*16EA 소시지", "BOX", 30, 108209, 3246273, 324627, 3570900, "대신화물", "DS-2609-09", "서울특별시 송파구 문정로 33", "1층 데브란트", "9월 구조용 납품", "LOT-202609-DOW795-04"],
    ["SHP-202608-01", "SHP-260815-01", "ORD-02910", "AG-DOW", null, "2026-08-15", "정상출고", "서울남부영업소", "DAvHAvE-896-백", "데브 DAvHAvE 896 프리미엄 창호·패널 조립용 중성 실란트 (백색)", "Construction Sealants", "건축외장/창호 실란트", "300ml*24EA 카트리지", "BOX", 180, 46000, 8280000, 828000, 9108000, "한진택배", "HJ-2608-11", "서울특별시 송파구 문정로 33", "1층 데브란트", "8월 하계 물량", "LOT-202608-DOW896-05"],
    ["SHP-202607-01", "SHP-260720-01", "ORD-02910", "AG-DOW", null, "2026-07-20", "정상출고", "서울남부영업소", "DAvHAvE-791-회", "데브 DAvHAvE 791 커튼월 웨더실 실리콘 실란트 (회색)", "Construction Sealants", "건축외장/창호 실란트", "500ml*20EA 소시지", "BOX", 110, 88000, 9680000, 968000, 10648000, "대신화물", "DS-2607-03", "서울특별시 송파구 문정로 33", "1층 데브란트", "7월 커튼월 현장", "LOT-202607-DOW791-02"],
    ["SHP-202606-01", "SHP-260619-01", "ORD-02910", "AG-DOW", null, "2026-06-19", "정상출고", "서울남부영업소", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 커튼월 웨더실 실란트 (연회)", "Construction Sealants", "건축외장/창호 실란트", "500ml*20EA 소시지", "BOX", 190, 55000, 10450000, 1045000, 11495000, "대신화물", "DS-2606-08", "서울특별시 송파구 문정로 33", "1층 데브란트", "6월 상반기 마감분", "LOT-202606-DOW791-01"],
    ["SHP-202605-01", "SHP-260514-01", "ORD-02910", "AG-DOW", null, "2026-05-14", "정상출고", "서울남부영업소", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "Structural & IG Sealants", "구조용/복층유리 실란트", "500ml*16EA 소시지", "BOX", 85, 115000, 9775000, 977500, 10752500, "대신화물", "DS-2605-12", "서울특별시 송파구 문정로 33", "1층 데브란트", "5월 성수기 물량", "LOT-202605-DOW795-03"],
    // Nationwide agency shipments
    ["SHP-SH-2610", "SHP-261022-SH1", "ORD-SH-901", "AG-SHINHWA", "OIT-SH-901", "2026-10-22", "정상출고", "경기동부영업소", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 커튼월 웨더실 실란트 (연회)", "Construction Sealants", "건축외장/창호 실란트", "500ml*20EA 소시지", "BOX", 100, 58000, 5800000, 580000, 6380000, "경동화물", "KD-5510-991", "경기도 하남시 조정대로 45", "미사센텀비즈 B동", "지게차 하차", "LOT-202610-SL2000-08"],
    ["SHP-SC-2609", "SHP-260910-SC1", "ORD-SC-801", "AG-SEOCHO", null, "2026-09-10", "정상출고", "서울남부영업소", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "Structural & IG Sealants", "구조용/복층유리 실란트", "500ml*16EA 소시지", "BOX", 120, 118000, 14160000, 1416000, 15576000, "대신화물", "DS-2609-SC", "서울특별시 서초구 서초대로52길 18", "1층 자재보관소", "정기 납품", "LOT-202609-DOW795-09"],
    ["SHP-YN-2610", "SHP-261023-YN1", "ORD-YN-701", "AG-YEONGNAM", "OIT-YN-701", "2026-10-23", "정상출고", "영남권영업소", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "Structural & IG Sealants", "구조용/복층유리 실란트", "500ml*16EA 소시지", "BOX", 60, 116000, 6960000, 696000, 7656000, "천일화물", "CI-2610-771", "부산광역시 사상구 낙동대로 1320", "물류1동 하역장", "해운대 현장분", "LOT-202610-DOW795-11"],
    ["SHP-SD-2610", "SHP-261022-SD1", "ORD-SD-601", "AG-SONGDO", "OIT-SD-601", "2026-10-22", "정상출고", "경인서부영업소", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "Structural & IG Sealants", "구조용/복층유리 실란트", "500ml*16EA 소시지", "BOX", 80, 114000, 9120000, 912000, 10032000, "대신화물", "DS-2610-550", "인천광역시 연수구 송도과학로 56", "가공1공장 자재부", "송도 바이오클러스터", "LOT-202610-DOW795-11"],
  ];
  for (const sh of shipments) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_shipments (id, shipment_no, order_id, agency_id, order_item_id, shipped_date, order_type, branch_name, product_code, product_name, division_name, category_name, spec_name, unit, shipped_qty, unit_price, supply_amount, vat_amount, total_amount, carrier_name, tracking_no, shipping_address1, shipping_address2, delivery_memo, lot_no)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      sh
    );
  }

  // 13. Payments (Cash, Electronic Note, Card)
  const payments = [
    ["PAY-DOW-2609", "AG-DOW", "2026-09-30", "2026-09", "CASH", 8500000, null, null, "신한은행 기업금융", "서울송파", null, "9월분 외상매입금 일부 현금 입금", "USR-FIN"],
    ["PAY-DOW-2609-N", "AG-DOW", "2026-09-28", "2026-09", "NOTE", 5000000, "EL-20260928-00412", "2026-11-30", "우리은행(데브란트)", "서울본점", null, "전자어음 만기 11/30", "USR-FIN"],
    ["PAY-DOW-2610-C", "AG-DOW", "2026-10-15", "2026-10", "CARD", 2640000, null, null, "신한법인카드 (4518-****-****-8821)", "KCP전자결제", "APR-99201842", "DAvHAvE-798-백 법인카드 결제내역", "USR-FIN"],
    ["PAY-DOW-2610-C2", "AG-DOW", "2026-10-20", "2026-10", "CARD", 3630000, null, null, "기업법인카드 (9410-****-****-1109)", "KCP전자결제", "APR-99248105", "DAvHAvE-791-연회 60BOX 카드결제", "USR-FIN"],
    ["PAY-SH-2610", "AG-SHINHWA", "2026-10-15", "2026-10", "CASH", 12000000, null, null, "국민은행", "하남미사", null, "10월 중간정산 현금입금", "USR-FIN"],
    ["PAY-YN-2610", "AG-YEONGNAM", "2026-10-20", "2026-10", "CASH", 15000000, null, null, "부산은행", "사상공단", null, "10월 정기 현금결제", "USR-FIN"],
    ["PAY-SD-2610", "AG-SONGDO", "2026-10-18", "2026-10", "NOTE", 10000000, "EL-20261018-00981", "2026-12-20", "하나은행(송도글라스텍)", "인천송도", null, "전자어음 60일 결제", "USR-FIN"],
  ];
  for (const py of payments) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_payments (id, agency_id, payment_date, year_month, payment_type, amount, note_no, maturity_date, bank_or_issuer, payable_place, card_approval_no, memo, recorded_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      py
    );
  }

  // 14. Receivables & 7-Bucket Aging Analysis
  // Exact match for AG-DOW (데브란트):
  // accounts_payable = 20,527,100 KRW | age_1_30 = 12,146,200 | age_31_60 = 8,380,900
  const receivables = [
    ["RCV-DOW-2610", "AG-DOW", "2026-10", "영업본부(A60)", "실란트(B2)", 0, 0, 0, 20527100, 0, 0, 0, 0, 12146200, 8380900, 0, 0, 0, 0, 0, "2026-10-31", 8380900],
    ["RCV-DOW-2609", "AG-DOW", "2026-09", "영업본부(A60)", "실란트(B2)", 8500000, 5000000, 0, 16880900, 5000000, 0, 0, 0, 8410900, 8470000, 0, 0, 0, 0, 0, "2026-09-30", 8470000],
    ["RCV-DOW-2608", "AG-DOW", "2026-08", "영업본부(A60)", "실란트(B2)", 14200000, 0, 0, 14950000, 0, 0, 0, 0, 11200000, 3750000, 0, 0, 0, 0, 0, "2026-08-31", 3750000],
    ["RCV-SH-2610", "AG-SHINHWA", "2026-10", "영업본부(A60)", "실란트(B2)", 12000000, 0, 0, 18400000, 0, 0, 0, 1500000, 14200000, 4200000, 0, 0, 0, 0, 0, "2026-11-15", 4200000],
    // AG-SEOCHO: Credit limit 30M, total receivable 38.4M (Over-limit & Long-term overdue > 180 days!)
    ["RCV-SC-2610", "AG-SEOCHO", "2026-10", "영업본부(A60)", "실란트(B2)", 0, 0, 0, 32400000, 6000000, 0, 0, 0, 5200000, 6800000, 7400000, 5500000, 4500000, 3800000, 5200000, "2026-10-28", 19000000],
    ["RCV-CG-2610", "AG-CHUNGGYE", "2026-10", "영업본부(A60)", "실란트(B2)", 0, 0, 0, 4800000, 0, 0, 0, 0, 0, 2100000, 2700000, 0, 0, 0, 0, "2026-10-30", 4800000],
    ["RCV-YN-2610", "AG-YEONGNAM", "2026-10", "영업본부(A60)", "실란트(B2)", 15000000, 8000000, 0, 26400000, 8000000, 0, 0, 0, 19800000, 14600000, 0, 0, 0, 0, 0, "2026-11-10", 14600000],
    ["RCV-SD-2610", "AG-SONGDO", "2026-10", "영업본부(A60)", "실란트(B2)", 11000000, 0, 0, 21500000, 0, 0, 0, 2000000, 16500000, 5000000, 0, 0, 0, 0, 0, "2026-11-05", 5000000],
    ["RCV-JB-2610", "AG-JUNGBU", "2026-10", "영업본부(A60)", "실란트(B2)", 6500000, 0, 0, 11800000, 0, 0, 0, 0, 8200000, 3600000, 0, 0, 0, 0, 0, "2026-11-12", 3600000],
  ];
  for (const r of receivables) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_receivables (id, agency_id, year_month, accounting_unit, division_name, cash_paid, note_paid, other_paid, accounts_payable, notes_payable, accrued_payable, unpaid_receivable, advance_payment, age_1_30, age_31_60, age_61_90, age_91_120, age_121_150, age_151_180, age_over_180, next_due_date, next_due_amount)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      r
    );
  }

  // 15. Notices (DAvHAvE + DAV Partner Portal specific announcements)
  const notices = [
    ["NTC-1", "TAX_CERT", "[납세증명서] DAV DAvHAvE 2026년 10월 국세·지방세 완납증명서", "2026년 10월 정기 발행된 국세 및 지방세 납세증명서 원본 PDF를 첨부하오니 관공서 및 대기업 현장 기성 청구 시 활용하시기 바랍니다. (대표이사 DavE 직인 날인본)", 1, null, "DAV 재무경리팀", "KCT_202610_납세증명서_통합.pdf", "/projects/kct/technical", 184, "2026-10-01T09:00:00Z"],
    ["NTC-2", "NOTICE", "[물류안내] 2026년 동절기 DAvHAvE 실리콘 실란트 저온 보관 및 현장 시공 온도 유의사항", "동절기(11월~2월) 피착면 온도 5℃ 이하 시공 시 결로로 인한 접착 불량이 발생할 수 있습니다. 데브 DAvHAvE 795 / 791 / 995 시공 시 프라이머(DAvHAvE 1200 OS) 도포 및 예열 수칙을 준수해 주십시오.", 1, null, "DAV 기술연구소", "동절기_DAvHAvE_시공가이드.pdf", "/projects/kct/technical", 132, "2026-10-15T10:30:00Z"],
    ["NTC-3", "NOTICE", "[데브란트 전용] 2026년 4분기 구조용 실란트(DAvHAvE 795 / 995) 물량 우선배정 안내", "데브란트 대리점의 4분기 커튼월 현장 물량 증가에 따라 음성물류센터 내 DAvHAvE-795 흑색/회색 및 DAvHAvE-995 250BOX 안전재고를 전용 홀딩 배정하였습니다.", 0, "AG-DOW", "박영업 과장", null, null, 49, "2026-10-18T14:00:00Z"],
    ["NTC-4", "NEWS", "DAV DAvHAvE(대표 DavE), ASTM D638 / C1401 구조용 시편 제작 및 DIC 광학 분석 센터 오픈", "프로젝트 현장 감리단 제출용 DAvHAvE 구조용 실리콘 인장/접착 시편 제작 및 시험성적서 원스톱 지원 서비스를 시작합니다.", 0, null, "DAV 엔지니어링팀", null, "/projects/kct/specimens", 268, "2026-10-05T11:00:00Z"],
    ["NTC-5", "NOTICE", "[신제품 입고] DAvHAvE 993N 2액형 구조용 글레이징 실리콘 및 DAvHAvE 3363 복층유리 실란트 상시재고 운영", "초고층 커튼월 유닛 생산 공장을 위한 DAvHAvE 993N(2액형 드럼/페일)과 고강도 복층유리 2차 봉착제 DAvHAvE 3363의 음성물류센터 상시재고 공급을 개시합니다.", 0, null, "DAV 영업본부", "DAvHAvE_993N_3363_카탈로그.pdf", "/projects/kct/technical", 115, "2026-10-20T09:30:00Z"],
    ["NTC-6", "NEWS", "DAV 파트너 포털 리뉴얼 오픈 안내 — 대리점 실시간 채권연령 분석 및 원클릭 재주문 기능 강화", "전국 파트너 대리점의 발주 편의성과 실시간 출고·채권 조회를 지원하는 차세대 'DAV 파트너 포털'이 정식 오픈되었습니다.", 0, null, "DavE 대표", null, "/projects/kct/partner", 310, "2026-10-22T09:00:00Z"],
  ];
  for (const n of notices) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_notices (id, board_type, title, content, is_pinned, target_agency_id, author_name, attachment_name, attachment_url, views, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      n
    );
  }

  // 16. System Q&A / Requests
  const requests = [
    ["REQ-1", "AG-DOW", "USR-DOW-1", "데브란트 (공재이)", "DELIVERY", "주문번호 #03590 (DAvHAvE-791 회색 30BOX) 서초 현장 내일 오전 배차 확인 요청", "서초 시공비엔 현장에서 내일(10/26) 오전 10시 크레인 작업이 예정되어 있습니다. 공장 상비분 배차 일정 확인 부탁드립니다.", "ANSWERED", "확인 결과 내일 오전 07:30 음성물류센터에서 5톤 독차로 직송 출발하여 09:20경 서초 현장 도착 예정입니다. 기사님 연락처(010-8812-4491)를 문자로 발송드렸습니다.", "최물류 팀장", "2026-10-25T11:20:00Z", "2026-10-24T17:10:00Z"],
    ["REQ-2", "AG-DOW", "USR-DOW-1", "데브란트 (공재이)", "PRICE", "DAvHAvE 756 SMS 지정색(메탈릭 실버) 40BOX 조색 단가 및 리드타임 문의", "송파 지식산업센터 루버 조인트용 DAvHAvE 756 SMS 지정색 40BOX 발주 시 계약단가 적용 여부와 시험성적서 발급 일정 문의드립니다.", "OPEN", null, null, null, "2026-10-25T13:40:00Z"],
    ["REQ-3", "AG-SHINHWA", "USR-SHINHWA", "신화건재 (김신화)", "SYSTEM", "하남 미사 물류창고 신규 담당자 계정 추가 요청", "입출고 전담 직원 1명 추가 계정 발급 요청드립니다.", "OPEN", null, null, null, "2026-10-25T10:05:00Z"],
    ["REQ-4", "AG-YEONGNAM", "USR-YEONGNAM", "영남특수건재 (정영남)", "QUALITY", "부산 해운대 현장 제출용 DAvHAvE 795 흑색 LOT별 시험성적서 및 ASTM C1184 인증서 요청", "해운대 마린시티 커튼월 감리단 제출용 영문/국문 시험성적서 일괄 발급 요청드립니다.", "ANSWERED", "기술자료/시험성적서 메뉴에 LOT-202610-DOW795-11 성적서 원본이 업로드되었으며, 영문 ASTM 성적서는 이메일로 추가 송부드렸습니다.", "박영업 과장", "2026-10-24T16:40:00Z", "2026-10-24T11:20:00Z"],
    ["REQ-5", "AG-SONGDO", "USR-SONGDO", "송도글라스텍 (한송도)", "DELIVERY", "주문 #03628 (DAvHAvE 3363 복층유리 2차 실란트) 송도 공장 지게차 하차 시간 지정", "송도 제2공장 오전 교대 시간(08:30~09:00) 이후 입차 부탁드립니다.", "ANSWERED", "대신화물 배차팀에 09:30 도착 지정 전달 완료하였습니다.", "최물류 팀장", "2026-10-23T15:10:00Z", "2026-10-23T10:00:00Z"],
  ];
  for (const rq of requests) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_requests (id, agency_id, author_id, author_name, category, title, content, status, answer_content, answered_by_name, answered_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      rq
    );
  }

  // 17. Technical Documents (TDS, MSDS) & Lot-based Test Reports (100% DAvHAvE / SAINT-GOBAIN)
  const files = [
    ["FIL-1", "TDS", "PRD-SL2000", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 웨더실링 중성 실란트", null, "2026-01-15", "KS F 4910 F-25HM / ASTM C920 적합", "인장강도 1.4MPa / 신장률 480% / 움직임 ±50% / Shore A 28", "DAvHAvE 791 웨더실링 실란트 기술자료서 (TDS)", "/projects/kct/sealants/weatherproofing-sealant"],
    ["FIL-2", "MSDS", "PRD-SL2000", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 웨더실링 중성 실란트", null, "2026-02-01", "GHS 안전보건자료 최신판", "알콕시 경화형 중성 웨더실링 실리콘", "DAvHAvE 791 물질안전보건자료 (MSDS)", "/projects/kct/technical"],
    ["FIL-3", "TDS", "PRD-DOW795", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트", null, "2026-01-10", "ASTM C1184 / C920 Class 50", "인장접착강도 0.95MPa / 움직임 ±50% / Shore A 35", "DAvHAvE 795 구조용 실란트 기술자료서 (TDS)", "/projects/kct/sealants/structural-glazing-sealant"],
    ["FIL-4", "MSDS", "PRD-DOW795", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트", null, "2026-01-10", "GHS 안전보건자료 최신판", "중성 경화형 구조용 실리콘", "DAvHAvE 795 물질안전보건자료 (MSDS)", "/projects/kct/technical"],
    ["FIL-5", "TEST_REPORT", "PRD-SL2000", "DAvHAvE-791-연회", "데브 DAvHAvE 791 건축외장 웨더실링 실란트 (연회)", "LOT-202610-SL2000-08", "2026-10-18", "PASS (전 항목 품질규격 적합)", "점도: 정상 | 지촉건조시간: 22분 | 경도(Shore A): 27 | 최대인장응력: 1.42 MPa | 신장률: 495%", "시험성적서 [LOT-202610-DAV791-08] 데브 DAvHAvE 791-연회", "/projects/kct/technical"],
    ["FIL-6", "TEST_REPORT", "PRD-SL825", "DAvHAvE-798-백", "데브 DAvHAvE 798 친환경 항곰팡이 클린룸/내장 실란트 (백색)", "LOT-202610-SL825-01", "2026-10-19", "PASS (KS F 4910 / 항곰팡이 적합)", "비중: 1.38 | 지촉건조: 18분 | 경도(Shore A): 24 | 탄성복원율: 88% | TVOC 방출량: 기준치 이하", "시험성적서 [LOT-202610-DAV798-01] 데브 DAvHAvE 798-백", "/projects/kct/technical"],
    ["FIL-7", "TEST_REPORT", "PRD-QS119R", "DAvHAvE-995-회", "데브 DAvHAvE 995 고강도 구조용/복층유리 실리콘 실란트 (회색)", "LOT-202610-QS119R-03", "2026-10-17", "PASS (ASTM C1184 / 복층유리 적합)", "비중: 1.41 | 지촉건조: 25분 | 경도(Shore A): 38 | 인장접착강도(23℃): 1.15 MPa", "시험성적서 [LOT-202610-DAV995-03] 데브 DAvHAvE 995-회", "/projects/kct/technical"],
    ["FIL-8", "TEST_REPORT", "PRD-DOW795", "DAvHAvE-795-흑", "데브 DAvHAvE 795 구조용 글레이징 실리콘 실란트 (흑색)", "LOT-202610-DAV795-11", "2026-10-16", "PASS (ASTM C1184 적합)", "불점착시간: 120분 | 경도(Shore A): 36 | 인장강도(ASTM D412): 1.18 MPa | 신율: 520%", "시험성적서 [LOT-202610-DAV795-11] 데브 DAvHAvE 795-흑", "/projects/kct/technical"],
    ["FIL-9", "TDS", "PRD-SL999", "DAvHAvE-756-회", "데브 DAvHAvE 756 SMS 석재/메탈 비오염성 웨더실링 실란트", null, "2026-03-01", "ASTM C1248 무오염성 인증", "화강석/복합패널 무오염 | 움직임 ±50% | Shore A 25", "DAvHAvE 756 SMS 비오염성 실란트 기술자료서 (TDS)", "/projects/kct/sealants/weatherproofing-sealant"],
    ["FIL-10", "TDS", "PRD-DOW993N", "DAvHAvE-993N-흑", "데브 DAvHAvE 993N 2액형 구조용 글레이징 실리콘", null, "2026-03-10", "ETAG 002 / ASTM C1184 인증", "초고층 유닛 커튼월 고속경화 2액형 구조용 실란트", "DAvHAvE 993N 2액형 구조용 실란트 기술자료서 (TDS)", "/projects/kct/technical"],
    ["FIL-11", "TEST_REPORT", "PRD-DOW3363", "DAvHAvE-3363-흑", "데브 DAvHAvE 3363 고강도 복층유리 2차 봉착 실란트", "LOT-202610-DAV3363-04", "2026-10-20", "PASS (EN 1279-4 적합)", "혼합비 10:1 | 스냅타임: 35분 | 인장강도: 1.35 MPa | 아르곤 가스 투과율 기준 적합", "시험성적서 [LOT-202610-DAV3363-04] 데브 DAvHAvE 3363-흑", "/projects/kct/technical"],
  ];
  for (const f of files) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_files (id, doc_type, product_id, product_code, product_name, lot_no, test_date, test_result, spec_summary, title, file_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      f
    );
  }

  // 18. Active Notifications (Agency & Admin)
  const notifications = [
    ["NTF-1", "AG-DOW", null, "DELAY_RISK", "WARN", "[납기지연 주의] 주문 #03590 (DAvHAvE-791-회 30BOX)", "공장 상비품 로트 배정으로 납품요청일(10/25) 대비 1일 지연 가능성(10/26 오전 독차 배차 확정)", "orders", 0, "2026-10-25T08:00:00Z"],
    ["NTF-2", "AG-DOW", null, "SHIPPED", "SUCCESS", "[출고완료/배송중] 주문 #03553 (DAvHAvE-791-연회 50BOX)", "서울남부영업소 출고 완료 (대신화물 DS-20261024-8812). 송파 문정창고로 배송 중입니다.", "orders", 0, "2026-10-24T09:35:00Z"],
    ["NTF-3", "AG-DOW", null, "PAYMENT_DUE", "INFO", "[결제예정 도래] 10월말 정기 결제일(10/31) D-6 안내", "31~60일 도래 채무 잔액 8,380,900원의 정산 예정일이 2026-10-31입니다.", "receivables", 0, "2026-10-25T09:00:00Z"],
    ["NTF-4", "AG-DOW", null, "NOTICE", "INFO", "[신규공지] 2026년 10월 국세·지방세 납세증명서 발급 등록", "발급/공지 메뉴에서 10월분 납세증명서 PDF(대표 DavE 날인본)를 즉시 다운로드할 수 있습니다.", "support", 1, "2026-10-01T09:05:00Z"],
    ["NTF-5", "AG-YEONGNAM", null, "SHIPPED", "SUCCESS", "[출고완료/배송중] 주문 #03625 (DAvHAvE-795-흑 80BOX)", "부산 해운대 커튼월 현장행 천일화물 독차(CI-20261025-3310) 출고 완료되었습니다.", "orders", 0, "2026-10-25T07:50:00Z"],
    ["NTF-ADM-1", null, "ADMIN", "ADMIN_TODO", "DANGER", "[미확인 주문 경보] 접수 후 18시간 경과 미처리 주문 4건", "#03610, #03641 (데브란트), #03622 (신화건재), #03630 (영남특수건재) 주문이 접수대기 상태입니다.", "admin-orders", 0, "2026-10-25T09:15:00Z"],
    ["NTF-ADM-2", null, "ADMIN", "CREDIT_ALERT", "DANGER", "[여신한도 초과/연체] 서초시공비엔 한도 128% 초과 및 취소요청 접수", "서초시공비엔 채권잔액 38,400,000원(한도 30,000,000원 초과) 및 주문 #03577 취소 요청이 대기 중입니다.", "admin-receivables", 0, "2026-10-25T08:40:00Z"],
    ["NTF-ADM-3", null, "ADMIN", "PARTNER_APPLY", "INFO", "[신규 가맹 신청] 호남특수실란트(광주 광산구) 대리점 승인 대기", "대표자 박호남(409-81-66201) 신규 거래처 등록 심사가 대기 중입니다.", "admin-agencies", 0, "2026-10-24T11:35:00Z"],
  ];
  for (const nt of notifications) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_notifications (id, agency_id, target_role, notif_type, severity, title, message, link_tab, is_read, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      nt
    );
  }

  // 19. Initial Audit Logs
  const audits = [
    ["AUD-1", "USR-SALES", "박영업 과장", ROLES.SALES_ADMIN, "AG-DOW", "PRICE_CONTRACT_SET", "kp_agency_prices", "APR-DOW-1", "데브란트 DAvHAvE-791-연회 계약단가 55,000원 설정 (표준가 62,000원)", '{"standardPrice":62000,"contractPrice":55000}', "211.45.12.10", "2026-10-01T10:00:00Z"],
    ["AUD-2", "USR-LOGI", "최물류 팀장", ROLES.LOGISTICS_ADMIN, "AG-DOW", "ORDER_STATUS_CHANGE", "kp_orders", "ORD-03553", "주문 #03553 상태 변경 (PREPARING -> SHIPPING) 및 운송장 등록", '{"from":"PREPARING","to":"SHIPPING","trackingNo":"DS-20261024-8812"}', "211.45.12.14", "2026-10-24T09:30:00Z"],
    ["AUD-3", "USR-FIN", "정회계 대리", ROLES.FINANCE_ADMIN, "AG-DOW", "PAYMENT_RECORDED", "kp_payments", "PAY-DOW-2610-C", "데브란트 법인카드 입금 2,640,000원 등록", '{"amount":2640000,"type":"CARD"}', "211.45.12.19", "2026-10-15T16:10:00Z"],
    ["AUD-4", "USR-ADMIN", "DavE 대표 (최고관리자)", ROLES.SUPER_ADMIN, "AG-YEONGNAM", "AGENCY_APPROVED", "kp_agencies", "AG-YEONGNAM", "영남특수건재 부산·경남권 파트너 대리점 여신한도 1억원 승인", '{"creditLimit":100000000}', "211.45.12.01", "2026-10-10T09:00:00Z"],
  ];
  for (const au of audits) {
    await runInsert(
      db,
      `INSERT OR IGNORE INTO kp_audit_logs (id, actor_id, actor_name, actor_role, agency_id, action, entity_type, entity_id, summary, detail_json, ip_address, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      au
    );
  }
  if (isCfD1) cfD1Ready = true;
  else initializedDbs.set(db, true);
}
