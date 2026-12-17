// ─────────────────────────────────────────────────────────────────────────
// PRICING & TIMELINE — the ONE source of truth for every number the site
// quotes: plan prices, the USD→MAD conversion, delivery timelines and the
// contact-form budget bands. Never hard-code a price or a timeline in a page;
// import it from here.
//
// Owner decision (3 Dec 2026): PRICES ARE CONTROLLED IN THE CRM. Plan prices
// come from src/config/crm-prices.json, which `npm run prices:sync` (and every
// build) refreshes from the CRM's /api/public/pricing/tiers `original_price`.
// The numbers in FALLBACK_USD are used only if that file has no value.
// CRM promotions (sale price + badge + banner) show on the site since the
// owner decision of 17 Dec 2026 (src/lib/pricing-tiers.ts, src/lib/crm-banner.ts).
// ─────────────────────────────────────────────────────────────────────────

import crmPrices from "./crm-prices.json";

/** Last-resort prices, only when crm-prices.json lacks a tier. */
const FALLBACK_USD: Record<string, number | null> = {
  landing_page: 150, website: 700, ecommerce: 700, dashboard: 1200, crm_system: 2500, enterprise: null,
};

/** Starting price (USD) of a CRM tier: the synced CRM price, else the fallback. */
function crmUsd(tierKey: string): number | null {
  const synced = (crmPrices.prices as Record<string, number | null | undefined>)[tierKey];
  return synced === undefined ? FALLBACK_USD[tierKey] ?? null : synced;
}

/** Fixed conversion used everywhere ($250 → 2,500 MAD). */
export const MAD_PER_USD = 10;

export type PlanKey = "landing" | "website" | "ecommerce" | "dashboard" | "crm" | "enterprise";

export type PlanConfig = {
  key: PlanKey;
  /** Display name, also used to match the contact form's project type. */
  name: string;
  /** Contact-form project type pre-selected by `?plan=`. */
  projectType: string;
  /** Starting price in USD, or null for "custom quote". */
  fromUsd: number | null;
  /** Typical delivery, human readable. */
  delivery: string;
  /** Same delivery in French. */
  deliveryFr: string;
  /** CRM service_tier key (only used to read the CRM "show_on_landing" switch). */
  tierKey: string;
};

export const PLANS: Record<PlanKey, PlanConfig> = {
  landing: { key: "landing", name: "Landing Page", projectType: "Landing Page", fromUsd: crmUsd("landing_page"), delivery: "about 7 days", deliveryFr: "environ 7 jours", tierKey: "landing_page" },
  website: { key: "website", name: "Website", projectType: "Website", fromUsd: crmUsd("website"), delivery: "about 14 days", deliveryFr: "environ 14 jours", tierKey: "website" },
  ecommerce: { key: "ecommerce", name: "E-Commerce Store", projectType: "E-commerce", fromUsd: crmUsd("ecommerce"), delivery: "about 14–21 days", deliveryFr: "environ 14 à 21 jours", tierKey: "ecommerce" },
  dashboard: { key: "dashboard", name: "Dashboard", projectType: "Dashboard", fromUsd: crmUsd("dashboard"), delivery: "about 14 days", deliveryFr: "environ 14 jours", tierKey: "dashboard" },
  crm: { key: "crm", name: "CRM System", projectType: "CRM", fromUsd: crmUsd("crm_system"), delivery: "about 21 days", deliveryFr: "environ 21 jours", tierKey: "crm_system" },
  enterprise: { key: "enterprise", name: "Enterprise Solutions", projectType: "Web Application", fromUsd: crmUsd("enterprise"), delivery: "scoped per project", deliveryFr: "défini selon le projet", tierKey: "enterprise" },
};

/** French delivery wording per price tier (same tiers as the plans above). */
export function deliveryFrForUsd(usd: number): string {
  if (usd <= (PLANS.landing.fromUsd ?? 0)) return PLANS.landing.deliveryFr;
  if (usd <= (PLANS.website.fromUsd ?? 0)) return PLANS.website.deliveryFr;
  return PLANS.crm.deliveryFr;
}

/** Price + delay of a French sector-page package, priced like the plan it maps to. */
export function frPackagePrice(plan: PlanKey): { priceMad: string; priceUsd: string; delay: string } {
  const usd = PLANS[plan].fromUsd ?? 0;
  return {
    priceMad: formatMadFr(usd),
    priceUsd: `$${usd.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ")}`,
    delay: PLANS[plan].deliveryFr,
  };
}

/** Lowest price the site advertises (used in "from $X" copy and form validation). */
export const LOWEST_USD = Math.min(
  ...Object.values(PLANS).map((p) => p.fromUsd ?? Infinity),
);

/** Free post-launch support included with every package. */
export const FREE_SUPPORT_DAYS = 30;

// ── Timelines ────────────────────────────────────────────────────────────
// Owner decision: "7–21 days" is the one delivery range used everywhere.
export const TIMELINE = {
  minDays: 7,
  maxDays: 21,
  /** "7–21 days" */
  range: "7–21 days",
  /** French: "7 à 21 jours" */
  rangeFr: "7 à 21 jours",
  /**
   * FAQ answer (EN). Built from PLANS so each plan has ONE delivery value.
   * (It used to say "dashboard … about 21 days" while PLANS.dashboard said
   * "about 14 days" — the owner must confirm which is right; change PLANS.)
   */
  faqAnswer:
    `Most projects are delivered in 7–21 days. A landing page takes ${PLANS.landing.delivery}, a business website ${PLANS.website.delivery}, an online store ${PLANS.ecommerce.delivery}, a dashboard ${PLANS.dashboard.delivery} and a CRM ${PLANS.crm.delivery}. Larger custom builds are scoped individually. The exact timeline is fixed in your written proposal before we start.`,
  /** Same answer in French. */
  faqAnswerFr:
    `La plupart des projets sont livrés en 7 à 21 jours. Une landing page est livrée en ${PLANS.landing.deliveryFr}, un site vitrine en ${PLANS.website.deliveryFr}, un site e-commerce en ${PLANS.ecommerce.deliveryFr}, un dashboard en ${PLANS.dashboard.deliveryFr} et un CRM en ${PLANS.crm.deliveryFr}. Les projets plus complexes sont chiffrés au cas par cas. Le délai exact est fixé dans votre devis écrit avant le début du projet.`,
} as const;

// ── Delivery for services without a plan ("Custom quote") ───────────────
// Services that have no `plan` (price shown as "Custom quote") have NO
// confirmed standard timeline: the site used to quote invented-looking ranges
// for them (7–10, 21–35, 28–45, 28–60 days…) that contradicted TIMELINE above.
// Until the owner confirms a figure, they say the timeline is fixed in the
// written proposal. To publish a real figure, give the service a `plan` (or
// replace this wording) here — not in page copy.
export const CUSTOM_DELIVERY = {
  /** Short value, e.g. the "Timeline" fact on a service page. */
  en: "Set in your written proposal",
  fr: "Fixé dans votre devis écrit",
  /** Clause after a comma: "a fixed-price quote within 24 hours, <clause>." */
  clauseEn: "with the timeline set in your written proposal",
  clauseFr: "avec un délai fixé dans votre devis écrit",
  /** Full FAQ answer. */
  faqEn: "It depends on the scope. We agree the exact timeline in your written proposal before any work starts.",
  faqFr: "Cela dépend du périmètre. Le délai exact est fixé dans votre devis écrit avant le début du projet.",
} as const;

/** Delivery value for a service: its plan's delivery, or the custom-quote wording. */
export function deliveryFor(plan?: PlanKey | null, locale: "en" | "fr" = "en"): string {
  if (plan) return locale === "fr" ? PLANS[plan].deliveryFr : PLANS[plan].delivery;
  return locale === "fr" ? CUSTOM_DELIVERY.fr : CUSTOM_DELIVERY.en;
}

/** "delivered in about 14 days" / "with the timeline set in your written proposal". */
export function deliveryClause(plan?: PlanKey | null): string {
  return plan ? `delivered in ${PLANS[plan].delivery}` : CUSTOM_DELIVERY.clauseEn;
}

// ── Promotion (optional) ───────────────────────────────────────────────
// A promotion is shown ONLY in the announcement bar, and only until `endsOn`.
// Set to null when there is no real, dated offer (current state).
export type Promotion = { message: string; endsOn: string /* YYYY-MM-DD */ } | null;
export const PROMOTION: Promotion = null;

// ── Formatting ──────────────────────────────────────────────────────────

export function usdToMad(usd: number): number {
  return Math.round(usd * MAD_PER_USD);
}

/** "$2,500" */
export function formatUsd(usd: number): string {
  return `$${usd.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}

/** "25,000 MAD" */
export function formatMad(usd: number): string {
  return `${usdToMad(usd).toLocaleString("en-US")} MAD`;
}

/** French grouping: "25 000 MAD" */
export function formatMadFr(usd: number): string {
  return `${usdToMad(usd).toLocaleString("fr-FR").replace(/ | /g, " ")} MAD`;
}

/** Split price for UI: big USD, small MAD. Null = custom quote. */
export function priceParts(usd: number | null): { usd: string; mad: string } | null {
  if (usd == null) return null;
  return { usd: formatUsd(usd), mad: `≈ ${formatMad(usd)}` };
}

/** One-line plain-text label: "$250 · ≈ 2,500 MAD" (or "Custom quote"). */
export function priceLabel(usd: number | null): string {
  const p = priceParts(usd);
  return p ? `${p.usd} · ${p.mad}` : "Custom quote";
}

/** Inline prose form: "$250 (≈ 2,500 MAD)". */
export function priceInline(usd: number): string {
  return `${formatUsd(usd)} (≈ ${formatMad(usd)})`;
}

export function planPrice(key: PlanKey): { usd: string; mad: string } | null {
  return priceParts(PLANS[key].fromUsd);
}

// ── Contact-form budget ─────────────────────────────────────────────────
// Owner decision (3 Dec 2026): the visitor types their own budget (any
// currency, any wording: "15 000 MAD", "about 1 500 €", "not sure"). No bands.

/** Longest budget text the API accepts. */
export const BUDGET_MAX_LENGTH = 60;

/** Server-side check: free text, optional, at most BUDGET_MAX_LENGTH characters. */
export function isValidBudget(value: string): boolean {
  return value.length <= BUDGET_MAX_LENGTH;
}

/** Map a `?plan=` URL value (plan key, plan name or project type) to a contact-form project type. */
export function projectTypeFromPlanParam(param: string | null | undefined): string | null {
  if (!param) return null;
  const v = param.trim().toLowerCase();
  for (const p of Object.values(PLANS)) {
    if ([p.key, p.name.toLowerCase(), p.projectType.toLowerCase()].includes(v)) return p.projectType;
  }
  // Not a plan (e.g. "Booking System"): let the form match it to its own list.
  return param.trim();
}

/** Canonical CTA link that pre-selects a plan in the homepage contact form. */
export function contactHref(planKey?: PlanKey): string {
  return planKey ? `/?plan=${planKey}#contact` : "/#contact";
}

/** The one URL every "Pricing" link uses. */
export const PRICING_HREF = "/pricing";

// ── Prices for page copy ─────────────────────────────────────────────────
// Use these in prose, FAQs and metadata instead of typing a number, so copy
// follows the CRM price (src/config/crm-prices.json) after the next build.
// A plan without a price (custom quote) renders as "custom quote" / "sur devis".

/** "$150" */
export function usdOf(plan: PlanKey): string {
  const v = PLANS[plan].fromUsd;
  return v == null ? "custom quote" : formatUsd(v);
}
/** "1,500 MAD" (English grouping) */
export function madOf(plan: PlanKey): string {
  const v = PLANS[plan].fromUsd;
  return v == null ? "custom quote" : formatMad(v);
}
/** "1 500 MAD" (French grouping) */
export function madFrOf(plan: PlanKey): string {
  const v = PLANS[plan].fromUsd;
  return v == null ? "sur devis" : formatMadFr(v);
}
/** "1 500" (French grouping, no unit — for "entre 1 500 et 12 000 MAD") */
export function madFrNumOf(plan: PlanKey): string {
  return madFrOf(plan).replace(/ MAD$/, "");
}
/** "$1 500" (USD with French grouping, as French pages write it) */
export function usdFrOf(plan: PlanKey): string {
  const v = PLANS[plan].fromUsd;
  return v == null ? "sur devis" : `$${v.toLocaleString("fr-FR").replace(/ | /g, " ")}`;
}
