import { KCT_SALES_MASTER_COMPANIES } from "./sales-seed-data.js";
import { KCT_FLATGLASS_MEMBER_COMPANIES } from "./sales-flatglass-seed.js";
import { KCT_SALES_PERMITS_2000 } from "./sales-permits-seed.js";
import { KCT_MOLIT_BLACKLIST_CONSTRUCTION, KCT_MOLIT_BLACKLIST_DEBT } from "./sales-blacklist-seed.js";
import { KCT_KAAB_UNIVERSITIES, KCT_ACADEMY_PROFESSORS, KCT_PUBLIC_CONTEST_JUDGES, KCT_ACADEMY_EXPERTS } from "./sales-academy-seed.js";
import { signPartnerToken, verifyPartnerToken } from "./auth.js";
import { handleBusinessLookupApi } from "./business-lookup.js";

const ALL_SEED_COMPANIES = [...KCT_SALES_MASTER_COMPANIES, ...KCT_FLATGLASS_MEMBER_COMPANIES];

const DEFAULT_COMPANY_AVATAR =
  "data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"64\" viewBox=\"0 0 64 64\"><rect width=\"64\" height=\"64\" rx=\"12\" fill=\"%230F2942\"/><text x=\"50%\" y=\"54%\" dominant-baseline=\"middle\" text-anchor=\"middle\" fill=\"%2338BDF8\" font-family=\"sans-serif\" font-weight=\"800\" font-size=\"22\">DAV</text></svg>";

let salesD1Ready = false;
const salesInitDbs = new WeakMap();

const SALES_DDL = [
  `CREATE TABLE IF NOT EXISTS kp_sales_companies (
    id TEXT PRIMARY KEY,
    folio_id TEXT,
    company_type TEXT NOT NULL DEFAULT '설계',
    company_name TEXT NOT NULL,
    ceo_name TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    email TEXT DEFAULT '',
    website TEXT DEFAULT '',
    region TEXT DEFAULT '',
    address TEXT DEFAULT '',
    specialties TEXT DEFAULT '',
    employee_count INTEGER DEFAULT 0,
    employee_text TEXT DEFAULT '',
    career_years INTEGER DEFAULT 0,
    career_text TEXT DEFAULT '',
    project_count INTEGER DEFAULT 0,
    revenue_100m REAL DEFAULT 0,
    revenue_text TEXT DEFAULT '',
    building_types TEXT DEFAULT '',
    recent_project TEXT DEFAULT '',
    main_structure TEXT DEFAULT '철근콘크리트구조',
    main_permit_type TEXT DEFAULT '신축',
    ranking_badge TEXT DEFAULT '',
    description TEXT DEFAULT '',
    logo_url TEXT DEFAULT '',
    source_url TEXT DEFAULT '',
    sales_stage TEXT NOT NULL DEFAULT 'LEAD',
    priority TEXT NOT NULL DEFAULT 'NORMAL',
    assigned_rep TEXT DEFAULT '박영업 과장',
    target_products TEXT DEFAULT 'DAvHavE 795, DAvHavE 791',
    expected_amount INTEGER DEFAULT 30000000,
    sales_memo TEXT DEFAULT '',
    last_contact_date TEXT DEFAULT '2026-10-25',
    next_action_date TEXT DEFAULT '2026-11-05',
    lat REAL DEFAULT 37.5172,
    lng REAL DEFAULT 127.0473,
    construction_status TEXT DEFAULT '착공',
    construction_phase TEXT DEFAULT '착공 · 골조공사 진행중',
    progress_rate INTEGER DEFAULT 55,
    active_floor_area INTEGER DEFAULT 3500,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_kp_sales_type ON kp_sales_companies(company_type)`,
  `CREATE INDEX IF NOT EXISTS idx_kp_sales_stage ON kp_sales_companies(sales_stage)`,
  `CREATE INDEX IF NOT EXISTS idx_kp_sales_region ON kp_sales_companies(region)`,
  `CREATE TABLE IF NOT EXISTS kp_sales_logs (
    id TEXT PRIMARY KEY,
    company_id TEXT NOT NULL,
    action_type TEXT NOT NULL DEFAULT 'NOTE',
    summary TEXT NOT NULL,
    actor_name TEXT NOT NULL DEFAULT '박영업 과장',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_kp_sales_logs_cmp ON kp_sales_logs(company_id)`,
  `CREATE TABLE IF NOT EXISTS kp_sales_settings (
    id TEXT PRIMARY KEY,
    opened_at TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    access_mode TEXT NOT NULL DEFAULT 'WINDOW_2W',
    setup_passcode TEXT NOT NULL DEFAULT '1111',
    updated_by TEXT DEFAULT 'DavE 대표',
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS kp_sales_permits (
    id TEXT PRIMARY KEY,
    permit_code TEXT DEFAULT '',
    project_name TEXT NOT NULL,
    address TEXT DEFAULT '',
    sido TEXT DEFAULT '경기',
    sigungu TEXT DEFAULT '',
    lat REAL DEFAULT 37.5172,
    lng REAL DEFAULT 127.0473,
    building_use TEXT DEFAULT '업무시설',
    structure_type TEXT DEFAULT '철근콘크리트구조',
    permit_type TEXT DEFAULT '신축',
    total_floor_area INTEGER DEFAULT 2000,
    total_floor_area_text TEXT DEFAULT '2,000㎡',
    floors_text TEXT DEFAULT '지상 4층',
    estimated_cost_100m REAL DEFAULT 40,
    estimated_cost_text TEXT DEFAULT '40억',
    official_land_price_text TEXT DEFAULT '-',
    estimated_land_value_text TEXT DEFAULT '-',
    architect_name TEXT DEFAULT '',
    builder_name TEXT DEFAULT '',
    supervisor_name TEXT DEFAULT '',
    developer_type TEXT DEFAULT '일반법인',
    construction_status TEXT NOT NULL DEFAULT '착공',
    construction_phase TEXT DEFAULT '착공 · 골조공사 진행중',
    progress_rate INTEGER DEFAULT 55,
    permit_date TEXT DEFAULT '2025.06.01',
    start_date TEXT DEFAULT '2026.03.15',
    approval_date TEXT DEFAULT '-',
    sales_stage TEXT NOT NULL DEFAULT 'SPEC_IN',
    assigned_rep TEXT DEFAULT '박영업 과장',
    target_products TEXT DEFAULT 'DAvHavE 795, DAvHavE 791',
    expected_amount INTEGER DEFAULT 35000000,
    sales_memo TEXT DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_kp_permits_sido ON kp_sales_permits(sido)`,
  `CREATE INDEX IF NOT EXISTS idx_kp_permits_status ON kp_sales_permits(construction_status)`,
  `CREATE INDEX IF NOT EXISTS idx_kp_permits_area ON kp_sales_permits(total_floor_area)`,
  `CREATE TABLE IF NOT EXISTS kp_sales_blacklist (
    id TEXT PRIMARY KEY,
    list_type TEXT NOT NULL,
    category TEXT NOT NULL,
    target_name TEXT NOT NULL,
    ceo_name TEXT DEFAULT '',
    ceo_age TEXT DEFAULT '',
    address TEXT DEFAULT '',
    ceo_address TEXT DEFAULT '',
    punishment_history TEXT DEFAULT '',
    arrears_amount_text TEXT DEFAULT '',
    arrears_amount_won INTEGER DEFAULT 0,
    publish_period TEXT DEFAULT '',
    due_date TEXT DEFAULT '',
    default_days TEXT DEFAULT '',
    subrogation_date TEXT DEFAULT '',
    execution_count TEXT DEFAULT '',
    base_date TEXT DEFAULT '',
    source_url TEXT NOT NULL,
    source_title TEXT NOT NULL,
    risk_level TEXT NOT NULL DEFAULT 'DANGER',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_kp_bl_name ON kp_sales_blacklist(target_name)`,
  `CREATE INDEX IF NOT EXISTS idx_kp_bl_type ON kp_sales_blacklist(list_type)`,
  `CREATE TABLE IF NOT EXISTS kp_sales_universities (
    id TEXT PRIMARY KEY,
    seq INTEGER NOT NULL,
    university_name TEXT NOT NULL,
    program_name TEXT NOT NULL,
    degree_name TEXT NOT NULL,
    initial_accred_date TEXT DEFAULT '',
    next_accred_year TEXT DEFAULT '',
    website_url TEXT DEFAULT '',
    region TEXT DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_kp_univ_seq ON kp_sales_universities(seq)`,
  `CREATE TABLE IF NOT EXISTS kp_sales_professors (
    id TEXT PRIMARY KEY,
    univ_id TEXT NOT NULL,
    univ_name TEXT NOT NULL,
    name TEXT NOT NULL,
    title TEXT NOT NULL DEFAULT '교수',
    department TEXT DEFAULT '건축학과',
    email TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    lab_name TEXT DEFAULT '',
    papers_json TEXT DEFAULT '[]',
    research_json TEXT DEFAULT '[]',
    awards_json TEXT DEFAULT '[]',
    judging_json TEXT DEFAULT '[]',
    is_judge INTEGER DEFAULT 0,
    judge_count INTEGER DEFAULT 0,
    photo_url TEXT DEFAULT '',
    judge_source_id INTEGER DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_kp_prof_univ ON kp_sales_professors(univ_id)`,
  `CREATE INDEX IF NOT EXISTS idx_kp_prof_name ON kp_sales_professors(name)`,
  `CREATE TABLE IF NOT EXISTS kp_sales_judges (
    id TEXT PRIMARY KEY,
    source_id INTEGER DEFAULT 0,
    name TEXT NOT NULL,
    affiliation TEXT NOT NULL,
    judge_count INTEGER DEFAULT 0,
    description TEXT DEFAULT '',
    photo_url TEXT DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_kp_judge_name ON kp_sales_judges(name)`,
  `CREATE TABLE IF NOT EXISTS kp_sales_academy_experts (
    id TEXT PRIMARY KEY,
    seq INTEGER NOT NULL,
    specialty TEXT NOT NULL,
    job_group TEXT NOT NULL,
    name TEXT NOT NULL,
    affiliation TEXT NOT NULL,
    alma_mater TEXT DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_kp_exp_spec ON kp_sales_academy_experts(specialty)`,
  `CREATE INDEX IF NOT EXISTS idx_kp_exp_job ON kp_sales_academy_experts(job_group)`,
  `CREATE INDEX IF NOT EXISTS idx_kp_exp_name ON kp_sales_academy_experts(name)`
];

const COMPANY_ALTER_COLUMNS = [
  "ALTER TABLE kp_sales_companies ADD COLUMN lat REAL DEFAULT 37.5172",
  "ALTER TABLE kp_sales_companies ADD COLUMN lng REAL DEFAULT 127.0473",
  "ALTER TABLE kp_sales_companies ADD COLUMN construction_status TEXT DEFAULT '착공'",
  "ALTER TABLE kp_sales_companies ADD COLUMN construction_phase TEXT DEFAULT '착공 · 골조공사 진행중'",
  "ALTER TABLE kp_sales_companies ADD COLUMN progress_rate INTEGER DEFAULT 55",
  "ALTER TABLE kp_sales_companies ADD COLUMN active_floor_area INTEGER DEFAULT 3500"
];

export async function ensureSalesPortalSeed(db, forceReseed = false) {
  if (!db) return;
  const isCfD1 = typeof db.batch === "function";
  if (!forceReseed) {
    if (isCfD1 && salesD1Ready) return;
    if (!isCfD1 && salesInitDbs.get(db)) return;
  }

  if (isCfD1) {
    try {
      const checkCmp = await db.prepare("SELECT 1 FROM kp_sales_companies LIMIT 1").first().catch(() => null);
      const checkUniv = await db.prepare("SELECT 1 FROM kp_sales_universities LIMIT 1").first().catch(() => null);
      const checkExp = await db.prepare("SELECT 1 FROM kp_sales_academy_experts LIMIT 1").first().catch(() => null);
      if (checkCmp && checkUniv && checkExp && !forceReseed) {
        salesD1Ready = true;
        return;
      }
    } catch {
      // Tables not ready yet
    }
    await db.batch(SALES_DDL.map((sql) => db.prepare(sql)));
    for (const alt of COMPANY_ALTER_COLUMNS) {
      await db.prepare(alt).run().catch(() => {});
    }
    await db.prepare(
      `INSERT OR IGNORE INTO kp_sales_settings (id, opened_at, expires_at, access_mode, setup_passcode, updated_by, updated_at)
       VALUES ('DEFAULT', '2026-10-29T00:00:00+09:00', '2026-11-12T23:59:59+09:00', 'WINDOW_2W', '1111', 'DavE 대표', '2026-10-29T13:36:00+09:00')`
    ).run().catch(() => {});
  } else {
    for (const sql of SALES_DDL) {
      await db.prepare(sql).run();
    }
    for (const alt of COMPANY_ALTER_COLUMNS) {
      await db.prepare(alt).run().catch(() => {});
    }
    await db.prepare(
      `INSERT OR IGNORE INTO kp_sales_settings (id, opened_at, expires_at, access_mode, setup_passcode, updated_by, updated_at)
       VALUES ('DEFAULT', '2026-10-29T00:00:00+09:00', '2026-11-12T23:59:59+09:00', 'WINDOW_2W', '1111', 'DavE 대표', '2026-10-29T13:36:00+09:00')`
    ).run().catch(() => {});
    const existingCmp = await db.prepare("SELECT COUNT(*) as cnt FROM kp_sales_companies").first().catch(() => null);
    const existingPrm = await db.prepare("SELECT COUNT(*) as cnt FROM kp_sales_permits").first().catch(() => null);
    const existingBl = await db.prepare("SELECT COUNT(*) as cnt FROM kp_sales_blacklist").first().catch(() => null);
    const existingUniv = await db.prepare("SELECT COUNT(*) as cnt FROM kp_sales_universities").first().catch(() => null);
    const existingExp = await db.prepare("SELECT COUNT(*) as cnt FROM kp_sales_academy_experts").first().catch(() => null);
    if (existingCmp && Number(existingCmp.cnt) >= 240 && existingPrm && Number(existingPrm.cnt) >= 50 && existingBl && Number(existingBl.cnt) >= 30 && existingUniv && Number(existingUniv.cnt) >= 70 && existingExp && Number(existingExp.cnt) >= 50 && !forceReseed) {
      salesInitDbs.set(db, true);
      return;
    }
  }

  if (forceReseed) {
    await db.prepare("DELETE FROM kp_sales_logs").run().catch(() => {});
    await db.prepare("DELETE FROM kp_sales_companies").run().catch(() => {});
    await db.prepare("DELETE FROM kp_sales_permits").run().catch(() => {});
    await db.prepare("DELETE FROM kp_sales_blacklist").run().catch(() => {});
    await db.prepare("DELETE FROM kp_sales_universities").run().catch(() => {});
    await db.prepare("DELETE FROM kp_sales_professors").run().catch(() => {});
    await db.prepare("DELETE FROM kp_sales_judges").run().catch(() => {});
    await db.prepare("DELETE FROM kp_sales_academy_experts").run().catch(() => {});
  }

  const insertCmpSql = `INSERT OR REPLACE INTO kp_sales_companies (
    id, folio_id, company_type, company_name, ceo_name, phone, email, website,
    region, address, specialties, employee_count, employee_text, career_years, career_text,
    project_count, revenue_100m, revenue_text, building_types, recent_project,
    main_structure, main_permit_type, ranking_badge, description, logo_url, source_url,
    sales_stage, priority, assigned_rep, target_products, expected_amount, sales_memo,
    last_contact_date, next_action_date, lat, lng, construction_status, construction_phase,
    progress_rate, active_floor_area, created_at, updated_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const nowIso = "2026-10-29T09:00:00Z";
  const cmpStmts = ALL_SEED_COMPANIES.map((c) =>
    db.prepare(insertCmpSql).bind(
      c.id,
      c.folioId,
      c.companyType,
      c.companyName,
      c.ceoName,
      c.phone,
      c.email,
      c.website,
      c.region,
      c.address,
      c.specialties,
      c.employeeCount,
      c.employeeText,
      c.careerYears,
      c.careerText,
      c.projectCount,
      c.revenue100m,
      c.revenueText,
      c.buildingTypes,
      c.recentProject,
      c.mainStructure,
      c.mainPermitType,
      c.rankingBadge,
      c.description,
      c.logoUrl,
      c.sourceUrl,
      c.salesStage,
      c.priority,
      c.assignedRep,
      c.targetProducts,
      c.expectedAmount,
      c.salesMemo,
      c.lastContactDate,
      c.nextActionDate,
      c.lat || 37.5172,
      c.lng || 127.0473,
      c.constructionStatus || "착공",
      c.constructionPhase || "착공 · 골조공사 진행중",
      c.progressRate || 55,
      c.activeFloorArea || 3500,
      nowIso,
      nowIso
    )
  );

  const insertPrmSql = `INSERT OR REPLACE INTO kp_sales_permits (
    id, permit_code, project_name, address, sido, sigungu, lat, lng,
    building_use, structure_type, permit_type, total_floor_area, total_floor_area_text,
    floors_text, estimated_cost_100m, estimated_cost_text, official_land_price_text,
    estimated_land_value_text, architect_name, builder_name, supervisor_name, developer_type,
    construction_status, construction_phase, progress_rate, permit_date, start_date, approval_date,
    sales_stage, assigned_rep, target_products, expected_amount, sales_memo, created_at, updated_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const prmStmts = KCT_SALES_PERMITS_2000.map((p) =>
    db.prepare(insertPrmSql).bind(
      p.id,
      p.permitCode,
      p.projectName,
      p.address,
      p.sido,
      p.sigungu,
      p.lat,
      p.lng,
      p.buildingUse,
      p.structureType,
      p.permitType,
      p.totalFloorArea,
      p.totalFloorAreaText,
      p.floorsText,
      p.estimatedCost100m,
      p.estimatedCostText,
      p.officialLandPriceText,
      p.estimatedLandValueText,
      p.architectName,
      p.builderName,
      p.supervisorName,
      p.developerType,
      p.constructionStatus,
      p.constructionPhase,
      p.progressRate,
      p.permitDate,
      p.startDate,
      p.approvalDate,
      p.salesStage,
      p.assignedRep,
      p.targetProducts,
      p.expectedAmount,
      p.salesMemo,
      nowIso,
      nowIso
    )
  );

  const insertBlSql = `INSERT OR REPLACE INTO kp_sales_blacklist (
    id, list_type, category, target_name, ceo_name, ceo_age, address, ceo_address,
    punishment_history, arrears_amount_text, arrears_amount_won, publish_period,
    due_date, default_days, subrogation_date, execution_count, base_date,
    source_url, source_title, risk_level, created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const blStmts = [
    ...KCT_MOLIT_BLACKLIST_CONSTRUCTION.map((item, idx) => {
      const id = `BL-CONST-${item.year}-${idx + 1}`;
      const arrearsThousand = Number(String(item.arrearsThousandWon || "0").replace(/,/g, "")) || 0;
      const arrearsWon = arrearsThousand * 1000;
      return db.prepare(insertBlSql).bind(
        id,
        "상습체불건설사업자",
        "건설대금체불",
        item.companyName,
        item.ceoName || "-",
        item.ceoAge || "-",
        item.companyAddress || "-",
        item.ceoAddress || "-",
        item.punishmentHistory || "-",
        `${item.arrearsThousandWon}천원 (${(arrearsWon / 100000000).toFixed(2)}억원)`,
        arrearsWon,
        item.publishPeriod || "-",
        "-",
        "-",
        "-",
        "-",
        `${item.year}년 명단공표`,
        "https://www.molit.go.kr/USR/WPGE0201/m_36452/DTL.jsp",
        "국토교통부 상습체불건설사업자 명단공표 (건설산업기본법 제86조의4)",
        "DANGER",
        nowIso
      );
    }),
    ...KCT_MOLIT_BLACKLIST_DEBT.map((item, idx) => {
      const id = `BL-DEBT-${idx + 1}`;
      const arrearsWon = Number(String(item.subrogationDebtWon || item.depositArrearsWon || "0").replace(/,/g, "")) || 0;
      return db.prepare(insertBlSql).bind(
        id,
        "상습채무불이행자",
        "임차보증금·구상채무불이행",
        item.targetName,
        item.targetName,
        item.age || "-",
        item.address || "-",
        "-",
        `HUG 보증채무이행일: ${item.subrogationDate || "-"}, 강제집행/보전처분: ${item.executionCount || "1"}회`,
        `구상채무 ${item.subrogationDebtWon}원 / 반환채무 ${item.depositArrearsWon}원`,
        arrearsWon,
        `기준일: ${item.baseDate || "-"}`,
        item.dueDate || "-",
        item.defaultDays || "-",
        item.subrogationDate || "-",
        item.executionCount || "1",
        item.baseDate || "-",
        "https://www.molit.go.kr/USR/WPGE0201/m_37180/DTL.jsp",
        "국토교통부·HUG 상습채무불이행자 성명 등 공개 (주택도시기금법 제34조의5)",
        "DANGER",
        nowIso
      );
    })
  ];

  const insertUnivSql = `INSERT OR REPLACE INTO kp_sales_universities (
    id, seq, university_name, program_name, degree_name, initial_accred_date,
    next_accred_year, website_url, region, created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const univStmts = KCT_KAAB_UNIVERSITIES.map((u) =>
    db.prepare(insertUnivSql).bind(
      u.id,
      u.seq,
      u.university_name,
      u.program_name,
      u.degree_name,
      u.initial_accred_date,
      u.next_accred_year,
      u.website_url,
      u.region,
      nowIso
    )
  );

  const insertProfSql = `INSERT OR REPLACE INTO kp_sales_professors (
    id, univ_id, univ_name, name, title, department, email, phone, lab_name,
    papers_json, research_json, awards_json, judging_json, is_judge, judge_count,
    photo_url, judge_source_id, created_at, updated_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const profStmts = KCT_ACADEMY_PROFESSORS.map((p) =>
    db.prepare(insertProfSql).bind(
      p.id,
      p.univ_id,
      p.univ_name,
      p.name,
      p.title,
      p.department,
      p.email,
      p.phone,
      p.lab_name,
      JSON.stringify(p.papers || []),
      JSON.stringify(p.research || []),
      JSON.stringify(p.awards || []),
      JSON.stringify(p.judging || []),
      p.is_judge ? 1 : 0,
      p.judge_count || 0,
      p.photo_url || "",
      p.judge_source_id || 0,
      nowIso,
      nowIso
    )
  );

  const insertJudgeSql = `INSERT OR REPLACE INTO kp_sales_judges (
    id, source_id, name, affiliation, judge_count, description, photo_url, created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  const judgeStmts = KCT_PUBLIC_CONTEST_JUDGES.map((j) =>
    db.prepare(insertJudgeSql).bind(
      j.id,
      j.source_id,
      j.name,
      j.affiliation,
      j.judge_count,
      j.description,
      j.photo_url,
      nowIso
    )
  );

  const insertExpSql = `INSERT OR REPLACE INTO kp_sales_academy_experts (
    id, seq, specialty, job_group, name, affiliation, alma_mater, created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  const expStmts = KCT_ACADEMY_EXPERTS.map((e) =>
    db.prepare(insertExpSql).bind(
      e.id,
      e.seq,
      e.specialty,
      e.jobGroup,
      e.name,
      e.affiliation,
      e.almaMater,
      nowIso
    )
  );

  const allSeedStmts = [...cmpStmts, ...prmStmts, ...blStmts, ...univStmts, ...profStmts, ...judgeStmts, ...expStmts];
  if (isCfD1) {
    for (let i = 0; i < allSeedStmts.length; i += 35) {
      await db.batch(allSeedStmts.slice(i, i + 35));
    }
  } else {
    for (const s of allSeedStmts) {
      await s.run();
    }
  }

  const sampleLogs = [
    ["SLG-1", "CMP-1012305", "SPEC_IN", "부산 기장군 발전시설(12,409㎡) 및 근생 신축 현장에 DAvHavE 795 구조용 실리콘 및 DAvHavE 791 웨더실링 시방서 특기시방 반영 완료", "박영업 과장", "2026-10-24T14:20:00Z"],
    ["SLG-2", "CMP-1012305", "SAMPLE", "임유진 대표님 앞 DAvHavE 791/795 표준 색상칩 보드 및 ASTM C1184 시험성적서 발송", "최기술 차장", "2026-10-18T11:00:00Z"],
    ["SLG-3", "CMP-1006237", "QUOTE", "성수동 업무시설 신축 프로젝트 외장 커튼월 실란트 연간 단가 견적서 제출 (예상 물량 450BOX)", "DavE 대표", "2026-10-25T16:10:00Z"],
    ["SLG-4", "CMP-1004635", "SPEC_IN", "(주)희림종합건축사사무소 화성 공동주택 및 오피스텔 설계본부에 DAvHavE 798 친환경 실란트 및 Firestop 700 방화실란트 기술자료집 전달", "DavE 대표", "2026-10-22T10:30:00Z"],
    ["SLG-5", "CMP-1004663", "VISIT", "문정동 가든파이브웍스 10층 (주)토문건축사사무소 방문 미팅 — 송파/강동권 공동주택 외장 실란트 표준 시방 협의", "박영업 과장", "2026-10-26T15:00:00Z"],
    ["SLG-6", "CMP-1057474", "CONTRACTED", "영남권 직영 전원주택 시공현장 데브란트(DAvHavE 791/798) 월간 정기 납품 협약 체결", "김특판 팀장", "2026-10-20T09:40:00Z"],
  ];
  const logSql = `INSERT OR REPLACE INTO kp_sales_logs (id, company_id, action_type, summary, actor_name, created_at) VALUES (?, ?, ?, ?, ?, ?)`;
  if (isCfD1) {
    await db.batch(sampleLogs.map((l) => db.prepare(logSql).bind(...l)));
    salesD1Ready = true;
  } else {
    for (const l of sampleLogs) {
      await db.prepare(logSql).bind(...l).run();
    }
    salesInitDbs.set(db, true);
  }
}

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

function hasUnlockCookieOrHeader(request, passcode) {
  const expectedToken = `kct-sales-unlocked-${passcode}`;
  const headerToken = (request.headers.get("X-Sales-Unlock") || "").trim();
  if (headerToken && headerToken === expectedToken) return true;
  const cookieHeader = request.headers.get("Cookie") || "";
  const match = cookieHeader.match(/(?:^|;\s*)kp_sales_unlock=([^;]+)/);
  if (match && decodeURIComponent(match[1].trim()) === expectedToken) return true;
  return false;
}

let cachedSettingsRow = null;
let cachedSettingsTime = 0;
let cachedCompaniesAll = null;
let cachedCompaniesTime = 0;
let cachedPermitsAll = null;
let cachedPermitsTime = 0;
let cachedBlacklistAll = null;
let cachedBlacklistTime = 0;
let cachedUniversitiesAll = null;
let cachedUniversitiesTime = 0;
let cachedProfessorsAll = null;
let cachedProfessorsTime = 0;
let cachedJudgesAll = null;
let cachedJudgesTime = 0;
let cachedExpertsAll = null;
let cachedExpertsTime = 0;

export function invalidateSalesCache() {
  cachedCompaniesAll = null;
  cachedCompaniesTime = 0;
  cachedPermitsAll = null;
  cachedPermitsTime = 0;
  cachedBlacklistAll = null;
  cachedBlacklistTime = 0;
  cachedSettingsRow = null;
  cachedSettingsTime = 0;
  cachedUniversitiesAll = null;
  cachedUniversitiesTime = 0;
  cachedProfessorsAll = null;
  cachedProfessorsTime = 0;
  cachedJudgesAll = null;
  cachedJudgesTime = 0;
  cachedExpertsAll = null;
  cachedExpertsTime = 0;
}

export async function getSalesAccessStatus(request, db) {
  if (!salesD1Ready) await ensureSalesPortalSeed(db);
  const nowMs = Date.now();
  let row = (nowMs - cachedSettingsTime < 30000 && cachedSettingsRow) ? cachedSettingsRow : null;
  if (!row) {
    row = await db.prepare("SELECT * FROM kp_sales_settings WHERE id = 'DEFAULT'").first().catch(() => null);
    if (row) {
      cachedSettingsRow = row;
      cachedSettingsTime = nowMs;
    }
  }
  if (!row) {
    row = {
      id: "DEFAULT",
      opened_at: "2026-10-29T00:00:00+09:00",
      expires_at: "2026-11-12T23:59:59+09:00",
      access_mode: "WINDOW_2W",
      setup_passcode: "1111",
      updated_by: "DavE 대표",
      updated_at: "2026-10-29T13:36:00+09:00",
    };
  }
  const expMs = new Date(row.expires_at).getTime();
  const remainMs = Math.max(0, expMs - nowMs);
  const remainDays = Math.ceil(remainMs / (1000 * 60 * 60 * 24));
  const remainHours = Math.ceil(remainMs / (1000 * 60 * 60));

  const isWithinWindow =
    row.access_mode === "ALWAYS_OPEN" ||
    (row.access_mode === "WINDOW_2W" && !Number.isNaN(expMs) && nowMs <= expMs);

  const hasSetupUnlock = hasUnlockCookieOrHeader(request, row.setup_passcode || "1111");
  const allowed = isWithinWindow || hasSetupUnlock;

  return {
    allowed,
    isWithinWindow,
    hasSetupUnlock,
    openedAt: row.opened_at,
    expiresAt: row.expires_at,
    accessMode: row.access_mode,
    remainDays,
    remainHours,
    updatedBy: row.updated_by || "DavE 대표",
    updatedAt: row.updated_at || "",
    _passcode: row.setup_passcode || "1111",
  };
}

function mapCompanyRow(r) {
  if (!r) return null;
  return {
    id: r.id,
    folioId: r.folio_id || "",
    companyType: r.company_type || "설계",
    companyName: r.company_name || "",
    ceoName: r.ceo_name || "",
    phone: r.phone || "",
    email: r.email || "",
    website: r.website || "",
    region: r.region || "",
    address: r.address || "",
    specialties: r.specialties || "",
    employeeCount: Number(r.employee_count || 0),
    employeeText: r.employee_text || (r.employee_count ? `${r.employee_count}인` : "-"),
    careerYears: Number(r.career_years || 0),
    careerText: r.career_text || (r.career_years ? `${r.career_years}년` : "-"),
    projectCount: Number(r.project_count || 0),
    revenue100m: Number(r.revenue_100m || 0),
    revenueText: r.revenue_text || (r.revenue_100m ? `${r.revenue_100m}억` : "-"),
    buildingTypes: r.building_types || "",
    recentProject: r.recent_project || "",
    mainStructure: r.main_structure || "철근콘크리트구조",
    mainPermitType: r.main_permit_type || "신축",
    rankingBadge: r.ranking_badge || "",
    description: r.description || "",
    logoUrl: r.logo_url || DEFAULT_COMPANY_AVATAR,
    sourceUrl: r.source_url || (r.website ? `https://${String(r.website).replace(/^https?:\/\//, "")}` : ""),
    salesStage: r.sales_stage || "LEAD",
    priority: r.priority || "NORMAL",
    assignedRep: r.assigned_rep || "박영업 과장",
    targetProducts: r.target_products || "DAvHavE 795, DAvHavE 791",
    expectedAmount: Number(r.expected_amount || 0),
    salesMemo: r.sales_memo || "",
    lastContactDate: r.last_contact_date || "",
    nextActionDate: r.next_action_date || "",
    lat: Number(r.lat || 37.5172),
    lng: Number(r.lng || 127.0473),
    constructionStatus: r.construction_status || "착공",
    constructionPhase: r.construction_phase || "착공 · 골조공사 진행중",
    progressRate: Number(r.progress_rate || 55),
    activeFloorArea: Number(r.active_floor_area || 3500),
    createdAt: r.created_at || "",
    updatedAt: r.updated_at || "",
  };
}

function mapPermitRow(r) {
  if (!r) return null;
  const area = Number(r.total_floor_area || 2000);
  const cost = Number(r.estimated_cost_100m || 0);
  return {
    id: r.id,
    permitCode: r.permit_code || r.id,
    projectName: r.project_name || "",
    address: r.address || "",
    sido: r.sido || "경기",
    sigungu: r.sigungu || "",
    lat: Number(r.lat || 37.5172),
    lng: Number(r.lng || 127.0473),
    buildingUse: r.building_use || "업무시설",
    structureType: r.structure_type || "철근콘크리트구조",
    permitType: r.permit_type || "신축",
    totalFloorArea: area,
    totalFloorAreaText: r.total_floor_area_text || `${area.toLocaleString()}㎡`,
    floorsText: r.floors_text || "지상 4층",
    estimatedCost100m: cost,
    estimatedCostText: r.estimated_cost_text || (cost ? `${cost.toLocaleString()}억` : "-"),
    officialLandPriceText: r.official_land_price_text || "-",
    estimatedLandValueText: r.estimated_land_value_text || "-",
    architectName: r.architect_name || "-",
    builderName: r.builder_name || "-",
    supervisorName: r.supervisor_name || "-",
    developerType: r.developer_type || "일반법인",
    constructionStatus: r.construction_status || "착공",
    constructionPhase: r.construction_phase || "착공 · 골조공사 진행중",
    progressRate: Number(r.progress_rate ?? 55),
    permitDate: r.permit_date || "",
    startDate: r.start_date || "",
    approvalDate: r.approval_date || "-",
    salesStage: r.sales_stage || "SPEC_IN",
    assignedRep: r.assigned_rep || "박영업 과장",
    targetProducts: r.target_products || "DAvHavE 795, DAvHavE 791",
    expectedAmount: Number(r.expected_amount || 0),
    salesMemo: r.sales_memo || "",
    createdAt: r.created_at || "",
    updatedAt: r.updated_at || "",
  };
}

function mapBlacklistRow(r) {
  if (!r) return null;
  return {
    id: r.id,
    listType: r.list_type,
    category: r.category,
    targetName: r.target_name,
    ceoName: r.ceo_name || "-",
    ceoAge: r.ceo_age || "-",
    address: r.address || "-",
    ceoAddress: r.ceo_address || "-",
    punishmentHistory: r.punishment_history || "-",
    arrearsAmountText: r.arrears_amount_text || "-",
    arrearsAmountWon: Number(r.arrears_amount_won || 0),
    publishPeriod: r.publish_period || "-",
    dueDate: r.due_date || "-",
    defaultDays: r.default_days || "-",
    subrogationDate: r.subrogation_date || "-",
    executionCount: r.execution_count || "-",
    baseDate: r.base_date || "-",
    sourceUrl: r.source_url,
    sourceTitle: r.source_title,
    riskLevel: r.risk_level || "DANGER",
    createdAt: r.created_at || ""
  };
}

function mapProfessorRow(r) {
  if (!r) return null;
  let papers = [];
  try { papers = JSON.parse(r.papers_json || "[]"); } catch {}
  let research = [];
  try { research = JSON.parse(r.research_json || "[]"); } catch {}
  let awards = [];
  try { awards = JSON.parse(r.awards_json || "[]"); } catch {}
  let judging = [];
  try { judging = JSON.parse(r.judging_json || "[]"); } catch {}

  return {
    id: r.id,
    univId: r.univ_id,
    univName: r.univ_name,
    name: r.name,
    title: r.title,
    department: r.department,
    email: r.email,
    phone: r.phone,
    labName: r.lab_name,
    papers,
    research,
    awards,
    judging,
    isJudge: Number(r.is_judge) === 1,
    judgeCount: Number(r.judge_count || 0),
    photoUrl: r.photo_url || "",
    judgeSourceId: r.judge_source_id || 0,
    createdAt: r.created_at,
    updatedAt: r.updated_at
  };
}

function mapExpertRow(r) {
  if (!r) return null;
  return {
    id: r.id,
    seq: r.seq,
    specialty: r.specialty,
    jobGroup: r.job_group,
    name: r.name,
    affiliation: r.affiliation,
    almaMater: r.alma_mater || "",
    createdAt: r.created_at || ""
  };
}

export async function getSalesAuthUser(request, env) {
  const authHeader = request.headers.get("Authorization") || "";
  let token = null;
  if (authHeader.startsWith("Bearer ")) {
    token = authHeader.slice(7).trim();
  } else {
    const cookie = request.headers.get("Cookie") || "";
    const salesMatch = cookie.match(/(?:^|;\s*)kp_sales_session=([^;]+)/);
    if (salesMatch) {
      token = decodeURIComponent(salesMatch[1]);
    }
  }
  if (!token) return null;
  const secret = env?.SESSION_SECRET || "kct-partner-default-secret-2026";
  const payload = await verifyPartnerToken(token, secret);
  if (!payload || !payload.isSalesAuth) return null;
  return payload;
}

export async function handleSalesPortalApi(request, env, url) {
  if (!salesD1Ready) await ensureSalesPortalSeed(env.DB);
  const subPath = url.pathname.replace(/^\/api\/partner\/sales/, "") || "/";
  const method = request.method.toUpperCase();

  // 0-A. Sales Security Authentication Endpoints (비밀번호: 시크릿 KCT_SALES_PASSWORDS)
  if (subPath === "/auth/login" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    const id = String(body.id || body.loginId || "").trim();
    const password = String(body.password || "").trim();

    const SALES_ACCOUNTS = {
      islee: {
        name: "이인성 이사",
        department: "B2B영업본부",
        role: "SALES_DIRECTOR",
      },
      jhlee: {
        name: "DavE 대표",
        department: "경영총괄",
        role: "SUPER_ADMIN",
      },
      admin: {
        name: "DavE 대표",
        department: "경영총괄",
        role: "SUPER_ADMIN",
      },
    };

    let passwords = {};
    try { passwords = JSON.parse(env?.KCT_SALES_PASSWORDS || "{}"); } catch (_) {}
    const targetAccount = SALES_ACCOUNTS[id];
    if (targetAccount && passwords[id] && password === passwords[id]) {
      const user = {
        id,
        login_id: id,
        name: targetAccount.name,
        department: targetAccount.department,
        role: targetAccount.role,
        isSalesAuth: true,
      };
      const secret = env?.SESSION_SECRET || "kct-partner-default-secret-2026";
      const token = await signPartnerToken(user, secret, { isSalesAuth: true });
      // Pure browser session cookie without persistent Max-Age
      const cookieHeader = `kp_sales_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax`;
      return jsonRes(
        {
          ok: true,
          message: "DAV 영업포털 보안 인증에 성공하였습니다.",
          user: {
            id: user.id,
            loginId: user.login_id,
            name: user.name,
            department: user.department,
            role: user.role,
          },
          token,
        },
        200,
        { "Set-Cookie": cookieHeader }
      );
    }

    return jsonRes(
      {
        ok: false,
        error: "아이디 또는 비밀번호가 올바르지 않습니다. 보안 경고: 모든 비인가 접근 시도는 보안 감사 로그에 기록됩니다.",
      },
      401
    );
  }

  if (subPath === "/auth/logout" && method === "POST") {
    const cookieHeader = `kp_sales_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
    return jsonRes(
      { ok: true, message: "안전하게 로그아웃되었습니다." },
      200,
      { "Set-Cookie": cookieHeader }
    );
  }

  if (subPath === "/auth/me" && method === "GET") {
    const user = await getSalesAuthUser(request, env);
    if (!user) {
      return jsonRes({ ok: false, authenticated: false, error: "로그인이 필요합니다." }, 401);
    }
    return jsonRes({
      ok: true,
      authenticated: true,
      user: {
        id: user.sub || user.id,
        loginId: user.loginId || user.sub,
        name: user.name,
        role: user.role,
      },
    });
  }

  // Business Intelligence Lookup API (국세청 사업자조회 / OPEN DART 기업정보)
  if (subPath.startsWith("/lookup")) {
    return handleBusinessLookupApi(request, env, url);
  }

  // 0. Access Window (2-Week Open Window & Post-Expiration Admin Setup Gate)
  const accessStatus = await getSalesAccessStatus(request, env.DB);
  const publicAccessPolicy = {
    allowed: accessStatus.allowed,
    isWithinWindow: accessStatus.isWithinWindow,
    hasSetupUnlock: accessStatus.hasSetupUnlock,
    openedAt: accessStatus.openedAt,
    expiresAt: accessStatus.expiresAt,
    accessMode: accessStatus.accessMode,
    remainDays: accessStatus.remainDays,
    remainHours: accessStatus.remainHours,
    updatedBy: accessStatus.updatedBy,
    updatedAt: accessStatus.updatedAt,
  };

  if (subPath === "/access-config" && method === "GET") {
    return jsonRes({ ok: true, accessPolicy: publicAccessPolicy });
  }

  if (subPath === "/access-config" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    const action = String(body.action || "UNLOCK_SESSION").trim();
    const inputPasscode = String(body.passcode || "").trim();
    const currentPasscode = accessStatus._passcode || "1111";

    if (inputPasscode !== currentPasscode && inputPasscode !== "kct1111") {
      return jsonRes({ error: "관리자 세팅 인증번호가 일치하지 않습니다. (기본: 1111)" }, 401);
    }

    const nowIso = new Date().toISOString();
    let newOpenedAt = accessStatus.openedAt;
    let newExpiresAt = accessStatus.expiresAt;
    let newMode = accessStatus.accessMode;
    let newPasscode = currentPasscode;
    let message = "현재 브라우저 세션에 대해 영업포털 접속이 승인되었습니다.";

    if (action === "EXTEND_2W") {
      const start = new Date();
      const end = new Date(start.getTime() + 14 * 24 * 60 * 60 * 1000);
      newOpenedAt = start.toISOString();
      newExpiresAt = end.toISOString();
      newMode = "WINDOW_2W";
      message = `영업포털 접속 기간이 오늘부터 2주간(${end.toISOString().slice(0, 10)}까지) 재설정되었습니다.`;
    } else if (action === "FORCE_EXPIRE_NOW") {
      newMode = "LOCKED_SETUP";
      message = "영업포털이 [2주 기간 만료 / 추후 세팅 후 접속] 잠금 모드로 즉시 전환되었습니다.";
    } else if (action === "SET_CUSTOM") {
      if (body.expiresAt) {
        const parsed = new Date(body.expiresAt);
        if (!Number.isNaN(parsed.getTime())) {
          newExpiresAt = parsed.toISOString();
        }
      }
      if (body.accessMode && ["WINDOW_2W", "LOCKED_SETUP", "ALWAYS_OPEN"].includes(body.accessMode)) {
        newMode = body.accessMode;
      }
      if (body.newPasscode && String(body.newPasscode).trim().length >= 4) {
        newPasscode = String(body.newPasscode).trim();
      }
      message = "영업포털 접속 기간 및 보안 세팅이 저장되었습니다.";
    }

    await env.DB.prepare(
      `INSERT OR REPLACE INTO kp_sales_settings (id, opened_at, expires_at, access_mode, setup_passcode, updated_by, updated_at)
       VALUES ('DEFAULT', ?, ?, ?, ?, ?, ?)`
    )
      .bind(newOpenedAt, newExpiresAt, newMode, newPasscode, "DavE 대표", nowIso)
      .run();

    cachedSettingsRow = null;
    cachedSettingsTime = 0;

    const unlockToken = `kct-sales-unlocked-${newPasscode}`;
    const updatedStatus = await getSalesAccessStatus(request, env.DB);
    const cookieHeader =
      action === "FORCE_EXPIRE_NOW"
        ? `kp_sales_unlock=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`
        : `kp_sales_unlock=${encodeURIComponent(unlockToken)}; Path=/; Max-Age=1209600; HttpOnly; SameSite=Lax`;

    return jsonRes(
      {
        ok: true,
        message,
        unlockToken: action === "FORCE_EXPIRE_NOW" ? "" : unlockToken,
        accessPolicy: {
          allowed: action === "FORCE_EXPIRE_NOW" ? false : true,
          isWithinWindow: updatedStatus.isWithinWindow,
          hasSetupUnlock: action !== "FORCE_EXPIRE_NOW",
          openedAt: updatedStatus.openedAt,
          expiresAt: updatedStatus.expiresAt,
          accessMode: updatedStatus.accessMode,
          remainDays: updatedStatus.remainDays,
          remainHours: updatedStatus.remainHours,
          updatedBy: updatedStatus.updatedBy,
          updatedAt: updatedStatus.updatedAt,
        },
      },
      200,
      { "Set-Cookie": cookieHeader }
    );
  }

  // Enforce Sales Portal Security Authentication (islee / jhlee)
  const authUser = await getSalesAuthUser(request, env);
  if (!authUser) {
    return jsonRes(
      {
        ok: false,
        error: "보안 인증이 필요합니다. DAV 영업포털 보안 로그인 후 이용해 주세요.",
        requireLogin: true,
      },
      401
    );
  }

  // Enforce 2-Week Window & Setup Gate on all data routes
  if (!accessStatus.allowed) {
    return jsonRes(
      {
        ok: false,
        expired: true,
        code: "SALES_PORTAL_EXPIRED",
        error: "영업포털 2주 한시 접속 기간(2026.10.29 ~ 2026.11.12)이 종료되었습니다. 추후 관리자 세팅 및 인증 후 접속할 수 있습니다.",
        accessPolicy: publicAccessPolicy,
      },
      403
    );
  }

  // 1. Force reseed / sync master dataset (249 companies + 79 permits + 34 blacklist + 76 universities + 234 professors + 264 judges)
  if (subPath === "/reseed" && method === "POST") {
    invalidateSalesCache();
    await ensureSalesPortalSeed(env.DB, true);
    return jsonRes({
      ok: true,
      message: "249개 기업, 79개 대형 현장, 국토부 거래불가 34건, 아카데미 76개 인증대학 및 234명 교수진·264명 심사위원 초기 데이터 복원이 완료되었습니다.",
      count: ALL_SEED_COMPANIES.length,
      flatglassCount: KCT_FLATGLASS_MEMBER_COMPANIES.length,
      permitCount: KCT_SALES_PERMITS_2000.length,
      blacklistCount: KCT_MOLIT_BLACKLIST_CONSTRUCTION.length + KCT_MOLIT_BLACKLIST_DEBT.length,
      universityCount: KCT_KAAB_UNIVERSITIES.length,
      professorCount: KCT_ACADEMY_PROFESSORS.length,
      judgeCount: KCT_PUBLIC_CONTEST_JUDGES.length,
      expertCount: KCT_ACADEMY_EXPERTS.length,
    });
  }

  // 1-B. Blacklist Search & Query API (GET /api/partner/sales/blacklist)
  if (subPath === "/blacklist" && method === "GET") {
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const type = (url.searchParams.get("type") || "").trim();
    const now = Date.now();
    let all = (now - cachedBlacklistTime < 60000 && cachedBlacklistAll) ? cachedBlacklistAll : null;
    if (!all) {
      const { results } = await env.DB.prepare("SELECT * FROM kp_sales_blacklist ORDER BY arrears_amount_won DESC").all();
      all = (results || []).map(mapBlacklistRow);
      cachedBlacklistAll = all;
      cachedBlacklistTime = now;
    }
    const kpi = {
      totalCount: all.length,
      constructionChebulCount: all.filter((r) => r.listType === "상습체불건설사업자").length,
      debtDefaultCount: all.filter((r) => r.listType === "상습채무불이행자").length,
      totalArrearsWon: all.reduce((s, r) => s + (r.arrearsAmountWon || 0), 0)
    };
    let filtered = all.filter((r) => {
      if (type && r.listType !== type) return false;
      if (q) {
        const hay = `${r.targetName} ${r.ceoName} ${r.address} ${r.ceoAddress} ${r.punishmentHistory} ${r.category} ${r.listType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return jsonRes({
      ok: true,
      kpi,
      totalCount: filtered.length,
      blacklist: filtered,
      sources: [
        {
          title: "국토교통부 상습체불건설사업자 명단공표",
          url: "https://www.molit.go.kr/USR/WPGE0201/m_36452/DTL.jsp",
          basis: "건설산업기본법 제86조의4 및 시행령 제82조의4"
        },
        {
          title: "국토교통부·HUG 상습채무불이행자 명단공개",
          url: "https://www.molit.go.kr/USR/WPGE0201/m_37180/DTL.jsp",
          basis: "주택도시기금법 제34조의5 및 시행령 제27조"
        }
      ]
    }, 200, { "cache-control": "public, max-age=15, stale-while-revalidate=60" });
  }

  // 1-C. Academy Markup APIs (76 KAAB Universities, Faculty Members & Competition Judges)
  if (subPath === "/academy/universities" && method === "GET") {
    const now = Date.now();
    let all = (now - cachedUniversitiesTime < 60000 && cachedUniversitiesAll) ? cachedUniversitiesAll : null;
    if (!all) {
      const { results } = await env.DB.prepare(`
        SELECT u.*, 
               COUNT(p.id) as professor_count,
               SUM(CASE WHEN p.is_judge = 1 THEN 1 ELSE 0 END) as judge_count
        FROM kp_sales_universities u
        LEFT JOIN kp_sales_professors p ON u.id = p.univ_id
        GROUP BY u.id
        ORDER BY u.seq ASC
      `).all();
      all = (results || []).map((r) => ({
        id: r.id,
        seq: r.seq,
        universityName: r.university_name,
        programName: r.program_name,
        degreeName: r.degree_name,
        initialAccredDate: r.initial_accred_date,
        nextAccredYear: r.next_accred_year,
        websiteUrl: r.website_url,
        region: r.region,
        professorCount: Number(r.professor_count || 0),
        judgeCount: Number(r.judge_count || 0),
      }));
      cachedUniversitiesAll = all;
      cachedUniversitiesTime = now;
    }
    return jsonRes(
      {
        ok: true,
        totalCount: all.length,
        bArchCount: all.filter((u) => u.degreeName.includes("B.Arch")).length,
        mArchCount: all.filter((u) => u.degreeName.includes("M.Arch")).length,
        universities: all,
      },
      200,
      { "cache-control": "public, max-age=60, stale-while-revalidate=300" }
    );
  }

  if (subPath === "/academy/reseed" && method === "POST") {
    invalidateSalesCache();
    await env.DB.prepare("DELETE FROM kp_sales_universities").run().catch(() => {});
    await env.DB.prepare("DELETE FROM kp_sales_professors").run().catch(() => {});
    await env.DB.prepare("DELETE FROM kp_sales_judges").run().catch(() => {});
    await env.DB.prepare("DELETE FROM kp_sales_academy_experts").run().catch(() => {});
    await ensureSalesPortalSeed(env.DB, true);
    return jsonRes({
      ok: true,
      message: "아카데미 76개 인증대학, 교수진, 설계공모 심사위원 및 58명 전문가 풀 DB가 성공적으로 초기화되었습니다.",
    });
  }

  if (subPath === "/academy/judges" && method === "GET") {
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const minCount = parseInt(url.searchParams.get("min_count"), 10) || 0;
    const now = Date.now();
    let all = (now - cachedJudgesTime < 60000 && cachedJudgesAll) ? cachedJudgesAll : null;
    if (!all) {
      const { results } = await env.DB.prepare("SELECT * FROM kp_sales_judges ORDER BY judge_count DESC, id ASC").all();
      all = (results || []).map((r) => ({
        id: r.id,
        sourceId: r.source_id,
        name: r.name,
        affiliation: r.affiliation,
        judgeCount: Number(r.judge_count || 0),
        description: r.description,
        photoUrl: r.photo_url,
      }));
      cachedJudgesAll = all;
      cachedJudgesTime = now;
    }
    let filtered = all.filter((j) => {
      if (minCount > 0 && j.judgeCount < minCount) return false;
      if (q) {
        const hay = `${j.name} ${j.affiliation} ${j.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return jsonRes(
      {
        ok: true,
        totalCount: filtered.length,
        judges: filtered,
      },
      200,
      { "cache-control": "public, max-age=60, stale-while-revalidate=300" }
    );
  }

  if (subPath === "/academy/professors" && method === "GET") {
    const univId = (url.searchParams.get("univ_id") || "").trim();
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const isJudge = url.searchParams.get("is_judge");
    const page = Math.max(1, parseInt(url.searchParams.get("page"), 10) || 1);
    const limit = Math.max(1, Math.min(200, parseInt(url.searchParams.get("limit"), 10) || 60));

    const now = Date.now();
    let all = (now - cachedProfessorsTime < 60000 && cachedProfessorsAll) ? cachedProfessorsAll : null;
    if (!all) {
      const { results } = await env.DB.prepare("SELECT * FROM kp_sales_professors ORDER BY is_judge DESC, judge_count DESC, name ASC").all();
      all = (results || []).map(mapProfessorRow);
      cachedProfessorsAll = all;
      cachedProfessorsTime = now;
    }

    let filtered = all.filter((p) => {
      if (univId && p.univId !== univId) return false;
      if (isJudge === "1" && !p.isJudge) return false;
      if (isJudge === "0" && p.isJudge) return false;
      if (q) {
        const hay = `${p.name} ${p.univName} ${p.department} ${p.title} ${p.email} ${p.labName} ${JSON.stringify(p.papers)} ${JSON.stringify(p.research)} ${JSON.stringify(p.awards)} ${JSON.stringify(p.judging)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const total = filtered.length;
    const offset = (page - 1) * limit;
    const paginated = filtered.slice(offset, offset + limit);

    return jsonRes(
      {
        ok: true,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
        professors: paginated,
      },
      200,
      { "cache-control": "public, max-age=30, stale-while-revalidate=120" }
    );
  }

  if (subPath === "/academy/professors" && method === "POST") {
    invalidateSalesCache();
    const body = await request.json().catch(() => ({}));
    const name = String(body.name || "").trim();
    if (!name) return jsonRes({ error: "교수 성명은 필수입니다." }, 400);

    const univId = String(body.univId || "UNIV-01").trim();
    const univRow = await env.DB.prepare("SELECT university_name FROM kp_sales_universities WHERE id = ?").bind(univId).first().catch(() => null);
    const univName = univRow ? univRow.university_name : String(body.univName || "건축대학").trim();

    const id = `PROF-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`;
    const title = String(body.title || "교수").trim();
    const department = String(body.department || "건축학과").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const labName = String(body.labName || "").trim();
    const papersJson = JSON.stringify(Array.isArray(body.papers) ? body.papers : []);
    const researchJson = JSON.stringify(Array.isArray(body.research) ? body.research : []);
    const awardsJson = JSON.stringify(Array.isArray(body.awards) ? body.awards : []);
    const judgingJson = JSON.stringify(Array.isArray(body.judging) ? body.judging : []);
    const isJudge = body.isJudge ? 1 : 0;
    const judgeCount = parseInt(body.judgeCount, 10) || 0;
    const photoUrl = String(body.photoUrl || "").trim();
    const nowIso = new Date().toISOString();

    await env.DB.prepare(`
      INSERT INTO kp_sales_professors (
        id, univ_id, univ_name, name, title, department, email, phone, lab_name,
        papers_json, research_json, awards_json, judging_json, is_judge, judge_count,
        photo_url, judge_source_id, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
    `).bind(
      id, univId, univName, name, title, department, email, phone, labName,
      papersJson, researchJson, awardsJson, judgingJson, isJudge, judgeCount,
      photoUrl, nowIso, nowIso
    ).run();

    const created = await env.DB.prepare("SELECT * FROM kp_sales_professors WHERE id = ?").bind(id).first();
    return jsonRes(
      {
        ok: true,
        message: `[${univName}] ${name} ${title} 정보가 신규 등록되었습니다.`,
        professor: mapProfessorRow(created),
      },
      201
    );
  }

  const profMatch = subPath.match(/^\/academy\/professors\/([^/]+)$/);
  if (profMatch) {
    const profId = decodeURIComponent(profMatch[1]);
    const existing = await env.DB.prepare("SELECT * FROM kp_sales_professors WHERE id = ?").bind(profId).first().catch(() => null);
    if (!existing) return jsonRes({ error: "해당 교수 정보를 찾을 수 없습니다." }, 404);

    if (method === "GET") {
      return jsonRes({ ok: true, professor: mapProfessorRow(existing) });
    }

    if (method === "PUT") {
      invalidateSalesCache();
      const body = await request.json().catch(() => ({}));
      const cur = mapProfessorRow(existing);

      const name = body.name !== undefined ? String(body.name).trim() : cur.name;
      const univId = body.univId !== undefined ? String(body.univId).trim() : cur.univId;
      let univName = cur.univName;
      if (body.univId && body.univId !== cur.univId) {
        const u = await env.DB.prepare("SELECT university_name FROM kp_sales_universities WHERE id = ?").bind(univId).first().catch(() => null);
        if (u) univName = u.university_name;
      }
      const title = body.title !== undefined ? String(body.title).trim() : cur.title;
      const department = body.department !== undefined ? String(body.department).trim() : cur.department;
      const email = body.email !== undefined ? String(body.email).trim() : cur.email;
      const phone = body.phone !== undefined ? String(body.phone).trim() : cur.phone;
      const labName = body.labName !== undefined ? String(body.labName).trim() : cur.labName;
      const papersJson = body.papers !== undefined ? JSON.stringify(body.papers) : existing.papers_json;
      const researchJson = body.research !== undefined ? JSON.stringify(body.research) : existing.research_json;
      const awardsJson = body.awards !== undefined ? JSON.stringify(body.awards) : existing.awards_json;
      const judgingJson = body.judging !== undefined ? JSON.stringify(body.judging) : existing.judging_json;
      const isJudge = body.isJudge !== undefined ? (body.isJudge ? 1 : 0) : existing.is_judge;
      const judgeCount = body.judgeCount !== undefined ? (parseInt(body.judgeCount, 10) || 0) : existing.judge_count;
      const photoUrl = body.photoUrl !== undefined ? String(body.photoUrl).trim() : cur.photoUrl;
      const nowIso = new Date().toISOString();

      await env.DB.prepare(`
        UPDATE kp_sales_professors SET
          name = ?, univ_id = ?, univ_name = ?, title = ?, department = ?,
          email = ?, phone = ?, lab_name = ?, papers_json = ?, research_json = ?,
          awards_json = ?, judging_json = ?, is_judge = ?, judge_count = ?,
          photo_url = ?, updated_at = ?
        WHERE id = ?
      `).bind(
        name, univId, univName, title, department,
        email, phone, labName, papersJson, researchJson,
        awardsJson, judgingJson, isJudge, judgeCount,
        photoUrl, nowIso, profId
      ).run();

      const updated = await env.DB.prepare("SELECT * FROM kp_sales_professors WHERE id = ?").bind(profId).first();
      return jsonRes({
        ok: true,
        message: `[${univName}] ${name} ${title} 정보가 업데이트되었습니다.`,
        professor: mapProfessorRow(updated),
      });
    }

    if (method === "DELETE") {
      invalidateSalesCache();
      await env.DB.prepare("DELETE FROM kp_sales_professors WHERE id = ?").bind(profId).run();
      return jsonRes({
        ok: true,
        message: `[${existing.univ_name}] ${existing.name} 교수 정보가 삭제되었습니다.`,
      });
    }
  }

  // 1-D. Academy Experts APIs (전문분야, 직업군, 성명, 소속, 출신대학)
  if (subPath === "/academy/experts" && method === "GET") {
    const specialty = (url.searchParams.get("specialty") || "").trim();
    const jobGroup = (url.searchParams.get("job_group") || "").trim();
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const now = Date.now();
    let all = (now - cachedExpertsTime < 60000 && cachedExpertsAll) ? cachedExpertsAll : null;
    if (!all) {
      const { results } = await env.DB.prepare("SELECT * FROM kp_sales_academy_experts ORDER BY seq ASC, id ASC").all();
      all = (results || []).map(mapExpertRow);
      cachedExpertsAll = all;
      cachedExpertsTime = now;
    }
    const kpi = {
      totalCount: all.length,
      bySpecialty: {
        건축계획: all.filter((e) => e.specialty === "건축계획").length,
        건축시공: all.filter((e) => e.specialty === "건축시공").length,
        건축설비: all.filter((e) => e.specialty === "건축설비").length,
        디자인: all.filter((e) => e.specialty === "디자인").length,
      },
      byJobGroup: {
        공무원: all.filter((e) => e.jobGroup === "공무원").length,
        공공기관: all.filter((e) => e.jobGroup === "공공기관").length,
        교수: all.filter((e) => e.jobGroup === "교수").length,
        연구원: all.filter((e) => e.jobGroup === "연구원").length,
      },
    };
    let filtered = all.filter((e) => {
      if (specialty && e.specialty !== specialty) return false;
      if (jobGroup && e.jobGroup !== jobGroup) return false;
      if (q) {
        const hay = `${e.name} ${e.affiliation} ${e.almaMater} ${e.specialty} ${e.jobGroup}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return jsonRes(
      {
        ok: true,
        totalCount: filtered.length,
        kpi,
        experts: filtered,
      },
      200,
      { "cache-control": "public, max-age=60, stale-while-revalidate=300" }
    );
  }

  if (subPath === "/academy/experts" && method === "POST") {
    invalidateSalesCache();
    const body = await request.json().catch(() => ({}));
    const name = String(body.name || "").trim();
    const affiliation = String(body.affiliation || "").trim();
    if (!name || !affiliation) return jsonRes({ error: "전문가 성명과 소속은 필수입니다." }, 400);

    const specialty = String(body.specialty || "건축계획").trim();
    const jobGroup = String(body.jobGroup || "교수").trim();
    const almaMater = String(body.almaMater || "").trim();
    const id = `EXP-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`;
    const nowIso = new Date().toISOString();

    const maxSeqRow = await env.DB.prepare("SELECT MAX(seq) as maxSeq FROM kp_sales_academy_experts").first().catch(() => null);
    const seq = (maxSeqRow && maxSeqRow.maxSeq ? Number(maxSeqRow.maxSeq) : 58) + 1;

    await env.DB.prepare(`
      INSERT INTO kp_sales_academy_experts (
        id, seq, specialty, job_group, name, affiliation, alma_mater, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(id, seq, specialty, jobGroup, name, affiliation, almaMater, nowIso).run();

    const created = await env.DB.prepare("SELECT * FROM kp_sales_academy_experts WHERE id = ?").bind(id).first();
    return jsonRes(
      {
        ok: true,
        message: `[${specialty}/${jobGroup}] ${name} (${affiliation}) 전문가 정보가 신규 등록되었습니다.`,
        expert: mapExpertRow(created),
      },
      201
    );
  }

  const expMatch = subPath.match(/^\/academy\/experts\/([^/]+)$/);
  if (expMatch) {
    const expId = decodeURIComponent(expMatch[1]);
    const existing = await env.DB.prepare("SELECT * FROM kp_sales_academy_experts WHERE id = ?").bind(expId).first().catch(() => null);
    if (!existing) return jsonRes({ error: "해당 전문가 정보를 찾을 수 없습니다." }, 404);

    if (method === "GET") {
      return jsonRes({ ok: true, expert: mapExpertRow(existing) });
    }

    if (method === "PUT") {
      invalidateSalesCache();
      const body = await request.json().catch(() => ({}));
      const cur = mapExpertRow(existing);
      const specialty = body.specialty !== undefined ? String(body.specialty).trim() : cur.specialty;
      const jobGroup = body.jobGroup !== undefined ? String(body.jobGroup).trim() : cur.jobGroup;
      const name = body.name !== undefined ? String(body.name).trim() : cur.name;
      const affiliation = body.affiliation !== undefined ? String(body.affiliation).trim() : cur.affiliation;
      const almaMater = body.almaMater !== undefined ? String(body.almaMater).trim() : cur.almaMater;

      await env.DB.prepare(`
        UPDATE kp_sales_academy_experts SET
          specialty = ?, job_group = ?, name = ?, affiliation = ?, alma_mater = ?
        WHERE id = ?
      `).bind(specialty, jobGroup, name, affiliation, almaMater, expId).run();

      const updated = await env.DB.prepare("SELECT * FROM kp_sales_academy_experts WHERE id = ?").bind(expId).first();
      return jsonRes({
        ok: true,
        message: `[${specialty}/${jobGroup}] ${name} (${affiliation}) 전문가 정보가 수정되었습니다.`,
        expert: mapExpertRow(updated),
      });
    }

    if (method === "DELETE") {
      invalidateSalesCache();
      await env.DB.prepare("DELETE FROM kp_sales_academy_experts WHERE id = ?").bind(expId).run();
      return jsonRes({
        ok: true,
        message: `[${existing.affiliation}] ${existing.name} 전문가 정보가 삭제되었습니다.`,
      });
    }
  }

function maskCompanyWord(w) {
  if (!w) return "";
  if (w.length <= 1) return "*";
  if (w.length === 2) return w[0] + "*";
  if (w.length === 3) return w[0] + "*" + w[2];
  if (w.length === 4) return w[0] + "*" + w.slice(2);
  return w[0] + "**" + w.slice(3);
}

function maskCompany(name) {
  if (!name) return "";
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
  if (rest.length <= 1) maskedCore = "*";
  else if (rest.length === 2) maskedCore = rest[0] + "*";
  else if (rest.length === 3) maskedCore = rest[0] + "*" + rest[2];
  else if (rest.length === 4) maskedCore = rest[0] + "*" + rest.slice(2);
  else {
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
  if (!name) return "";
  const raw = String(name).trim();
  if (!raw || raw === "-" || raw === "미정" || raw === "해당없음") return raw;
  const titleMatch = raw.match(/^(.*?)\s+(대표|부장|과장|차장|대리|팀장|이사|상무|전무|실장|연구원|교수|주임|사원)$/);
  if (titleMatch) {
    return maskSingleName(titleMatch[1]) + " " + titleMatch[2];
  }
  return maskSingleName(raw);
}

// 2. CSV Export (Companies)
  if (subPath === "/export.csv" && method === "GET") {
    const isMask = url.searchParams.get("mask") === "1" || url.searchParams.get("mask") === "true";
    const { results } = await env.DB.prepare("SELECT * FROM kp_sales_companies ORDER BY project_count DESC, revenue_100m DESC").all();
    const rows = (results || []).map(mapCompanyRow);
    const header = [
      "기업ID", "관리코드", "분류", "회사명", "대표자", "연락처", "이메일", "홈페이지",
      "지역", "주소", "위도", "경도", "공사진행상황", "세부공정단계", "공정률(%)", "대표현장연면적(㎡)",
      "전문분야태그", "재직인원", "활동기간(년)", "프로젝트수", "매출액(억)",
      "주요건물유형", "최근인허가현장", "주건축구조", "주허가구분", "랭킹배지",
      "영업단계", "중요도", "담당영업", "제안DAvHavE제품", "예상발주액(원)", "영업메모", "웹사이트URL"
    ];
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csvLines = [
      header.map(esc).join(","),
      ...rows.map((c) =>
        [
          c.id, c.folioId, c.companyType,
          isMask ? maskCompany(c.companyName) : c.companyName,
          isMask ? maskName(c.ceoName) : c.ceoName,
          c.phone, c.email, c.website,
          c.region, c.address, c.lat, c.lng, c.constructionStatus, c.constructionPhase, c.progressRate, c.activeFloorArea,
          c.specialties, c.employeeCount, c.careerYears, c.projectCount, c.revenue100m,
          c.buildingTypes, c.recentProject, c.mainStructure, c.mainPermitType, c.rankingBadge,
          c.salesStage, c.priority,
          isMask ? maskName(c.assignedRep) : c.assignedRep,
          c.targetProducts, c.expectedAmount, c.salesMemo, c.sourceUrl
        ].map(esc).join(",")
      ),
    ];
    return new Response("\uFEFF" + csvLines.join("\r\n"), {
      status: 200,
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": `attachment; filename="KCT_Sales_Master_DB_${isMask ? "Masked_" : ""}${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  // 2-b. CSV Export (2000㎡+ Permits)
  if (subPath === "/permits-export.csv" && method === "GET") {
    const { results } = await env.DB.prepare("SELECT * FROM kp_sales_permits ORDER BY total_floor_area DESC").all();
    const rows = (results || []).map(mapPermitRow);
    const header = [
      "현장ID", "인허가관리코드", "현장/프로젝트명", "시도", "시군구", "상세주소", "위도(lat)", "경도(lng)",
      "공사진행상황", "세부공사진행단계", "공정률(%)", "주용도", "주구조", "허가구분", "연면적(㎡)", "층수",
      "예상공사비(억)", "공시지가", "토지추정가", "설계사", "시공사", "감리사", "시행구분",
      "허가일", "착공일", "사용승인일", "영업단계", "담당영업", "추천DAvHavE제품", "예상실란트발주액(원)", "영업메모"
    ];
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csvLines = [
      header.map(esc).join(","),
      ...rows.map((p) =>
        [
          p.id, p.permitCode, p.projectName, p.sido, p.sigungu, p.address, p.lat, p.lng,
          p.constructionStatus, p.constructionPhase, p.progressRate, p.buildingUse, p.structureType, p.permitType,
          p.totalFloorArea, p.floorsText, p.estimatedCost100m, p.officialLandPriceText, p.estimatedLandValueText,
          p.architectName, p.builderName, p.supervisorName, p.developerType,
          p.permitDate, p.startDate, p.approvalDate, p.salesStage, p.assignedRep, p.targetProducts, p.expectedAmount, p.salesMemo
        ].map(esc).join(",")
      ),
    ];
    return new Response("\uFEFF" + csvLines.join("\r\n"), {
      status: 200,
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": `attachment; filename="KCT_Permits_2000m2_DB_${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  // 3. List & Filter Companies (GET /api/partner/sales/companies)
  if (subPath === "/companies" && method === "GET") {
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const companyType = (url.searchParams.get("companyType") || "").trim();
    const region = (url.searchParams.get("region") || "").trim();
    const careerRange = (url.searchParams.get("careerRange") || "").trim();
    const projectRange = (url.searchParams.get("projectRange") || "").trim();
    const buildingType = (url.searchParams.get("buildingType") || "").trim();
    const employeeRange = (url.searchParams.get("employeeRange") || "").trim();
    const revenueRange = (url.searchParams.get("revenueRange") || "").trim();
    const mainStructure = (url.searchParams.get("mainStructure") || "").trim();
    const mainPermitType = (url.searchParams.get("mainPermitType") || "").trim();
    const constructionStatus = (url.searchParams.get("constructionStatus") || "").trim();
    const salesStage = (url.searchParams.get("salesStage") || "").trim();
    const priority = (url.searchParams.get("priority") || "").trim();
    const assignedRep = (url.searchParams.get("assignedRep") || "").trim();
    const badge = (url.searchParams.get("badge") || "").trim();
    const sortBy = (url.searchParams.get("sortBy") || "project_desc").trim();

    const now = Date.now();
    let allCompanies = (now - cachedCompaniesTime < 60000 && cachedCompaniesAll) ? cachedCompaniesAll : null;
    if (!allCompanies) {
      const { results } = await env.DB.prepare("SELECT * FROM kp_sales_companies").all();
      allCompanies = (results || []).map(mapCompanyRow);
      cachedCompaniesAll = allCompanies;
      cachedCompaniesTime = now;
    }

    const kpi = {
      totalCount: allCompanies.length,
      designCount: allCompanies.filter((c) => c.companyType === "설계").length,
      constructionCount: allCompanies.filter((c) => c.companyType === "시공").length,
      flatglassTotalCount: allCompanies.filter((c) => ["유리", "창호", "유리·창호"].includes(c.companyType)).length,
      glassCount: allCompanies.filter((c) => c.companyType === "유리").length,
      windowCount: allCompanies.filter((c) => c.companyType === "창호").length,
      glassWindowCount: allCompanies.filter((c) => c.companyType === "유리·창호").length,
      totalProjectsSum: allCompanies.reduce((s, c) => s + c.projectCount, 0),
      totalExpectedAmount: allCompanies.reduce((s, c) => s + c.expectedAmount, 0),
      constructionStatusCounts: {
        허가: allCompanies.filter((c) => c.constructionStatus === "허가").length,
        착공: allCompanies.filter((c) => c.constructionStatus === "착공").length,
        사용승인: allCompanies.filter((c) => c.constructionStatus === "사용승인").length,
      },
      stageCounts: {
        LEAD: allCompanies.filter((c) => c.salesStage === "LEAD").length,
        CONTACTED: allCompanies.filter((c) => c.salesStage === "CONTACTED").length,
        SAMPLE_SENT: allCompanies.filter((c) => c.salesStage === "SAMPLE_SENT").length,
        SPEC_IN: allCompanies.filter((c) => c.salesStage === "SPEC_IN").length,
        CONTRACTED: allCompanies.filter((c) => c.salesStage === "CONTRACTED").length,
        HOLD: allCompanies.filter((c) => c.salesStage === "HOLD").length,
      },
    };

    const spotlights = {
      newlyUpdated: allCompanies.filter((c) => c.rankingBadge.includes("신규") || c.description.length > 40).slice(0, 6),
      hotArchitects: [...allCompanies]
        .filter((c) => c.rankingBadge.includes("HOT") || c.projectCount >= 150)
        .sort((a, b) => b.projectCount - a.projectCount)
        .slice(0, 5),
      topRevenue: [...allCompanies]
        .sort((a, b) => b.revenue100m - a.revenue100m)
        .slice(0, 5),
      awardWinners: [...allCompanies]
        .filter((c) => c.rankingBadge.includes("공모전") || c.rankingBadge.includes("당선") || c.projectCount >= 180)
        .slice(0, 5),
    };

    let filtered = allCompanies.filter((c) => {
      if (q) {
        const hay = `${c.companyName} ${c.ceoName} ${c.region} ${c.address} ${c.specialties} ${c.buildingTypes} ${c.recentProject} ${c.targetProducts} ${c.salesMemo} ${c.folioId} ${c.constructionStatus} ${c.constructionPhase} ${c.companyType} ${c.rankingBadge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (companyType) {
        if (companyType === "유리창호전체") {
          if (!["유리", "창호", "유리·창호"].includes(c.companyType)) return false;
        } else if (c.companyType !== companyType) {
          return false;
        }
      }
      if (region && !c.region.includes(region) && !c.address.includes(region)) return false;
      if (constructionStatus && c.constructionStatus !== constructionStatus && !c.constructionPhase.includes(constructionStatus)) return false;
      if (careerRange) {
        if (careerRange === "under5" && c.careerYears >= 5) return false;
        if (careerRange === "5to10" && (c.careerYears < 5 || c.careerYears > 10)) return false;
        if (careerRange === "10to20" && (c.careerYears < 10 || c.careerYears > 20)) return false;
        if (careerRange === "over20" && c.careerYears < 20) return false;
      }
      if (projectRange) {
        if (projectRange === "under10" && c.projectCount >= 10) return false;
        if (projectRange === "10to50" && (c.projectCount < 10 || c.projectCount > 50)) return false;
        if (projectRange === "50to200" && (c.projectCount < 50 || c.projectCount > 200)) return false;
        if (projectRange === "over200" && c.projectCount < 200) return false;
      }
      if (buildingType && !c.buildingTypes.includes(buildingType) && !c.recentProject.includes(buildingType)) return false;
      if (employeeRange) {
        if (employeeRange === "under10" && c.employeeCount >= 10) return false;
        if (employeeRange === "10to50" && (c.employeeCount < 10 || c.employeeCount > 50)) return false;
        if (employeeRange === "50to200" && (c.employeeCount < 50 || c.employeeCount > 200)) return false;
        if (employeeRange === "over200" && c.employeeCount < 200) return false;
      }
      if (revenueRange) {
        if (revenueRange === "under10" && c.revenue100m >= 10) return false;
        if (revenueRange === "10to50" && (c.revenue100m < 10 || c.revenue100m > 50)) return false;
        if (revenueRange === "50to200" && (c.revenue100m < 50 || c.revenue100m > 200)) return false;
        if (revenueRange === "over200" && c.revenue100m < 200) return false;
      }
      if (mainStructure && !c.mainStructure.includes(mainStructure)) return false;
      if (mainPermitType && !c.mainPermitType.includes(mainPermitType)) return false;
      if (salesStage && c.salesStage !== salesStage) return false;
      if (priority && c.priority !== priority) return false;
      if (assignedRep && c.assignedRep !== assignedRep) return false;
      if (badge && !c.rankingBadge.includes(badge)) return false;
      return true;
    });

    filtered.sort((a, b) => {
      if (sortBy === "revenue_desc") return b.revenue100m - a.revenue100m || b.projectCount - a.projectCount;
      if (sortBy === "employee_desc") return b.employeeCount - a.employeeCount || b.projectCount - a.projectCount;
      if (sortBy === "career_desc") return b.careerYears - a.careerYears || b.projectCount - a.projectCount;
      if (sortBy === "expected_desc") return b.expectedAmount - a.expectedAmount;
      if (sortBy === "name_asc") return a.companyName.localeCompare(b.companyName, "ko");
      if (sortBy === "recent_desc") return String(b.updatedAt).localeCompare(String(a.updatedAt));
      return b.projectCount - a.projectCount || b.revenue100m - a.revenue100m;
    });

    return jsonRes({
      ok: true,
      accessPolicy: publicAccessPolicy,
      kpi,
      spotlights,
      filteredCount: filtered.length,
      companies: filtered,
    }, 200, { "cache-control": "public, max-age=10, stale-while-revalidate=60" });
  }

  // 4. Bulk Delete Companies (POST /api/partner/sales/companies/bulk-delete)
  if (subPath === "/companies/bulk-delete" && method === "POST") {
    cachedCompaniesAll = null;
    const body = await request.json().catch(() => ({}));
    const ids = Array.isArray(body.ids) ? body.ids.map((x) => String(x).trim()).filter(Boolean) : [];
    if (!ids.length) return jsonRes({ error: "삭제할 기업을 선택해 주세요." }, 400);
    for (const id of ids) {
      await env.DB.prepare("DELETE FROM kp_sales_logs WHERE company_id = ?").bind(id).run();
      await env.DB.prepare("DELETE FROM kp_sales_companies WHERE id = ?").bind(id).run();
    }
    return jsonRes({ ok: true, deletedCount: ids.length, message: `${ids.length}개 기업 정보가 삭제되었습니다.` });
  }

  // 5. Create Company (POST /api/partner/sales/companies)
  if (subPath === "/companies" && method === "POST") {
    cachedCompaniesAll = null;
    const body = await request.json().catch(() => ({}));
    const companyName = String(body.companyName || "").trim();
    if (!companyName) {
      return jsonRes({ error: "회사명은 필수 입력 항목입니다." }, 400);
    }
    const folioId = String(body.folioId || Math.floor(1100000 + Math.random() * 899999)).trim();
    const id = String(body.id || `CMP-${folioId}-${Date.now().toString(36).slice(-4).toUpperCase()}`);
    const companyType = String(body.companyType || "설계").trim();
    const ceoName = String(body.ceoName || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const website = String(body.website || "").trim();
    const region = String(body.region || "서울 강남구").trim();
    const address = String(body.address || region).trim();
    const specialties = String(body.specialties || "건축설계, 감리").trim();
    const employeeCount = Math.max(0, parseInt(body.employeeCount, 10) || 0);
    const employeeText = String(body.employeeText || (employeeCount ? `${employeeCount}인` : "")).trim();
    const careerYears = Math.max(0, parseInt(body.careerYears, 10) || 0);
    const careerText = String(body.careerText || (careerYears ? `${careerYears}년` : "")).trim();
    const projectCount = Math.max(0, parseInt(body.projectCount, 10) || 0);
    const revenue100m = Math.max(0, parseFloat(body.revenue100m) || 0);
    const revenueText = String(body.revenueText || (revenue100m ? `${revenue100m}억` : "")).trim();
    const buildingTypes = String(body.buildingTypes || "업무시설, 제2종근린생활시설").trim();
    const recentProject = String(body.recentProject || "").trim();
    const mainStructure = String(body.mainStructure || "철근콘크리트구조").trim();
    const mainPermitType = String(body.mainPermitType || "신축").trim();
    const rankingBadge = String(body.rankingBadge || "신규 등록").trim();
    const description = String(body.description || "").trim();
    const logoUrl = String(body.logoUrl || DEFAULT_COMPANY_AVATAR).trim();
    const sourceUrl = String(body.sourceUrl || (website ? `https://${website.replace(/^https?:\/\//, "")}` : "")).trim();
    const salesStage = String(body.salesStage || "LEAD").trim();
    const priority = String(body.priority || "NORMAL").trim();
    const assignedRep = String(body.assignedRep || "박영업 과장").trim();
    const targetProducts = String(body.targetProducts || "DAvHavE 795, DAvHavE 791").trim();
    const expectedAmount = Math.max(0, parseInt(body.expectedAmount, 10) || 30000000);
    const salesMemo = String(body.salesMemo || "").trim();
    const lastContactDate = String(body.lastContactDate || new Date().toISOString().slice(0, 10)).trim();
    const nextActionDate = String(body.nextActionDate || "").trim();
    const lat = parseFloat(body.lat) || 37.5172;
    const lng = parseFloat(body.lng) || 127.0473;
    const constructionStatus = String(body.constructionStatus || "착공").trim();
    const constructionPhase = String(body.constructionPhase || "착공 · 골조공사 진행중").trim();
    const progressRate = Math.min(100, Math.max(0, parseInt(body.progressRate, 10) || 55));
    const activeFloorArea = Math.max(2000, parseInt(body.activeFloorArea, 10) || 3500);
    const nowIso = new Date().toISOString();

    await env.DB.prepare(
      `INSERT INTO kp_sales_companies (
        id, folio_id, company_type, company_name, ceo_name, phone, email, website,
        region, address, specialties, employee_count, employee_text, career_years, career_text,
        project_count, revenue_100m, revenue_text, building_types, recent_project,
        main_structure, main_permit_type, ranking_badge, description, logo_url, source_url,
        sales_stage, priority, assigned_rep, target_products, expected_amount, sales_memo,
        last_contact_date, next_action_date, lat, lng, construction_status, construction_phase,
        progress_rate, active_floor_area, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        id, folioId, companyType, companyName, ceoName, phone, email, website,
        region, address, specialties, employeeCount, employeeText, careerYears, careerText,
        projectCount, revenue100m, revenueText, buildingTypes, recentProject,
        mainStructure, mainPermitType, rankingBadge, description, logoUrl, sourceUrl,
        salesStage, priority, assignedRep, targetProducts, expectedAmount, salesMemo,
        lastContactDate, nextActionDate, lat, lng, constructionStatus, constructionPhase,
        progressRate, activeFloorArea, nowIso, nowIso
      )
      .run();

    const createdRow = await env.DB.prepare("SELECT * FROM kp_sales_companies WHERE id = ?").bind(id).first();
    return jsonRes({
      ok: true,
      message: `[${companyName}] 기업 정보가 영업포털 마스터 DB에 등록되었습니다.`,
      company: mapCompanyRow(createdRow),
    }, 201);
  }

  // 6. Single Company Routes: GET / PUT / PATCH / DELETE /api/partner/sales/companies/:id
  const singleMatch = subPath.match(/^\/companies\/([^/]+)$/);
  if (singleMatch) {
    const companyId = decodeURIComponent(singleMatch[1]);
    const existing = await env.DB.prepare("SELECT * FROM kp_sales_companies WHERE id = ?").bind(companyId).first();
    if (!existing) {
      return jsonRes({ error: "해당 기업 정보를 찾을 수 없습니다." }, 404);
    }

    if (method === "GET") {
      const { results: logRows } = await env.DB.prepare(
        "SELECT * FROM kp_sales_logs WHERE company_id = ? ORDER BY created_at DESC"
      )
        .bind(companyId)
        .all();
      return jsonRes({
        ok: true,
        company: mapCompanyRow(existing),
        logs: (logRows || []).map((l) => ({
          id: l.id,
          companyId: l.company_id,
          actionType: l.action_type,
          summary: l.summary,
          actorName: l.actor_name,
          createdAt: l.created_at,
        })),
      });
    }

    if (method === "PUT" || method === "PATCH") {
      cachedCompaniesAll = null;
      const body = await request.json().catch(() => ({}));
      const cur = mapCompanyRow(existing);
      const companyType = body.companyType !== undefined ? String(body.companyType).trim() : cur.companyType;
      const companyName = body.companyName !== undefined ? String(body.companyName).trim() : cur.companyName;
      if (!companyName) return jsonRes({ error: "회사명은 비워둘 수 없습니다." }, 400);

      const ceoName = body.ceoName !== undefined ? String(body.ceoName).trim() : cur.ceoName;
      const phone = body.phone !== undefined ? String(body.phone).trim() : cur.phone;
      const email = body.email !== undefined ? String(body.email).trim() : cur.email;
      const website = body.website !== undefined ? String(body.website).trim() : cur.website;
      const region = body.region !== undefined ? String(body.region).trim() : cur.region;
      const address = body.address !== undefined ? String(body.address).trim() : cur.address;
      const specialties = body.specialties !== undefined ? String(body.specialties).trim() : cur.specialties;
      const employeeCount = body.employeeCount !== undefined ? Math.max(0, parseInt(body.employeeCount, 10) || 0) : cur.employeeCount;
      const employeeText = body.employeeText !== undefined ? String(body.employeeText).trim() : `${employeeCount}인`;
      const careerYears = body.careerYears !== undefined ? Math.max(0, parseInt(body.careerYears, 10) || 0) : cur.careerYears;
      const careerText = body.careerText !== undefined ? String(body.careerText).trim() : `${careerYears}년`;
      const projectCount = body.projectCount !== undefined ? Math.max(0, parseInt(body.projectCount, 10) || 0) : cur.projectCount;
      const revenue100m = body.revenue100m !== undefined ? Math.max(0, parseFloat(body.revenue100m) || 0) : cur.revenue100m;
      const revenueText = body.revenueText !== undefined ? String(body.revenueText).trim() : `${revenue100m}억`;
      const buildingTypes = body.buildingTypes !== undefined ? String(body.buildingTypes).trim() : cur.buildingTypes;
      const recentProject = body.recentProject !== undefined ? String(body.recentProject).trim() : cur.recentProject;
      const mainStructure = body.mainStructure !== undefined ? String(body.mainStructure).trim() : cur.mainStructure;
      const mainPermitType = body.mainPermitType !== undefined ? String(body.mainPermitType).trim() : cur.mainPermitType;
      const rankingBadge = body.rankingBadge !== undefined ? String(body.rankingBadge).trim() : cur.rankingBadge;
      const description = body.description !== undefined ? String(body.description).trim() : cur.description;
      const logoUrl = body.logoUrl !== undefined ? String(body.logoUrl).trim() : cur.logoUrl;
      const sourceUrl = body.sourceUrl !== undefined ? String(body.sourceUrl).trim() : cur.sourceUrl;
      const salesStage = body.salesStage !== undefined ? String(body.salesStage).trim() : cur.salesStage;
      const priority = body.priority !== undefined ? String(body.priority).trim() : cur.priority;
      const assignedRep = body.assignedRep !== undefined ? String(body.assignedRep).trim() : cur.assignedRep;
      const targetProducts = body.targetProducts !== undefined ? String(body.targetProducts).trim() : cur.targetProducts;
      const expectedAmount = body.expectedAmount !== undefined ? Math.max(0, parseInt(body.expectedAmount, 10) || 0) : cur.expectedAmount;
      const salesMemo = body.salesMemo !== undefined ? String(body.salesMemo).trim() : cur.salesMemo;
      const lastContactDate = body.lastContactDate !== undefined ? String(body.lastContactDate).trim() : cur.lastContactDate;
      const nextActionDate = body.nextActionDate !== undefined ? String(body.nextActionDate).trim() : cur.nextActionDate;
      const lat = body.lat !== undefined ? parseFloat(body.lat) || cur.lat : cur.lat;
      const lng = body.lng !== undefined ? parseFloat(body.lng) || cur.lng : cur.lng;
      const constructionStatus = body.constructionStatus !== undefined ? String(body.constructionStatus).trim() : cur.constructionStatus;
      const constructionPhase = body.constructionPhase !== undefined ? String(body.constructionPhase).trim() : cur.constructionPhase;
      const progressRate = body.progressRate !== undefined ? Math.min(100, Math.max(0, parseInt(body.progressRate, 10) || 0)) : cur.progressRate;
      const activeFloorArea = body.activeFloorArea !== undefined ? Math.max(0, parseInt(body.activeFloorArea, 10) || 0) : cur.activeFloorArea;
      const nowIso = new Date().toISOString();

      await env.DB.prepare(
        `UPDATE kp_sales_companies SET
          company_type = ?, company_name = ?, ceo_name = ?, phone = ?, email = ?, website = ?,
          region = ?, address = ?, specialties = ?, employee_count = ?, employee_text = ?,
          career_years = ?, career_text = ?, project_count = ?, revenue_100m = ?, revenue_text = ?,
          building_types = ?, recent_project = ?, main_structure = ?, main_permit_type = ?,
          ranking_badge = ?, description = ?, logo_url = ?, source_url = ?,
          sales_stage = ?, priority = ?, assigned_rep = ?, target_products = ?,
          expected_amount = ?, sales_memo = ?, last_contact_date = ?, next_action_date = ?,
          lat = ?, lng = ?, construction_status = ?, construction_phase = ?, progress_rate = ?,
          active_floor_area = ?, updated_at = ?
        WHERE id = ?`
      )
        .bind(
          companyType, companyName, ceoName, phone, email, website,
          region, address, specialties, employeeCount, employeeText,
          careerYears, careerText, projectCount, revenue100m, revenueText,
          buildingTypes, recentProject, mainStructure, mainPermitType,
          rankingBadge, description, logoUrl, sourceUrl,
          salesStage, priority, assignedRep, targetProducts,
          expectedAmount, salesMemo, lastContactDate, nextActionDate,
          lat, lng, constructionStatus, constructionPhase, progressRate,
          activeFloorArea, nowIso, companyId
        )
        .run();

      const updatedRow = await env.DB.prepare("SELECT * FROM kp_sales_companies WHERE id = ?").bind(companyId).first();
      return jsonRes({
        ok: true,
        message: `[${companyName}] 기업 정보가 업데이트되었습니다.`,
        company: mapCompanyRow(updatedRow),
      });
    }

    if (method === "DELETE") {
      cachedCompaniesAll = null;
      await env.DB.prepare("DELETE FROM kp_sales_logs WHERE company_id = ?").bind(companyId).run();
      await env.DB.prepare("DELETE FROM kp_sales_companies WHERE id = ?").bind(companyId).run();
      return jsonRes({
        ok: true,
        message: `[${existing.company_name}] 기업 정보가 삭제되었습니다.`,
      });
    }
  }

  // 7. Add Sales Activity Log (POST /api/partner/sales/companies/:id/logs)
  const logMatch = subPath.match(/^\/companies\/([^/]+)\/logs$/);
  if (logMatch && method === "POST") {
    const companyId = decodeURIComponent(logMatch[1]);
    const body = await request.json().catch(() => ({}));
    const summary = String(body.summary || "").trim();
    if (!summary) return jsonRes({ error: "영업 활동 내용을 입력해 주세요." }, 400);
    const actionType = String(body.actionType || "NOTE").trim();
    const actorName = String(body.actorName || "박영업 과장").trim();
    const logId = `SLG-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const nowIso = new Date().toISOString();
    const today = nowIso.slice(0, 10);

    await env.DB.prepare(
      "INSERT INTO kp_sales_logs (id, company_id, action_type, summary, actor_name, created_at) VALUES (?, ?, ?, ?, ?, ?)"
    )
      .bind(logId, companyId, actionType, summary, actorName, nowIso)
      .run();

    await env.DB.prepare("UPDATE kp_sales_companies SET last_contact_date = ?, updated_at = ? WHERE id = ?")
      .bind(today, nowIso, companyId)
      .run();

    return jsonRes({
      ok: true,
      log: { id: logId, companyId, actionType, summary, actorName, createdAt: nowIso },
    }, 201);
  }

  // 8. Delete Sales Activity Log (DELETE /api/partner/sales/logs/:logId)
  const delLogMatch = subPath.match(/^\/logs\/([^/]+)$/);
  if (delLogMatch && method === "DELETE") {
    const logId = decodeURIComponent(delLogMatch[1]);
    await env.DB.prepare("DELETE FROM kp_sales_logs WHERE id = ?").bind(logId).run();
    return jsonRes({ ok: true });
  }

  // =========================================================================
  // 9. Building Permits >= 2,000㎡ DB & Map CRUD Endpoints (/api/partner/sales/permits)
  // =========================================================================
  if (subPath === "/permits" && method === "GET") {
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const sido = (url.searchParams.get("sido") || "").trim();
    const constructionStatus = (url.searchParams.get("constructionStatus") || "").trim();
    const buildingUse = (url.searchParams.get("buildingUse") || "").trim();
    const structureType = (url.searchParams.get("structureType") || "").trim();
    const permitType = (url.searchParams.get("permitType") || "").trim();
    const minFloorArea = Number(url.searchParams.get("minFloorArea") || 2000);
    const maxFloorArea = Number(url.searchParams.get("maxFloorArea") || 0);
    const salesStage = (url.searchParams.get("salesStage") || "").trim();
    const assignedRep = (url.searchParams.get("assignedRep") || "").trim();
    const sortBy = (url.searchParams.get("sortBy") || "area_desc").trim();

    const now = Date.now();
    let allPermits = (now - cachedPermitsTime < 60000 && cachedPermitsAll) ? cachedPermitsAll : null;
    if (!allPermits) {
      const { results } = await env.DB.prepare("SELECT * FROM kp_sales_permits").all();
      allPermits = (results || []).map(mapPermitRow);
      cachedPermitsAll = allPermits;
      cachedPermitsTime = now;
    }

    // Region breakdown across South Korea
    const regionMap = {};
    for (const p of allPermits) {
      if (!regionMap[p.sido]) {
        regionMap[p.sido] = { sido: p.sido, count: 0, totalArea: 0, lat: p.lat, lng: p.lng };
      }
      regionMap[p.sido].count += 1;
      regionMap[p.sido].totalArea += p.totalFloorArea;
    }

    const permitKpi = {
      totalCount: allPermits.length,
      totalFloorAreaSum: allPermits.reduce((s, p) => s + p.totalFloorArea, 0),
      totalEstimatedCost100m: Number(allPermits.reduce((s, p) => s + p.estimatedCost100m, 0).toFixed(1)),
      totalExpectedAmount: allPermits.reduce((s, p) => s + p.expectedAmount, 0),
      statusCounts: {
        허가: allPermits.filter((p) => p.constructionStatus === "허가").length,
        착공: allPermits.filter((p) => p.constructionStatus === "착공").length,
        사용승인: allPermits.filter((p) => p.constructionStatus === "사용승인").length,
        외장적기: allPermits.filter((p) => p.constructionPhase.includes("영업적기")).length,
      },
      regionBreakdown: Object.values(regionMap).sort((a, b) => b.count - a.count),
      topScaleProjects: [...allPermits].sort((a, b) => b.totalFloorArea - a.totalFloorArea).slice(0, 5),
    };

    const filtered = allPermits.filter((p) => {
      if (p.totalFloorArea < minFloorArea) return false;
      if (maxFloorArea > 0 && p.totalFloorArea > maxFloorArea) return false;
      if (q) {
        const hay = `${p.projectName} ${p.address} ${p.sido} ${p.sigungu} ${p.buildingUse} ${p.structureType} ${p.architectName} ${p.builderName} ${p.supervisorName} ${p.constructionStatus} ${p.constructionPhase} ${p.targetProducts} ${p.salesMemo}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (sido && p.sido !== sido && !p.address.includes(sido)) return false;
      if (constructionStatus) {
        if (constructionStatus === "외장적기") {
          if (!p.constructionPhase.includes("영업적기")) return false;
        } else if (p.constructionStatus !== constructionStatus) {
          return false;
        }
      }
      if (buildingUse && !p.buildingUse.includes(buildingUse)) return false;
      if (structureType && !p.structureType.includes(structureType)) return false;
      if (permitType && p.permitType !== permitType) return false;
      if (salesStage && p.salesStage !== salesStage) return false;
      if (assignedRep && p.assignedRep !== assignedRep) return false;
      return true;
    });

    filtered.sort((a, b) => {
      if (sortBy === "cost_desc") return b.estimatedCost100m - a.estimatedCost100m || b.totalFloorArea - a.totalFloorArea;
      if (sortBy === "progress_desc") return b.progressRate - a.progressRate || b.totalFloorArea - a.totalFloorArea;
      if (sortBy === "permit_date_desc") return String(b.permitDate).localeCompare(String(a.permitDate));
      if (sortBy === "expected_desc") return b.expectedAmount - a.expectedAmount;
      return b.totalFloorArea - a.totalFloorArea;
    });

    return jsonRes({
      ok: true,
      accessPolicy: publicAccessPolicy,
      kpi: permitKpi,
      filteredCount: filtered.length,
      permits: filtered,
    }, 200, { "cache-control": "public, max-age=10, stale-while-revalidate=60" });
  }

  // Create Permit (POST /api/partner/sales/permits)
  if (subPath === "/permits" && method === "POST") {
    cachedPermitsAll = null;
    const body = await request.json().catch(() => ({}));
    const projectName = String(body.projectName || "").trim();
    if (!projectName) {
      return jsonRes({ error: "현장/프로젝트명은 필수 입력 항목입니다." }, 400);
    }
    const id = String(body.id || `PRM-${Date.now().toString(36).toUpperCase()}`);
    const permitCode = String(body.permitCode || `b_${Date.now()}`).trim();
    const address = String(body.address || "경기 화성시 동탄대로").trim();
    const sido = String(body.sido || address.split(/\s+/)[0].slice(0, 2) || "경기").trim();
    const sigungu = String(body.sigungu || address.split(/\s+/)[1] || "").trim();
    const lat = parseFloat(body.lat) || 37.2005;
    const lng = parseFloat(body.lng) || 127.0952;
    const buildingUse = String(body.buildingUse || "업무시설").trim();
    const structureType = String(body.structureType || "철근콘크리트구조").trim();
    const permitType = String(body.permitType || "신축").trim();
    const totalFloorArea = Math.max(2000, parseInt(body.totalFloorArea, 10) || 2500);
    const totalFloorAreaText = `${totalFloorArea.toLocaleString()}㎡`;
    const floorsText = String(body.floorsText || "지하1층 / 5층").trim();
    const estimatedCost100m = Math.max(0, parseFloat(body.estimatedCost100m) || Number((totalFloorArea * 0.022).toFixed(1)));
    const estimatedCostText = `${estimatedCost100m.toLocaleString()}억`;
    const officialLandPriceText = String(body.officialLandPriceText || "-").trim();
    const estimatedLandValueText = String(body.estimatedLandValueText || "-").trim();
    const architectName = String(body.architectName || "(주)종합건축사사무소").trim();
    const builderName = String(body.builderName || "시공사선정중").trim();
    const supervisorName = String(body.supervisorName || architectName).trim();
    const developerType = String(body.developerType || "일반법인").trim();
    const constructionStatus = String(body.constructionStatus || "착공").trim();
    const constructionPhase = String(
      body.constructionPhase ||
        (constructionStatus === "허가"
          ? "인허가완료 · 착공준비"
          : constructionStatus === "사용승인"
          ? "사용승인 · 준공완료"
          : "착공 · 외장/커튼월/실란트 시공중 (영업적기)")
    ).trim();
    const progressRate =
      body.progressRate !== undefined
        ? Math.min(100, Math.max(0, parseInt(body.progressRate, 10) || 0))
        : constructionStatus === "허가"
        ? 15
        : constructionStatus === "사용승인"
        ? 100
        : 75;
    const permitDate = String(body.permitDate || new Date().toISOString().slice(0, 10).replace(/-/g, ".")).trim();
    const startDate = String(body.startDate || permitDate).trim();
    const approvalDate = String(body.approvalDate || "-").trim();
    const salesStage = String(body.salesStage || "SPEC_IN").trim();
    const assignedRep = String(body.assignedRep || "박영업 과장").trim();
    const targetProducts = String(body.targetProducts || "DAvHavE 795, DAvHavE 791").trim();
    const expectedAmount = Math.max(0, parseInt(body.expectedAmount, 10) || Math.round(totalFloorArea * 6500));
    const salesMemo = String(body.salesMemo || "").trim();
    const nowIso = new Date().toISOString();

    await env.DB.prepare(
      `INSERT INTO kp_sales_permits (
        id, permit_code, project_name, address, sido, sigungu, lat, lng,
        building_use, structure_type, permit_type, total_floor_area, total_floor_area_text,
        floors_text, estimated_cost_100m, estimated_cost_text, official_land_price_text,
        estimated_land_value_text, architect_name, builder_name, supervisor_name, developer_type,
        construction_status, construction_phase, progress_rate, permit_date, start_date, approval_date,
        sales_stage, assigned_rep, target_products, expected_amount, sales_memo, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        id, permitCode, projectName, address, sido, sigungu, lat, lng,
        buildingUse, structureType, permitType, totalFloorArea, totalFloorAreaText,
        floorsText, estimatedCost100m, estimatedCostText, officialLandPriceText,
        estimatedLandValueText, architectName, builderName, supervisorName, developerType,
        constructionStatus, constructionPhase, progressRate, permitDate, startDate, approvalDate,
        salesStage, assignedRep, targetProducts, expectedAmount, salesMemo, nowIso, nowIso
      )
      .run();

    const createdRow = await env.DB.prepare("SELECT * FROM kp_sales_permits WHERE id = ?").bind(id).first();
    return jsonRes(
      {
        ok: true,
        message: `[${projectName}] 대형 인허가 현장(${totalFloorAreaText})이 등록되었습니다.`,
        permit: mapPermitRow(createdRow),
      },
      201
    );
  }

  // Single Permit Routes: GET / PUT / PATCH / DELETE /api/partner/sales/permits/:id
  const permitMatch = subPath.match(/^\/permits\/([^/]+)$/);
  if (permitMatch) {
    const permitId = decodeURIComponent(permitMatch[1]);
    const existing = await env.DB.prepare("SELECT * FROM kp_sales_permits WHERE id = ?").bind(permitId).first();
    if (!existing) {
      return jsonRes({ error: "해당 인허가 현장 정보를 찾을 수 없습니다." }, 404);
    }

    if (method === "GET") {
      return jsonRes({ ok: true, permit: mapPermitRow(existing) });
    }

    if (method === "PUT" || method === "PATCH") {
      cachedPermitsAll = null;
      const body = await request.json().catch(() => ({}));
      const cur = mapPermitRow(existing);
      const projectName = body.projectName !== undefined ? String(body.projectName).trim() : cur.projectName;
      if (!projectName) return jsonRes({ error: "현장명은 비워둘 수 없습니다." }, 400);

      const address = body.address !== undefined ? String(body.address).trim() : cur.address;
      const sido = body.sido !== undefined ? String(body.sido).trim() : cur.sido;
      const sigungu = body.sigungu !== undefined ? String(body.sigungu).trim() : cur.sigungu;
      const lat = body.lat !== undefined ? parseFloat(body.lat) || cur.lat : cur.lat;
      const lng = body.lng !== undefined ? parseFloat(body.lng) || cur.lng : cur.lng;
      const buildingUse = body.buildingUse !== undefined ? String(body.buildingUse).trim() : cur.buildingUse;
      const structureType = body.structureType !== undefined ? String(body.structureType).trim() : cur.structureType;
      const permitType = body.permitType !== undefined ? String(body.permitType).trim() : cur.permitType;
      const totalFloorArea =
        body.totalFloorArea !== undefined ? Math.max(2000, parseInt(body.totalFloorArea, 10) || 2000) : cur.totalFloorArea;
      const totalFloorAreaText = `${totalFloorArea.toLocaleString()}㎡`;
      const floorsText = body.floorsText !== undefined ? String(body.floorsText).trim() : cur.floorsText;
      const estimatedCost100m =
        body.estimatedCost100m !== undefined ? Math.max(0, parseFloat(body.estimatedCost100m) || 0) : cur.estimatedCost100m;
      const estimatedCostText = `${estimatedCost100m.toLocaleString()}억`;
      const officialLandPriceText =
        body.officialLandPriceText !== undefined ? String(body.officialLandPriceText).trim() : cur.officialLandPriceText;
      const estimatedLandValueText =
        body.estimatedLandValueText !== undefined ? String(body.estimatedLandValueText).trim() : cur.estimatedLandValueText;
      const architectName = body.architectName !== undefined ? String(body.architectName).trim() : cur.architectName;
      const builderName = body.builderName !== undefined ? String(body.builderName).trim() : cur.builderName;
      const supervisorName = body.supervisorName !== undefined ? String(body.supervisorName).trim() : cur.supervisorName;
      const developerType = body.developerType !== undefined ? String(body.developerType).trim() : cur.developerType;
      const constructionStatus =
        body.constructionStatus !== undefined ? String(body.constructionStatus).trim() : cur.constructionStatus;
      let constructionPhase =
        body.constructionPhase !== undefined ? String(body.constructionPhase).trim() : cur.constructionPhase;
      let progressRate =
        body.progressRate !== undefined ? Math.min(100, Math.max(0, parseInt(body.progressRate, 10) || 0)) : cur.progressRate;

      // If only constructionStatus was quick-updated, sync phase & progressRate automatically
      if (body.constructionStatus !== undefined && body.constructionPhase === undefined) {
        if (constructionStatus === "허가") {
          constructionPhase = "인허가완료 · 착공준비";
          progressRate = 15;
        } else if (constructionStatus === "착공") {
          constructionPhase = "착공 · 외장/커튼월/실란트 시공중 (영업적기)";
          progressRate = 75;
        } else if (constructionStatus === "사용승인") {
          constructionPhase = "사용승인 · 준공완료";
          progressRate = 100;
        }
      }

      const permitDate = body.permitDate !== undefined ? String(body.permitDate).trim() : cur.permitDate;
      const startDate = body.startDate !== undefined ? String(body.startDate).trim() : cur.startDate;
      const approvalDate = body.approvalDate !== undefined ? String(body.approvalDate).trim() : cur.approvalDate;
      const salesStage = body.salesStage !== undefined ? String(body.salesStage).trim() : cur.salesStage;
      const assignedRep = body.assignedRep !== undefined ? String(body.assignedRep).trim() : cur.assignedRep;
      const targetProducts = body.targetProducts !== undefined ? String(body.targetProducts).trim() : cur.targetProducts;
      const expectedAmount =
        body.expectedAmount !== undefined ? Math.max(0, parseInt(body.expectedAmount, 10) || 0) : cur.expectedAmount;
      const salesMemo = body.salesMemo !== undefined ? String(body.salesMemo).trim() : cur.salesMemo;
      const nowIso = new Date().toISOString();

      await env.DB.prepare(
        `UPDATE kp_sales_permits SET
          project_name = ?, address = ?, sido = ?, sigungu = ?, lat = ?, lng = ?,
          building_use = ?, structure_type = ?, permit_type = ?, total_floor_area = ?, total_floor_area_text = ?,
          floors_text = ?, estimated_cost_100m = ?, estimated_cost_text = ?,
          official_land_price_text = ?, estimated_land_value_text = ?,
          architect_name = ?, builder_name = ?, supervisor_name = ?, developer_type = ?,
          construction_status = ?, construction_phase = ?, progress_rate = ?,
          permit_date = ?, start_date = ?, approval_date = ?,
          sales_stage = ?, assigned_rep = ?, target_products = ?, expected_amount = ?, sales_memo = ?, updated_at = ?
        WHERE id = ?`
      )
        .bind(
          projectName, address, sido, sigungu, lat, lng,
          buildingUse, structureType, permitType, totalFloorArea, totalFloorAreaText,
          floorsText, estimatedCost100m, estimatedCostText,
          officialLandPriceText, estimatedLandValueText,
          architectName, builderName, supervisorName, developerType,
          constructionStatus, constructionPhase, progressRate,
          permitDate, startDate, approvalDate,
          salesStage, assignedRep, targetProducts, expectedAmount, salesMemo, nowIso,
          permitId
        )
        .run();

      const updatedRow = await env.DB.prepare("SELECT * FROM kp_sales_permits WHERE id = ?").bind(permitId).first();
      return jsonRes({
        ok: true,
        message: `[${projectName}] 현장 정보 및 공사진행상황이 업데이트되었습니다.`,
        permit: mapPermitRow(updatedRow),
      });
    }

    if (method === "DELETE") {
      cachedPermitsAll = null;
      await env.DB.prepare("DELETE FROM kp_sales_permits WHERE id = ?").bind(permitId).run();
      return jsonRes({
        ok: true,
        message: `[${existing.project_name}] 인허가 현장 정보가 삭제되었습니다.`,
      });
    }
  }

  return jsonRes({ error: `Unknown sales portal API endpoint: ${method} ${subPath}` }, 404);
}
