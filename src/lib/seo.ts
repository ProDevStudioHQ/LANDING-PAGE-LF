import type { Metadata } from "next";
import { LOCALES, type Locale } from "@/config/i18n";
import { hreflangFor } from "@/config/hreflang-pairs";

const OG_IMAGE = "/images/og-digital-studio-lf.jpg";

/**
 * Complete page metadata: title, description, canonical, hreflang (when the
 * page has a translation), Open Graph and Twitter.
 *
 * Use it for every new page. A page that sets only `title`/`description`
 * inherits the ROOT layout's openGraph object (homepage og:title and og:url),
 * so its share preview would show the homepage.
 */
export function pageMetadata({
  title,
  description,
  path,
  locale = "en",
  image = OG_IMAGE,
  noindex = false,
}: {
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/privacy". */
  path: string;
  locale?: Locale;
  image?: string;
  noindex?: boolean;
}): Metadata {
  // Service titles in the config already end with the studio name.
  const fullTitle = title.includes("Digital Studio LF") ? title : `${title} | Digital Studio LF`;
  return {
    title,
    description,
    alternates: { canonical: path, languages: hreflangFor(path) },
    openGraph: {
      type: "website",
      locale: LOCALES[locale].ogLocale,
      siteName: "Digital Studio LF",
      url: path,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
