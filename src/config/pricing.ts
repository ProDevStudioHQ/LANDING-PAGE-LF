// ─────────────────────────────────────────────────────────────────────────
// PACKAGES & TIMELINE — the ONE source of truth for the packages the site
// lists and their delivery times. Never hard-code a timeline in a page.
//
// Owner decision (28 Dec 2026): NO SERVICE PRICE ON THE WEBSITE. The owner
// talks to the client first, then quotes. There is deliberately no price in
// this file and no helper to print one; CRM plan prices and promotions are not
// read by the site either. Shop products (/shop) keep their own prices.
// ─────────────────────────────────────────────────────────────────────────

export type PlanKey = "landing" | "website" | "ecommerce" | "dashboard" | "crm" | "enterprise";

export type PlanConfig = {
  key: PlanKey;
  /** Display name, also used to match the contact form's project type. */
  name: string;
  /** Contact-form project type pre-selected by `?plan=`. */
  projectType: string;
  /** Typical delivery, human readable. */
  delivery: string;
  /** Same delivery in French. */
  deliveryFr: string;
  /** CRM service_tier key (only used to read the CRM "show_on_landing" switch). */
  tierKey: string;
};

export const PLANS: Record<PlanKey, PlanConfig> = {
  landing: { key: "landing", name: "Landing Page", projectType: "Landing Page", delivery: "about 7 days", deliveryFr: "environ 7 jours", tierKey: "landing_page" },
  website: { key: "website", name: "Website", projectType: "Website", delivery: "about 14 days", deliveryFr: "environ 14 jours", tierKey: "website" },
  ecommerce: { key: "ecommerce", name: "E-Commerce Store", projectType: "E-commerce", delivery: "about 14–21 days", deliveryFr: "environ 14 à 21 jours", tierKey: "ecommerce" },
  dashboard: { key: "dashboard", name: "Dashboard", projectType: "Dashboard", delivery: "about 14 days", deliveryFr: "environ 14 jours", tierKey: "dashboard" },
  crm: { key: "crm", name: "CRM System", projectType: "CRM", delivery: "about 21 days", deliveryFr: "environ 21 jours", tierKey: "crm_system" },
  enterprise: { key: "enterprise", name: "Enterprise Solutions", projectType: "Web Application", delivery: "scoped per project", deliveryFr: "défini selon le projet", tierKey: "enterprise" },
};

/** Delivery of a French sector-page package, same as the plan it maps to. */
export function frPackage(plan: PlanKey): { delay: string } {
  return { delay: PLANS[plan].deliveryFr };
}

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
  if (plan === "enterprise") return CUSTOM_DELIVERY.clauseEn;
  return plan ? `delivered in ${PLANS[plan].delivery}` : CUSTOM_DELIVERY.clauseEn;
}

// ── Promotion (optional) ───────────────────────────────────────────────
// A promotion is shown ONLY in the announcement bar, and only until `endsOn`.
// Set to null when there is no real, dated offer (current state).
export type Promotion = { message: string; endsOn: string /* YYYY-MM-DD */ } | null;
export const PROMOTION: Promotion = null;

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
