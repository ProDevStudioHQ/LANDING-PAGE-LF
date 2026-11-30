// ─────────────────────────────────────────────────────────────────────────
// PRICING & TIMELINE — the ONE source of truth for every number the site
// quotes: plan prices, the USD→MAD conversion, delivery timelines and the
// contact-form budget bands. Never hard-code a price or a timeline in a page;
// import it from here.
//
// Owner decision (28 Nov 2026): the regular prices below are the real prices.
// The CRM "Promotions" module had every plan on sale with a "LIMITED TIME"
// badge; built-in plans now ignore CRM sale prices and badges entirely.
// A real, dated promotion goes in `PROMOTION` below — nowhere else.
// ─────────────────────────────────────────────────────────────────────────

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
  landing: { key: "landing", name: "Landing Page", projectType: "Landing Page", fromUsd: 250, delivery: "about 7 days", deliveryFr: "environ 7 jours", tierKey: "landing_page" },
  website: { key: "website", name: "Website", projectType: "Website", fromUsd: 700, delivery: "about 14 days", deliveryFr: "environ 14 jours", tierKey: "website" },
  ecommerce: { key: "ecommerce", name: "E-Commerce Store", projectType: "E-commerce", fromUsd: 700, delivery: "about 14–21 days", deliveryFr: "environ 14 à 21 jours", tierKey: "ecommerce" },
  dashboard: { key: "dashboard", name: "Dashboard", projectType: "Dashboard", fromUsd: 1200, delivery: "about 14 days", deliveryFr: "environ 14 jours", tierKey: "dashboard" },
  crm: { key: "crm", name: "CRM System", projectType: "CRM", fromUsd: 2500, delivery: "about 21 days", deliveryFr: "environ 21 jours", tierKey: "crm_system" },
  enterprise: { key: "enterprise", name: "Enterprise Solutions", projectType: "Web Application", fromUsd: null, delivery: "scoped per project", deliveryFr: "défini selon le projet", tierKey: "enterprise" },
};

/** French delivery wording per price tier (same tiers as the plans above). */
export function deliveryFrForUsd(usd: number): string {
  if (usd <= (PLANS.landing.fromUsd ?? 0)) return PLANS.landing.deliveryFr;
  if (usd <= (PLANS.website.fromUsd ?? 0)) return PLANS.website.deliveryFr;
  return PLANS.crm.deliveryFr;
}

/** Price + delay of a French sector-page package, from its USD starting price. */
export function frPackagePrice(usd: number): { priceMad: string; priceUsd: string; delay: string } {
  return {
    priceMad: formatMadFr(usd),
    priceUsd: `$${usd.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ")}`,
    delay: deliveryFrForUsd(usd),
  };
}

/** Lowest price the site advertises (used in "from $X" copy and form validation). */
export const LOWEST_USD = Math.min(
  ...Object.values(PLANS).map((p) => p.fromUsd ?? Infinity),
);

/** Monthly maintenance plan, after the 30 days of free post-launch support. */
export const MAINTENANCE_FROM_USD = 99;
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

// ── Contact-form budget bands (USD first, MAD in small text) ───────────

export type BudgetBand = { value: string; usd: string; mad: string };

function band(minUsd: number | null, maxUsd: number | null): BudgetBand {
  if (minUsd == null && maxUsd == null) return { value: "Not sure yet", usd: "Not sure yet", mad: "" };
  if (maxUsd == null) {
    return { value: `${formatUsd(minUsd!)}+`, usd: `${formatUsd(minUsd!)}+`, mad: `≈ ${formatMad(minUsd!)}+` };
  }
  const usd = `${formatUsd(minUsd!)} – ${formatUsd(maxUsd)}`;
  const mad = `≈ ${usdToMad(minUsd!).toLocaleString("en-US")} – ${formatMad(maxUsd)}`;
  return { value: usd, usd, mad };
}

/** Bands start at the cheapest plan, so the form never offers a budget the site can't serve. */
export const BUDGET_BANDS: BudgetBand[] = [
  band(LOWEST_USD, 700),
  band(700, 1200),
  band(1200, 2500),
  band(2500, 5000),
  band(5000, null),
  band(null, null),
];

/** Server-side check: the budget must be one of the bands above (or empty). */
export function isValidBudget(value: string): boolean {
  if (!value) return true;
  return BUDGET_BANDS.some((b) => b.value === value);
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
export const PRICING_HREF = "/#pricing";
