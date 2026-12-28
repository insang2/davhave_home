import { escapeHtml } from "./render.js";

// 가이드 데이터 형식: { sections: [[제목, 본문]], faq: [[질문, 답]] }
// 본문은 빈 줄로 문단을 나누고, "- "로 시작하는 줄 묶음은 목록이 된다.
const STYLE = `
  .guide{max-width:820px;margin:3rem auto;text-align:left;}
  .hub .guide{padding:0 1.2rem;}
  .guide h2{font-family:var(--font);font-size:1.25rem;margin:2.4rem 0 .8rem;color:var(--text);}
  .guide h3{font-family:var(--font);font-size:1rem;margin:1.5rem 0 .4rem;color:var(--text);}
  .guide p,.guide li{color:var(--muted);font-size:.96rem;line-height:1.8;}
  .guide p{margin:0 0 .9rem;}
  .guide ul{margin:0 0 .9rem;padding-left:1.2rem;}
`;

function block(text) {
  return text
    .split("\n\n")
    .map((part) =>
      part.startsWith("- ")
        ? `<ul>${part.split("\n").map((l) => `<li>${escapeHtml(l.slice(2))}</li>`).join("")}</ul>`
        : `<p>${escapeHtml(part)}</p>`
    )
    .join("");
}

export function renderGuide(guide) {
  if (!guide) return "";
  const sections = guide.sections.map(([h, body]) => `<h2>${escapeHtml(h)}</h2>${block(body)}`).join("");
  const faq = guide.faq?.length
    ? `<h2>자주 묻는 질문</h2>${guide.faq.map(([q, a]) => `<h3>${escapeHtml(q)}</h3>${block(a)}`).join("")}`
    : "";
  return `<style>${STYLE}</style><section class="guide">${sections}${faq}</section>`;
}
