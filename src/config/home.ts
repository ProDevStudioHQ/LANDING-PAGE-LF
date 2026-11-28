// Homepage content. Real data only: every number comes from this file or
// src/config/pricing.ts. Items marked TODO(owner) stay hidden until filled.

import {
  PLANS, TIMELINE, MAINTENANCE_FROM_USD, FREE_SUPPORT_DAYS, formatUsd, priceLabel, type PlanKey,
} from "@/config/pricing";

// ── Hero ────────────────────────────────────────────────────────────────
export const HERO = {
  eyebrow: "Web design agency · Marrakech, Morocco",
  headline: "Websites & systems that bring you clients",
  subline:
    "Websites, online stores, booking systems and CRMs for businesses in Morocco and worldwide, in English, French and Arabic.",
  primaryCta: { label: "Get a free quote", href: "/#contact" },
  secondaryCta: { label: "See our work", href: "/portfolio" },
  trust: ["⚡ Quote in 24h", "💬 WhatsApp support", "🌍 EN / FR / AR"],
  /** Two portfolio projects shown as floating device mockups (CRM slugs). */
  mockupSlugs: ["atlas-mountains-adventures", "powerfuel-nutrition-morocco"],
};

// ── Trust strip ─────────────────────────────────────────────────────────
/** Technologies actually used on projects (see portfolio tech stacks). */
export const TECH_STACK = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL",
  "Stripe", "Docker", "Cloudinary", "Google Maps API", "GitHub", "Dokploy",
];

export type Stat = { value: number | null; suffix?: string; prefix?: string; label: string };

/**
 * Count-up stats. A stat with `value: null` is NOT rendered.
 * TODO(owner): fill in real numbers (projects delivered for clients, years
 * in business, measured Lighthouse score) — never estimates.
 */
export const STATS: Stat[] = [
  { value: null, suffix: "+", label: "Client projects delivered" }, // TODO(owner)
  { value: null, label: "Years in business" }, // TODO(owner)
  { value: 24, suffix: "h", label: "Quote turnaround" },
  { value: TIMELINE.maxDays, prefix: `${TIMELINE.minDays}–`, label: "Days to launch" },
  { value: 3, label: "Languages: EN · FR · AR" },
  { value: null, suffix: "/100", label: "Lighthouse performance" }, // TODO(owner): measured score
];

// ── Featured work ───────────────────────────────────────────────────────
/** Portfolio slugs shown on the homepage, in order (falls back to the latest). */
export const FEATURED_WORK_SLUGS = [
  "atlas-mountains-adventures",
  "powerfuel-nutrition-morocco",
  "dar-atlas-immobilier",
];

// ── Process ─────────────────────────────────────────────────────────────
export const PROCESS = [
  { title: "Understand", text: "A free 30-minute call about your business, clients and goals. Quote within 24 hours." },
  { title: "Plan", text: "Pages, features and a fixed price agreed in writing. No surprise invoices." },
  { title: "Build", text: `Design and development in ${TIMELINE.range}, with previews you can comment on.` },
  { title: "Launch", text: `Go live, then ${FREE_SUPPORT_DAYS} days of free support. We stay a WhatsApp message away.` },
];

// ── Pricing preview ─────────────────────────────────────────────────────
export const PRICING_PREVIEW: { plan: PlanKey; blurb: string; features: string[]; popular?: boolean }[] = [
  {
    plan: "landing",
    blurb: "One high-converting page for a launch or campaign.",
    features: ["Custom design", "Lead capture form", "Mobile & speed optimized", "SEO basics"],
  },
  {
    plan: "website",
    blurb: "A complete 5–7 page business website.",
    features: ["5–7 custom pages", "Multilingual-ready", "Contact & WhatsApp", "SEO structure"],
    popular: true,
  },
  {
    plan: "crm",
    blurb: "A custom CRM built around your workflow.",
    features: ["Leads & client profiles", "Pipeline & tasks", "Team roles", "Dashboards"],
  },
];

// ── FAQ (5 most asked) ──────────────────────────────────────────────────
export const HOME_FAQ = [
  { question: "How long does it take to build a website?", answer: TIMELINE.faqAnswer },
  {
    question: "How much does a website cost?",
    answer: `Fixed prices, agreed in writing before we start: landing pages from ${priceLabel(PLANS.landing.fromUsd)}, business websites from ${priceLabel(PLANS.website.fromUsd)}, online stores from ${priceLabel(PLANS.ecommerce.fromUsd)}, dashboards from ${priceLabel(PLANS.dashboard.fromUsd)} and custom CRMs from ${priceLabel(PLANS.crm.fromUsd)}. No hidden fees.`,
  },
  {
    question: "Can you build my website in French and Arabic?",
    answer:
      "Yes. We work in English, French and Arabic, and build multilingual websites, including right-to-left Arabic layouts, for businesses in Morocco and abroad.",
  },
  {
    question: "What happens after launch?",
    answer: `Every package includes ${FREE_SUPPORT_DAYS} days of free support for fixes and small adjustments. After that, optional maintenance plans start at ${formatUsd(MAINTENANCE_FROM_USD)}/month.`,
  },
  {
    question: "How do we get started?",
    answer:
      "Send the form below or message us on WhatsApp. We reply within 24 hours, book a free 30-minute call, and send a fixed-price proposal.",
  },
];

// ── Final CTA ───────────────────────────────────────────────────────────
export const FINAL_CTA = {
  title: "Ready to grow your business online?",
  text: "Tell us about your project. You'll get a clear, fixed-price quote within 24 hours.",
};
