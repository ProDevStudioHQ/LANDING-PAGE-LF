// Internal links between service pages, sector pages and the blog.
//
// French sector pages link to supporting articles (solutionPosts). Articles
// link back to a service in their OWN language (postServices).
//
// Google Search Console reported "Aucune page d'origine détectée" (no referring
// page) for blog posts: the only internal link to any post came from /blog
// itself. A post reachable from one listing page accumulates almost no internal
// link equity, and the sector pages had no editorial links out to supporting
// content either — so twelve pages about riads and hotels sat beside seven blog
// posts about riads and hotels with nothing joining them.
//
// Anchor text is written here rather than reusing post titles: descriptive
// anchors are worth more than a repeated headline, the sector pages are French
// while the posts are English, and CRM titles can change under us.

export type PostLink = { slug: string; label: string };

// Sector page  ->  blog posts worth reading next (French anchor text).
const solutionPosts: Record<string, PostLink[]> = {
  "site-web-riad-marrakech": [
    {
      slug: "riad-booking-website-cut-ota-commissions",
      label: "Réduire les commissions OTA grâce à la réservation directe",
    },
    {
      slug: "riad-website-cost-marrakesh",
      label: "Combien coûte réellement un site web pour un riad",
    },
    {
      slug: "multilingual-riad-website-morocco-seo",
      label: "Site de riad multilingue : les bonnes pratiques SEO",
    },
  ],
  "site-web-hotel-maroc": [
    {
      slug: "riad-booking-website-cut-ota-commissions",
      label: "Réduire les commissions OTA grâce à la réservation directe",
    },
    {
      slug: "bilingual-booking-portal-riads-marrakesh",
      label: "Portail de réservation bilingue, étape par étape",
    },
    {
      slug: "multilingual-riad-website-morocco-seo",
      label: "Site multilingue : les bonnes pratiques SEO",
    },
  ],
  "site-web-agence-voyage-maroc": [
    {
      slug: "tour-booking-landing-page-morocco",
      label: "Une page de réservation de circuits qui convertit",
    },
    // Was crm-for-travel-agencies-morocco, which next.config.ts now 308s to
    // /services/crm-for-travel-agencies. An internal link into a redirect
    // passes less than a direct one, so point at a live post on the same
    // topic instead; the sector page already links the service pages directly.
    {
      slug: "crm-systems-cost-timeline-morocco",
      label: "CRM sur mesure : coût et délais au Maroc",
    },
    {
      slug: "tour-booking-landing-page-bilingual-conversions",
      label: "Construire une page de circuits bilingue",
    },
  ],
  "site-web-restaurant-marrakech": [
    {
      slug: "local-business-website-seo-7-practical-optimization-tips",
      label: "Référencement local : 7 optimizations concrètes",
    },
    {
      slug: "landing-page-vs-website-morocco",
      label: "Landing page ou site complet : lequel choisir",
    },
  ],
  "site-web-spa-marrakech": [
    {
      slug: "local-business-website-seo-7-practical-optimization-tips",
      label: "Référencement local : 7 optimizations concrètes",
    },
    {
      slug: "landing-page-mistakes-avoid-errors",
      label: "Les erreurs de landing page à éviter",
    },
  ],
  "site-web-agence-immobiliere-maroc": [
    {
      slug: "crm-immobilier-au-maroc-comment-choisir-en-2027",
      label: "CRM immobilier au Maroc : comment choisir",
    },
    {
      slug: "crm-systems-cost-timeline-morocco",
      label: "CRM sur mesure : coût et délais au Maroc",
    },
    {
      slug: "on-page-seo-beginner-morocco",
      label: "SEO on-page : guide pour les entreprises marocaines",
    },
  ],
  "site-web-location-voiture-maroc": [
    {
      slug: "landing-page-vs-website-morocco",
      label: "Landing page ou site complet : lequel choisir",
    },
    {
      slug: "local-business-website-seo-7-practical-optimization-tips",
      label: "Référencement local : 7 optimizations concrètes",
    },
  ],
  "site-web-dentiste-maroc": [
    {
      slug: "local-business-website-seo-7-practical-optimization-tips",
      label: "Référencement local : 7 optimizations concrètes",
    },
    {
      slug: "on-page-seo-beginner-morocco",
      label: "SEO on-page : guide pour les entreprises marocaines",
    },
  ],
  "site-web-avocat-maroc": [
    {
      slug: "ai-document-privacy-morocco",
      label: "Confidentialité des documents et IA : où vont vraiment vos fichiers",
    },
    {
      slug: "on-page-seo-beginner-morocco",
      label: "SEO on-page : guide pour les entreprises marocaines",
    },
  ],
  "site-web-salle-de-sport-maroc": [
    {
      slug: "landing-page-mistakes-avoid-errors",
      label: "Les erreurs de landing page à éviter",
    },
    {
      slug: "local-business-website-seo-7-practical-optimization-tips",
      label: "Référencement local : 7 optimizations concrètes",
    },
  ],
  "site-web-artisan-maroc": [
    {
      slug: "reduce-payment-failure-rate-woocommerce",
      label: "Réduire les échecs de paiement sur une boutique en ligne",
    },
    {
      slug: "affordable-web-design-small-business-cost",
      label: "Le vrai coût d'un site pour une petite entreprise",
    },
  ],
  "site-web-ecole-maroc": [
    {
      slug: "meilleure-agence-web-design-2026-choisir-le-bon-partenaire",
      label: "Comment choisir une agence web pour votre projet",
    },
    {
      slug: "on-page-seo-beginner-morocco",
      label: "SEO on-page : guide pour les entreprises marocaines",
    },
  ],
};

// ---------------------------------------------------------------------------
// English service page  ->  supporting content (blog posts and sector pages).
//
// Search Console reported "Discovered - currently not indexed" for several blog
// posts and sector pages. Those URLs are not broken: they return 200 in ~250ms,
// they sit in the XML sitemap, and Googlebot is not blocked. Google simply
// declined to spend crawl budget on them.
//
// The link graph says why. Every one of those URLs had its only editorial
// inbound link from a French sector page -- and the sector pages are themselves
// uncrawled, so the equity flows out of a subgraph Google has not visited. The
// sector pages' 115 "inbound links" are the sitewide footer, which Google
// discounts as boilerplate; their editorial inbound count is zero.
//
// This map fixes the direction of flow: it links OUT of the English service
// pages -- the site's most-crawled URLs -- INTO that stranded cluster, so the
// pages are reachable by a route Googlebot already walks.
//
// Only templated /services/<slug> pages are covered (ServicePageTemplate
// renders this). Hand-built service pages in their own folders need the section
// added individually if they ever want one.

export type FurtherReadingLink = { href: string; label: string };

const serviceFurtherReading: Record<string, FurtherReadingLink[]> = {
  "appointment-booking": [
    { href: "/shop/crm-application-for-hair-salons-tracking-of-barber-clients-coloring-formulas-and-booking-register-windows-pc", label: "Ready-made client and booking app for hair salons (Windows)" },
  ],
  "workflow-automation": [
    { href: "/blog/7-reasons-to-choose-custom-crm-vs-excel-for-growth", label: "Custom CRM or Excel: when to switch" },
    { href: "/blog/ai-document-privacy-morocco", label: "AI and document privacy: where your files actually go" },
  ],
  "crm-systems": [
    { href: "/blog/crm-systems-cost-timeline-morocco", label: "What changes the cost of a custom CRM, and how long it takes" },
    { href: "/blog/7-reasons-to-choose-custom-crm-vs-excel-for-growth", label: "Custom CRM or Excel: when to switch" },
    { href: "/shop", label: "Ready-made CRM applications for Windows" },
  ],
  "online-stores": [
    { href: "/blog/reduce-payment-failure-rate-woocommerce", label: "Why card payments fail, and how to recover the sale" },
  ],
  "business-websites": [
    { href: "/blog/on-page-seo-beginner-morocco", label: "On-page SEO for businesses in Morocco, with an example" },
  ],
  "spa-hammam-websites": [
    { href: "/fr/solutions/site-web-spa-marrakech", label: "Spa and hammam websites in Marrakech" },
    { href: "/shop/crm-application-for-massage-therapists-soap-notes-and-client-admission-spa-booking-planner-windows-pc", label: "Ready-made massage and spa client app for Windows" },
  ],
  "gym-fitness-websites": [
    { href: "/fr/solutions/site-web-salle-de-sport-maroc", label: "Gym websites in Morocco" },
    { href: "/shop/crm-application-for-personal-trainers-client-tracking-sessions-packages-progress-monitoring-windows-pc", label: "Ready-made client app for personal trainers (Windows)" },
  ],
  "real-estate-websites": [
    {
      href: "/fr/solutions/site-web-agence-immobiliere-maroc",
      label: "Real estate agency websites in Morocco",
    },
    {
      href: "/blog/crm-systems-cost-timeline-morocco",
      label: "What changes the cost of a custom CRM, and how long it takes",
    },
    { href: "/shop/application-for-landlords-rent-tracking-and-tenant-management-expense-log-for-rental-properties-windows-pc", label: "Ready-made rent and tenant tracking app for landlords (Windows)" },
  ],
  "law-firm-websites": [
    {
      href: "/blog/ai-document-privacy-morocco",
      label: "AI and document privacy: where your files actually go",
    },
    {
      href: "/fr/solutions/site-web-avocat-maroc",
      label: "Law firm websites in Morocco",
    },
  ],
  "hotel-riad-websites": [
    {
      href: "/blog/riad-website-cost-marrakesh",
      label: "What changes the cost of a riad website in Marrakech",
    },
    {
      href: "/blog/riad-booking-website-cut-ota-commissions",
      label: "Cutting OTA commissions with direct bookings",
    },
    {
      href: "/blog/multilingual-riad-website-morocco-seo",
      label: "Multilingual riad websites: the SEO practices that matter",
    },
  ],
  "hotel-booking-systems": [
    {
      href: "/blog/riad-booking-website-cut-ota-commissions",
      label: "Cutting OTA commissions with direct bookings",
    },
    {
      href: "/fr/solutions/site-web-hotel-maroc",
      label: "Hotel websites in Morocco",
    },
  ],
  "tour-reservations": [
    {
      href: "/blog/tour-booking-landing-page-bilingual-conversions",
      label: "Building a bilingual tour booking page that converts",
    },
    {
      href: "/blog/tour-booking-landing-page-morocco",
      label: "Tour booking landing pages for Moroccan operators",
    },
  ],
  "ai-chatbots": [
    {
      href: "/blog/ai-document-privacy-morocco",
      label: "AI and document privacy: where your files actually go",
    },
  ],
  "ai-crm": [
    {
      href: "/blog/ai-document-privacy-morocco",
      label: "AI and document privacy: where your files actually go",
    },
    {
      href: "/blog/7-reasons-to-choose-custom-crm-vs-excel-for-growth",
      label: "Seven reasons a custom CRM beats a spreadsheet",
    },
  ],
};

export function furtherReadingForService(serviceSlug: string): FurtherReadingLink[] {
  return serviceFurtherReading[serviceSlug] ?? [];
}

export function postsForSolution(solutionSlug: string): PostLink[] {
  return solutionPosts[solutionSlug] ?? [];
}

// English article -> English service pages. An English reader must not land on
// a French page, so the box under each English article links here only.
const SERVICE = {
  riad: { href: "/services/hotel-riad-websites", label: "Hotel and riad websites with direct booking" },
  hotelBooking: { href: "/services/hotel-booking-systems", label: "Hotel booking systems" },
  tours: { href: "/services/tour-reservations", label: "Tour reservation systems" },
  travelCrm: { href: "/services/crm-for-travel-agencies", label: "CRM for travel agencies" },
  business: { href: "/services/business-websites", label: "Business websites" },
  landing: { href: "/services/landing-pages", label: "Landing page design" },
  stores: { href: "/services/online-stores", label: "Online stores" },
  crm: { href: "/services/crm-systems", label: "Custom CRM development" },
  portal: { href: "/services/customer-portals", label: "Customer portals" },
  auth: { href: "/services/auth-systems", label: "Secure logins and access control" },
  law: { href: "/services/law-firm-websites", label: "Websites for law firms" },
  restaurants: { href: "/services/restaurant-websites", label: "Restaurant websites" },
  realEstate: { href: "/services/real-estate-websites", label: "Real estate websites" },
  medical: { href: "/services/medical-websites", label: "Medical and dental websites" },
  redesign: { href: "/website-redesign", label: "Website redesign" },
  multilingual: { href: "/multilingual-website-design", label: "Multilingual website design" },
} satisfies Record<string, SolutionLink>;

const postServices: Record<string, SolutionLink[]> = {
  "riad-booking-website-cut-ota-commissions": [SERVICE.riad, SERVICE.hotelBooking],
  "direct-booking-landing-page-riads": [SERVICE.riad, SERVICE.landing],
  "riad-website-cost-marrakesh": [SERVICE.riad, SERVICE.hotelBooking],
  "multilingual-riad-website-morocco-seo": [SERVICE.riad, SERVICE.multilingual],
  "bilingual-booking-portal-riads-marrakesh": [SERVICE.hotelBooking, SERVICE.riad],
  "secure-client-portal-riads-marrakesh": [SERVICE.portal, SERVICE.riad],
  "tour-booking-landing-page-morocco": [SERVICE.tours, SERVICE.landing],
  "tour-booking-landing-page-bilingual-conversions": [SERVICE.travelCrm, SERVICE.tours],
  "crm-systems-cost-timeline-morocco": [SERVICE.crm, SERVICE.travelCrm, SERVICE.realEstate],
  "7-reasons-to-choose-custom-crm-vs-excel-for-growth": [SERVICE.crm],
  "ai-document-privacy-morocco": [SERVICE.auth, SERVICE.law],
  "landing-page-vs-website-morocco": [SERVICE.landing, SERVICE.business],
  "landing-page-mistakes-avoid-errors": [SERVICE.landing],
  "local-business-website-seo-7-practical-optimization-tips": [SERVICE.business, SERVICE.restaurants, SERVICE.medical],
  "on-page-seo-beginner-morocco": [SERVICE.business, SERVICE.redesign],
  "affordable-web-design-small-business-cost": [SERVICE.business, SERVICE.landing],
  "website-cost-morocco": [SERVICE.business, SERVICE.stores, SERVICE.redesign],
  "web-design-services-for-small-business": [SERVICE.business, SERVICE.redesign],
  "custom-web-development-for-business-growth": [SERVICE.crm, SERVICE.stores],
  "reduce-payment-failure-rate-woocommerce": [SERVICE.stores],
};

export type SolutionLink = { href: string; label: string };

/** Service links for the box under an article (French articles have their own). */
export function servicesForPost(postSlug: string): SolutionLink[] {
  return postServices[postSlug] ?? [];
}
