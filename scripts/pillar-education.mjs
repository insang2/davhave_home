// node scripts/pillar-education.mjs <current.json>
// 대표 레슨에 정의 문장(첫머리), 비교표와 공식 출처를 더한다. 이미 있으면 건너뛴다.
import fs from "node:fs";
import { marked } from "marked";
const d = fs.readFileSync(process.argv[2], "utf8");
const rows = JSON.parse(d.slice(d.indexOf("[")))[0].results;
const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const out = [];
for (const b of fs.readFileSync("content/education-unique/pillar.md", "utf8").split(/^=== /m).slice(1)) {
  const slug = b.slice(0, b.indexOf("\n")).trim();
  const [def, rest] = b.slice(b.indexOf("\n") + 1).split("---table\n");
  const [table, src] = rest.split("---src\n");
  const r = rows.find((x) => x.slug === slug);
  if (!r) throw new Error("레슨 없음 " + slug);
  if (r.content_md.includes("## 한눈에 비교")) continue;
  const extra = `## 한눈에 비교\n\n${table.trim()}\n\n## 참고 자료\n\n${src.trim()}`;
  const at = r.content_md.indexOf("\n---\n");
  const body = at < 0 ? `${r.content_md.trim()}\n\n${extra}\n` : `${r.content_md.slice(0, at).trim()}\n\n${extra}\n${r.content_md.slice(at)}`;
  const md = `${def.trim()}\n\n${body}`;
  out.push(`UPDATE posts SET content_md=${q(md)}, content_html=${q(marked.parse(md))}, updated_at=datetime('now') WHERE kind='education' AND slug=${q(slug)};`);
}
fs.writeFileSync("scratch/edu/pillar.sql", out.join("\n") + "\n");
console.log("대상", out.length);
