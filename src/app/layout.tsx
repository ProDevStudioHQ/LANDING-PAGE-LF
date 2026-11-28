import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Tracker } from "@/components/Tracker";
import { ClarityConsent } from "@/components/ClarityConsent";
import { Analytics } from "@/components/Analytics";
import { AhrefsAnalytics } from "@/components/AhrefsAnalytics";
import MobileMotionGate from "@/components/MobileMotionGate";
import ChatWidget from "@/components/ChatWidget";
import localFont from "next/font/local";
import { baseGraphJson } from "@/lib/schema";
import { HOME_DESCRIPTION, HOME_SOCIAL_DESCRIPTION } from "@/config/site";
import { announcementDismissScript } from "@/config/announcement";

const SITE_URL = "https://digitalstudiolf.online";
// Dedicated 1.91:1 (1200x630) share image with CTA text baked in.
const OG_IMAGE = `${SITE_URL}/images/og-home.jpg`;

// Fonts via next/font/local: the woff2 files are vendored in src/fonts (from
// @fontsource, OFL-licensed), so builds never depend on fetching from Google
// (next/font/google failed builds intermittently on network hiccups).
// next/font still generates size-adjusted fallbacks (no layout shift) and
// exposes CSS variables consumed by the @theme tokens in globals.css.
const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});
const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-jakarta",
});
// Not preloaded: only downloaded when Arabic text actually renders.
const plexArabic = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", weight: "600" },
    { path: "../fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-plex-arabic",
});

export const metadata: Metadata = {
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
    locale: "en_US",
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
    card: "summary_large_image",
    title: "Digital Studio LF | Web Design Agency in Marrakech",
    description: HOME_SOCIAL_DESCRIPTION,
    images: [OG_IMAGE],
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0B0F1A",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  // <html lang> defaults to English. French routes (/fr/*) override it to "fr"
  // via a pre-paint inline script in src/app/fr/layout.tsx. Keeping this layout
  // free of headers()/cookies() lets every page statically prerender (ISR), so
  // beasties can inline critical CSS and the stylesheet is no longer render-blocking.
  return (
    <html lang="en" dir="ltr" className={`h-full antialiased ${inter.variable} ${jakarta.variable} ${plexArabic.variable}`}>
      <head>
        {/* The hero mockup deliberately has NO preload.
            There used to be a <link rel="preload" as="image"
            href="/images/idea-digital.webp" media="(min-width: 768px)"> here. It
            never served the image it was meant to: next/image requests the
            optimized variant (/_next/image?url=%2Fimages%2Fidea-digital.webp&w=…&q=80),
            which is a different URL, so the browser downloaded the raw 61 KB file
            on every desktop load and then threw it away — measurably worse than
            no preload at all. A correct preload isn't expressible here either,
            because the `w=` the browser picks depends on viewport and DPR.
            The <Image> is `hidden md:block` and lazy by default; adding `priority`
            would reintroduce an unconditional preload that fires on mobile too. */}

        {/* Fonts: next/font injects its own preload links (Inter + Jakarta). */}


        {/* Hides the announcement bar before first paint for visitors who
            already closed it (no flash, no layout shift). */}
        <script dangerouslySetInnerHTML={{ __html: announcementDismissScript() }} />

        {/* Preconnect to third-party origins contacted early */}
        <link rel="preconnect" href="https://crm.digitalstudiolf.online" crossOrigin="anonymous" />

        {/* WebMCP manifest — helps AI agents discover tools and form endpoints */}
        <link rel="mcp" type="application/json" href="/.well-known/mcp.json" />

        {/* Inline JSON-LD base graph (business + website identity) — one connected
            @graph site-wide. Page-specific nodes are emitted per page and link to
            these via @id. Must be in SSR HTML so Googlebot reads it without JS. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: baseGraphJson() }} />
      </head>
      <body className="min-h-full flex flex-col bg-ink text-white font-sans">
        {/* Ahrefs Web Analytics (skips the unsubscribe page) */}
        <AhrefsAnalytics />
        <Analytics />
        <Tracker />
        <ClarityConsent />
        <MobileMotionGate>{children}</MobileMotionGate>
        <ChatWidget />
      </body>
    </html>
  );
}
