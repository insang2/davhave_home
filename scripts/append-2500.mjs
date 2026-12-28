// node scripts/append-2500.mjs [backup.json]
// content/education-2500/*.md 의 "=== slug" 블록을 백업 본문 뒤에 붙여 UPDATE SQL을 만든다. 같은 백업이면 여러 번 적용해도 결과가 같다.
import fs from "node:fs";
import { marked } from "marked";
const backup = process.argv[2] || "scratch/edu2500/backup-posts.json";
const d = fs.readFileSync(backup, "utf8");
const rows = JSON.parse(d.slice(d.indexOf("[")))[0].results;
const bySlug = new Map(rows.map((r) => [r.slug, r]));
const add = new Map(), errs = [];
for (const f of fs.readdirSync("content/education-2500").filter((f) => f.endsWith(".md")).sort())
  for (const b of fs.readFileSync(`content/education-2500/${f}`, "utf8").split(/^=== /m).slice(1)) {
    const i = b.indexOf("\n"), slug = b.slice(0, i).trim(), md = b.slice(i + 1).trim();
    if (!bySlug.has(slug)) errs.push(`${f}: 없는 slug ${slug}`);
    if (add.has(slug)) errs.push(`${f}: 중복 ${slug}`);
    if ((md.match(/^```/gm) || []).length % 2) errs.push(`${f}: 코드 펜스 오류 ${slug}`);
    add.set(slug, md);
  }
// content/education-fixes/<slug>.md 가 있으면 백업 본문 대신 쓴다(오류 수정본).
const fixes = new Map(fs.readdirSync("content/education-fixes").filter((f) => f.endsWith(".md")).map((f) => [f.slice(0, -3), fs.readFileSync(`content/education-fixes/${f}`, "utf8")]));
for (const [slug, md] of fixes) {
  if (!bySlug.has(slug)) errs.push(`fixes: 없는 slug ${slug}`);
  if ((md.match(/^```/gm) || []).length % 2) errs.push(`fixes: 코드 펜스 오류 ${slug}`);
}
const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const sql = [...new Set([...add.keys(), ...fixes.keys()])].filter((s) => bySlug.has(s)).map((slug) => {
  const full = `${[(fixes.get(slug) ?? bySlug.get(slug).content_md).trim(), add.get(slug)].filter(Boolean).join("\n\n")}\n`;
  return `UPDATE posts SET content_md=${q(full)}, content_html=${q(marked.parse(full))}, updated_at=datetime('now') WHERE slug=${q(slug)};`;
});
// content/education-fixes/titles.json: { "<slug>": "새 제목" }
const tf = "content/education-fixes/titles.json";
if (fs.existsSync(tf)) for (const [slug, title] of Object.entries(JSON.parse(fs.readFileSync(tf, "utf8"))))
  sql.push(`UPDATE posts SET title=${q(title)}, updated_at=datetime('now') WHERE slug=${q(slug)};`);
fs.writeFileSync("scratch/edu2500/apply.sql", sql.join("\n") + "\n");
// 로컬 검증용: 운영 글 전체를 넣는 시드
fs.writeFileSync("scratch/edu2500/seed-local.sql", rows.map((r) => `INSERT OR IGNORE INTO posts (kind,category,slug,title,content_md,content_html,status,published_at) VALUES (${q(r.kind)},${r.category == null ? "NULL" : q(r.category)},${q(r.slug)},${q(r.title)},${q(r.content_md)},${q(marked.parse(r.content_md))},'published',datetime('now'));`).join("\n") + "\n");
// 블록 간 반복 문장
const seen = new Map();
for (const [s, md] of add) for (const l of new Set(md.split("\n").map((l) => l.trim()).filter((l) => l.length > 40 && !l.startsWith("|")))) seen.set(l, [...(seen.get(l) || []), s]);
const rep = [...seen].filter(([, v]) => v.length >= 4);
console.log("블록", add.size, "SQL", sql.length, "오류", errs.length, errs.slice(0, 10), "4글 이상 반복 문장", rep.length);
rep.slice(0, 8).forEach(([l, v]) => console.log(v.length, l.slice(0, 100)));
