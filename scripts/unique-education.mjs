// node scripts/unique-education.mjs <category> <backup.json>
// 여러 레슨이 공유하던 상용구 절을 걷어내고 레슨별 해설을 넣은 뒤 보강 블록을 덧붙인다.
import fs from "node:fs";
import { marked } from "marked";
const [cat, backup] = process.argv.slice(2);
const blocks = (f) => Object.fromEntries(fs.readFileSync(f, "utf8").split(/^=== /m).slice(1)
  .map((b) => [b.slice(0, b.indexOf("\n")).trim(), b.slice(b.indexOf("\n") + 1).trim()]));
const d = fs.readFileSync(backup, "utf8");
const rows = JSON.parse(d.slice(d.indexOf("[")))[0].results.filter((r) => r.category === cat);
const count = {};
for (const r of rows) for (const l of new Set(r.content_md.split("\n"))) if (l.trim()) count[l] = (count[l] || 0) + 1;
const unique = blocks(`content/education-unique/${cat}.md`), boost = blocks(`content/education-boost/${cat}.md`);
const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const out = [], finals = [];
for (const r of rows) {
  const key = r.slug.split("-")[0];
  if (!unique[key] || !boost[r.slug]) throw new Error("블록 없음 " + r.slug);
  // 코드 펜스 밖의 ## / ### 제목에서만 절을 나눈다
  const secs = [[]]; let fence = false;
  for (const l of r.content_md.split("\n")) {
    if (l.startsWith("```")) fence = !fence;
    if (!fence && /^#{2,3} /.test(l)) secs.push([]);
    secs.at(-1).push(l);
  }
  const kept = secs.filter((s) => {
    const body = s.filter((l) => l.trim() && l.trim() !== "---" && !/^#{2,3} /.test(l));
    // 본문이 제목만 바꾼 상용구 도입문 한 줄인 절도 제거
  if (count[s[0]] >= 3 && body.length <= 1) return false;
  return body.length && body.filter((l) => count[l] >= 3).length / body.length < 0.6;
  }).map((s) => s.join("\n").replace(/\n---\s*$/, "").trim());
  const md = `${kept.join("\n\n")}\n\n## 깊이 보기\n\n${unique[key]}\n\n---\n\n${boost[r.slug]}\n`;
  finals.push(md);
  out.push(`UPDATE posts SET content_md=${q(md)}, content_html=${q(marked.parse(md))}, updated_at=datetime('now') WHERE kind='education' AND slug=${q(r.slug)};`);
}
fs.writeFileSync(`scratch/edu/unique-${cat}.sql`, out.join("\n") + "\n");
const sh = (m) => { const w = m.split(/\s+/); return new Set(w.slice(3).map((_, i) => w.slice(i, i + 4).join(" "))); };
const S = finals.map(sh); let dup = 0, max = 0;
S.forEach((a, i) => S.slice(i + 1).forEach((b) => { const n = [...a].filter((x) => b.has(x)).length; const j = n / (a.size + b.size - n); max = Math.max(max, j); if (j > 0.5) dup++; }));
const odd = finals.filter((m) => (m.match(/^```/gm) || []).length % 2).length;
console.log(cat, rows.length, "유사도>0.5", dup, "최대", max.toFixed(2), "펜스오류", odd, "평균길이", Math.round(finals.join("").length / finals.length));
