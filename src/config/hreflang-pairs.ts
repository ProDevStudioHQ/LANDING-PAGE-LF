import { hreflangAlternates } from "@/config/i18n";
import { BLOG_HREFLANG_FR } from "@/config/blog-slugs";

// English service page  <->  French sector page covering the same offer.
//
// The French /fr/solutions/* pages were built without English twins, and the
// English /services/* pages already covered two of the same offers. Pairing
// them lets Google show the right language to each searcher instead of
// treating them as two unrelated pages. Both routes read this one map, so a
// pair can never be declared on one side only.
//
// The ONE map of EN <-> FR translations. Pages declare hreflang with
// hreflangFor(path) and the XML sitemap lists the same alternates, so the two
// can never disagree.
const EN_TO_FR: Record<string, string> = {
  "/web-design-morocco": "/fr/creation-site-web-maroc",
  "/web-design-marrakech": "/fr/agence-web-marrakech",
  "/services/real-estate-websites": "/fr/solutions/site-web-agence-immobiliere-maroc",
  "/services/hotel-riad-websites": "/fr/solutions/site-web-riad-marrakech",
  // Industry pages (SOP Phase 3): same industry, same offer in each language.
  "/services/medical-websites": "/fr/solutions/site-web-dentiste-maroc",
  "/services/restaurant-websites": "/fr/solutions/site-web-restaurant-marrakech",
  "/services/spa-hammam-websites": "/fr/solutions/site-web-spa-marrakech",
  "/services/gym-fitness-websites": "/fr/solutions/site-web-salle-de-sport-maroc",
  "/services/law-firm-websites": "/fr/solutions/site-web-avocat-maroc",
  "/services/educational-websites": "/fr/solutions/site-web-ecole-maroc",
  // The contact page in each language: same purpose (reach the studio), the
  // French one written for the Moroccan market. Hreflang pairs equivalent
  // pages, not word-for-word translations (SEO audit, 29 Nov 2026).
  "/contact": "/fr/contact",
  // Funnel pages (noindex). Listed here so every EN/FR pair comes from this
  // one map instead of being hard-coded in each page.
  "/start": "/fr/start",
  "/thank-you": "/fr/thank-you",
  "/unsubscribe": "/fr/unsubscribe",
  // Blog posts with a French counterpart.
  ...Object.fromEntries(Object.entries(BLOG_HREFLANG_FR).map(([slug, fr]) => [`/blog/${slug}`, fr])),
};

const FR_TO_EN = Object.fromEntries(Object.entries(EN_TO_FR).map(([en, fr]) => [fr, en]));

/** `alternates.languages` for a paired path, or undefined when it has no twin. */
export function hreflangFor(path: string): Record<string, string> | undefined {
  const en = EN_TO_FR[path] ? path : FR_TO_EN[path];
  if (!en) return undefined;
  // Add `ar: "/ar/..."` here once an Arabic twin exists; unpublished locales
  // are dropped automatically (src/config/i18n.ts).
  return hreflangAlternates({ en, fr: EN_TO_FR[en] });
}
