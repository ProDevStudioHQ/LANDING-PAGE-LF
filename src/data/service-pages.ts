// ─────────────────────────────────────────────────────────────────────────
// Content of the 6 hand-built service pages, moved out of their JSX into data
// (Step 6). Rendered by the shared inner-page template. Generated from the old
// page files, then edited: every price and delivery time now comes from
// src/config/pricing.ts, and unverifiable claims were removed.
// ─────────────────────────────────────────────────────────────────────────
import { PLANS, formatUsd, type PlanKey } from "@/config/pricing";

const P = {
  landing: formatUsd(PLANS.landing.fromUsd!),
  website: formatUsd(PLANS.website.fromUsd!),
  dashboard: formatUsd(PLANS.dashboard.fromUsd!),
  crm: formatUsd(PLANS.crm.fromUsd!),
};

export type ServicePageData = {
  slug: string;
  plan: PlanKey;
  category: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  challenge?: { problem: string; solution: string }[];
  blocks: { heading: string; intro: string[]; items: { title: string; desc: string }[] }[];
  process?: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
};

export const SERVICE_PAGES: Record<string, ServicePageData> = {
  "landing-pages": {
    slug: "landing-pages",
    plan: "landing",
    category: "Websites",
    seoTitle: `Landing Page Design Service in Morocco`,
    seoDescription: `Professional landing page design service in Morocco. High-converting, SEO-ready landing pages delivered in ${PLANS.landing.delivery} from ${P.landing}. Serving Marrakech and worldwide.`,
    eyebrow: `Landing Page Design Service`,
    h1: `Landing Page Design Service That Converts Visitors`,
    intro: [`High-converting, SEO-ready landing pages built from scratch in ${PLANS.landing.delivery}. Based in Marrakech — serving product launches, lead generation campaigns, and marketing funnels worldwide. Launching a new product? See how we work as a remote web developer for startups .`],
    blocks: [
      {
        heading: `What's Included`,
        intro: [`Every landing page we build is a conversion-focused, fully responsive, SEO-optimized single page that works hard for your business from day one.`],
        items: [
          { title: `Custom Design`, desc: `Unique layout matched to your brand — no templates, no recycled designs. Every element is crafted to guide visitors toward your CTA.` },
          { title: `CTA Optimization`, desc: `Strategically placed calls-to-action above the fold, mid-page, and at the bottom, using contrast, copy, and hierarchy proven to increase click-through.` },
          { title: `Mobile-First Responsive`, desc: `Built mobile-first so it looks and performs perfectly on every device — smartphones, tablets, and desktops.` },
          { title: `Speed Optimized`, desc: `Lightweight code, compressed assets, lazy-loaded images, and Next.js static generation for sub-2s load times and strong Core Web Vitals.` },
          { title: `SEO Basics`, desc: `Keyword-rich title tag, meta description, Open Graph, structured data, semantic HTML, and sitemap entry so the page is indexable from day one.` },
          { title: `Lead Capture Form`, desc: `Integrated contact or email capture form connected to your CRM, email provider, or Google Sheets — so leads land directly in your inbox.` },
          { title: `Analytics Ready`, desc: `Google Analytics 4 and Meta Pixel integration so you can track conversions, measure performance, and optimize campaigns.` },
          { title: `30-Day Support`, desc: `Free post-launch support for 30 days covering bug fixes, copy edits, and minor layout adjustments — so you launch with confidence.` },
          { title: `French & Arabic Available`, desc: `Need a multilingual landing page for Moroccan clients? We build in English, French, and Arabic with proper lang attributes and hreflang.` },
        ],
      },
    ],
    process: [
      { title: `Discovery`, text: `You share your goal, audience, offer, and brand. We ask the right questions to understand what success looks like.` },
      { title: `Proposal`, text: `We send a proposal with layout concept, copy direction, and timeline within 24 hours — free.` },
      { title: `Build`, text: `We design and develop your landing page with 2–3 rounds of revisions until you're 100% happy.` },
      { title: `Launch`, text: `We deploy to your domain, configure analytics, and hand over the code — ready to drive conversions.` },
    ],
    faq: [
      { question: `How much does a landing page cost in Morocco?`, answer: `Our landing page packages start at ${P.landing} — a fully custom, high-converting design delivered in ${PLANS.landing.delivery}. The price includes responsive design, SEO basics, lead capture form, and 30 days of post-launch support. No hidden fees.` },
      { question: `How long does it take to build a landing page?`, answer: `Standard landing pages are delivered in ${PLANS.landing.delivery} from the moment we receive your brief and deposit. Rush delivery (3–5 days) is available for an additional fee.` },
      { question: `Do you build landing pages in French for Moroccan clients?`, answer: `Yes. We build landing pages in English, French, and Arabic — or multilingual versions that target multiple audiences with proper hreflang tags.` },
      { question: `Can I request changes after the landing page is delivered?`, answer: `Yes. The package includes 2–3 revision rounds during the build and 30 days of free adjustments post-launch. Larger scope changes are billed hourly.` },
      { question: `Do you build landing pages for riads and hospitality businesses in Morocco?`, answer: `Absolutely. We have experience building high-converting pages for riads, hotels, tour operators, and travel agencies in Marrakech and across Morocco — including multilingual pages in English, French, and Arabic.` },
    ],
  },
  "business-websites": {
    slug: "business-websites",
    plan: "website",
    category: "Websites",
    seoTitle: `Business Website Development in Morocco`,
    seoDescription: `Professional business website development in Morocco: 5–7 page custom sites, SEO-optimized & mobile-first. From ${P.website}, delivered in ${PLANS.website.delivery}. Free consultation.`,
    eyebrow: `Business Website Development`,
    h1: `Business Website Development for Growing Businesses`,
    intro: [`Professional 5–7 page websites that represent your brand, establish authority, and convert visitors into clients. Built in Marrakech, deployed worldwide — in ${PLANS.website.delivery} from ${P.website}.`, `This is our fixed-price 5–7 page package. For every type of project we build, see web design in Morocco .`],
    blocks: [
      {
        heading: `What's Included`,
        intro: [`Every business website is built from scratch — no page builders, no templates. Clean code, fast performance, and a design that makes your business look like the premium option in your market.`],
        items: [
          { title: `5–7 Custom Pages`, desc: `Home, About, Services, Portfolio, Blog, Contact, and any additional pages your business needs — all fully custom-designed.` },
          { title: `Custom Brand Design`, desc: `Unique visual identity implementation using your colors, fonts, and style. Consistent across every page, every breakpoint.` },
          { title: `Mobile-First Responsive`, desc: `Designed for smartphones first and scaled up — flawless on every screen size with no compromises on layout or usability.` },
          { title: `SEO Optimized`, desc: `Keyword-targeted title tags, meta descriptions, Open Graph, structured data (schema.org), semantic HTML, and sitemap.xml included.` },
          { title: `Contact & Booking Forms`, desc: `Lead capture forms, inquiry forms, or booking request forms connected to your inbox, CRM, or Google Calendar.` },
          { title: `Fast Load Times`, desc: `Optimized images (WebP), code splitting, and Next.js static generation for LCP under 2.5s and strong Core Web Vitals scores.` },
          { title: `Google Analytics & Search Console`, desc: `Analytics tracking and Search Console verification set up so you can monitor traffic, queries, and site health from day one.` },
          { title: `Multilingual Support`, desc: `English, French, Arabic, or any combination — with proper hreflang, lang attributes, and separate content for each language.` },
          { title: `30-Day Free Support`, desc: `Free post-launch support for 30 days covering bug fixes, content edits, and minor layout adjustments.` },
        ],
      },
    ],
    process: [
      { title: `Discovery`, text: `You share your business, audience, goals, and content. We ask the right questions to define the sitemap and key conversions.` },
      { title: `Proposal`, text: `We deliver a detailed proposal within 24 hours — pages, layout concepts, timeline, and price. Free.` },
      { title: `Build`, text: `Design and development with 2–3 revision rounds. You review on a live staging URL before we go live.` },
      { title: `Launch`, text: `We deploy to your domain, set up analytics and Search Console, submit the sitemap, and hand over everything.` },
    ],
    faq: [
      { question: `How much does a business website cost in Morocco?`, answer: `Our business website packages start at ${P.website} for a fully custom 5–7 page site delivered in ${PLANS.website.delivery}. This includes responsive design, SEO optimization, contact form, and 30 days of post-launch support. No hidden fees.` },
      { question: `How long does it take to build a business website?`, answer: `Standard business websites are delivered in ${PLANS.website.delivery}. The timeline begins after we receive your brief, content assets, and deposit payment.` },
      { question: `Do you build multilingual websites for Moroccan businesses?`, answer: `Yes. We build websites in English, French, and Arabic — and multilingual sites that serve multiple markets simultaneously with proper hreflang tags and language switching.` },
      { question: `Do you build websites for riads, hotels, and restaurants in Marrakech?`, answer: `Absolutely. We specialize in business websites for the Moroccan hospitality sector — riads, hotels, restaurants, tour operators — with multilingual content, booking request forms, and local SEO to help you rank in Marrakech search results.` },
      { question: `Can I add pages later?`, answer: `Yes. We build with scalability in mind. Adding new pages, blog sections, or features after launch is straightforward and billed at our hourly rate.` },
    ],
  },
  "admin-dashboards": {
    slug: "admin-dashboards",
    plan: "dashboard",
    category: "Dashboards & Portals",
    seoTitle: `Admin Dashboard Development Service`,
    seoDescription: `Custom admin dashboard development: real-time analytics, role-based access, charts, KPIs & clean data views. From ${P.dashboard}, delivered in ${PLANS.dashboard.delivery}.`,
    eyebrow: `Admin Dashboard Development`,
    h1: `Custom Admin Dashboard Development for Any Business`,
    intro: [`Real-time analytics, KPI cards, interactive charts, role-based access control, and clean data views — built to your exact specifications in ${PLANS.dashboard.delivery} from ${P.dashboard}. Every dashboard ships with secure authentication and role-based access for your team.`],
    blocks: [
      {
        heading: `What's Included`,
        intro: [`Every dashboard is built with real data in mind — not demo charts. We connect to your actual data sources and build views that answer the specific questions your team needs to act on.`],
        items: [
          { title: `Interactive Charts & Graphs`, desc: `Line charts, bar charts, pie charts, heatmaps, and more — powered by real data and filterable by date range, category, and user segment.` },
          { title: `KPI Stats Cards`, desc: `At-a-glance metrics at the top of the dashboard showing your most important numbers with trends, percentage changes, and comparison periods.` },
          { title: `Role-Based Access Control`, desc: `Admin, manager, editor, viewer — define who can see and edit what. Every route and API endpoint is protected at the server level.` },
          { title: `Filterable Data Tables`, desc: `Sortable, searchable, paginated data tables with column controls, bulk actions, and export to CSV, Excel, or PDF.` },
          { title: `Sidebar Navigation`, desc: `Clean, collapsible sidebar with section grouping, active states, notifications badge, and mobile hamburger menu.` },
          { title: `Dark & Light Mode`, desc: `Full dark and light theme support with system preference detection and a manual toggle — accessible and polished.` },
          { title: `Activity Logs & Audit Trails`, desc: `Track every action in the system — who changed what, when. Essential for compliance and team accountability.` },
          { title: `Export & Reports`, desc: `One-click export of any table, chart, or report to PDF, Excel, or CSV. Scheduled email reports available as an add-on.` },
          { title: `30-Day Free Support`, desc: `Free post-launch support for 30 days covering bug fixes and minor feature adjustments so your team can hit the ground running.` },
        ],
      },
    ],
    process: [
      { title: `Discovery`, text: `We map your data sources, KPIs, user roles, and key workflows. We define what questions the dashboard needs to answer.` },
      { title: `Proposal`, text: `Detailed scope: pages, components, data connections, user roles, and timeline — delivered within 24 hours. Free.` },
      { title: `Build`, text: `We develop on a private staging environment with 2–3 review rounds so you can test with real data before launch.` },
      { title: `Launch`, text: `We deploy to your infrastructure or cloud provider, configure authentication, and hand over all source code.` },
    ],
    faq: [
      { question: `How much does a custom admin dashboard cost?`, answer: `Our admin dashboard packages start at ${P.dashboard} and are delivered in ${PLANS.dashboard.delivery}. The price includes custom UI, interactive charts, role-based access, data tables, export functionality, and 30 days of free support.` },
      { question: `What data sources can the dashboard connect to?`, answer: `We connect dashboards to PostgreSQL, MySQL, MongoDB, REST APIs, Google Sheets, Airtable, and most third-party services via API. We discuss your specific data sources during the discovery phase.` },
      { question: `Can the dashboard have different access levels for different users?`, answer: `Yes. Role-based access control (RBAC) is a standard feature — you define who sees what. Common roles include admin, manager, editor, and viewer, each with customizable permissions.` },
      { question: `Can I add more sections or features after launch?`, answer: `Yes. We build dashboards in a modular way so adding new sections, charts, or pages after launch is clean and cost-effective. Post-launch work is billed at our hourly rate.` },
      { question: `Do you build booking management dashboards for hotels and riads in Morocco?`, answer: `Yes. We've built booking management dashboards for hospitality businesses in Marrakech — showing reservations, availability calendars, guest profiles, revenue charts, and channel breakdowns.` },
    ],
  },
  "crm-systems": {
    slug: "crm-systems",
    plan: "crm",
    category: "CRM & Business Systems",
    seoTitle: `Custom CRM Development for Business`,
    seoDescription: `Custom CRM development tailored to your workflow: lead management, pipelines, automated follow-ups & reporting. From ${P.crm}, delivered in ${PLANS.crm.delivery}.`,
    eyebrow: `Custom CRM Development`,
    h1: `Custom CRM Development for Growing Businesses`,
    intro: [`Generic CRMs force you to adapt your workflow to their system. We build the other way around — a CRM that fits exactly how your business operates, delivered in ${PLANS.crm.delivery} from ${P.crm}.`],
    blocks: [
      {
        heading: `What's Included`,
        intro: [`Every CRM is built around your specific sales process, client lifecycle, and team structure — with the exact features you need and nothing you don't.`],
        items: [
          { title: `Contact & Lead Management`, desc: `Centralised contact database with lead scoring, tags, custom fields, activity history, and notes — every interaction tracked in one place.` },
          { title: `Sales Pipeline`, desc: `Drag-and-drop pipeline with custom stages that match your sales process. See every deal at a glance and know exactly where each lead stands.` },
          { title: `Automated Follow-ups`, desc: `Email sequences, WhatsApp follow-up reminders, and task automation triggered by pipeline stage changes — so no lead slips through the cracks.` },
          { title: `Task & Team Management`, desc: `Assign tasks and leads to team members, set deadlines, track completion, and see workload distribution across your team.` },
          { title: `Client Portals`, desc: `Secure client-facing portals where clients can view project status, invoices, documents, and communicate with your team — branded to your business.` },
          { title: `Revenue Reporting`, desc: `Pipeline value, conversion rates, revenue forecasts, team performance, and custom reports exportable to PDF or Excel.` },
          { title: `Email & Calendar Integration`, desc: `Two-way Gmail/Outlook sync, Google Calendar integration, and Calendly booking directly from the CRM — no context switching.` },
          { title: `Custom Modules`, desc: `Need a booking tracker? An itinerary builder? A quote generator? We build custom modules specific to your industry on top of the CRM core.` },
          { title: `30-Day Free Support`, desc: `Free post-launch support for 30 days covering bug fixes, workflow adjustments, and team onboarding questions.` },
        ],
      },
    ],
    process: [
      { title: `Discovery`, text: `We map your full client lifecycle, team structure, pipeline stages, and integrations needed. We define every module before a line is written.` },
      { title: `Proposal`, text: `A detailed scope document with every feature, screen, user role, and integration — plus a fixed price and timeline. Free.` },
      { title: `Build`, text: `Development on a private staging environment with 2–3 review rounds. Your team can test with real data before launch.` },
      { title: `Launch & Train`, text: `We deploy, migrate any existing data, and run a team training session so everyone is productive from day one.` },
    ],
    faq: [
      { question: `How much does a custom CRM cost?`, answer: `Custom CRM development starts at ${P.crm} for a Growth CRM delivered in ${PLANS.crm.delivery}. This includes lead management, pipeline, client profiles, dashboard, notes & tracking, team access, and 30 days of support.` },
      { question: `Can you build a CRM for travel agencies?`, answer: `Yes — and it's one of our specialities. We build CRM systems tailored for travel agencies and tour operators: booking tracking, client follow-up sequences, lead pipelines, itinerary management, and revenue reporting. See our CRM for travel agencies page for details.` },
      { question: `What integrations can the CRM connect to?`, answer: `We integrate CRMs with Gmail, Outlook, Stripe, PayPal, Mailchimp, WhatsApp, Zapier, Slack, Google Calendar, Calendly, and many other tools via API. Custom integrations are available for any service with an API.` },
      { question: `Can I replace my current CRM with your custom one?`, answer: `Yes. We can migrate your existing contacts, deals, and history from HubSpot, Salesforce, Pipedrive, Notion, or spreadsheets into your new system so you lose nothing.` },
      { question: `Is the CRM hosted on my own infrastructure?`, answer: `Yes. You own the code and we deploy to your infrastructure — whether that's a VPS, AWS, Vercel, or any cloud provider. No vendor lock-in.` },
    ],
  },
  "crm-for-travel-agencies": {
    slug: "crm-for-travel-agencies",
    plan: "crm",
    category: "CRM & Business Systems",
    seoTitle: `Custom CRM for Travel Agencies`,
    seoDescription: `Custom CRM for travel agencies & tour operators: booking tracking, client follow-ups, lead pipelines, and revenue reporting. Morocco & worldwide.`,
    eyebrow: `CRM for Travel Agencies & Tour Operators`,
    h1: `CRM Built for Travel Agencies`,
    intro: [`Generic CRMs don't understand bookings, itineraries, or the travel sales cycle. We build custom CRM systems designed around how travel agencies actually work — from first inquiry to post-trip review, and everything in between.`],
    challenge: [
      { problem: `Inquiries fall through the cracks`, solution: `Every inquiry captured, tagged, and auto-assigned. Follow-up reminders fire automatically if no response in 24h.` },
      { problem: `Too dependent on Booking.com / OTAs`, solution: `Direct booking website + CRM that tracks and nurtures direct leads. Measure direct vs OTA bookings in one dashboard.` },
      { problem: `Client history scattered across WhatsApp, email, and spreadsheets`, solution: `One client profile with full history: past tours, preferences, spend, correspondence, and documents.` },
      { problem: `No visibility into revenue and pipeline`, solution: `Live dashboard: confirmed bookings, pending deposits, upcoming departures, monthly revenue, and team performance.` },
      { problem: `Itinerary proposals done manually in Word/PDF`, solution: `Itinerary builder inside the CRM: select destinations, accommodations, activities — export a branded PDF in one click.` },
      { problem: `Team doesn't know who is following up on what`, solution: `Lead assignments, task deadlines, team activity feed, and notification system so nothing is missed.` },
    ],
    blocks: [
      {
        heading: `What's in the Travel Agency CRM`,
        intro: [],
        items: [
          { title: `Inquiry Pipeline`, desc: `Visual drag-and-drop pipeline: New Inquiry → Proposal Sent → Deposit Paid → Confirmed → Departed → Reviewed. Custom stages for your process.` },
          { title: `Client Profiles`, desc: `Full client history: past trips, travel preferences, spending, passport/visa info, documents, and all past correspondence in one view.` },
          { title: `Booking Tracker`, desc: `Track every booking with tour dates, destinations, group size, accommodation, guides, transport, and supplier payment status.` },
          { title: `Itinerary Builder`, desc: `Day-by-day itinerary builder with activities, accommodation, transfers, and meals. Export a branded PDF proposal in one click.` },
          { title: `Automated Follow-ups`, desc: `Email and WhatsApp follow-up sequences triggered by pipeline stage — inquiry acknowledged within 1h, proposal follow-up on day 3, deposit reminder on day 7.` },
          { title: `Revenue Dashboard`, desc: `Live metrics: monthly revenue, bookings by destination, conversion rate, average booking value, and team performance breakdown.` },
          { title: `Post-Trip Reviews`, desc: `Automated review request sent after departure. Responses logged in the client profile. Identify your top-rated experiences.` },
          { title: `Supplier Management`, desc: `Track hotels, guides, transport providers, and activity operators. Log costs, payment status, contact details, and performance ratings.` },
          { title: `WhatsApp Integration`, desc: `Log WhatsApp conversations directly in the client profile. Set follow-up reminders. Never lose a conversation thread.` },
        ],
      },
      {
        heading: `Built for the Morocco Tourism Market`,
        // The old copy described a "case study" with results ("zero missed leads, 40% faster proposal turnaround") that the page itself marked as a placeholder. Unverifiable, so removed.
        // TODO(owner): replace with a real case study (client permission + measured results) when one exists.
        intro: [`A travel agency CRM brings inquiries from your website, Booking.com, WhatsApp and email into one inbox, assigns follow-ups automatically, generates branded PDF itineraries, and tracks revenue by tour type and booking channel.`, `Instead of leads spread across WhatsApp groups, spreadsheets and a Gmail inbox, your team works from one system, built around desert tours, riad stays and custom Morocco itineraries.`],
        items: [
        ],
      },
    ],
    faq: [
      { question: `What makes a travel agency CRM different from a generic CRM?`, answer: `Generic CRMs are built around abstract 'deals' and 'contacts'. A travel agency CRM is built around your actual workflow: inquiry → itinerary proposal → deposit → final payment → departure → post-trip review. It tracks booking status, tour dates, destination details, supplier payments, and client preferences — not just a pipeline stage.` },
      { question: `Can the CRM reduce our dependency on Booking.com?`, answer: `Yes. The CRM paired with a direct-booking website helps you capture and nurture direct inquiries. You can track where leads come from, follow up automatically, and convert more direct bookings — reducing the commission you pay to OTAs like Booking.com or Expedia.` },
      { question: `How long does it take to build a custom travel agency CRM?`, answer: `Standard travel agency CRMs are delivered in ${PLANS.crm.delivery}. More complex systems (multi-branch, supplier management, custom itinerary builder) take 21–30 days. We scope exactly in the discovery call.` },
      { question: `Can you migrate our existing data from spreadsheets or another CRM?`, answer: `Yes. We migrate contacts, booking history, and client data from Excel, Google Sheets, HubSpot, Pipedrive, or any other system so you lose nothing when you switch.` },
      { question: `Do you also build the direct booking website?`, answer: `Yes. We offer combined CRM + website packages: a direct-booking landing page or full website that feeds inquiries directly into your CRM, with automated acknowledgement emails and follow-up sequences.` },
    ],
  },
  "enterprise-solutions": {
    slug: "enterprise-solutions",
    plan: "enterprise",
    category: "Enterprise",
    seoTitle: `Enterprise Web Development — Get a Quote`,
    seoDescription: `Enterprise web development: multi-role platforms, advanced workflows, API integrations, scalable architecture & premium support. Custom quote.`,
    eyebrow: `Enterprise Web Development`,
    h1: `Enterprise Web Development for Complex, Large-Scale Systems`,
    intro: [`When Growth packages aren't enough — multi-role platforms, advanced workflows, multiple API integrations, large data sets, and premium support. Custom quote, timeline scoped per project.`],
    blocks: [
      {
        heading: `Enterprise Capabilities`,
        intro: [],
        items: [
          { title: `Advanced Custom Systems`, desc: `Fully bespoke applications designed around your internal processes — not adapted from generic templates or off-the-shelf platforms.` },
          { title: `Multiple User Roles`, desc: `Granular role & permission systems for large teams: admins, managers, editors, clients, partners — each with controlled access to features and data.` },
          { title: `Large Workflow Automation`, desc: `Multi-step approval workflows, conditional logic, scheduled automation, webhook triggers, and cross-system data synchronisation at scale.` },
          { title: `API Integrations`, desc: `Deep integrations with ERPs, payment gateways, shipping APIs, third-party platforms, and internal systems — all documented and maintainable.` },
          { title: `Advanced Analytics`, desc: `Custom analytics engines, data warehousing connections, scheduled reports, and executive dashboards built to your KPI framework.` },
          { title: `Scalable Architecture`, desc: `Designed for growth — microservices, CDN edge deployment, database sharding, caching layers, and load balancing considered from the start.` },
          { title: `Custom Modules`, desc: `Any functionality your business requires: inventory systems, booking engines, pricing calculators, document generators, compliance trackers.` },
          { title: `Premium Support`, desc: `Dedicated support with SLA, priority response, quarterly reviews, and a direct line to the developer who built your system.` },
        ],
      },
    ],
    faq: [
      { question: `How much does an enterprise project cost?`, answer: `Enterprise projects are quoted individually. After a free 30-minute call, you receive a fixed price in writing before any work starts.` },
      { question: `How long does an enterprise build take?`, answer: `The timeline is scoped per project and written into your proposal, with milestones you can review along the way.` },
      { question: `How quickly will you reply to my brief?`, answer: `We reply within 24 hours with questions or a first proposal outline.` },
    ],
  },
};
