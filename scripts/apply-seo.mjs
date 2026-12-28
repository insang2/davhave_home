// node scripts/apply-seo.mjs
// content/education-seo/*.md를 운영 posts 갱신 SQL로 변환한다.
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const sourceDir = "content/education-seo";
const outputFile = "scratch/seo/apply.sql";
const quote = (value) => `'${String(value).replace(/'/g, "''")}'`;
const files = fs
  .readdirSync(sourceDir)
  .filter((file) => file.endsWith(".md"))
  .sort();
const errors = [];
const statements = [];

for (const file of files) {
  const slug = path.basename(file, ".md");
  const content = fs.readFileSync(path.join(sourceDir, file), "utf8").trim() + "\n";
  if (content.length < 2600) errors.push(`${file}: 순수 텍스트 ${content.length}자`);
  if ((content.match(/^```/gm) || []).length % 2 !== 0) {
    errors.push(`${file}: 코드 펜스 오류`);
  }
  statements.push(
    `UPDATE posts SET content_md=${quote(content)}, content_html=${quote(
      marked.parse(content),
    )}, updated_at=datetime('now') WHERE slug=${quote(slug)};`,
  );
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  fs.mkdirSync(path.dirname(outputFile), { recursive: true });
  fs.writeFileSync(outputFile, statements.join("\n") + "\n");
  console.log(`files ${files.length}, SQL ${statements.length}, output ${outputFile}`);
}
