// SERP title, meta description and on-page heading overrides for CRM blog posts,
// keyed by PUBLIC slug (src/config/blog-slugs.ts).
//
// The CRM's old 60-character save cap cut several titles mid-word ("…Boost
// Marrakech Reser", "…for Moroccan Busi"), and on some posts the article
// heading itself was saved truncated, so the H1 ended mid-word too. Those are
// fixed here so they cannot regress on the next CRM sync, and a few titles on
// pages that already rank were rewritten for click-through (seo-fixes-2026-10).
//
// Fix the same text in the CRM as well; an entry here wins until it is removed.
export type BlogSeoOverride = {
  /** <title>, og:title, twitter:title */
  title?: string;
  /** meta description, og:description */
  description?: string;
  /** visible H1, JSON-LD headline, breadcrumb, blog index card */
  heading?: string;
  /** Short direct answer shown above the CRM article, with one service link. */
  intro?: { text: string; link: { href: string; label: string } };
};

export const BLOG_SEO: Record<string, BlogSeoOverride> = {
  "website-cost-morocco": {
    title: "How Much Does a Website Cost in Morocco? 2026 Guide",
    description:
      "What decides the cost of a website in Morocco: pages, languages, booking and payments. See how to compare two quotes and what to ask before you sign.",
    heading: "How Much Does a Website Cost in Morocco in 2026?",
    intro: {
      text: "In short: the type of site, the number of pages, the languages and features such as booking or payment decide the cost. We give a fixed price in writing after a free call about your project.",
      link: { href: "/web-design-morocco", label: "See our web design service in Morocco" },
    },
  },
  "local-business-website-seo-7-practical-optimization-tips": {
    title: "Local SEO in Morocco: 7 Practical Tips for Small Businesses",
    description:
      "Local SEO for small businesses in Morocco: 7 practical tips to appear on Google and Google Maps, from page titles and reviews to speed on mobile phones.",
    heading: "Local SEO in Morocco: 7 Practical Tips for Small Businesses",
    intro: {
      text: "In short: to be found by nearby customers, complete your Google Business Profile, keep your name, address and phone number the same everywhere, name your city on your key pages, and make the site fast on a phone. The guide below explains each step.",
      link: { href: "/web-design-marrakech", label: "Need a site built for local search? See our web design service in Marrakech" },
    },
  },
  "riad-website-cost-marrakesh": {
    title: "Riad Website Cost in Marrakech: What Changes It",
    description:
      "What changes the cost of a riad website in Marrakech, how to work out when direct bookings pay for it, and what to prepare before you ask for a quote.",
    heading: "Riad Website Cost in Marrakech: What to Expect in 2026",
    intro: {
      text: "In short: the cost depends on whether the site only presents your rooms or also takes bookings, deposits and seasonal rates. We give a fixed price in writing after a free call.",
      link: { href: "/booking-websites-for-hotels", label: "See our booking websites for hotels and riads" },
    },
  },
  "7-reasons-to-choose-custom-crm-vs-excel-for-growth": {
    title: "Custom CRM vs Excel: 7 Reasons to Switch, and When Not To",
    description:
      "Custom CRM or Excel for a small business? Seven concrete reasons to switch, when a spreadsheet is still enough, and how to move without losing data.",
    heading: "Custom CRM vs Excel: 7 Reasons to Switch, and When Not To",
  },
  "services-de-creation-de-sites-e-commerce-guide-complet": {
    title: "Site E-commerce : le Guide pour Préparer votre Projet",
    description:
      "Préparer un site e-commerce au Maroc : budget, paiement à la livraison ou par carte, trajet d'une commande et points à vérifier avant de signer un devis.",
    heading: "Site e-commerce : le guide complet pour préparer votre projet",
  },
  "on-page-seo-beginner-morocco": {
    title: "On-Page SEO Guide for Businesses in Morocco",
    description:
      "A beginner's guide to on-page SEO for businesses in Morocco: titles, meta descriptions, headings, local keywords and page speed, explained step by step.",
  },
  "direct-booking-landing-page-riads": {
    title: "Direct Booking Landing Page for Riads in Marrakech",
    heading: "Direct Booking Landing Page for Riads: Boost Marrakech Reservations",
  },
  "bilingual-booking-portal-riads-marrakesh": {
    title: "Bilingual Booking Portal for Riads in Marrakech: Guide",
    heading: "Bilingual Booking Portal for Riads in Marrakech: Step-by-Step Guide",
  },
  "multilingual-riad-website-morocco-seo": {
    title: "Multilingual Riad Website in Morocco: SEO Best Practices",
  },
  "tour-booking-landing-page-bilingual-conversions": {
    title: "Tour Booking Landing Page: Build a Bilingual Site That Sells",
  },
  "crm-systems-cost-timeline-morocco": {
    title: "CRM Cost in Morocco: What Changes It, and Timeline",
    description:
      "What changes the cost of a CRM in Morocco, how long it takes to build, and when a spreadsheet or a ready-made app is enough for your business.",
  },
  "landing-page-mistakes-avoid-errors": {
    title: "Landing Page Mistakes Moroccan Businesses Should Avoid",
    heading: "Landing Page Mistakes: Avoid Common Errors for Moroccan Businesses",
  },
  "web-design-services-for-small-business": {
    title: "Web Design Services for Small Business | Digital Studio LF",
    heading: "Web Design Services for Small Business",
  },
  "riad-booking-website-cut-ota-commissions": {
    title: "Riad Booking Website: Cut OTA Commissions, Get Direct Sales",
  },
  // Informational angle: /fr/agence-web-marrakech owns "création site web
  // Marrakech" as a service, and this guide links to it from the first lines.
  "creation-site-web-marrakech-guide-complet": {
    title: "Créer un Site Web à Marrakech : le Guide Complet",
    heading: "Créer un site web à Marrakech : le guide complet",
    intro: {
      text: "Ce guide explique comment préparer votre projet, étape par étape. Vous cherchez plutôt une équipe pour le réaliser ?",
      link: { href: "/fr/agence-web-marrakech", label: "Voir notre service de création de site web à Marrakech" },
    },
  },
  "reduce-payment-failure-rate-woocommerce": {
    title: "Reduce WooCommerce Payment Failures: Recover Declined Sales",
    description:
      "WooCommerce payments failing? Read what each order status means, fix the cause, and use a ready message to win back customers whose card was declined.",
    heading: "Reduce WooCommerce Payment Failures and Recover Declined Sales",
  },
  // Retargeted from "meilleure agence web design" to the how-to-choose intent
  // (cannibalization Group B): /fr/agence-web-marrakech owns "agence web
  // marrakech" and links here with the anchor "comment choisir une agence web".
  "meilleure-agence-web-design-2026-choisir-le-bon-partenaire": {
    title: "Comment Choisir la Meilleure Agence Web Design en 2026",
    description:
      "Quelle est la meilleure agence web design pour votre projet ? Les critères à vérifier, les questions à poser et comment comparer les devis avant de signer.",
    heading: "Comment choisir la meilleure agence web design pour votre projet",
    intro: {
      text: "En bref : la meilleure agence web design est celle qui comprend votre objectif, montre des projets que vous pouvez tester, et fixe par écrit le prix, le délai et ce qui vous appartient à la livraison. Demandez deux ou trois devis et comparez ce qu'ils incluent, pas seulement le total.",
      link: { href: "/fr/agence-web-marrakech", label: "Découvrir notre agence web à Marrakech" },
    },
  },
};

// Posts written in French but stored with language "en" in the CRM. They were
// rendered with inLanguage "en" in their JSON-LD — a French article declared
// English. Keyed by public slug.
export const FRENCH_BLOG_SLUGS = new Set<string>([
  "meilleure-agence-web-design-2026-choisir-le-bon-partenaire",
  "services-de-creation-de-sites-e-commerce-guide-complet",
  "creation-site-web-marrakech-guide-complet",
  "tendances-du-marketing-digital-en-2026",
  "claude-ai-au-maroc-nouveautes-prix-et-usages-en-2026",
  "crm-immobilier-au-maroc-comment-choisir-en-2027",
]);

export function blogHeading(slug: string, crmTitle: string): string {
  return BLOG_SEO[slug]?.heading ?? crmTitle;
}

export function blogLanguage(slug: string, crmLanguage: string | null): "en" | "fr" {
  return FRENCH_BLOG_SLUGS.has(slug) || crmLanguage === "fr" ? "fr" : "en";
}
