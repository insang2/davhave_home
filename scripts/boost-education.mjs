// 사용: node scripts/boost-education.mjs <category>  (content/education-boost/<category>.md → SQL)
// 형식: "=== slug" 줄로 레슨을 나누고, 그 아래 마크다운을 백업 원문 끝에 덧붙인다. 초안은 공개로 바꾼다.
import fs from "node:fs";
import { marked } from "marked";

const cat = process.argv[2];
const dump = fs.readFileSync("scratch/edu/backup-2026-12-25.json", "utf8");
const rows = JSON.parse(dump.slice(dump.indexOf("[")))[0].results;
const q = (s) => "'" + String(s).replaceAll("'", "''") + "'";
const blocks = fs.readFileSync(`content/education-boost/${cat}.md`, "utf8").split(/^=== /m).slice(1);
const sql = blocks.map((b) => {
  const slug = b.slice(0, b.indexOf("\n")).trim();
  const add = b.slice(b.indexOf("\n") + 1).trim();
  const row = rows.find((r) => r.category === cat && r.slug === slug);
  if (!row) throw new Error("없는 slug: " + slug);
  const md = `${row.content_md.trim()}\n\n---\n\n${add}\n`;
  return `UPDATE posts SET content_md=${q(md)}, content_html=${q(marked.parse(md))}, status='published', published_at=COALESCE(published_at, datetime('now')), updated_at=datetime('now') WHERE kind='education' AND category=${q(cat)} AND slug=${q(slug)};`;
});
fs.writeFileSync(`scratch/edu/${cat}.sql`, sql.join("\n"));
const missing = rows.filter((r) => r.category === cat && !blocks.some((b) => b.startsWith(r.slug + "\n")));
console.log(`${cat}: ${sql.length}개 반영 SQL, 남은 레슨 ${missing.length}개`);
