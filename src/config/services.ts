// Services navigation config — single source of truth for the navbar dropdown.
//
// Add a new service page: set `live: true` and point `href` at the real route.
// Any item with `live: false` falls back to the /services index page so the link
// never 404s while the page is still being built.

export type ServiceItem = {
  label: string;
  href: string;
  live: boolean;
};

export type ServiceGroup = {
  title: string;
  // Shown beside the title in the navbar dropdown. Decorative only — the menu
  // items are aria-hidden on the emoji and read out by title.
  emoji: string;
  items: ServiceItem[];
  // Kept out of the navbar dropdown, but still rendered on the /services hub
  // and listed in the sitemap. Use for categories that are still sold but not
  // worth a top-level slot in the menu.
  hideInNav?: boolean;
};

// Fallback target for services that don't have a dedicated page yet.
export const SERVICES_INDEX = "/services";

// Resolve the href an item should actually link to.
export function resolveHref(item: ServiceItem): string {
  return item.live ? item.href : SERVICES_INDEX;
}

// Anchor id for a category section on the /services hub. Shared by the hub
// (which sets the id) and the navbar (which links to it), so the two can't
// drift apart into dead anchors.
export function categoryId(title: string): string {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Websites",
    emoji: "🌐",
    items: [
      { label: "Landing Pages", href: "/services/landing-pages", live: true },
      { label: "Business Websites", href: "/services/business-websites", live: true },
      { label: "Corporate Websites", href: "/services/corporate-websites", live: true },
      { label: "Portfolio Websites", href: "/services/portfolio-websites", live: true },
      { label: "Restaurant Websites", href: "/services/restaurant-websites", live: true },
      { label: "Hotel & Riad Websites", href: "/services/hotel-riad-websites", live: true },
      { label: "Real Estate Websites", href: "/services/real-estate-websites", live: true },
      { label: "Medical & Dental Sites", href: "/services/medical-websites", live: true },
      { label: "Law Firm Websites", href: "/services/law-firm-websites", live: true },
      { label: "Educational Websites", href: "/services/educational-websites", live: true },
      { label: "Spa & Hammam Websites", href: "/services/spa-hammam-websites", live: true },
      { label: "Gym & Fitness Websites", href: "/services/gym-fitness-websites", live: true },
    ],
  },
  {
    title: "E-Commerce",
    emoji: "🛒",
    items: [
      { label: "Online Stores", href: "/services/online-stores", live: true },
      { label: "Multi-vendor Marketplaces", href: "/services/multi-vendor-marketplaces", live: true },
      { label: "Subscription Sites", href: "/services/subscription-websites", live: true },
      { label: "Digital Product Stores", href: "/services/digital-product-stores", live: true },
    ],
  },
  {
    title: "Dashboards & Portals",
    emoji: "📊",
    items: [
      { label: "Admin Dashboards", href: "/services/admin-dashboards", live: true },
      { label: "Analytics Dashboards", href: "/services/analytics-dashboards", live: true },
      { label: "Customer Portals", href: "/services/customer-portals", live: true },
      { label: "Employee Portals", href: "/services/employee-portals", live: true },
      { label: "Reporting Systems", href: "/services/reporting-systems", live: true },
    ],
  },
  {
    title: "CRM & Business Systems",
    emoji: "🤝",
    items: [
      { label: "CRM Systems", href: "/services/crm-systems", live: true },
      { label: "Lead Management", href: "/services/lead-management", live: true },
      { label: "Project Management", href: "/services/project-management", live: true },
      { label: "Inventory Management", href: "/services/inventory-management", live: true },
      { label: "HR Software", href: "/services/hr-systems", live: true },
    ],
  },
  {
    title: "Booking & Reservations",
    emoji: "📅",
    items: [
      { label: "Hotel Booking Systems", href: "/services/hotel-booking-systems", live: true },
      { label: "Appointment Booking", href: "/services/appointment-booking", live: true },
      { label: "Tour Reservations", href: "/services/tour-reservations", live: true },
      { label: "Restaurant Reservations", href: "/services/restaurant-reservations", live: true },
      { label: "Event Booking", href: "/services/event-booking", live: true },
    ],
  },
  {
    title: "AI & Automation",
    emoji: "🤖",
    items: [
      { label: "AI Chatbots", href: "/services/ai-chatbots", live: true },
      { label: "WhatsApp Automation", href: "/services/whatsapp-automation", live: true },
      { label: "Workflow Automation", href: "/services/workflow-automation", live: true },
      { label: "AI-Powered CRM", href: "/services/ai-crm", live: true },
      { label: "Email Automation", href: "/services/email-automation", live: true },
    ],
  },
  {
    title: "Authentication",
    emoji: "🔐",
    // Not a top-level menu slot — still browsable from the /services hub.
    hideInNav: true,
    items: [
      { label: "User Portals", href: "/services/user-portals", live: true },
      { label: "Secure Auth Systems", href: "/services/auth-systems", live: true },
    ],
  },
  {
    title: "Niche Solutions",
    emoji: "🎯",
    items: [
      { label: "CRM for Travel Agencies", href: "/services/crm-for-travel-agencies", live: true },
      { label: "Booking Sites for Riads", href: "/booking-websites-for-hotels", live: true },
      { label: "Web Dev for Startups", href: "/web-developer-for-startups", live: true },
      { label: "Web Design Morocco", href: "/web-design-morocco", live: true },
      // Intent pages (SOP Phase 2). Listed here so they inherit the sitewide
      // footer directory and the /services hub — an orphan page will not rank.
      { label: "Multilingual Websites", href: "/multilingual-website-design", live: true },
      { label: "Website Redesign", href: "/website-redesign", live: true },
    ],
  },
  {
    title: "Enterprise",
    emoji: "🏢",
    items: [
      { label: "Enterprise Solutions", href: "/services/enterprise-solutions", live: true },
    ],
  },
];

// Categories shown in the navbar dropdown. Declared after serviceGroups so the
// filter runs against a fully initialised array.
export const navServiceGroups: ServiceGroup[] = serviceGroups.filter((g) => !g.hideInNav);
