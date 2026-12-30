// Locale settings for the whole site. Arabic is fully described (RTL, font,
// og:locale) but `published: false` until real Arabic pages exist (owner
// decision, 28 Nov 2026). While unpublished it never appears in hreflang, the
// sitemap or the language switcher, so no link can point to a missing page.

export type Locale = "en" | "fr" | "ar";

export type LocaleConfig = {
  code: Locale;
  /** Label in the language switcher. */
  label: string;
  /** Native name (switcher tooltip / aria). */
  nativeName: string;
  dir: "ltr" | "rtl";
  ogLocale: string;
  /** URL prefix ("" for the default locale). */
  prefix: string;
  /** Landing page of this language (language-switcher fallback). */
  home: string;
  published: boolean;
};

export const LOCALES: Record<Locale, LocaleConfig> = {
  en: { code: "en", label: "EN", nativeName: "English", dir: "ltr", ogLocale: "en_US", prefix: "", home: "/", published: true },
  // fr_MA (French as used in Morocco) is what the French pages already declare.
  fr: { code: "fr", label: "FR", nativeName: "Français", dir: "ltr", ogLocale: "fr_MA", prefix: "/fr", home: "/fr/creation-site-web-maroc", published: true },
  ar: { code: "ar", label: "AR", nativeName: "العربية", dir: "rtl", ogLocale: "ar_MA", prefix: "/ar", home: "/ar", published: false },
};

/** French section of the blog index: where the FR button goes from any blog page. */
export const FRENCH_ARTICLES_ID = "articles-francais";
export const FRENCH_ARTICLES_HREF = `/blog#${FRENCH_ARTICLES_ID}`;

export const DEFAULT_LOCALE: Locale = "en";

export const PUBLISHED_LOCALES = Object.values(LOCALES).filter((l) => l.published);

/** Locale of a pathname, from its prefix. */
export function localeOf(pathname: string): Locale {
  for (const l of Object.values(LOCALES)) {
    if (l.prefix && (pathname === l.prefix || pathname.startsWith(`${l.prefix}/`))) return l.code;
  }
  return DEFAULT_LOCALE;
}

/**
 * `alternates.languages` for a page that exists in several languages.
 * Pass the path of each translation that really exists; unpublished locales
 * are dropped. x-default points to the English version (or the first given).
 * Returns undefined when fewer than two published versions exist.
 */
export function hreflangAlternates(
  versions: Partial<Record<Locale, string>>,
): Record<string, string> | undefined {
  const entries = (Object.entries(versions) as [Locale, string][]).filter(
    ([code, path]) => path && LOCALES[code].published,
  );
  if (entries.length < 2) return undefined;
  const languages: Record<string, string> = Object.fromEntries(entries);
  languages["x-default"] = versions.en ?? entries[0][1];
  return languages;
}
