// Adapters: data files → InnerPageData for the one inner-page template.
//   servicePageData()   — /services/* (templated config + the 6 migrated pages)
//   solutionPageData()  — /fr/solutions/* (French)
//   portfolioPageData() — /portfolio/* (CRM)
// Real data only: numbers come from src/config/pricing.ts, the CRM, or
// src/data/portfolio-metrics.ts (measured). Nothing is invented here.

import { blogLanguage } from "@/config/blog-seo";
import type { HeroNeed } from "@/components/home/HeroQuoteForm";
import type { InnerPageData, ResultItem } from "@/components/inner/types";
import {
  DEFAULT_PROCESS, DEFAULT_WHY, getServiceContent, type ServiceContent,
} from "@/config/services-content";
import { getServiceDeepDive } from "@/config/services-deepdive";
import { furtherReadingForService, postsForSolution } from "@/config/content-links";
import { SERVICE_PAGES, type ServicePageData } from "@/data/service-pages";
import { solutions, solutionHref, type Solution } from "@/config/solutions";
import {
  PLANS, TIMELINE, FREE_SUPPORT_DAYS, CUSTOM_DELIVERY, deliveryClause, type PlanKey,
} from "@/config/pricing";
import { isConceptProject, portfolioCategoryLabel, type PortfolioItem, type PortfolioDetail, type Testimonial } from "@/lib/crm-content";
import { PORTFOLIO_METRICS, formatTimeline, goalLabel } from "@/data/portfolio-metrics";
import { FR_EXTRA_NEEDS, industryByKey, industryByPath } from "@/config/industries";

// ── Industry pages (src/config/industries.ts) ─────────────────────────────
// Layered on top of the EN service / FR solution data: the hero quote form with
// the industry's service pre-selected, the industry's real problem as the hero
// line, "Example pages we'd build", and 2 related industries. The CTA band
// sends people back to the form. Pages that are not industries are unchanged.
export function withIndustry(data: InnerPageData): InnerPageData {
  const fr = data.locale === "fr";
  const ind = industryByPath(data.path);
  const extraNeed = FR_EXTRA_NEEDS[data.path];
  if (!ind && !extraNeed) return data;
  const formId = ind ? `industry-${ind.key}` : `industry-${data.path.split("/").pop()}`;
  const out: InnerPageData = {
    ...data,
    hero: { ...data.hero, quote: { need: ind?.need ?? extraNeed!, formId } },
    cta: { ...data.cta, primary: { label: data.cta.primary.label, href: "#contact" } },
  };
  out.packages = data.packages
    ? { ...data.packages, items: data.packages.items.map((p) => ({ ...p, cta: { ...p.cta, href: "#contact" } })) }
    : undefined;
  if (!ind) return out;

  // Hero: the real problem first; the previous lines move down so no copy is lost.
  const previous = [data.hero.subtitle, ...(data.hero.paragraphs ?? [])].filter((x): x is string => Boolean(x));
  out.hero = { ...out.hero, subtitle: ind.problem[fr ? "fr" : "en"], paragraphs: previous.slice(0, 1) };
  if (previous.length > 1) {
    out.overview = { paragraphs: [...previous.slice(1), ...(data.overview?.paragraphs ?? [])] };
  }
  out.examplePages = {
    heading: fr ? "Exemples de pages que nous créerions" : "Example pages we'd build",
    intro: fr
      ? "Un point de départ, ajusté à votre établissement lors de l'appel gratuit."
      : "A starting point, adjusted to your business on the free call.",
    items: ind.examples[fr ? "fr" : "en"],
  };
  // FR solution pages listed related sectors in the "related" block; the 2
  // chosen here replace them, and that block keeps only the portfolio project.
  if (fr && data.related) {
    const projects = data.related.items.filter((r) => r.href.startsWith("/portfolio/"));
    out.related = projects.length ? { ...data.related, heading: "Un projet du studio", items: projects } : undefined;
  }
  out.siblings = {
    heading: fr ? "Secteurs proches" : "Related industries",
    items: ind.related.map((k) => {
      const r = industryByKey(k);
      return { label: r.label[fr ? "fr" : "en"], href: fr ? r.frPath : r.enPath, text: r.short[fr ? "fr" : "en"] };
    }),
  };
  return out;
}

/** The stack actually used on our projects (see portfolio tech stacks). */
const DEFAULT_TECH = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"];

/** Facts that are true for every project (from config) — shown as key benefits. */
function benefits(locale: "en" | "fr"): ResultItem[] {
  return locale === "fr"
    ? [
        { value: 24, suffix: "h", label: "Devis sous 24 heures" },
        { value: TIMELINE.maxDays, prefix: `${TIMELINE.minDays}–`, label: "Jours pour la mise en ligne" },
        { value: FREE_SUPPORT_DAYS, label: "Jours de support offerts" },
        { value: 3, label: "Langues : FR · EN · AR" },
      ]
    : [
        { value: 24, suffix: "h", label: "Quote turnaround" },
        { value: TIMELINE.maxDays, prefix: `${TIMELINE.minDays}–`, label: "Days to launch" },
        { value: FREE_SUPPORT_DAYS, label: "Days of free support" },
        { value: 3, label: "Languages: EN · FR · AR" },
      ];
}

/** Portfolio categories that illustrate a service category (for hero image + related work). */
const CATEGORY_TO_PORTFOLIO: Record<string, string[]> = {
  Websites: ["website", "landing_page"],
  "E-Commerce": ["ecommerce"],
  "Booking & Reservations": ["booking"],
  "Niche Solutions": ["booking", "website"],
};

function projectsFor(category: string, portfolio: PortfolioItem[]): PortfolioItem[] {
  const cats = CATEGORY_TO_PORTFOLIO[category];
  if (!cats) return [];
  return portfolio.filter((p) => cats.includes((p.category || "").toLowerCase()) && (p.thumbnail_url || p.hero_image_url));
}

function relatedProjects(items: PortfolioItem[]) {
  return items.slice(0, 3).map((p) => ({
    title: p.title,
    href: `/portfolio/${p.slug}`,
    image: p.thumbnail_url || p.hero_image_url || undefined,
    meta: `${portfolioCategoryLabel(p.category) ?? "Project"}${isConceptProject(p) ? " · Concept" : ""}`,
  }));
}

/** The quote form's pre-selected need, from the service slug. The form id
    ("service-<slug>") tells the CRM exactly which service page was used. */
function needForService(slug: string): HeroNeed {
  if (/store|marketplace|subscription/.test(slug)) return "ecommerce";
  if (/booking|reservation/.test(slug)) return "booking";
  if (/automation|chatbot/.test(slug)) return "automation";
  if (/crm|dashboard|portal|lead-|reporting|inventory|hr-|project-management/.test(slug)) return "crm";
  if (/auth-|enterprise/.test(slug)) return "unsure";
  return "website";
}

// ── Services ────────────────────────────────────────────────────────────

export function servicePageData(
  slug: string,
  opts: { portfolio: PortfolioItem[]; jsonLd?: string },
): InnerPageData | null {
  const config = getServiceContent(slug);
  const custom: ServicePageData | undefined = SERVICE_PAGES[slug];
  if (!config && !custom) return null;
  const svc = config as ServiceContent | undefined;
  const path = svc?.href ?? `/services/${slug}`;
  const label = svc?.label ?? custom!.eyebrow;
  const category = custom?.category ?? svc!.category;
  const plan: PlanKey | undefined = custom?.plan ?? svc?.plan;
  const projects = projectsFor(category, opts.portfolio);
  const heroProject = projects[0];
  const deepDive = getServiceDeepDive(slug) ?? [];
  const reading = furtherReadingForService(slug);
  const related = (svc?.relatedServices ?? [])
    .map((s) => getServiceContent(s))
    .filter((s): s is ServiceContent => Boolean(s))
    .slice(0, 3);
  // Every figure comes from src/config/pricing.ts: the plan's delivery, an
  // explicit config value on the service, or the custom-quote wording.
  const delivery = plan ? PLANS[plan].delivery : svc?.deliveryTime ?? CUSTOM_DELIVERY.en;
  const deliverySentence = plan === "enterprise" ? deliveryClause(plan) : plan || svc?.deliveryTime ? `delivered in ${delivery}` : deliveryClause(null);
  const why = svc?.differentiator ? [svc.differentiator, ...DEFAULT_WHY] : DEFAULT_WHY;

  return withIndustry({
    locale: "en",
    path,
    jsonLd: opts.jsonLd,
    breadcrumbs: [
      { name: "Home", path: "" },
      { name: "Services", path: "/services" },
      { name: label, path },
    ],
    hero: {
      eyebrow: custom?.eyebrow ?? svc!.category,
      title: custom?.h1 ?? svc!.headline,
      subtitle: custom ? custom.intro[0] : svc!.subheadline,
      paragraphs: custom ? custom.intro.slice(1) : [svc!.heroDescription],
      image: heroProject
        ? { src: (heroProject.hero_image_url || heroProject.thumbnail_url)!, alt: `${heroProject.title}, a ${portfolioCategoryLabel(heroProject.category)?.toLowerCase() ?? "project"} built by Digital Studio LF` }
        : undefined,
      primary: { label: "Get a free quote", href: "#contact" },
      secondary: { label: "See our work", href: "/portfolio" },
    },
    meta: [
      { label: "Type", value: category, icon: "type" },
      { label: "Timeline", value: delivery, icon: "timeline" },
      { label: "Price", value: "Quoted after a free call", icon: "price" },
      { label: "Support", value: `${FREE_SUPPORT_DAYS} days free`, icon: "support" },
    ],
    longform: deepDive.length ? deepDive : undefined,
    challenge: custom?.challenge
      ? { heading: "The problems we solve", icon: "alert", points: custom.challenge.map((c) => ({ text: c.problem })) }
      : svc?.useCases.length
        ? { heading: "Who this is for", icon: "users", points: svc.useCases.map((u) => ({ text: u })) }
        : undefined,
    solution: custom?.challenge
      ? { heading: "How the CRM fixes them", icon: "bulb", points: custom.challenge.map((c) => ({ text: c.solution })) }
      : { heading: "Why work with us", icon: "bulb", points: why.map((w) => ({ text: w })) },
    blocks: custom?.blocks.filter((b) => b.items.length || b.intro.length).map((b) => ({ heading: b.heading, intro: b.intro, items: b.items })),
    results: { heading: "Key benefits", items: benefits("en") },
    process: custom?.process ?? DEFAULT_PROCESS.map((p) => ({ title: p.title, text: p.description })),
    servicesIncluded: custom ? undefined : svc?.whatYouGet,
    technologies: DEFAULT_TECH,
    faq: (custom?.faq.length ? custom.faq : svc?.faq ?? []).slice(0, 5),
    cta: {
      title: "Ready to start your project?",
      text: `${label}: a fixed-price quote within 24 hours, ${deliverySentence}.`,
      primary: { label: "Get a quote", href: "#contact" },
      quote: { need: needForService(slug), formId: `service-${slug}` },
    },
    related: projects.length
      ? { heading: "Related projects", items: relatedProjects(projects.slice(heroProject ? 1 : 0).concat(heroProject ? [heroProject] : [])) }
      : related.length
        ? { heading: "Related services", items: related.map((r) => ({ title: r.label, href: r.href, meta: r.category })) }
        : undefined,
    links: reading.length
      ? { heading: "Related guides", items: reading.map((r) => ({ label: r.label, href: r.href, lang: r.href.startsWith("/fr") ? "fr" : undefined })) }
      : undefined,
  });
}

// ── French industry (solution) pages ─────────────────────────────────────

export function solutionPageData(
  s: Solution,
  opts: { portfolio: PortfolioItem[]; jsonLd?: string },
): InnerPageData {
  const path = solutionHref(s.slug);
  const project = s.featuredProject ? opts.portfolio.find((p) => p.slug === s.featuredProject!.slug) : undefined;
  const related = s.related
    .map((slug) => solutions.find((x) => x.slug === slug))
    .filter((x): x is Solution => Boolean(x))
    .slice(0, 3);

  return withIndustry({
    locale: "fr",
    path,
    jsonLd: opts.jsonLd,
    breadcrumbs: [
      { name: "Accueil", path: "" },
      { name: "Solutions", path: "/fr/solutions" },
      { name: s.breadcrumbLabel, path },
    ],
    hero: {
      eyebrow: s.eyebrow,
      title: s.h1,
      subtitle: s.promise,
      // Hero image only when the project is from THIS sector; an adjacent-sector
      // project is shown (with its honest note) in the related section only.
      image: project && !s.featuredProject?.adjacent && (project.hero_image_url || project.thumbnail_url)
        ? { src: (project.hero_image_url || project.thumbnail_url)!, alt: `${project.title}, projet réalisé par Digital Studio LF` }
        : undefined,
      primary: { label: "Demander un devis gratuit", href: "/fr/contact" },
      secondary: { label: "Comprendre le prix", href: "/fr/prix-creation-site-web-maroc" },
    },
    meta: [
      { label: "Secteur", value: s.navLabel, icon: "industry" },
      { label: "Délai", value: TIMELINE.rangeFr, icon: "timeline" },
      { label: "Prix", value: "Sur devis", icon: "price" },
      { label: "Langues", value: "FR · EN · AR", icon: "languages" },
    ],
    challenge: {
      heading: s.problemsHeading,
      icon: "alert",
      paragraphs: [s.problemsIntro],
      points: s.problems.map((p) => ({ title: p.title, text: p.desc })),
    },
    blocks: [
      {
        heading: s.deliverablesHeading,
        intro: [s.deliverablesIntro],
        items: s.deliverables.map((d) => ({ title: d.label, desc: d.desc, icon: d.icon })),
      },
    ],
    results: { heading: "Nos engagements", items: benefits("fr") },
    process: s.process.map((p) => ({ title: p.title, text: p.desc })),
    packages: {
      heading: "Formules",
      intro: s.pricingIntro,
      items: s.packages.map((p) => ({
        name: p.name,
        delay: p.delay,
        items: p.items,
        featured: p.featured,
        cta: { label: "Demander un devis", href: "/fr/contact" },
      })),
    },
    technologies: DEFAULT_TECH,
    faq: s.faqs.slice(0, 5).map((f) => ({ question: f.q, answer: f.a })),
    cta: { title: s.ctaHeading, text: s.ctaBody, primary: { label: "Demander un devis", href: "/fr/contact" }, whatsappText: "Bonjour Digital Studio LF, je souhaite un devis pour mon projet." },
    related: project
      ? {
          heading: isConceptProject(project) ? "Un projet concept du studio" : "Un projet réalisé",
          note: s.featuredProject?.adjacent,
          items: [
            { title: project.title, href: `/portfolio/${project.slug}`, image: project.thumbnail_url || project.hero_image_url || undefined, meta: isConceptProject(project) ? "Concept · projet présenté en anglais" : "Projet (en anglais)" },
            ...related.map((r) => ({ title: r.navLabel, href: solutionHref(r.slug), meta: r.navNote })),
          ],
        }
      : related.length
        ? { heading: "Secteurs proches", items: related.map((r) => ({ title: r.navLabel, href: solutionHref(r.slug), meta: r.navNote })) }
        : undefined,
    // Guides from src/config/content-links.ts. The map existed but nothing
    // rendered it, so these posts were linked from /blog only.
    links: postsForSolution(s.slug).length
      ? { heading: "Guides utiles", items: postsForSolution(s.slug).map((p) => ({ label: p.label, href: `/blog/${p.slug}`, lang: blogLanguage(p.slug, null) === "en" ? ("en" as const) : undefined })) }
      : undefined,
  });
}

// ── Portfolio ───────────────────────────────────────────────────────────

export function portfolioPageData(
  item: PortfolioDetail,
  opts: { related: PortfolioItem[]; jsonLd?: string; liveUrl?: string | null; liveRel?: string; testimonials?: Testimonial[] },
): InnerPageData {
  const path = `/portfolio/${item.slug}`;
  const category = portfolioCategoryLabel(item.category) ?? "Project";
  const concept = isConceptProject(item);
  const measured = PORTFOLIO_METRICS[item.slug];
  const timeline = formatTimeline(item.timeline, item.duration_days);
  const paragraphs = (t?: string | null) => (t ? t.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean) : undefined);
  const image = item.hero_image_url || item.thumbnail_url;

  let results: InnerPageData["results"];
  if (measured?.metrics.length) {
    results = {
      heading: "Measured results",
      note: `${measured.source}, measured ${measured.measuredOn}.`,
      items: measured.metrics.map((m) => ({ label: m.label, value: m.value, suffix: m.unit, ring: m.unit === "/100" })),
    };
  } else if (item.results?.length && !concept) {
    // Client project: CRM results as provided, text only (no count-up on unverified strings).
    results = { heading: "Results", items: item.results.map((r) => ({ label: goalLabel(r.metric), text: r.value })) };
  } else if (item.results?.length) {
    results = {
      heading: "Project goals",
      note: "Concept project: these are design goals, not measured business results.",
      items: item.results.map((r) => ({ label: goalLabel(r.metric) })),
    };
  }

  return {
    locale: "en",
    path,
    jsonLd: opts.jsonLd,
    breadcrumbs: [
      { name: "Home", path: "" },
      { name: "Portfolio", path: "/portfolio" },
      { name: item.title, path },
    ],
    hero: {
      eyebrow: category,
      title: item.title,
      subtitle: item.subtitle || item.short_description || undefined,
      image: image ? { src: image, alt: `${item.title} — ${category} built by Digital Studio LF` } : undefined,
      primary: { label: "Get a site like this", href: "/#contact" },
      secondary: { label: "All projects", href: "/portfolio" },
      liveUrl: opts.liveUrl ?? undefined,
      liveRel: opts.liveRel,
    },
    meta: [
      { label: "Type", value: category, icon: "type" },
      { label: "Timeline", value: timeline ?? "—", icon: "timeline" },
      { label: "Year", value: item.year ? String(item.year) : "—", icon: "year" },
      { label: "Status", value: concept ? "Concept project" : `Client: ${item.client_name}`, icon: "status" },
    ],
    overview: paragraphs(item.public_description) ? { paragraphs: paragraphs(item.public_description)! } : undefined,
    challenge: item.challenge ? { icon: "alert", paragraphs: paragraphs(item.challenge) } : undefined,
    solution: item.solution ? { icon: "bulb", paragraphs: paragraphs(item.solution) } : undefined,
    results,
    testimonials: opts.testimonials?.length
      ? opts.testimonials.map((t) => ({
          quote: t.testimonial_text,
          author: t.client_name || "Client",
          role: [t.client_role, t.client_company].filter(Boolean).join(", ") || undefined,
        }))
      : undefined,
    servicesIncluded: item.services_provided?.length ? item.services_provided : undefined,
    technologies: item.tech_stack?.length ? item.tech_stack : undefined,
    tools: item.tools_used?.length ? item.tools_used : undefined,
    gallery: item.gallery_images?.length
      ? item.gallery_images.map((src, i) => ({ src, alt: item.gallery_meta?.[src] || `${item.title} — screenshot ${i + 1}` }))
      : undefined,
    cta: {
      title: "Want a site like this?",
      text: `Get a fixed-price quote within 24 hours. Most projects are delivered in ${TIMELINE.range}.`,
      primary: { label: "Get a quote", href: "/#contact" },
    },
    related: opts.related.length ? { heading: "More work", items: relatedProjects(opts.related) } : undefined,
  };
}
