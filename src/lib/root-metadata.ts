import type { Metadata, Viewport } from "next";
import { HOME_DESCRIPTION, HOME_SOCIAL_DESCRIPTION } from "@/config/site";
import { LOCALES, type Locale } from "@/config/i18n";

// Site-wide default metadata, shared by every root layout:
//   src/app/(en)/layout.tsx  → English routes
//   src/app/fr/layout.tsx    → French routes (/fr/*)
// Pages override what they need; anything they don't set falls back to this.

const SITE_URL = "https://digitalstudiolf.online";
// Dedicated 1.91:1 (1200x630) share image with CTA text baked in.
const OG_IMAGE = `${SITE_URL}/images/og-digital-studio-lf.jpg`;

export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: "Digital Studio LF | Web Design Agency in Marrakech",
      template: "%s | Digital Studio LF",
    },
    description: HOME_DESCRIPTION,
    applicationName: "Digital Studio LF",
    authors: [{ name: "Digital Studio LF", url: SITE_URL }],
    creator: "Digital Studio LF",
    publisher: "Digital Studio LF",
    alternates: { canonical: "/" },
    icons: {
      apple: [{ url: "/apple-icon.svg", type: "image/svg+xml", sizes: "180x180" }],
    },
    openGraph: {
      type: "website",
      // French pages that don't set their own openGraph now inherit fr_MA
      // instead of en_US.
      locale: LOCALES[locale].ogLocale,
      url: SITE_URL,
      siteName: "Digital Studio LF",
      title: "Digital Studio LF | Web Design Agency in Marrakech",
      // Kept under ~125 chars — social previews truncate longer descriptions on mobile.
      description: HOME_SOCIAL_DESCRIPTION,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Digital Studio LF — Web Design Agency in Morocco",
        },
      ],
    },
    twitter: {
      // No title, description or image here: Next.js then copies each page's own
      // Open Graph values. Setting them gave every page that had no Twitter text
      // of its own the homepage's English preview.
      card: "summary_large_image",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    category: "technology",
    // Google Search Console ownership verified via HTML meta tag (Settings →
    // Ownership verification → HTML tag). An HTML file (public/google98a33159cebcaa1b.html)
    // is also present as a fallback verification method.
    verification: {
      google: "y1RRor7mIb96z_AgdHERdxaf3NdEe_s3b32dKkW1u_g",
    },
  };
}

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0C0C0C",
};
