import pageLastmod from "@/config/page-lastmod.json";

// The date a page's own content last changed, from src/config/page-lastmod.json
// (generated from git history by scripts/update-page-dates.mjs, the same source
// as the sitemap's <lastmod>). Use it for visible "Last updated" lines instead
// of `new Date()`, which printed the date of each render and claimed the page
// had just changed.
export function contentUpdated(path: string, locale: "en-US" | "fr-FR" = "en-US"): string | null {
  const iso = (pageLastmod as Record<string, string>)[path];
  if (!iso) return null;
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
