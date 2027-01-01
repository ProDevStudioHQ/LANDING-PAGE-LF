// Pages (not blog posts) folded into a stronger page on the same subject: old
// path -> the page that now carries their useful text. next.config.ts 301s
// them, and links to them inside CRM articles are rewritten to the destination
// (src/app/(article)/blog/[slug]/page.tsx). Blog posts are in blog-slugs.ts.
//
// No imports: next.config.ts reads this file too.
export const MERGED_PAGES: Record<string, string> = {
  "/booking-websites-for-hotels": "/services/hotel-riad-websites",
  "/services/booking-websites-for-hotels": "/services/hotel-riad-websites",
  "/services/user-portals": "/services/customer-portals",
  "/services/lead-management": "/services/crm-systems",
  "/services/reporting-systems": "/services/analytics-dashboards",
  "/services/employee-portals": "/services/hr-systems",
  "/about/our-approach": "/about",
  "/about/how-we-work": "/about",
  "/about/our-expertise": "/about",
  "/about/why-choose-us": "/about",
  "/about/our-technologies": "/about",
  "/about/global-clients": "/about",
};

export const mergedPageRedirects = Object.entries(MERGED_PAGES).map(([source, destination]) => ({
  source,
  destination,
  permanent: true,
}));
