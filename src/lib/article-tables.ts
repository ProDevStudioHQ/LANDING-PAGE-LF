// Tables inside CRM articles arrive as bare <table> markup and were wider than a
// phone screen. This gives them the same wrapper as the tables written in code
// (.article-table in globals.css): on a phone each row becomes a small card, so
// every cell needs the name of its column in `data-label`.

const escapeAttr = (s: string) => s.replace(/"/g, "&quot;").replace(/</g, "&lt;");
const text = (html: string) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

export function wrapArticleTables(html: string, lang: "en" | "fr"): string {
  return html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (table) => {
    const head = table.match(/<thead\b[^>]*>[\s\S]*?<\/thead>/i)?.[0] ?? "";
    const labels = [...head.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => text(m[1]));
    const labelled = labels.length
      ? table.replace(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi, (row) => {
          let i = 0;
          return row.replace(/<td\b([^>]*)>([\s\S]*?)<\/td>/gi, (_cell, attrs: string, content: string) => {
            const col = i++;
            // First cell names the row.
            if (col === 0) return `<th scope="row"${attrs}>${content}</th>`;
            return `<td${attrs} data-label="${escapeAttr(labels[col] ?? "")}">${content}</td>`;
          });
        })
      : table;
    const name = lang === "fr" ? "Tableau" : "Table";
    return `<div class="article-table" role="region" aria-label="${name}${labels.length ? `: ${escapeAttr(labels.filter(Boolean).join(", "))}` : ""}" tabindex="0">${labelled}</div>`;
  });
}
