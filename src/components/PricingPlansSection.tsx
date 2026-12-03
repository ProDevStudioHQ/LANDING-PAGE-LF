"use client";

import { useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "motion/react";
import { FaCheck } from "react-icons/fa6";
import { getKnownEmail, submitLead } from "@/lib/crm";
import { PLANS, MAD_PER_USD, formatUsd, usdToMad, contactHref, type PlanKey } from "@/config/pricing";
import { BOOKING_URL } from "@/config/site";

// Must match ContactForm's PROJECT_TYPES. "E-commerce" is checked before
// "Website" would ever be, and used to be missing, so the E-Commerce Store
// plan pre-selected "Other".
const PROJECT_TYPES = ["Landing Page", "E-commerce", "Website", "Dashboard", "CRM"];
function planToProjectType(planName: string): string {
  const lc = planName.toLowerCase();
  return PROJECT_TYPES.find((p) => lc.includes(p.toLowerCase())) || "Other";
}
import {
  HiOutlineSparkles,
  HiOutlineGlobeAlt,
  HiOutlineChartBarSquare,
  HiOutlineUserGroup,
  HiOutlineBuildingOffice2,
  HiOutlineSquares2X2,
  HiOutlineArrowRight,
  HiOutlineBolt,
  HiOutlineCalendarDays,
  HiOutlineShoppingCart,
} from "react-icons/hi2";
import type { IconType } from "react-icons";
import { scrollBehavior } from "@/lib/motion";

type Category = "all" | "starter" | "growth" | "enterprise";

/* Live pricing/badge from the CRM Promotions module (public, whitelisted). */
export type TierOverride = {
  tier_key: string;
  is_contact_only: boolean;
  original_price: number | null;
  sale_price: number | null;
  currency_label: string;
  on_sale: boolean;
  badge_text: string;
  badge_color: string;
  // CRM "Services & Prices": card copy for services added there, and the
  // visibility switch (null = default: built-in plans show, others don't).
  label?: string;
  description?: string;
  features?: string[];
  show_on_landing?: boolean | null;
};

// Map each landing plan to its CRM service_tier key.
const PLAN_TIER_KEY: Record<string, string> = {
  "Landing Page": "landing_page",
  Website: "website",
  // If the CRM has no "ecommerce" tier yet, overrides[...] is simply undefined
  // and the static price stands — no promotion, no error.
  "E-Commerce Store": "ecommerce",
  Dashboard: "dashboard",
  "CRM System": "crm_system",
  "Enterprise Solutions": "enterprise",
};

const BUILT_IN_TIER_KEYS = new Set(Object.values(PLAN_TIER_KEY));

const BADGE_COLOR: Record<string, string> = {
  red: "bg-red-500/15 text-red-300 border-red-500/30",
  green: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  gold: "bg-amber-400/15 text-amber-200 border-amber-400/30",
  blue: "bg-sky-500/15 text-sky-300 border-sky-500/30",
};

function fmtMoney(label: string, n: number): string {
  const whole = Number.isInteger(n);
  return `${label}${n.toLocaleString("en-US", {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

type Plan = {
  name: string;
  oldPrice: string;
  price: string;
  priceValue: number;
  // Headline "starting from" price in MAD. Same figures as the FR price guide
  // (/fr/prix-creation-site-web-maroc), the service pages and the meta
  // descriptions ("from $250"), so every page tells the same pricing story.
  priceMad: number | null;
  description: string;
  icon: IconType;
  category: "starter" | "growth" | "enterprise";
  features: string[];
  bestFor: string;
  color: string;
  accentColor: string;
  highlighted: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  // Set for services added in the CRM (no built-in card).
  tierKey?: string;
  // Set for built-in plans (key into src/config/pricing.ts).
  planKey?: PlanKey;
};

/* A card for a service added in the CRM "Services & Prices" page. */
function planFromTier(t: TierOverride): Plan {
  const contact = t.is_contact_only || t.original_price == null;
  const usd = t.original_price ?? 0;
  return {
    name: t.label || t.tier_key,
    oldPrice: "",
    price: contact ? "Custom Quote" : fmtMoney(t.currency_label || "$", usd),
    priceValue: usd,
    priceMad: contact ? null : Math.round(usd * MAD_PER_USD),
    description: contact ? "Custom Quote" : "Starting from",
    icon: contact ? HiOutlineBuildingOffice2 : HiOutlineSparkles,
    category: contact ? "enterprise" : "growth",
    features: t.features ?? [],
    bestFor: t.description || t.label || "",
    color: "from-blue-500 to-indigo-500",
    accentColor: "blue",
    highlighted: false,
    tierKey: t.tier_key,
  };
}

/* Name + price fields of a built-in plan, read from the one pricing config. */
function fromConfig(key: PlanKey): Pick<Plan, "name" | "oldPrice" | "price" | "priceValue" | "priceMad"> & { planKey: PlanKey } {
  const p = PLANS[key];
  return {
    planKey: key,
    name: p.name,
    oldPrice: "",
    price: p.fromUsd == null ? "Custom Quote" : formatUsd(p.fromUsd),
    priceValue: p.fromUsd ?? 0,
    priceMad: p.fromUsd == null ? null : usdToMad(p.fromUsd),
  };
}

const pricingPlans: Plan[] = [
  {
    ...fromConfig("landing"),
    description: "Starting from",
    icon: HiOutlineBolt,
    category: "starter",
    features: [
      "High-converting landing page",
      "Custom design tailored to your brand",
      "Mobile responsive",
      "Lead capture form",
      "Speed optimized",
      "SEO basics",
    ],
    bestFor: "Product launches, lead generation, marketing campaigns",
    color: "from-teal-500 to-cyan-500",
    accentColor: "teal",
    highlighted: false,
  },
  {
    ...fromConfig("website"),
    description: "Starting from",
    icon: HiOutlineGlobeAlt,
    category: "growth",
    features: [
      "Modern business website (5–7 pages)",
      "Responsive design",
      "Premium landing page structure",
      "Contact form",
      "Service sections",
      "Mobile optimization",
      "Basic SEO structure",
    ],
    bestFor: "Businesses, agencies, freelancers, startups",
    color: "from-violet-500 to-purple-500",
    accentColor: "violet",
    highlighted: true,
  },
  {
    // The site sells e-commerce on /fr/creation-site-ecommerce-maroc and via the
    // artisan sector page, and two of the nine portfolio projects are stores —
    // but the pricing table had no e-commerce tier, so a visitor arriving from
    // any of those found no matching plan. Price comes from the CRM like every tier.
    ...fromConfig("ecommerce"),
    description: "Starting from",
    icon: HiOutlineShoppingCart,
    category: "growth",
    features: [
      "Product catalog with variants",
      "Cash on delivery + card payment",
      "Stock management & alerts",
      "Carrier integration and tracking",
      "Multi-currency (MAD / EUR / USD)",
      "Orders & sales dashboard",
    ],
    bestFor: "Shops, artisans, product brands selling in Morocco or abroad",
    color: "from-amber-500 to-orange-500",
    accentColor: "amber",
    highlighted: false,
  },
  {
    ...fromConfig("dashboard"),
    description: "Starting from",
    icon: HiOutlineChartBarSquare,
    category: "growth",
    features: [
      "Admin dashboard UI",
      "Sidebar navigation",
      "Stats cards",
      "Charts and tables",
      "Responsive layout",
      "Modern interface",
      "Multiple sections",
    ],
    bestFor: "Admin panels, analytics systems, booking management, internal tools",
    color: "from-indigo-500 to-violet-500",
    accentColor: "indigo",
    highlighted: false,
  },
  {
    ...fromConfig("crm"),
    description: "Starting from",
    icon: HiOutlineUserGroup,
    category: "growth",
    features: [
      "Lead management",
      "Client profiles",
      "Dashboard overview",
      "Pipeline / workflow",
      "Notes and communication tracking",
      "Team access",
      "Custom business structure",
    ],
    bestFor: "Agencies, service businesses, travel companies, sales teams",
    color: "from-emerald-500 to-teal-500",
    accentColor: "emerald",
    highlighted: false,
  },
  {
    ...fromConfig("enterprise"),
    description: "Custom Quote",
    icon: HiOutlineBuildingOffice2,
    category: "enterprise",
    features: [
      "Advanced custom system",
      "Multiple user roles",
      "Large business workflow",
      "API integrations",
      "Advanced analytics",
      "Custom modules",
      "Scalable architecture",
      "Premium support",
    ],
    bestFor: "Large businesses, multi-team companies, advanced platforms, custom enterprise systems",
    color: "from-orange-500 to-amber-500",
    accentColor: "orange",
    highlighted: false,
    ctaLabel: "Book a Strategy Call",
    ctaHref: BOOKING_URL,
  },
];

const accentMap: Record<
  string,
  { check: string; ring: string; border: string; text: string; bg: string }
> = {
  blue: {
    check: "text-blue-400",
    ring: "ring-blue-500/20",
    border: "border-blue-500/30",
    text: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  teal: {
    check: "text-teal-400",
    ring: "ring-teal-500/20",
    border: "border-teal-500/30",
    text: "text-teal-400",
    bg: "bg-teal-500/10",
  },
  violet: {
    check: "text-violet-400",
    ring: "ring-violet-500/20",
    border: "border-violet-500/30",
    text: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  indigo: {
    check: "text-indigo-400",
    ring: "ring-indigo-500/20",
    border: "border-indigo-500/30",
    text: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  emerald: {
    check: "text-emerald-400",
    ring: "ring-emerald-500/20",
    border: "border-emerald-500/30",
    text: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  orange: {
    check: "text-orange-400",
    ring: "ring-orange-500/20",
    border: "border-orange-500/30",
    text: "text-orange-400",
    bg: "bg-orange-500/10",
  },
};

const categories: { id: Category; label: string; icon: IconType }[] = [
  {
    id: "all",
    label: "All Plans",
    icon: HiOutlineSquares2X2,
  },
  {
    id: "starter",
    label: "Starter",
    icon: HiOutlineBolt,
  },
  {
    id: "growth",
    label: "Growth",
    icon: HiOutlineChartBarSquare,
  },
  {
    id: "enterprise",
    label: "Enterprise",
    icon: HiOutlineBuildingOffice2,
  },
];

type DisplayPlan = Plan & { saleBadge?: { text: string; color: string }; onSale?: boolean };

export default function PricingPlansSection({
  overrides = {},
}: {
  overrides?: Record<string, TierOverride>;
}) {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  // Built-in plans (minus any switched off in the CRM) + services added in the CRM.
  const basePlans: Plan[] = [
    ...pricingPlans.filter((p) => overrides[PLAN_TIER_KEY[p.name]]?.show_on_landing !== false),
    ...Object.values(overrides)
      .filter((t) => !BUILT_IN_TIER_KEYS.has(t.tier_key) && t.show_on_landing === true)
      .map(planFromTier),
  ];

  // Prices are controlled in the CRM (owner decision, 3 Dec 2026). Built-in
  // plans take the live CRM `original_price` (the build-time synced price in
  // src/config/pricing.ts is the fallback); CRM sale prices and "LIMITED TIME"
  // badges stay ignored for them (owner decision, 28 Nov 2026).
  const effectivePlans: DisplayPlan[] = basePlans.map((plan) => {
    if (plan.planKey) {
      const live = overrides[PLANS[plan.planKey].tierKey]?.original_price;
      if (live == null || !Number.isFinite(live) || live <= 0 || live === plan.priceValue) return plan;
      return { ...plan, price: formatUsd(live), priceValue: live, priceMad: usdToMad(live) };
    }
    const ov = overrides[plan.tierKey ?? PLAN_TIER_KEY[plan.name]];
    if (!ov) return plan;
    // Enterprise stays contact-only: never change its number, badge only.
    if (plan.category === "enterprise" || ov.is_contact_only) {
      return ov.badge_text
        ? { ...plan, saleBadge: { text: ov.badge_text, color: ov.badge_color } }
        : plan;
    }
    const cl = ov.currency_label || "$";
    if (ov.on_sale && ov.sale_price != null) {
      return {
        ...plan,
        price: fmtMoney(cl, ov.sale_price),
        oldPrice:
          ov.original_price != null ? fmtMoney(cl, ov.original_price) : plan.oldPrice,
        priceValue: ov.sale_price,
        onSale: true,
        saleBadge: { text: ov.badge_text || "ON SALE", color: ov.badge_color },
      };
    }
    // Not on sale: the CRM price still wins (base price edits, or a custom
    // price set at/above base). MAD headline keeps this plan's own USD→MAD ratio.
    let priced: DisplayPlan = plan;
    const usd = ov.original_price;
    if (usd != null && usd !== plan.priceValue) {
      priced = {
        ...plan,
        price: fmtMoney(cl, usd),
        priceValue: usd,
        priceMad:
          plan.priceMad != null && plan.priceValue
            ? Math.round((usd * plan.priceMad) / plan.priceValue)
            : plan.priceMad,
      };
    }
    // badge-only promotion: keep price, show the badge.
    return ov.badge_text
      ? { ...priced, saleBadge: { text: ov.badge_text, color: ov.badge_color } }
      : priced;
  });

  const handleChoosePlan = (plan: Plan) => {
    const planLabel = plan.name;
    const projectType = planToProjectType(plan.name);

    const email = getKnownEmail();
    if (email) {
      void submitLead({
        email,
        source: "pricing_cta",
        planInterest: planLabel,
        projectType: planLabel,
      });
    }

    // Canonical form: /?plan=xxx#contact (the old "#contact?plan=xxx" made the
    // browser look for an element with id "contact?plan=xxx"). replaceState
    // never fires an event, so ContactForm is told explicitly.
    // No contact form on this page (e.g. /pricing): go to the homepage form.
    if (!document.getElementById("contact")) {
      window.location.assign(contactHref(plan.planKey));
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.set("plan", plan.planKey ?? projectType);
    url.hash = "contact";
    window.history.replaceState(null, "", url.toString());
    window.dispatchEvent(new Event("plan-change"));
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({
        behavior: scrollBehavior(),
        block: "start",
      });
    }, 50);
  };

  const filteredPlans =
    activeCategory === "all"
      ? effectivePlans
      : effectivePlans.filter((p) => p.category === activeCategory);

  return (
    <section id="pricing" className="section-padding relative overflow-hidden scroll-mt-24">
      {/* Background ambient effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[700px] h-[700px] bg-primary/[0.03] rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[550px] h-[550px] bg-violet-500/[0.02] rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-pink-500/[0.015] rounded-full blur-[160px]" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <m.div data-motion=""
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass text-primary-soft text-sm font-medium mb-4">
            Pricing
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Clear Starting Prices for Every{" "}
            <span className="gradient-text">Digital Project</span>
          </h2>
          <p className="text-white/50 max-w-3xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed">
            Every plan shows where it starts. Your final price depends on scope and is
            fixed in writing before we begin.
          </p>
          {/* Contextual links from the homepage to the local money pages
              (seo-fixes-2026-10). */}
          <p className="text-white/50 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed mt-3">
            See every option on{" "}
            <Link href="/web-design-morocco" className="text-primary-soft hover:underline">web design in Morocco</Link>
            , small-business packages for{" "}
            <Link href="/web-design-marrakech" className="text-primary-soft hover:underline">web design in Marrakech</Link>
            , or the full{" "}
            <Link href="/blog/website-cost-morocco" className="text-primary-soft hover:underline">website price guide for Morocco</Link>
            .
          </p>

          {/* Fixed-scope, no-surprise trust signals */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {[
              "Fixed-scope pricing",
              "Agreed in writing before we start",
              "No surprise invoices",
            ].map((label) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs sm:text-sm font-semibold text-white/60"
              >
                <FaCheck className="w-3 h-3 text-primary-soft flex-shrink-0" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </m.div>

        {/* Category Filter Tabs */}
        <m.div data-motion=""
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`group relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition duration-300 ${
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "bg-white/[0.04] text-white/70 border border-white/10 hover:bg-white/[0.08] hover:text-white hover:border-white/20"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
                <span
                  className={`ml-1 inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-[10px] font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-white/10 text-white/60"
                  }`}
                >
                  {cat.id === "all"
                    ? effectivePlans.length
                    : effectivePlans.filter((p) => p.category === cat.id).length}
                </span>
              </button>
            );
          })}
        </m.div>

        {/* Pricing Cards Grid */}
        <m.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-8 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredPlans.map((plan, i) => {
              const accent = accentMap[plan.accentColor] || accentMap.blue;
              const Icon = plan.icon;
              return (
                <m.div
                  layout
                  key={plan.tierKey ?? plan.name}
                  initial={{ opacity: 0, y: 16, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="group relative flex"
                >
                  {/* Highlighted outer glow */}
                  {plan.highlighted && (
                    <div className="absolute -inset-[1.5px] rounded-[20px] bg-gradient-to-b from-violet-500 via-purple-400/50 to-violet-500/80 opacity-70 group-hover:opacity-100 transition-opacity duration-500 blur-[1px]" />
                  )}

                  {/* Featured badge */}
                  {plan.highlighted && (
                    <m.div data-motion=""
                      initial={{ y: -10, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ delay: i * 0.07 + 0.2 }}
                      className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 text-white text-[10px] font-bold tracking-[0.15em] uppercase shadow-xl shadow-violet-500/40"
                    >
                      <HiOutlineSparkles className="w-3 h-3" />
                      MOST POPULAR
                    </m.div>
                  )}

                  {/* Card */}
                  <div
                    className={`relative w-full rounded-[20px] flex flex-col transition duration-400 ease-out overflow-hidden ${
                      plan.highlighted
                        ? "bg-gradient-to-b from-white/[0.08] to-white/[0.03] border border-violet-500/30 shadow-2xl shadow-violet-500/[0.08]"
                        : "bg-gradient-to-b from-white/[0.04] to-white/[0.015] border border-white/[0.07] hover:border-white/[0.15] hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-white/[0.04]"
                    }`}
                  >
                    {/* Top accent line */}
                    <div
                      className={`h-[2px] w-full bg-gradient-to-r ${plan.color} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                    />

                    {/* Active-promotion badge (from CRM) */}
                    {plan.saleBadge && (
                      <span
                        className={`absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                          BADGE_COLOR[plan.saleBadge.color] || BADGE_COLOR.red
                        }`}
                      >
                        {plan.saleBadge.text}
                      </span>
                    )}

                    {/* Card body */}
                    <div className="p-6 sm:p-7 lg:p-7 xl:p-6 2xl:p-7 flex flex-col flex-1">
                      {/* Icon + Label */}
                      <div className="flex items-center justify-between mb-5">
                        <div
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform duration-500 ${accent.bg} ${accent.border}`}
                        >
                          <Icon className={`w-5 h-5 ${accent.text}`} />
                        </div>
                      </div>

                      {/* Plan Name */}
                      <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-white/55 mb-3">
                        {plan.name}
                      </p>

                      {/* Starting price. Enterprise stays quote-only. An active
                          CRM promotion replaces the figure with the sale price. */}
                      <div className="mb-6">
                        {plan.priceMad != null && (
                          <p className="text-[11px] text-white/55 mb-1">Starting from</p>
                        )}
                        <p
                          className={`text-2xl sm:text-3xl font-black leading-tight tracking-tight ${
                            plan.highlighted
                              ? "bg-gradient-to-br from-white via-white to-violet-200 bg-clip-text text-transparent"
                              : "text-white"
                          }`}
                        >
                          {plan.priceMad == null ? "Custom Quote" : plan.price}
                        </p>
                        {plan.priceMad != null && (
                          <p className="text-xs text-white/55 mt-1">
                            {plan.onSale && plan.oldPrice && (
                              <span className="line-through mr-2">{plan.oldPrice}</span>
                            )}
                            ≈ {plan.priceMad.toLocaleString("en-US")} MAD · fixed in writing
                          </p>
                        )}
                      </div>

                      {/* Divider */}
                      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

                      {/* Best For badge */}
                      <div
                        className={`mb-5 p-3 rounded-xl bg-white/[0.03] ring-1 ${accent.ring}`}
                      >
                        <p className="text-[9px] font-bold text-white/55 tracking-[0.2em] uppercase mb-1">
                          Best for
                        </p>
                        <p className="text-[12px] sm:text-[13px] leading-relaxed text-white/60">
                          {plan.bestFor}
                        </p>
                      </div>

                      {/* Features list */}
                      <div className="mb-7 flex-1">
                        <p className="text-[9px] font-bold text-white/55 uppercase mb-3.5 tracking-[0.2em]">
                          Includes
                        </p>
                        <ul className="space-y-2">
                          {plan.features.map((feature, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-[12px] sm:text-[13px] leading-relaxed"
                            >
                              <span className={`mt-[3px] flex-shrink-0 ${accent.check}`}>
                                <FaCheck size={10} />
                              </span>
                              <span className="text-white/55 group-hover:text-white/70 transition-colors duration-300">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* CTA Button */}
                      {plan.ctaHref ? (
                        <m.a
                          href={plan.ctaHref}
                          target={plan.ctaHref.startsWith("http") ? "_blank" : undefined}
                          rel={plan.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                          // Fallback must match the visible span exactly ("Choose
                          // Plan", not "Choose"): WCAG 2.5.3 requires the
                          // accessible name to contain the visible label, so a
                          // voice-control user saying what they can see is heard.
                          title={`${plan.ctaLabel ?? "Choose Plan"} — ${plan.name} plan`}
                          aria-label={`${plan.ctaLabel ?? "Choose Plan"} — ${plan.name} plan`}
                          whileHover={{ y: -2, scale: 1.01 }}
                          whileTap={{ y: 0, scale: 0.98 }}
                          className={`mt-auto w-full py-3 sm:py-3.5 rounded-xl font-semibold text-center text-sm tracking-wide transition duration-300 cursor-pointer inline-flex items-center justify-center gap-2 bg-gradient-to-r ${plan.color} text-white shadow-lg hover:shadow-xl hover:opacity-90`}
                        >
                          <HiOutlineCalendarDays className="w-4 h-4" aria-hidden="true" />
                          <span>{plan.ctaLabel ?? "Choose Plan"}</span>
                        </m.a>
                      ) : (
                        <m.button
                          type="button"
                          onClick={() => handleChoosePlan(plan)}
                          aria-label={`Choose Plan — ${plan.name}`}
                          whileHover={{ y: -2, scale: 1.01 }}
                          whileTap={{ y: 0, scale: 0.98 }}
                          className={`mt-auto w-full py-3 sm:py-3.5 rounded-xl font-semibold text-center text-sm tracking-wide transition duration-300 cursor-pointer inline-flex items-center justify-center gap-2 ${
                            plan.highlighted
                              ? `bg-gradient-to-r ${plan.color} text-white shadow-lg shadow-violet-500/20 hover:shadow-xl hover:shadow-violet-500/30`
                              : "bg-white/[0.05] text-white/80 border border-white/[0.08] hover:bg-white/[0.1] hover:text-white hover:border-white/20"
                          }`}
                        >
                          <span>Choose Plan</span>
                          <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </m.button>
                      )}
                    </div>
                  </div>
                </m.div>
              );
            })}
          </AnimatePresence>
        </m.div>

        {/* What's Not Included — transparency note */}
        <m.p data-motion=""
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center italic text-white/55 text-[13px] max-w-[700px] mx-auto mb-16 leading-relaxed"
        >
          Note: All packages include 30 days of free post-launch support for bug
          fixes. Hosting, domain, and third-party tool fees are not included.
          Custom integrations and advanced features may require additional scope
          review.
        </m.p>

        {/* Closing CTA Section */}
        <m.div data-motion=""
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="rounded-[20px] bg-gradient-to-b from-white/[0.04] to-white/[0.015] border border-white/[0.08] p-8 md:p-12 text-center hover:border-white/[0.15] transition duration-400"
        >
          <h3 className="text-3xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-white mb-6">
            Flexible &amp; Tailored
          </h3>
          <p className="text-white/60 max-w-3xl mx-auto mb-10 leading-relaxed text-base sm:text-base md:text-lg lg:text-lg">
            The prices above are where each plan starts. Your final price depends on
            scope, integrations, number of pages or modules, and design complexity — then
            it is fixed in writing before we start,
            so there are no surprise invoices later. Get a custom quote with a free
            30-minute consultation — no commitment required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 flex-wrap">
            <Link
              href="/#contact"
              title="Request a quote"
              className="px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition duration-300 text-sm sm:text-base md:text-lg"
            >
              Request a Quote
            </Link>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Book a free consultation"
              className="px-8 md:px-10 py-3 md:py-4 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/8 hover:border-white/40 transition duration-300 text-sm sm:text-base md:text-lg"
            >
              Free Consultation
            </a>
          </div>
        </m.div>
      </div>
    </section>
  );
}
