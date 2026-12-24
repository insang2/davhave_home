-- KCT Partner System (B2B Ordering & Agency Management Portal) D1 Schema
-- All tables prefixed with kp_ to coexist cleanly in davhave-content D1 database.

CREATE TABLE IF NOT EXISTS kp_agencies (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  biz_no TEXT NOT NULL,
  ceo_name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  address TEXT,
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('PENDING', 'ACTIVE', 'SUSPENDED')),
  credit_limit INTEGER NOT NULL DEFAULT 50000000,
  payment_terms TEXT NOT NULL DEFAULT '월마감 익월말 현금/어음',
  sales_rep_id TEXT,
   sales_rep_name TEXT,
  branch_name TEXT NOT NULL DEFAULT '서울본사 영업부',
  last_order_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS kp_users (
  id TEXT PRIMARY KEY,
  agency_id TEXT REFERENCES kp_agencies(id) ON DELETE CASCADE,
  login_id TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  department TEXT,
  position TEXT,
  role TEXT NOT NULL CHECK (role IN ('SUPER_ADMIN', 'SALES_ADMIN', 'LOGISTICS_ADMIN', 'FINANCE_ADMIN', 'AGENCY_ADMIN', 'AGENCY_USER')),
  phone TEXT,
  email TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  failed_login_count INTEGER NOT NULL DEFAULT 0,
  locked_until TEXT,
  reauth_verified_until TEXT,
  preferences_json TEXT NOT NULL DEFAULT '{"theme":"light","fontSize":"normal","lang":"ko","favorites":[],"recentViews":[],"notifications":{"email":true,"alimtalk":true,"inApp":true}}',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS kp_addresses (
  id TEXT PRIMARY KEY,
  agency_id TEXT NOT NULL REFERENCES kp_agencies(id) ON DELETE CASCADE,
  alias TEXT NOT NULL,
  recipient_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  zip_code TEXT,
  address1 TEXT NOT NULL,
  address2 TEXT,
  default_memo TEXT,
  is_default INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS kp_categories (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  division TEXT NOT NULL DEFAULT 'Construction Sealants',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS kp_products (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES kp_categories(id),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  brand TEXT NOT NULL DEFAULT 'KCT',
  stock_type TEXT NOT NULL DEFAULT 'WAREHOUSE' CHECK (stock_type IN ('WAREHOUSE', 'FACTORY', 'MADE_TO_ORDER')),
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
);

CREATE TABLE IF NOT EXISTS kp_product_specs (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES kp_products(id) ON DELETE CASCADE,
  spec_name TEXT NOT NULL,
  color_name TEXT NOT NULL,
  color_hex TEXT DEFAULT '#E5E7EB',
  sku_code TEXT NOT NULL UNIQUE,
  stock_qty INTEGER NOT NULL DEFAULT 50,
  price_delta INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS kp_agency_prices (
  id TEXT PRIMARY KEY,
  agency_id TEXT NOT NULL REFERENCES kp_agencies(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES kp_products(id) ON DELETE CASCADE,
  contract_price INTEGER NOT NULL,
  valid_from TEXT NOT NULL DEFAULT '2026-01-01',
  valid_to TEXT NOT NULL DEFAULT '2026-12-31',
  updated_by TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (agency_id, product_id)
);

CREATE TABLE IF NOT EXISTS kp_carts (
  id TEXT PRIMARY KEY,
  agency_id TEXT NOT NULL REFERENCES kp_agencies(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES kp_users(id) ON DELETE CASCADE,
  cart_type TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (cart_type IN ('ACTIVE', 'SAVED', 'FAVORITE')),
  bundle_name TEXT NOT NULL DEFAULT '기본',
  product_id TEXT NOT NULL REFERENCES kp_products(id) ON DELETE CASCADE,
  spec_id TEXT,
  quantity INTEGER NOT NULL DEFAULT 1,
  memo TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS kp_orders (
  id TEXT PRIMARY KEY,
  order_no TEXT NOT NULL UNIQUE,
  agency_id TEXT NOT NULL REFERENCES kp_agencies(id),
  ordered_by TEXT NOT NULL REFERENCES kp_users(id),
  order_type TEXT NOT NULL DEFAULT '일반주문',
  branch_name TEXT NOT NULL DEFAULT '서울본사 영업부',
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'PREPARING', 'READY_TO_SHIP', 'SHIPPING', 'DELIVERED', 'CANCEL_REQUESTED', 'CANCELLED')),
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
);

CREATE TABLE IF NOT EXISTS kp_order_items (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES kp_orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES kp_products(id),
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
);

CREATE TABLE IF NOT EXISTS kp_order_history (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES kp_orders(id) ON DELETE CASCADE,
  from_status TEXT,
  to_status TEXT NOT NULL,
  changed_by TEXT NOT NULL,
  changed_by_name TEXT NOT NULL,
  note TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS kp_shipments (
  id TEXT PRIMARY KEY,
  shipment_no TEXT NOT NULL UNIQUE,
  order_id TEXT NOT NULL REFERENCES kp_orders(id) ON DELETE CASCADE,
  agency_id TEXT NOT NULL REFERENCES kp_agencies(id),
  order_item_id TEXT REFERENCES kp_order_items(id),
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
);

CREATE TABLE IF NOT EXISTS kp_payments (
  id TEXT PRIMARY KEY,
  agency_id TEXT NOT NULL REFERENCES kp_agencies(id) ON DELETE CASCADE,
  payment_date TEXT NOT NULL,
  year_month TEXT NOT NULL,
  payment_type TEXT NOT NULL CHECK (payment_type IN ('CASH', 'NOTE', 'CARD', 'OTHER')),
  amount INTEGER NOT NULL,
  note_no TEXT,
  maturity_date TEXT,
  bank_or_issuer TEXT,
  payable_place TEXT,
  card_approval_no TEXT,
  memo TEXT,
  recorded_by TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS kp_receivables (
  id TEXT PRIMARY KEY,
  agency_id TEXT NOT NULL REFERENCES kp_agencies(id) ON DELETE CASCADE,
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
);

CREATE TABLE IF NOT EXISTS kp_notices (
  id TEXT PRIMARY KEY,
  board_type TEXT NOT NULL DEFAULT 'NOTICE' CHECK (board_type IN ('NOTICE', 'TAX_CERT', 'NEWS', 'TECH')),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  is_pinned INTEGER NOT NULL DEFAULT 0,
  target_agency_id TEXT,
  author_name TEXT NOT NULL DEFAULT 'KCT 본사 관리팀',
  attachment_name TEXT,
  attachment_url TEXT,
  views INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS kp_requests (
  id TEXT PRIMARY KEY,
  agency_id TEXT NOT NULL REFERENCES kp_agencies(id) ON DELETE CASCADE,
  author_id TEXT NOT NULL REFERENCES kp_users(id),
  author_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'SYSTEM' CHECK (category IN ('ORDER', 'DELIVERY', 'PRICE', 'SYSTEM', 'OTHER')),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'IN_PROGRESS', 'ANSWERED', 'CLOSED')),
  answer_content TEXT,
  answered_by_name TEXT,
  answered_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS kp_files (
  id TEXT PRIMARY KEY,
  doc_type TEXT NOT NULL CHECK (doc_type IN ('TDS', 'MSDS', 'CERT', 'TEST_REPORT', 'TAX_CERT')),
  product_id TEXT REFERENCES kp_products(id) ON DELETE SET NULL,
  product_code TEXT,
  product_name TEXT,
  lot_no TEXT,
  test_date TEXT,
  test_result TEXT DEFAULT 'PASS (적합)',
  spec_summary TEXT,
  title TEXT NOT NULL,
  file_url TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS kp_notifications (
  id TEXT PRIMARY KEY,
  agency_id TEXT,
  target_role TEXT,
  notif_type TEXT NOT NULL CHECK (notif_type IN ('DELAY_RISK', 'SHIPPED', 'CANCELLED', 'NOTICE', 'PAYMENT_DUE', 'ADMIN_TODO', 'CREDIT_ALERT')),
  severity TEXT NOT NULL DEFAULT 'INFO' CHECK (severity IN ('INFO', 'WARN', 'DANGER', 'SUCCESS')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  link_tab TEXT,
  is_read INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS kp_audit_logs (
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
);

CREATE INDEX IF NOT EXISTS idx_kp_orders_agency_date ON kp_orders (agency_id, ordered_at DESC);
CREATE INDEX IF NOT EXISTS idx_kp_orders_status ON kp_orders (status);
CREATE INDEX IF NOT EXISTS idx_kp_shipments_agency_date ON kp_shipments (agency_id, shipped_date DESC);
CREATE INDEX IF NOT EXISTS idx_kp_carts_agency_user ON kp_carts (agency_id, user_id, cart_type);
CREATE INDEX IF NOT EXISTS idx_kp_receivables_agency_ym ON kp_receivables (agency_id, year_month DESC);
CREATE INDEX IF NOT EXISTS idx_kp_notifications_agency ON kp_notifications (agency_id, is_read, created_at DESC);
