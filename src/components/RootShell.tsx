import "@/app/globals.css";
import { Tracker } from "@/components/Tracker";
import { ClarityConsent } from "@/components/ClarityConsent";
import { Analytics } from "@/components/Analytics";
import { AhrefsAnalytics } from "@/components/AhrefsAnalytics";
import RevealObserver from "@/components/motion/RevealObserver";
import ChatWidget from "@/components/ChatWidget";
import ClientOnlySections from "@/components/ClientOnlySections";
import { baseGraphJson } from "@/lib/schema";
import { announcementDismissScript } from "@/config/announcement";
import { getCrmBanner } from "@/lib/crm-banner";
import { fontVariables } from "@/lib/fonts";
import { LOCALES, type Locale } from "@/config/i18n";

// The one <html> document shell, shared by every root layout.
//
// The site has one root layout per language (Next.js "multiple root layouts"):
//   src/app/(en)/layout.tsx → <html lang="en">  (every English URL; the route
//                                                group adds nothing to URLs)
//   src/app/fr/layout.tsx   → <html lang="fr">  (/fr/*)
//   src/app/(article)/blog/[slug]/layout.tsx → the language of the article
//   src/app/global-not-found.tsx → unmatched URLs (404)
// Each passes its locale here, so `lang`/`dir` are in the server HTML that
// crawlers, validators and screen readers read — no client-side script needed.
// Neither layout reads headers()/cookies(), so every page still prerenders
// statically (ISR) and beasties can inline critical CSS.
//
// An Arabic root layout (src/app/ar/layout.tsx) would pass locale="ar", which
// sets dir="rtl" and the Arabic font.
//
// Navigating between the English and French root layouts is a full page load
// (Next.js behaviour across root layouts); navigation within a language is
// unchanged.
export default async function RootShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const { code, dir } = LOCALES[locale];
  return (
    <html lang={code} dir={dir} className={`h-full antialiased ${fontVariables}`}>
      {/* App Router root layouts render <head> directly; the rule targets the
          Pages Router and fires only because this file lives outside app/. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* The hero mockup deliberately has NO <link rel="preload">: the browser
            picks the image through a <picture> media query instead, so phones
            download nothing (src/components/home/Hero.tsx). */}

        {/* Fonts: next/font injects its own preload links (Inter + Jakarta). */}

        {/* Hides the announcement bar before first paint for visitors who
            already closed it (no flash, no layout shift). */}
        <script dangerouslySetInnerHTML={{ __html: announcementDismissScript((await getCrmBanner())?.id) }} />

        {/* Preconnect to third-party origins contacted early */}
        <link rel="preconnect" href="https://crm.digitalstudiolf.online" crossOrigin="anonymous" />

        {/* WebMCP manifest — helps AI agents discover tools and form endpoints */}
        <link rel="mcp" type="application/json" href="/.well-known/mcp.json" />

        {/* Plain-text site summary for LLM crawlers (public/llms.txt); linked so
            it is discoverable from any page, not only by guessing the path. */}
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="llms.txt" />

        {/* Inline JSON-LD base graph (business + website identity) — one connected
            @graph site-wide. Page-specific nodes are emitted per page and link to
            these via @id. Must be in SSR HTML so Googlebot reads it without JS. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: baseGraphJson() }} />
      </head>
      <body className={`min-h-full flex flex-col bg-ink text-white font-sans${dir === "rtl" ? " font-arabic" : ""}`}>
        {/* Ahrefs Web Analytics (skips the unsubscribe page) */}
        <AhrefsAnalytics />
        <Analytics />
        <Tracker />
        <ClarityConsent />
        {children}
        <RevealObserver />
        <ChatWidget />
        <ClientOnlySections />
      </body>
    </html>
  );
}
