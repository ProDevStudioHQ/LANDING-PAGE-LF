// ─────────────────────────────────────────────────────────────────────────
// Placeholder guard for CMS/CRM content.
//
// The CRM's writing pipeline inserts drafting prompts such as
//   [YOUR EXPERIENCE: add your real example, client story, screenshot, or project result here]
// and six published posts went live with them still in the body (SEO audit,
// 29 Nov 2026). This module is the ONE list of placeholder patterns, used by:
//   - the blog renderer (src/app/(article)/blog/[slug]/page.tsx): strips them from
//     the HTML before it is served and logs a warning;
//   - the CRM revalidate webhook (src/app/api/revalidate/route.ts): returns a
//     warning to the CRM when a just-published post contains one;
//   - `npm run check:content` (scripts/check-content-placeholders.mjs): scans
//     every published post and exits non-zero if any placeholder is live.
//
// Stripping never writes replacement text: a placeholder is removed, and an
// element left empty by the removal is removed with it. Nothing is invented.
//
// No imports and only erasable TypeScript, so Node can load this file directly
// (type stripping) from the CLI script.
// ─────────────────────────────────────────────────────────────────────────

export type PlaceholderRule = {
  id: string;
  description: string;
  /** Global regex. */
  pattern: RegExp;
  /**
   * true: safe to remove on render (an unambiguous drafting marker).
   * false: report only — the word may be legitimate prose, so a human decides.
   */
  strip: boolean;
};

// Keywords that open a bracketed drafting instruction: [YOUR …], [ADD …],
// [INSERT …], [TODO …], [PLACEHOLDER …], [TBD], [FILL IN …], [REPLACE …] …
const DIRECTIVE_WORDS = [
  "YOUR",
  "ADD",
  "INSERT",
  "TODO",
  "TO DO",
  "PLACEHOLDER",
  "TBD",
  "TBC",
  "FILL IN",
  "FILL",
  "REPLACE",
  "CLIENT NAME",
  "COMPANY NAME",
  "EXAMPLE HERE",
  "NOTE TO",
];

export const PLACEHOLDER_RULES: PlaceholderRule[] = [
  {
    id: "bracket-directive",
    description: "Bracketed drafting instruction, e.g. [YOUR EXPERIENCE: …] or [INSERT …]",
    // Brackets contain no HTML (`<`) so the match never spans elements.
    pattern: new RegExp(`\\[\\s*(?:${DIRECTIVE_WORDS.join("|")})\\b[^\\]<]{0,600}\\]`, "gi"),
    strip: true,
  },
  {
    id: "template-token",
    description: "Unfilled template token, e.g. {{client_name}}",
    pattern: /\{\{\s*[A-Za-z_][\w .-]{0,60}\}\}/g,
    strip: true,
  },
  {
    id: "upper-marker",
    description: "Uppercase drafting marker in running text (TODO, FIXME, TBD, PLACEHOLDER, XXX)",
    // Case-sensitive on purpose: "todo list" in prose is not a marker.
    pattern: /\b(?:TODO|FIXME|TBD|PLACEHOLDER|XXX)\b(?!-)/g,
    strip: false,
  },
  {
    id: "ai-prompt",
    description: "Instruction or note addressed to the writer, not the reader",
    // Report only. Same list as the CRM publish check
    // (DIGITALSTUDIOLF-CRM-main/lib/services/news/draftingGuard.ts), which blocks
    // publishing on any of these; keep the two in step.
    pattern:
      /\b(?:AI cannot provide (?:it|this)|only you can (?:provide|add)|as an AI(?: language model)?|this is the E-E-A-T signal|note to (?:self|writer|editor)|here is (?:a|the|your) (?:draft|revised|rewritten) (?:post|article|version))\b/gi,
    strip: false,
  },
  {
    id: "lorem-ipsum",
    description: "Lorem ipsum filler text",
    pattern: /\blorem ipsum\b/gi,
    strip: false,
  },
];

export type PlaceholderMatch = {
  rule: string;
  text: string;
  /** ~80 characters either side, tags removed. */
  context: string;
  strippable: boolean;
};

function plain(s: string): string {
  return s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

/** Every placeholder in a string (HTML or plain text). Empty array = clean. */
export function findPlaceholders(input: string | null | undefined): PlaceholderMatch[] {
  if (!input) return [];
  const out: PlaceholderMatch[] = [];
  for (const rule of PLACEHOLDER_RULES) {
    rule.pattern.lastIndex = 0;
    for (const m of input.matchAll(rule.pattern)) {
      const i = m.index ?? 0;
      out.push({
        rule: rule.id,
        text: m[0],
        context: plain(input.slice(Math.max(0, i - 160), i + m[0].length + 160)),
        strippable: rule.strip,
      });
    }
  }
  return out;
}

const SENTINEL = "\u0000";
// Whitespace, &nbsp;, <br>, and decorative emoji/pictographs left behind
// (the CRM wraps its prompt as "💡 <strong>[YOUR EXPERIENCE…]</strong>").
const EMPTYISH = String.raw`(?:\s|&nbsp;|&#160;|<br\s*\/?>|\p{Extended_Pictographic}|️|‍)*`;
const EMPTY_ELEMENT = new RegExp(
  String.raw`<(p|li|h[1-6]|strong|em|b|i|span|div|blockquote|figure|figcaption)\b[^>]*>${EMPTYISH}</\1>`,
  "giu",
);

/**
 * Remove strippable placeholders from HTML, then any element the removal left
 * empty (e.g. the <blockquote><p>💡 <strong>[…]</strong></p></blockquote>
 * wrapper). Text around an inline placeholder is kept as written.
 * Returns the input unchanged when it contains no strippable placeholder.
 */
export function stripPlaceholdersFromHtml(html: string): string {
  if (!html) return html;
  let out = html;
  let found = false;
  for (const rule of PLACEHOLDER_RULES) {
    if (!rule.strip) continue;
    rule.pattern.lastIndex = 0;
    out = out.replace(rule.pattern, () => {
      found = true;
      return SENTINEL;
    });
  }
  if (!found) return html;
  // Drop the space that preceded an inline placeholder ("CRM. [YOUR…]</p>").
  out = out.replace(new RegExp(String.raw`[ \t]*${SENTINEL}[ \t]*`, "g"), "");
  // Remove now-empty wrappers, innermost first, until nothing changes.
  for (let i = 0; i < 6; i++) {
    const next = out.replace(EMPTY_ELEMENT, "");
    if (next === out) break;
    out = next;
  }
  // Collapse the blank lines the removed blocks leave behind.
  return out.replace(/\n{3,}/g, "\n\n");
}

/** Plain-text variant (titles, excerpts, meta descriptions). */
export function stripPlaceholdersFromText(text: string | null | undefined): string {
  if (!text) return text ?? "";
  let out = text;
  for (const rule of PLACEHOLDER_RULES) {
    if (!rule.strip) continue;
    rule.pattern.lastIndex = 0;
    out = out.replace(rule.pattern, "");
  }
  return out === text ? text : out.replace(/\s{2,}/g, " ").replace(/\s+([.,;:!?])/g, "$1").trim();
}

/**
 * Render-time guard: strip and log. Logged once per render on the server, so a
 * placeholder that reaches production shows up in the hosting logs even though
 * visitors never see it.
 */
export function guardPublishedHtml(html: string, where: string): string {
  const matches = findPlaceholders(html);
  if (!matches.length) return html;
  console.warn(
    `[content-guard] ${matches.length} placeholder(s) in ${where}: ` +
      matches.map((m) => `${m.rule}${m.strippable ? "" : " (not stripped)"}: "${m.text.slice(0, 80)}"`).join(" | "),
  );
  return stripPlaceholdersFromHtml(html);
}
