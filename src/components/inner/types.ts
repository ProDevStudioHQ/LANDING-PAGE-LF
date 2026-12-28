// Data contract of the ONE inner-page template (services, industry solutions,
// portfolio). Pages build an InnerPageData object from their data file (via an
// adapter in src/lib/inner-adapters.ts) — no page hard-codes markup.
// Every section is optional except hero/meta/cta; empty sections don't render.

import type { Crumb } from "@/components/Breadcrumbs";
import type { HeroNeed } from "@/components/home/HeroQuoteForm";

export type InnerLocale = "en" | "fr";
export type Cta = { label: string; href: string };
export type MetaIcon = "type" | "timeline" | "price" | "status" | "year" | "languages" | "support" | "industry";

export type ResultItem = {
  label: string;
  /** Count-up number (real data only). Omit for text-only benefit cards. */
  value?: number;
  prefix?: string;
  suffix?: string;
  /** Draw a progress ring (value is a 0–100 score). */
  ring?: boolean;
  text?: string;
};

export type StoryIcon = "alert" | "bulb" | "users" | "check";
export type StoryCard = {
  heading?: string;
  icon?: StoryIcon;
  paragraphs?: string[];
  points?: { title?: string; text: string }[];
};

export type InnerPageData = {
  locale: InnerLocale;
  path: string;
  /** Pre-built JSON-LD @graph (WebPage, Service/CreativeWork, Breadcrumb, FAQ…). */
  jsonLd?: string;
  breadcrumbs: Crumb[];
  hero: {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    paragraphs?: string[];
    image?: { src: string; alt: string };
    primary: Cta;
    secondary?: Cta;
    liveUrl?: string;
    /** rel for the live link (nofollow for third-party domains). */
    liveRel?: string;
    /** Industry pages: the short quote form replaces the hero image, with
        this service pre-selected (src/config/industries.ts). */
    quote?: { need: HeroNeed; formId: string };
  };
  /** Up to 4 info cards. */
  meta: { label: string; value: string; icon: MetaIcon }[];
  overview?: { heading?: string; paragraphs: string[] };
  /** Long-form sections (each its own H2) after the overview — SEO copy. */
  longform?: { heading: string; body: string }[];
  challenge?: StoryCard;
  solution?: StoryCard;
  /** Feature grids (e.g. "What's included" with descriptions). */
  blocks?: { heading: string; intro?: string[]; items: { title: string; desc: string; icon?: string }[] }[];
  results?: { heading: string; note?: string; items: ResultItem[] };
  /** Real client quotes only (e.g. from the CRM). */
  testimonials?: { quote: string; author: string; role?: string }[];
  process?: { title: string; text: string }[];
  packages?: {
    heading: string;
    intro?: string;
    items: { name: string; delay: string; items: string[]; featured?: boolean; cta: Cta }[];
  };
  servicesIncluded?: string[];
  technologies?: string[];
  tools?: string[];
  gallery?: { src: string; alt: string }[];
  faq?: { question: string; answer: string }[];
  /** `quote`: the short quote form sits in the closing band (pages whose hero
      shows a picture instead of the form). */
  cta: { title: string; text: string; primary: Cta; whatsappText?: string; quote?: { need: HeroNeed; formId: string } };
  related?: { heading: string; note?: string; items: { title: string; href: string; image?: string; meta?: string }[] };
  /** "Example pages we'd build" (industry pages). */
  examplePages?: { heading: string; intro?: string; items: string[] };
  /** Related industries (industry pages: 2 links). */
  siblings?: { heading: string; items: { label: string; href: string; text?: string }[] };
  /** Small list of further-reading links (e.g. blog guides). */
  links?: { heading: string; items: { label: string; href: string; lang?: "en" | "fr" }[] };
};
