// Homepage content. Real data only: every number comes from this file or
// src/config/pricing.ts (prices follow the CRM). Items marked TODO(owner) or
// TODO(proof) stay hidden until filled — nothing here is invented.

import {
  BedDouble, Building2, Dumbbell, Flower2, GraduationCap, Plane, RefreshCw, Scale, Stethoscope, Utensils,
  type LucideIcon,
} from "lucide-react";
import { CORE_SERVICES, type CoreService } from "@/config/navigation";
import { TIMELINE, FREE_SUPPORT_DAYS } from "@/config/pricing";

// ── 1 Hero ──────────────────────────────────────────────────────────────
export const HERO = {
  eyebrow: "Web design agency in Marrakech, Morocco",
  headline: "Websites and tools that bring small businesses more clients",
  subline: "We design and build fast websites, online stores, booking systems and CRMs, from first idea to launch.",
  /** Jumps to the quote form in the hero (#contact). */
  primaryCta: { label: "Get a free quote", href: "#contact" },
  secondaryCta: { label: "See our work", href: "/portfolio" },
  /** Only true statements (see /faq: fixed written price, 24 h reply, Marrakech). */
  trust: ["Fixed price in writing", "Reply within 24 h on WhatsApp", "English, French or Arabic"],
};

// ── 2 Proof strip ───────────────────────────────────────────────────────
/** Technologies actually used on projects (see portfolio tech stacks). */
export const TECH_STACK = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL",
  "Stripe", "Docker", "Cloudinary", "Google Maps API", "GitHub", "Dokploy",
];

/**
 * TODO(proof): real client logos (with the client's permission). Until there
 * is at least one, the strip shows the tech marquee and the facts below.
 */
export const CLIENT_LOGOS: { name: string; src: string; href?: string }[] = [];

export type Stat = { value: number | null; suffix?: string; prefix?: string; label: string };

/**
 * Count-up facts. A stat with `value: null` is NOT rendered.
 * TODO(proof): real numbers only — client projects delivered, years in
 * business, and a measured Lighthouse score on shipped client sites.
 */
export const STATS: Stat[] = [
  { value: null, suffix: "+", label: "Client projects delivered" }, // TODO(proof)
  { value: null, label: "Years in business" }, // TODO(proof)
  { value: 24, suffix: "h", label: "Quote turnaround" },
  { value: TIMELINE.maxDays, prefix: `${TIMELINE.minDays}–`, label: "Days to launch" },
  { value: 3, label: "Languages: EN · FR · AR" },
  { value: null, suffix: "/100", label: "Lighthouse performance" }, // TODO(proof): measured score
];

// ── 3 What we build (6 cards) ───────────────────────────────────────────
const core = (key: string): CoreService => {
  const s = CORE_SERVICES.find((c) => c.key === key);
  if (!s) throw new Error(`CORE_SERVICES has no "${key}"`);
  return s;
};

export const HOME_SERVICES: CoreService[] = [
  core("websites"),
  {
    key: "redesign",
    icon: RefreshCw,
    title: { en: "Website redesign", fr: "Refonte de site" },
    desc: {
      en: "Rebuild a slow or dated site into a fast one, with redirects that protect your search traffic.",
      fr: "Transformer un site lent ou daté en site rapide, avec des redirections qui protègent votre référencement.",
    },
    href: "/website-redesign",
  },
  core("booking"),
  core("ecommerce"),
  core("crm"),
  core("ai"),
];

// ── 4 Selected work ─────────────────────────────────────────────────────
/** The homepage shows every portfolio project; these come first, in order.
    TODO(proof): put real client projects first, with problem → what we did →
    result (real numbers only). Concepts stay labelled "Concept". */
export const FEATURED_WORK_SLUGS = [
  "gym-landing-page-morocco",
  "aurum-luxury-exotic-car-rental-website",
  "premium-sneakers-modern-shopping-and-effortless-style-in-one-digital-experience",
];

/** `name` replaces a CRM title that is really a tagline (the sneaker store).
    No result numbers: these are concepts (SOP rule 2). */
export const FEATURED_WORK_DISPLAY: Record<string, { name?: string }> = {
  "gym-landing-page-morocco": { name: "Gym Landing Page" },
  "aurum-luxury-exotic-car-rental-website": { name: "AURUM" },
  "premium-sneakers-modern-shopping-and-effortless-style-in-one-digital-experience": { name: "Sneaker Store" },
};

// ── 5 Industries we know ────────────────────────────────────────────────
/** Existing industry pages. `lang: "fr"` = the page is in French only. */
export const HOME_INDUSTRIES: { label: string; icon: LucideIcon; text: string; href: string; lang?: "fr" }[] = [
  { label: "Dentists & clinics", icon: Stethoscope, text: "Online appointments and clear treatment pages.", href: "/services/medical-websites" },
  { label: "Riads & hotels", icon: BedDouble, text: "Direct bookings on your own site, in your guests' languages.", href: "/services/hotel-riad-websites" },
  { label: "Restaurants & cafés", icon: Utensils, text: "A real online menu, table booking and WhatsApp.", href: "/services/restaurant-websites" },
  { label: "Spas & hammams", icon: Flower2, text: "Treatment booking and gift vouchers.", href: "/services/spa-hammam-websites" },
  { label: "Gyms & fitness", icon: Dumbbell, text: "Memberships and class timetables online.", href: "/services/gym-fitness-websites" },
  { label: "Lawyers & notaries", icon: Scale, text: "A professional profile and structured contact.", href: "/services/law-firm-websites" },
  { label: "Real estate", icon: Building2, text: "Property listings, search and viewing requests.", href: "/services/real-estate-websites" },
  { label: "Schools & training", icon: GraduationCap, text: "Programme pages and online enrolment.", href: "/services/educational-websites" },
  { label: "Travel agencies", icon: Plane, text: "Tour catalogue, quote requests and a CRM.", href: "/services/crm-for-travel-agencies" },
];

// ── 6 How we work (5 steps) ─────────────────────────────────────────────
export const PROCESS = [
  { title: "Free call & audit", text: "30 minutes on your business, your clients and your current site. No obligation." },
  { title: "Fixed-price proposal", text: "Pages, features, price and timeline in writing, within 24 hours." },
  { title: "Design you approve", text: "You see and comment on the design before we build anything." },
  { title: "Build & launch", text: `Development in ${TIMELINE.range}, with previews along the way, then go live.` },
  { title: "Support on WhatsApp", text: `${FREE_SUPPORT_DAYS} days of free fixes after launch, and a direct line after that.` },
];

// ── 7 Why Digital Studio LF ─────────────────────────────────────────────
export const WHY_US = [
  { title: "Fixed price", text: "The price in your written proposal is the price you pay. Extra work is only ever quoted and approved first." },
  { title: "Fast delivery", text: `Most projects go live in ${TIMELINE.range}, and you get your quote within 24 hours.` },
  { title: "Local, in 3 languages", text: "Based in Marrakech. We build and talk with you in English, French or Arabic." },
  { title: "Support after launch", text: `${FREE_SUPPORT_DAYS} days of free fixes and small changes, then each change is quoted when you need it. Same people, same WhatsApp.` },
];

// ── 8 FAQ (also emitted as FAQPage schema on the homepage) ──────────────
export const HOME_FAQ = [
  {
    question: "How much does a website cost?",
    answer: "Every project gets a fixed price, agreed in writing before we start. The price depends on the pages and features you need, so we quote after a free call about your project. No hidden fees.",
  },
  { question: "How long does it take?", answer: TIMELINE.faqAnswer },
  {
    question: "What do I need to provide?",
    answer:
      "A short brief (we fill it in together on the free call), your logo, your texts and photos if you have them, and access to your domain if you already own one. If you don't have content yet, tell us and we'll plan it in the proposal.",
  },
  {
    question: "Do you handle hosting?",
    answer: "Yes. We set up fast, secure hosting and can manage it for you, or hand everything over to you if you prefer.",
  },
  {
    question: "Can I make changes after launch?",
    answer: `Yes. The build includes revision rounds, then ${FREE_SUPPORT_DAYS} days of free post-launch fixes and small adjustments. After that, changes are quoted as a small project when you need them, with no monthly plan. We can also build on a CMS so you can edit texts and images yourself.`,
  },
  {
    question: "How do I pay?",
    // Same terms as the FAQ on /fr/prix-creation-site-web-maroc (one truth).
    answer:
      "Usually 50% when you approve the written proposal and 50% at delivery. Larger projects (CRM, e-commerce) can be split into 3 payments. You can pay by bank transfer or card, and we provide quotes and invoices in MAD on request.",
  },
];

// ── 9 Final call to action ──────────────────────────────────────────────
export const FINAL_CTA = {
  title: "Tell us about your project",
  text: "You'll get a reply within 24 hours, and a fixed-price proposal after a free call.",
};
