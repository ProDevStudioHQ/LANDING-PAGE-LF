// Corrections to text that comes from the CRM, applied when a page is rendered.
// The CRM database is not changed. Every correction names the exact wrong text,
// so it stops doing anything as soon as the text is corrected (or rewritten) in
// the CRM; the entry can then be deleted.
import type { NewsDetail, NewsPost, PortfolioDetail, PortfolioItem, Product, ProductDetail } from "@/lib/crm-content";

type Replace = [wrong: string, right: string][];

const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;|’/g, "'").replace(/\s+/g, " ").trim();
const swap = (text: string, list: Replace) => list.reduce((t, [wrong, right]) => t.split(wrong).join(right), text);

// ── Blog ─────────────────────────────────────────────────────────────────
type PostFix = {
  coverAlt?: Replace[number];
  /** Used only while the CRM post has no category (or the wrong one named here). */
  category?: { wrong: string | null; name: string; slug: string };
  /** First words of the opening text to leave out: the page already has its own introduction. */
  intro?: string;
  /** H2 sections to leave out because the sections above the article already cover them better. */
  drop?: string[];
  replace?: Replace;
};

// Keyed by the slug stored in the CRM.
const POSTS: Record<string, PostFix> = {
  "crm-systems-cost-timeline-morocco": {
    coverAlt: ["CRM Development Cost in Morocco: Complete Pricing Guide", "What changes the cost of a CRM in Morocco"],
    intro: "CRM Systems Cost & Timeline",
    drop: ["What Affects CRM Systems Cost?", "Why Choose a Custom CRM for Your Business?", "Conclusion"],
  },
  "what-affects-website-pricing-in-morocco-what-affects-website": {
    intro: "What Affects Website Pricing in Morocco?",
    drop: ["Understanding Website Pricing in Morocco", "How Project Scope Impacts Your Website Budget", "Conclusion"],
  },
  "riad-website-cost-marrakesh": {
    intro: "Riad Website: What Marrakesh Owners Need to Know",
    drop: ["Why Your Riad Needs a Professional Website", "Key Factors Affecting Riad Website Cost", "What to Expect: Features", "Conclusion"],
  },
  "7-reasons-to-choose-custom-crm-vs-excel-for-growth": {
    intro: "Custom CRM vs Excel: Best Choice",
    drop: ["Why Small Businesses Rely on Excel", "What a Custom CRM Offers", "How Digital Studio LF Builds Custom CRMs", "Conclusion"],
  },
  "on-page-seo-beginner-morocco": {
    intro: "On-Page SEO: Essential Steps",
    drop: ["Why On-Page SEO Matters", "Conclusion"],
  },
  "reduce-payment-failure-rate-woocommerce": {
    category: { wrong: null, name: "Guides", slug: "guides" },
    coverAlt: ["Discover how to reduce payment failure rate WooCommerce and recover declined sales. Essential tips for Moroccan businesses to boost online revenue.", "Reduce WooCommerce payment failures and recover declined sales"],
    intro: "Reduce Payment Failure Rate WooCommerce",
    drop: ["The Impact of Payment Failures", "Get Expert Help to Reduce"],
  },
  "services-de-creation-de-sites-e-commerce-guide-complet": {
    coverAlt: ["les services de creation de sites e-commerce", "Création d'un site e-commerce"],
    intro: "Services de creation de sites e-commerce",
    drop: [
      "Qu'est-ce qu'un site e-commerce", "Une architecture claire", "La vitesse influence", "Les catégories peuvent générer",
      "Les liens internes", "Le contenu peut soutenir", "L'accessibilité améliore", "Les données permettent", "Que comprennent les services",
      "Les intégrations peuvent", "Combien coûte la création", "Pourquoi choisir des services", "Conclusion", "Besoin de services",
    ],
  },
  "local-business-website-seo-7-practical-optimization-tips": {
    intro: "Local businesses in Morocco face fierce competition",
    drop: ["Get Started: Boost Your Local"],
  },
  "landing-page-mistakes-avoid-errors": {
    category: { wrong: "Case Studies", name: "Web Design Tips", slug: "web-design-tips" },
    replace: [["the most common landing page mistakes we see with Moroccan businesses", "common landing page mistakes that cost Moroccan businesses customers"]],
  },
  "multilingual-riad-website-morocco-seo": {
    replace: [["In 2024, with travelers", "With travelers"], ["direct bookings in 2024 and beyond", "direct bookings"]],
  },
  "ai-document-privacy-morocco": {
    coverAlt: ["51/70 AI Document Privacy: Where Do Your Files Really Go?", "AI document privacy: where your files really go"],
  },
  // No service price on the site (owner decision, 28 Dec 2026).
  "crm-immobilier-au-maroc-comment-choisir-en-2027": {
    replace: [
      ["un CRM sur mesure démarre à <strong>25 000 MAD</strong>, pour un délai d'environ 21 jours. Le prix final dépend de quatre éléments :", "le prix d'un CRM sur mesure est fixé par écrit après un appel gratuit, pour un délai d'environ 21 jours. Il dépend de quatre éléments :"],
      ["un CRM sur mesure démarre à <strong>25 000 MAD</strong>, pour un délai d’environ 21 jours. Le prix final dépend de quatre éléments :", "le prix d'un CRM sur mesure est fixé par écrit après un appel gratuit, pour un délai d'environ 21 jours. Il dépend de quatre éléments :"],
      ["Les tarifs de départ sont détaillés sur notre page", "Pour un site web, les facteurs de prix sont détaillés sur notre page"],
      [">prix de création de site web au Maroc</a>", ">comprendre le prix d'un site web au Maroc</a>"],
    ],
  },
};

export function fixPostSummary<T extends NewsPost>(p: T): T {
  const f = POSTS[p.slug];
  if (!f) return p;
  const detail = p as T & Partial<NewsDetail>;
  const current = p.category_name ?? detail.category?.name ?? null;
  const cat = f.category && f.category.wrong === current ? f.category : null;
  return {
    ...p,
    ...(f.coverAlt && p.cover_image_alt?.trim() === f.coverAlt[0] ? { cover_image_alt: f.coverAlt[1] } : {}),
    ...(cat ? { category_name: cat.name, category_slug: cat.slug } : {}),
  };
}

export function fixPostHtml(slug: string, html: string): string {
  // One rule for delivery times: calendar days, as on every page of the site.
  let out = html
    .replace(/(\d) business days/g, "$1 days")
    .replace(/(<a href="[^"]*">)(?:the )?news section<\/a>/g, "$1blog</a>");
  const f = POSTS[slug];
  if (!f) return out;
  if (f.replace) out = swap(out, f.replace);
  if (f.intro || f.drop) {
    const parts = out.split(/(?=<h2\b)/i);
    const kept = parts.filter((part, i) => {
      if (i === 0 && !/^<h2\b/i.test(part)) return !(f.intro && plain(part).startsWith(f.intro));
      const title = plain(part.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i)?.[1] ?? "");
      return !f.drop?.some((d) => title.startsWith(d));
    });
    if (kept.length) out = kept.join("");
  }
  return out;
}

// ── Shop ─────────────────────────────────────────────────────────────────
// Search titles: the product names are 90 to 130 characters long and were cut.
const PRODUCT_TITLES: Record<string, string> = {
  "crm-application-for-lawn-maintenance-landscaping-route-planning-mowing-work-tracking-and-invoices-windows-pc": "Lawn Care and Landscaping CRM for Windows",
  "crm-application-for-personal-trainers-client-tracking-sessions-packages-progress-monitoring-windows-pc": "Personal Trainer Client Tracking App for Windows",
  "budget-planning-application-offline-tracking-of-payslips-and-invoices-financial-management-tool-adapted-for-people-with-adhd-windows-pc": "ADHD-Friendly Budget Planner App for Windows",
  "crm-application-for-cleaning-companies-scheduling-of-cleaning-tasks-customer-tracking-windows-pc": "Cleaning Business CRM for Windows",
  "crm-application-for-photographers-wedding-photography-client-tracking-contact-and-shooting-workflow-windows-pc": "Photographer CRM for Windows: Weddings and Shoots",
  "crm-application-for-massage-therapists-soap-notes-and-client-admission-spa-booking-planner-windows-pc": "Massage Therapist CRM with SOAP Notes for Windows",
  "application-for-car-rental-companies-fleet-management-vehicle-booking-and-tenant-history-windows-pc": "Car Rental Management Software for Windows",
  "crm-application-for-tattoo-artists-tracking-of-studio-bookings-and-deposits-client-consent-register-windows-pc": "Tattoo Studio CRM for Windows: Bookings, Deposits",
  "application-for-dog-grooming-businesses-customer-tracking-vaccination-and-booking-records-windows-pc": "Dog Grooming Software for Windows",
  "application-for-automotive-repair-shops-tracking-of-mechanics-work-orders-and-invoices-parts-inventory-management-windows-pc": "Auto Repair Shop Software for Windows",
  "crm-application-for-eyelash-extension-technicians-client-tracking-booking-and-refill-reminders-windows-pc": "Lash Tech CRM for Windows: Clients and Refills",
  "crm-application-for-hair-salons-tracking-of-barber-clients-coloring-formulas-and-booking-register-windows-pc": "Hair Salon and Barber CRM for Windows",
  "application-for-landlords-rent-tracking-and-tenant-management-expense-log-for-rental-properties-windows-pc": "Landlord Rent Tracking App for Windows",
  "home-bakery-order-tracking-application-bakery-business-planner-recipe-cost-calculator-windows-pc": "Home Bakery Order and Recipe Cost App for Windows",
};
export const productSeoTitle = (slug: string): string | undefined => PRODUCT_TITLES[slug];

const PRODUCT_TEXT: Replace = [
  ["clients who need their teeth filled", "clients who need a lash refill"],
  ["DÉTAILS DU PRODUIT", "PRODUCT DETAILS"],
];

export function fixProduct<T extends Product>(p: T): T {
  const d = p as T & Partial<ProductDetail>;
  return {
    ...p,
    // Every product with this category is a program to install on Windows.
    ...(p.category === "dashboard_template" && /windows pc/i.test(p.title) ? { category: "windows_app" } : {}),
    ...(d.full_description ? { full_description: swap(d.full_description, PRODUCT_TEXT) } : {}),
    ...(d.public_description ? { public_description: swap(d.public_description, PRODUCT_TEXT) } : {}),
  };
}

// ── Portfolio ────────────────────────────────────────────────────────────
// Concept projects have no customers yet, so results are written as goals.
const PORTFOLIO_TEXT: Replace = [
  ["The result is a modern Moroccan fashion store that strengthens brand identity, increases customer engagement, and drives online sales.", "This concept is designed to show the brand clearly, make browsing pleasant and support online sales."],
  ["The result is a modern travel platform that helps tour operators increase direct bookings, improve customer engagement, and build a strong online brand.", "This concept is designed to help tour operators receive more bookings directly from their own site."],
  ["The result is a modern digital storefront that strengthens brand identity, improves customer engagement, and drives more online sales.", "This concept is designed to help a sneaker shop present its brands and sell online."],
  ["The story began as a Sunday habit.", "The restaurant and its story are invented for this concept. On the site, the story begins as a Sunday habit."],
  ["Dar Zahra had a story worth experiencing, but its digital presence needed to communicate", "We imagined a restaurant with a story worth telling. Its website needed to communicate"],
];
const PORTFOLIO_TITLES: Record<string, Replace[number]> = {
  "premium-sneakers-modern-shopping-and-effortless-style-in-one-digital-experience": [
    "Premium sneakers, modern shopping, and effortless style in one digital experience.",
    "UrbanKicks: Sneaker Store Website",
  ],
};

export function fixPortfolio<T extends PortfolioItem>(p: T): T {
  const title = PORTFOLIO_TITLES[p.slug];
  const out = { ...p, ...(title && p.title.trim() === title[0] ? { title: title[1] } : {}) } as T & Partial<PortfolioDetail>;
  for (const key of ["public_description", "challenge", "solution"] as const) {
    const v = out[key];
    if (typeof v === "string") (out as Record<string, unknown>)[key] = swap(v, PORTFOLIO_TEXT);
  }
  return out;
}

// ── Homepage service cards ───────────────────────────────────────────────
const SERVICE_TEXT: Replace = [
  // This text describes advertising, but the card is about CRM systems.
  ["We help businesses reach their target audiences, generate qualified leads, increase brand awareness, and maximize their return on advertising investment.", "We build CRM systems around the way you already work: clients, follow-ups, quotes and bookings in one place, with access for each member of your team."],
];
export const fixServiceText = (text: string): string => swap(text, SERVICE_TEXT);
