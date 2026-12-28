// Navigation & core-service config — used by the navbar mega-menu, the mobile
// menu and (Step 5) the homepage services grid. Every label exists in each
// published locale, so no page ever shows a menu in another language.
// A link to a page in another language carries `lang` → small badge.

import type { LucideIcon } from "lucide-react";
import { SERVICE_ICONS } from "@/config/service-icons-map";
import { solutions, solutionHref } from "@/config/solutions";
import type { Locale } from "@/config/i18n";
import type { PlanKey } from "@/config/pricing";

type L10n = Record<"en" | "fr", string>;

export type NavLinkItem = { label: string; href: string; lang?: Locale; note?: string };

// ── The 6 core services ──────────────────────────────────────────────────
export type CoreService = {
  key: string;
  icon: LucideIcon;
  title: L10n;
  desc: L10n;
  href: string;
  /** Where the FR menu links (an EN page gets an "EN" badge). */
  hrefFr?: string;
  /** Package this service belongs to (src/config/pricing.ts). */
  plan?: PlanKey;
};

export const CORE_SERVICES: CoreService[] = [
  {
    key: "websites",
    icon: SERVICE_ICONS.websites,
    title: { en: "Websites", fr: "Sites web" },
    desc: { en: "Fast, multilingual sites that rank and convert.", fr: "Sites rapides et multilingues qui convertissent." },
    href: "/services/business-websites",
    hrefFr: "/fr/creation-site-web-maroc",
    plan: "website",
  },
  {
    key: "ecommerce",
    icon: SERVICE_ICONS.ecommerce,
    title: { en: "E-commerce", fr: "E-commerce" },
    desc: { en: "Online stores with card or cash-on-delivery payment.", fr: "Boutiques en ligne, paiement carte ou à la livraison." },
    href: "/services/online-stores",
    hrefFr: "/fr/creation-site-ecommerce-maroc",
    plan: "ecommerce",
  },
  {
    key: "booking",
    icon: SERVICE_ICONS.booking,
    title: { en: "Booking systems", fr: "Réservation en ligne" },
    desc: { en: "Direct bookings for riads, tours and appointments.", fr: "Réservations directes, sans commission." },
    href: "/services/hotel-booking-systems",
  },
  {
    key: "crm",
    icon: SERVICE_ICONS.crm,
    title: { en: "CRM & Dashboards", fr: "CRM & tableaux de bord" },
    desc: { en: "Manage leads, clients and data in one place.", fr: "Clients, prospects et données au même endroit." },
    href: "/services/crm-systems",
    plan: "crm",
  },
  {
    key: "ai",
    icon: SERVICE_ICONS.ai,
    title: { en: "AI & Automation", fr: "IA & automatisation" },
    desc: { en: "Chatbots and WhatsApp workflows that save hours.", fr: "Chatbots et automatisations WhatsApp." },
    href: "/services/ai-chatbots",
  },
  {
    key: "custom",
    icon: SERVICE_ICONS.custom,
    title: { en: "Custom apps", fr: "Applications sur mesure" },
    desc: { en: "Portals and platforms built around your workflow.", fr: "Portails et plateformes adaptés à vos process." },
    href: "/services/enterprise-solutions",
  },
];

// ── "By industry" column ─────────────────────────────────────────────────
// EN: English industry pages. FR: the French sector pages (/fr/solutions).
const INDUSTRIES_EN: NavLinkItem[] = [
  { label: "Hotels & riads", href: "/services/hotel-riad-websites" },
  { label: "Restaurants", href: "/services/restaurant-websites" },
  { label: "Real estate", href: "/services/real-estate-websites" },
  { label: "Travel agencies", href: "/services/crm-for-travel-agencies" },
  { label: "Clinics & dentists", href: "/services/medical-websites" },
  { label: "Law firms", href: "/services/law-firm-websites" },
  { label: "Spas & hammams", href: "/services/spa-hammam-websites" },
  { label: "Gyms & fitness", href: "/services/gym-fitness-websites" },
  { label: "Schools & training", href: "/services/educational-websites" },
];

function industries(locale: Locale): NavLinkItem[] {
  if (locale === "fr") {
    return solutions.slice(0, 8).map((s) => ({ label: s.navLabel, href: solutionHref(s.slug) }));
  }
  return INDUSTRIES_EN;
}

// ── Top-level menu ──────────────────────────────────────────────────────
export type NavCopy = {
  services: string;
  work: string;
  pricing: string;
  about: string;
  blog: string;
  byIndustry: string;
  allServices: string;
  allIndustries: string;
  getQuote: string;
  whatsapp: string;
  menu: string;
  close: string;
  language: string;
};

export const NAV_COPY: Record<"en" | "fr", NavCopy> = {
  en: {
    services: "Services", work: "Work", pricing: "Packages", about: "About", blog: "Blog",
    byIndustry: "By industry", allServices: "All services", allIndustries: "Sector pages (French)",
    getQuote: "Get a quote", whatsapp: "Chat on WhatsApp", menu: "Open menu", close: "Close menu", language: "Language",
  },
  fr: {
    services: "Services", work: "Réalisations", pricing: "Formules", about: "À propos", blog: "Blog",
    byIndustry: "Par secteur", allServices: "Tous les services", allIndustries: "Tous les secteurs",
    getQuote: "Demander un devis", whatsapp: "Écrire sur WhatsApp", menu: "Ouvrir le menu", close: "Fermer le menu", language: "Langue",
  },
};

export type NavModel = {
  copy: NavCopy;
  /** iconKey → SERVICE_ICONS (serializable: passed from server to client). */
  services: (NavLinkItem & { iconKey: string })[];
  industries: NavLinkItem[];
  allServices: NavLinkItem;
  allIndustries: NavLinkItem;
  links: NavLinkItem[]; // Work, Pricing, About, Blog
  quoteHref: string;
};

export function navModel(locale: Locale): NavModel {
  const fr = locale === "fr";
  const copy = NAV_COPY[fr ? "fr" : "en"];
  return {
    copy,
    services: CORE_SERVICES.map((s) => ({
      iconKey: s.key,
      label: s.title[fr ? "fr" : "en"],
      note: s.desc[fr ? "fr" : "en"],
      href: fr ? (s.hrefFr ?? s.href) : s.href,
      lang: fr && !s.hrefFr ? "en" : undefined,
    })),
    industries: industries(locale),
    allServices: { label: copy.allServices, href: "/services", lang: fr ? "en" : undefined },
    allIndustries: { label: copy.allIndustries, href: "/fr/solutions", lang: fr ? undefined : "fr" },
    links: fr
      ? [
          { label: copy.work, href: "/portfolio", lang: "en" },
          { label: copy.pricing, href: "/fr/prix-creation-site-web-maroc" },
          { label: copy.about, href: "/about", lang: "en" },
          { label: copy.blog, href: "/blog", lang: "en" },
        ]
      : [
          { label: copy.work, href: "/portfolio" },
          { label: copy.pricing, href: "/pricing" },
          { label: copy.about, href: "/about" },
          { label: copy.blog, href: "/blog" },
        ],
    quoteHref: fr ? "/fr/contact" : "/#contact",
  };
}
