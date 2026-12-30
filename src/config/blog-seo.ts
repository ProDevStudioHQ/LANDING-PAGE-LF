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
      link: { href: "/services/hotel-riad-websites", label: "See our hotel and riad websites with direct booking" },
    },
  },
  "7-reasons-to-choose-custom-crm-vs-excel-for-growth": {
    title: "Custom CRM vs Excel: 7 Reasons to Switch, and When Not To",
    description:
      "Custom CRM or Excel for a small business? Seven concrete reasons to switch, when a spreadsheet is still enough, and how to move without losing data.",
    heading: "Custom CRM vs Excel: 7 Reasons to Switch, and When Not To",
    intro: {
      text: "In short: Excel is fine for one person with a short client list. A CRM is worth it when several people share clients, when follow-ups get forgotten, or when you rebuild the same report every month.",
      link: { href: "/services/crm-systems", label: "See our custom CRM systems" },
    },
  },
  "services-de-creation-de-sites-e-commerce-guide-complet": {
    title: "Site E-commerce : le Guide pour Préparer votre Projet",
    description:
      "Préparer un site e-commerce au Maroc : budget, paiement à la livraison ou par carte, trajet d'une commande et points à vérifier avant de signer un devis.",
    heading: "Site e-commerce : le guide complet pour préparer votre projet",
    intro: {
      text: "En bref : avant de demander un devis, décidez comment vos clients vont payer, qui livre les colis et qui met à jour le stock. Ces trois choix pèsent plus sur le budget que le design.",
      link: { href: "/fr/creation-site-ecommerce-maroc", label: "Voir notre offre de création de site e-commerce" },
    },
  },
  "on-page-seo-beginner-morocco": {
    title: "On-Page SEO Guide for Businesses in Morocco",
    description:
      "A beginner's guide to on-page SEO for businesses in Morocco: titles, meta descriptions, headings, local keywords and page speed, explained step by step.",
    intro: {
      text: "On-page SEO is everything you improve on your own pages so that Google and your customers understand them: titles, descriptions, headings, texts, photos and speed. You can do most of it yourself.",
      link: { href: "/services/business-websites", label: "Or see how we build business websites" },
    },
  },
  "multilingual-riad-website-morocco-seo": {
    title: "Multilingual Riad Website in Morocco: SEO Best Practices",
    heading: "Multilingual Riad Website in Morocco: Languages, Booking and SEO",
  },
  "crm-systems-cost-timeline-morocco": {
    title: "CRM Cost in Morocco: What Changes It, and Timeline",
    description:
      "What changes the cost of a CRM in Morocco, how long it takes to build, and when a spreadsheet or a ready-made app is enough for your business.",
    heading: "CRM Cost in Morocco: What Changes It, and How Long It Takes",
    intro: {
      text: "In short: the steps in your sales process, the number of users and the tools to connect decide the cost of a CRM. A simple need is often covered by a spreadsheet or a ready-made app. For a custom CRM, we give a fixed price in writing after a free call.",
      link: { href: "/services/crm-systems", label: "See what our custom CRM includes" },
    },
  },
  "tour-booking-landing-page-morocco": {
    title: "Tour Booking Landing Page in Morocco: What Makes It Sell",
    heading: "Tour Booking Landing Page in Morocco: What Makes It Sell",
  },
  "landing-page-mistakes-avoid-errors": {
    title: "Landing Page Mistakes Moroccan Businesses Should Avoid",
    heading: "Landing Page Mistakes: Avoid Common Errors for Moroccan Businesses",
  },
  "riad-booking-website-cut-ota-commissions": {
    title: "Riad Booking Website: Cut OTA Commissions, Get Direct Sales",
    heading: "Riad Booking Website: Cut OTA Commissions and Get Direct Bookings",
  },
  "reduce-payment-failure-rate-woocommerce": {
    title: "Reduce WooCommerce Payment Failures: Recover Declined Sales",
    description:
      "WooCommerce payments failing? Read what each order status means, fix the cause, and use a ready message to win back customers whose card was declined.",
    heading: "Reduce WooCommerce Payment Failures and Recover Declined Sales",
    intro: {
      text: "When card payments fail in WooCommerce, start with the order status: it tells you if the customer stopped, if the bank refused, or if the confirmation never reached your store. Then fix that cause, and write to the customer quickly.",
      link: { href: "/services/online-stores", label: "See our online store service" },
    },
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
  "tendances-du-marketing-digital-en-2026",
  "claude-ai-au-maroc-nouveautes-prix-et-usages-en-2026",
  "crm-immobilier-au-maroc-comment-choisir-en-2027",
]);

// Articles kept online for readers but out of Google until they are rewritten:
// too general, or out of date (SEO-AUDIT.md, section 3). Remove a slug here
// after rewriting the post in the CRM.
export const NOINDEX_BLOG_SLUGS = new Set<string>([
  "tendances-du-marketing-digital-en-2026",
  "secure-client-portal-riads-marrakesh",
  "custom-web-development-for-business-growth",
]);

export function blogHeading(slug: string, crmTitle: string): string {
  return BLOG_SEO[slug]?.heading ?? crmTitle;
}

export function blogLanguage(slug: string, crmLanguage: string | null): "en" | "fr" {
  return FRENCH_BLOG_SLUGS.has(slug) || crmLanguage === "fr" ? "fr" : "en";
}
