// Long-form, service-specific prose for the templated /services/[slug] pages.
//
// Kept separate from services-content.ts so the structured config stays lean.
// The shared ServicePageTemplate renders these sections (when present for a slug)
// as an SEO "deep dive" block, lifting each templated page past the ~800-word
// threshold with genuinely useful, differentiated copy — not filler.
//
// Each entry: 2–3 headed sections. Bodies are unique per service and reinforce
// the focus keyword naturally without keyword stuffing.

export type DeepDiveSection = { heading: string; body: string };

export const serviceDeepDive: Record<string, DeepDiveSection[]> = {
  "corporate-websites": [
    {
      heading: "A corporate website that earns trust before the first meeting",
      body: "For an established firm, your website is often the first thing a prospective client, partner, or investor checks — long before they ever call. A cheap template undermines that first impression; a considered corporate website design reinforces it. We build multi-page sites with a clear information architecture so visitors can move from your homepage to a specific practice area, case study, or team member in a couple of clicks. Every page is written and structured around how decision-makers actually evaluate a company: proof of expertise, evidence of results, and an obvious way to get in touch. The result is a site that does quiet, consistent selling for you around the clock.",
    },
    {
      heading: "Built for scale, consistency, and long-term ownership",
      body: "Corporate sites rarely stay static — teams change, services expand, and press coverage accumulates. We architect your site on a maintainable design system so new pages always match your brand, and an optional CMS lets your marketing team publish news, case studies, or leadership updates without a developer. If you're replacing an existing site, we migrate your content and set up 301 redirects so the SEO equity you've already built carries over cleanly. With English, French, and Arabic support and proper hreflang, a single corporate presence can serve local Moroccan clients and international stakeholders at once. You own the code and the hosting, with no lock-in.",
    },
  ],
  "portfolio-websites": [
    {
      heading: "Make the work the hero, not the layout",
      body: "A portfolio website design should disappear behind your projects. We build fast, image-first galleries where typography, spacing, and interaction all serve one goal: keeping the visitor's eye on your work. Photographers get full-bleed galleries and lightboxes tuned for high-resolution images; designers and studios get case-study layouts that tell the story behind each project — the brief, the process, the result. Because creative buyers judge quickly, we obsess over load speed: images are served as optimized WebP with lazy-loading, so a gallery stays razor-sharp while pages still open in under two seconds on mobile.",
    },
    {
      heading: "Update it yourself, and get found",
      body: "New work is only valuable if you can publish it easily. We can wire your portfolio to a simple CMS so adding a project is a two-minute job — upload, caption, publish — no developer required. On the SEO side, each project page gets clean, descriptive markup and image alt text, which helps your work surface in Google Images and search for your name and niche. Whether you're an architect, illustrator, developer, or creative agency, the site is built to convert a browsing visitor into an inquiry, with clear contact points on every project and an obvious path to work with you.",
    },
  ],
  "restaurant-websites": [
    {
      heading: "From a hungry Google search to a booked table",
      body: "Most restaurant traffic starts on a phone: someone searching \"restaurant near me\" or your name plus \"menu\". A restaurant website design that loads slowly or hides the essentials loses that diner in seconds. We put the things people actually want — menu, opening hours, location, and a way to reserve — within a tap of the homepage. Menus are built as real, crawlable web pages (not a slow PDF), so Google can read them and show them in results. Add click-to-call, embedded maps, and a reservation flow, and the site turns local searches directly into covers.",
    },
    {
      heading: "Local SEO and mobile speed that fill quiet nights",
      body: "Ranking locally is about more than keywords. We set up your site with LocalBusiness structured data, consistent name-address-phone details, and fast, mobile-first pages so you compete in the local pack and map results. Photography-heavy sections are optimized so your dishes look irresistible without slowing the page. For groups with multiple locations, or a café that also does events and catering, we structure the site so each offering has its own clear, rankable page. Everything is editable, so updating a seasonal menu or holiday hours never means calling a developer.",
    },
  ],
  "hotel-riad-websites": [
    {
      heading: "Own your bookings — and stop paying commission",
      body: "Every reservation that comes through Booking.com or Expedia costs you a commission and hands the guest relationship to a third party. A direct-booking hotel and riad website design flips that: guests find you, book with you, and become your contacts, not the OTA's. We build fast, visual sites that capture the atmosphere of your property and guide visitors from browsing rooms to confirming a stay, with a booking flow that works as smoothly on a phone as on a laptop. The commission you save on even a handful of direct bookings a month typically pays for the site many times over.",
    },
    {
      heading: "Built for riads, boutique hotels, and international guests",
      body: "Riads and boutique properties sell an experience, so the site has to feel like the place — considered photography, calm layouts, and the practical details international travelers need. We support English, French, and Arabic with proper hreflang, so a guest in Paris and a guest in London each land on the right version. Room pages, availability, rates, and policies are all structured clearly, and we can integrate the booking engine or channel manager you already use. The goal is a website that converts dreamers into confirmed reservations while giving you full ownership of your rates, your calendar, and your guest data.",
    },
  ],
  "real-estate-websites": [
    {
      heading: "Property search that keeps buyers on your site",
      body: "Buyers and renters filter ruthlessly — by area, price, bedrooms, type — and abandon sites that make it hard. Our real estate website development gives you fast, filterable listings with map views, high-quality photo galleries, and detail pages that answer the obvious questions before a visitor has to ask. Listings are structured so Google can read them, helping individual properties surface in search. For agencies with changing inventory, we build an admin area (or integrate your existing feed) so adding, editing, or marking a property as sold takes seconds and never requires a developer.",
    },
    {
      heading: "Turn interest into qualified leads",
      body: "Traffic is only useful if it becomes contacts. We place lead-capture forms and inquiry buttons where intent is highest — on each property, on saved searches, and on the contact page — and wire them straight to your inbox or CRM so no inquiry goes cold. Optional features like viewing-request scheduling, mortgage or price calculators, and neighbourhood guides keep serious buyers engaged and coming back. Whether you're an individual agent, a growing agency, or a developer marketing a new project, the site is engineered to generate and organize the leads that actually close.",
    },
  ],
  "medical-websites": [
    {
      heading: "A clinic website that builds patient confidence",
      body: "Patients choose a clinic partly on trust, and your website is where that trust is won or lost. Our medical and dental website design leads with the things that reassure — clear service and treatment pages, doctor profiles with real credentials, and honest, readable information — presented in a calm, professional design. Everything is mobile-first, because most patients search on their phones, and fast, because a slow health site erodes confidence immediately. The structure is built so someone can go from a symptom-led search to understanding how you can help, and then to booking, without friction.",
    },
    {
      heading: "Bookings, privacy, and being found locally",
      body: "We integrate appointment booking so patients can request or schedule a visit directly, cutting phone-tag for your front desk. Contact and intake forms are handled with privacy in mind, and the site is structured to rank for the local, service-specific searches that bring in new patients — your city plus the treatment they need. Individual pages for each service or specialty give you more surface area in search and let you speak precisely to each patient's concern. For multilingual practices, English, French, and Arabic are supported so every patient can read everything in the language they trust.",
    },
  ],
  "law-firm-websites": [
    {
      heading: "Authority is the whole point",
      body: "People hire lawyers they perceive as competent and credible, and a law firm website design has one core job: to establish that authority fast. We build clear practice-area pages that explain what you do and who you help, attorney profiles that surface real experience and credentials, and a restrained, professional design that signals seriousness. Each practice area gets its own page so the site speaks directly to a client's specific problem — and so it can rank for those specific searches rather than competing with itself on one generic page.",
    },
    {
      heading: "Turn research into consultations",
      body: "Prospective clients research quietly before they ever call, so we make the next step obvious and low-friction: prominent consultation forms, click-to-call, and clear contact options on every page. The site is structured with the schema and content depth that both search engines and cautious clients reward, and it's fast and mobile-first because credibility collapses on a slow, clunky site. With English, French, and Arabic support, a single firm site can serve local and international clients, and an optional CMS lets you publish articles that demonstrate expertise and pull in search traffic over time.",
    },
  ],
  "educational-websites": [
    {
      heading: "Present programs clearly, enroll students online",
      body: "Whether you're a school, a private tutor, or a course creator, your website has to do two things well: explain what you teach clearly, and make signing up easy. Our educational website development gives each program or course its own structured page — curriculum, outcomes, schedule, and price — so prospective students and parents can evaluate the fit without emailing you first. Clear calls to action move interested visitors toward enrollment or inquiry, and the whole site is fast and mobile-first because families and learners overwhelmingly browse on phones.",
    },
    {
      heading: "Portals and content you can manage yourself",
      body: "As you grow, you'll want to update courses, post news, and manage enrolled students without a developer. We build on a CMS so staff can edit content directly, and we can add a student portal for course materials, schedules, and announcements behind a secure login. Online enrollment and payment can be integrated so students go from interested to signed up in one flow. For institutions serving mixed audiences, English, French, and Arabic are supported, and the site is structured to rank for the program- and location-specific searches that bring in new students.",
    },
  ],
  "online-stores": [
    {
      heading: "A store engineered to sell, not just to exist",
      body: "Plenty of online stores look fine and still convert poorly, usually because the path from product to paid is slower or more confusing than it should be. Our online store development focuses relentlessly on that path: fast product pages, clear imagery and descriptions, an obvious add-to-cart, and a short, trustworthy checkout. Speed is treated as a feature, because every extra second of load time measurably costs sales on mobile. The result is a storefront built around conversion, not just catalog.",
    },
    {
      heading: "Inventory, payments, and room to grow",
      body: "Behind the storefront you get the tools to actually run the shop: product and inventory management, secure payment integration, and order handling that doesn't require technical skill. We structure product data cleanly so your items are eligible for rich results and easier to find in search, and we build in the upsell and cross-sell moments that lift average order value. Whether you're launching your first store or replacing a slow, dated one, the platform is built to scale with your catalog and your traffic — and you keep full ownership of the store and its data.",
    },
  ],
  "multi-vendor-marketplaces": [
    {
      heading: "A platform where many sellers can thrive",
      body: "A marketplace is a different beast from a single store: you're running a two-sided platform where independent vendors list, sell, and get paid, while you keep the whole thing running smoothly. Our multi-vendor marketplace development handles that complexity — vendor registration and onboarding, individual seller storefronts, product listings, and order routing — so each vendor gets a self-service experience and buyers get one seamless place to shop. The architecture is built to scale, because a marketplace's value grows with every vendor and product you add.",
    },
    {
      heading: "Commissions, moderation, and control",
      body: "The economics of a marketplace live in its admin tools. We build commission management so your cut is calculated and tracked automatically, payout handling for vendors, and moderation controls so you can approve sellers and review listings before they go live. Analytics give you visibility into which vendors and categories are performing. Everything is designed so you can grow from a handful of sellers to hundreds without the platform — or your workload — breaking. If you're launching a niche marketplace, we help you get the first vendor and buyer experiences right, because that's what makes the flywheel start turning.",
    },
  ],
  "subscription-websites": [
    {
      heading: "Turn one-off visitors into recurring revenue",
      body: "Subscription websites trade the scramble of chasing every sale for predictable, recurring revenue — but only if the billing, access, and member experience are solid. Our subscription website development builds automated recurring billing, secure member portals, and content gating so members see exactly what their plan includes and upgrading unlocks more instantly. Whether you're running a membership community, a SaaS product, or a creator business, the platform is built to run itself: sign-ups, renewals, and access are handled automatically, so you spend your time on the content and the community, not the plumbing.",
    },
    {
      heading: "Retention is built in from day one",
      body: "Recurring businesses live and die on churn, so we build in the tools that keep members around: self-service account management, clear plan upgrades and downgrades, automated lifecycle emails, and an admin dashboard that shows plans, active members, and revenue at a glance. Content gating is flexible, so you can offer free tiers, trials, and premium levels without workarounds. Payment flows are secure and reliable, because a failed renewal is lost revenue. The result is a platform you can grow confidently — one where every new member compounds instead of resetting to zero each month.",
    },
  ],
  "digital-product-stores": [
    {
      heading: "Sell downloads without the manual work",
      body: "If you sell templates, ebooks, courses, presets, or any downloadable product, the magic is instant, automated delivery. Our digital product store development gives customers their files the moment payment clears — no manual emailing, no delay — while license keys and access are managed automatically behind the scenes. The storefront is built for conversion, with clean product pages and a fast, trustworthy checkout, so the buying experience matches the quality of what you're selling.",
    },
    {
      heading: "Licensing, upsells, and scale",
      body: "Digital products have their own needs: protecting your files, issuing and validating licenses, and handling refunds or re-downloads gracefully. We build that in, along with upsell and bundle moments that lift average order value without feeling pushy. Because there's no physical inventory, the store scales effortlessly — the same setup that sells ten products a month sells ten thousand. Clean product data helps your items get found in search, and you keep full ownership of the store, the customer list, and the revenue, with no marketplace taking a cut of every sale.",
    },
  ],
  "admin-dashboards": [
    {
      heading: "Replace spreadsheets with a system that fits your business",
      body: "Most businesses outgrow spreadsheets long before they replace them, and the cost shows up as duplicated data, manual errors, and reports that take hours to assemble. A custom admin dashboard puts your real operational data — orders, users, bookings, metrics, whatever you run on — into one clear interface built around how your team actually works. Instead of bending your process to fit off-the-shelf software, the dashboard is shaped to your workflow, with the views, filters, and actions your team needs and none of the clutter they don't.",
    },
    {
      heading: "Clear at a glance, fast to act on",
      body: "A good dashboard answers questions instantly. We design stat cards, charts, and tables that surface what matters, with sidebar navigation that keeps everything a click away, and responsive layouts so managers can check in from a laptop or a phone. Role-based access means each team member sees exactly what they should. Because it's custom, we can wire it into your existing databases, tools, and APIs, so the dashboard reflects live reality rather than yesterday's export. The outcome is faster decisions, fewer errors, and a single place your team trusts to run the day.",
    },
  ],
  "analytics-dashboards": [
    {
      heading: "Turn scattered data into decisions",
      body: "Data spread across tools, exports, and spreadsheets doesn't drive decisions — it just creates busywork. A custom analytics dashboard pulls your key metrics into one live view, so the numbers that matter to your business are visible without anyone assembling a report. We design the visualisations around the questions you actually ask: how are we trending, where's the drop-off, which segment is growing. Charts, KPIs, and comparisons are laid out to be read in seconds, not decoded.",
    },
    {
      heading: "Live, connected, and built for your metrics",
      body: "Off-the-shelf analytics tools show you generic metrics; a custom dashboard shows you yours, defined the way your business defines them. We integrate your data sources — databases, product events, third-party APIs — so the dashboard reflects real-time reality, and we build in filtering and date ranges so anyone can drill into a trend without exporting anything. Role-based views keep each team focused on their numbers. The result is a single source of truth that replaces the weekly reporting scramble and lets your team spot problems and opportunities while there's still time to act.",
    },
  ],
  "customer-portals": [
    {
      heading: "Give customers a self-service home",
      body: "A customer portal turns repetitive support requests into self-service. Instead of emailing you for an invoice, an order status, or a document, your customers log in and get it themselves — instantly, at any hour. Our customer portal development builds secure, branded portals where clients can see their account, track orders or projects, access files, and manage their details. It's better for them, because answers are immediate, and better for you, because your team stops fielding the same questions over and over.",
    },
    {
      heading: "Secure, branded, and integrated",
      body: "Portals handle sensitive data, so we build them with secure authentication, role-based access, and careful handling of customer information. The portal carries your branding, so it feels like a natural extension of your business rather than a bolted-on tool, and it's responsive so customers can use it from any device. We integrate it with the systems you already run — your CRM, billing, or order management — so the information customers see is always current. The result is a professional self-service experience that raises satisfaction while measurably reducing your support load.",
    },
  ],
  "employee-portals": [
    {
      heading: "One place for everything your team needs",
      body: "When policies live in inboxes, forms live in shared drives, and announcements get lost in chat, employees waste time and things slip. An employee portal centralises it: documents, HR forms, company announcements, schedules, and internal tools behind a single secure login. Our employee portal development builds an intranet shaped to how your organization actually works, so staff find what they need in seconds instead of asking around — and onboarding a new hire means pointing them to one place rather than a dozen.",
    },
    {
      heading: "Secure access, structured for real organizations",
      body: "Different roles need different things, so we build role-based access that shows each employee the tools and information relevant to them, and keeps sensitive material restricted appropriately. The portal is responsive, so staff can reach it from the office, home, or the field, and it integrates with your existing HR and internal systems so records stay consistent. Whether you're a growing company formalising its internal tooling or an established firm replacing a clunky intranet, the portal is built to scale with your headcount and to make internal communication measurably smoother.",
    },
  ],
  "reporting-systems": [
    {
      heading: "Stop building the same report by hand every week",
      body: "Manual reporting is a quiet tax on your team: hours spent every week pulling data, pasting it into spreadsheets, and formatting the same charts. A custom reporting system automates that end to end. It connects to your data, applies your logic, and produces the reports your business runs on — scheduled, consistent, and always up to date. The time your team gets back is real, and the numbers stop drifting because there's one automated process instead of several hand-built ones.",
    },
    {
      heading: "Reports that fit your business, delivered automatically",
      body: "Generic reporting tools force your data into their templates. We build reporting around your definitions — your KPIs, your segments, your formats — and can schedule reports to generate and deliver automatically to the right people. Exports to the formats you already use, drill-downs for when someone needs detail, and role-based access so each stakeholder sees the right view. By integrating directly with your databases and tools, the system reports on live reality, eliminating the copy-paste errors that creep into manual work and giving leadership numbers they can actually trust.",
    },
  ],
  "crm-systems": [
    {
      heading: "A CRM built around how you actually sell",
      body: "Off-the-shelf CRMs force your business into someone else's idea of a pipeline, and most teams end up either fighting the tool or quietly abandoning it. A custom CRM system inverts that: we build it around your real process — your stages, your fields, your workflow — so it fits like it was made for you, because it was. Leads, contacts, deals, notes, and communication history live in one place your team will actually use, with the clutter of features you don't need stripped out.",
    },
    {
      heading: "One source of truth for the whole team",
      body: "The value of a CRM compounds when everyone uses it. We build clear pipeline and workflow views, team access with appropriate permissions, and communication tracking so nothing falls between people. Because it's custom, we can integrate it with your website forms, email, and the other tools you rely on, so leads flow in automatically and context follows every contact. Whether you're an agency, a service business, or a sales team, the outcome is the same: fewer dropped leads, clearer accountability, and a single trusted record of every client relationship — owned entirely by you.",
    },
  ],
  "lead-management": [
    {
      heading: "Stop losing leads to the gaps",
      body: "Leads slip away in the gaps — the inquiry that lands in an inbox no one checks, the follow-up nobody remembers, the promising contact with no clear next step. A lead management system closes those gaps by capturing every lead in one place and giving each a clear owner, status, and next action. Our lead management development wires your website forms, ads, and other sources straight into the system, so a new inquiry is logged and assigned the moment it arrives, not whenever someone happens to notice.",
    },
    {
      heading: "Follow up faster, convert more",
      body: "Speed and consistency win deals. We build in lead scoring and status tracking so your team focuses on the hottest prospects first, automated reminders so follow-ups actually happen, and a pipeline view that shows exactly where every lead stands. Reporting reveals which sources produce real customers, so you can spend your marketing budget where it pays off. Integrated with your CRM and communication tools, the system turns a chaotic stream of inquiries into an organized, measurable process — one where more of the leads you already generate turn into paying clients.",
    },
  ],
  "project-management": [
    {
      heading: "Run projects on one system your team trusts",
      body: "When tasks live in chat, deadlines live in someone's head, and status lives in a meeting, projects drift. A custom project management system puts tasks, timelines, assignments, and progress in one clear place, shaped around how your team actually delivers work. Our project management development builds the boards, lists, and views your team needs — not the sprawling feature set of generic tools that most people use ten percent of — so adopting it feels like relief rather than another chore.",
    },
    {
      heading: "Visibility for the team and for you",
      body: "Good project software answers two questions instantly: what should I do next, and are we on track. We build task assignment and status tracking so every team member knows their part, and dashboards so managers see progress, bottlenecks, and deadlines at a glance. Role-based access keeps clients or stakeholders looped in on exactly what they should see and nothing more. Integrated with your existing tools and built to fit your workflow, the system replaces status-meeting guesswork with a live, shared picture of where every project really stands.",
    },
  ],
  "inventory-management": [
    {
      heading: "Know exactly what you have, everywhere",
      body: "Guessing at stock levels costs money in both directions — lost sales when you run out, tied-up cash when you over-order. A custom inventory management system gives you accurate, real-time stock across products and locations, so decisions are based on what you actually have rather than a spreadsheet someone updated last week. Our inventory management development tracks stock movements automatically, so every sale, return, and restock is reflected instantly and your numbers stay trustworthy.",
    },
    {
      heading: "Automate the tedious, catch problems early",
      body: "We build in the automation that prevents costly mistakes: low-stock alerts so you reorder before you sell out, reporting that shows what's moving and what's sitting, and multi-location support so a business with several sites sees one accurate picture. The system integrates with your sales channels and other tools, so inventory, orders, and fulfilment stay in sync without manual reconciliation. Whether you're a retailer, a wholesaler, or running stock behind an online store, the result is fewer stockouts, less dead capital, and hours of manual counting and updating handed back to your team.",
    },
  ],
  "hr-systems": [
    {
      heading: "Bring HR out of spreadsheets and inboxes",
      body: "As a team grows, managing people on spreadsheets and email quietly becomes a liability — records go out of date, leave requests get lost, and onboarding is reinvented every time. A custom HR system centralises employee records, leave and attendance, and the everyday HR workflows into one secure place. Our HR system development shapes it around your actual policies and structure, so it supports how your organization really runs rather than forcing you into a rigid off-the-shelf model.",
    },
    {
      heading: "Secure, self-service, and built to grow",
      body: "We build employee self-service so staff can request leave, view records, and access documents themselves, cutting the back-and-forth that clogs HR's day. Role-based access protects sensitive personnel data, and approval workflows route requests to the right managers automatically. Reporting gives leadership visibility into headcount, leave, and other people metrics without manual collation. Integrated with your payroll and internal tools and built to scale with your headcount, the system turns HR admin from a growing burden into a smooth, reliable process — freeing your team to focus on people rather than paperwork.",
    },
  ],
  "hotel-booking-systems": [
    {
      heading: "What the guest sees, and what your team sees",
      body: "The guest chooses dates, sees the rooms that are really free, reads the price for that season and pays a deposit or the full amount, on a phone or a computer. On your side, the reservation appears in the calendar with the guest's name, room, arrival time and balance due. The room is closed for those dates at once, so two people cannot book it. The same system can take a booking made by phone or at reception, so your team works from one calendar.",
    },
    {
      heading: "Manage rates, availability, and guests in one place",
      body: "Behind the booking flow, you get the controls to actually run occupancy: manage room types and rates, block dates, and see reservations at a glance. We can integrate with your channel manager so your calendar stays synced across platforms and you avoid double-bookings. Automated confirmation emails and guest data capture mean every reservation builds your own guest list, not the OTA's. Whether you run a boutique hotel, a riad, or a small group of properties, the system is built to increase direct revenue and give you full ownership of your rates, your calendar, and your guest relationships.",
    },
  ],
  "appointment-booking": [
    {
      heading: "Let clients book themselves, around the clock",
      body: "Every appointment booked by phone ties up your staff and only works during opening hours — while the client who wanted to book at 10pm has already moved on. An appointment booking system lets clients see real availability and book themselves at any time, from any device. Our appointment booking development builds a smooth self-scheduling flow tuned to your services and durations, so the calendar fills without anyone playing phone-tag, and your team gets their time back for the work that matters.",
    },
    {
      heading: "Fewer no-shows, less admin",
      body: "We build in the features that make self-booking reliable: real-time availability so double-bookings can't happen, automated confirmation and reminder messages that measurably cut no-shows, and easy rescheduling so a change doesn't become a phone call. The system can integrate with your existing calendar and take deposits or payments at booking where that helps. Whether you run a clinic, a salon, a studio, or a professional service, the result is a fuller, better-organized schedule, fewer gaps from no-shows, and hours of manual booking admin removed from your team's week.",
    },
  ],
  "tour-reservations": [
    {
      heading: "Sell excursions online instead of over WhatsApp",
      body: "Most tour operators still take bookings through a mix of WhatsApp messages, phone calls, and a spreadsheet someone updates by hand — which works right up until two agents sell the same seat on the same morning departure. Our tour reservation system development replaces that with a proper catalog: each tour gets its own page with the itinerary, duration, languages, meeting point, and what is included, and each departure carries real capacity that decreases as seats sell. Travelers see genuine availability and book themselves, in their own language, at whatever hour they happen to be planning. You stop losing the inquiry that arrived at 2am from another timezone, and you stop apologising for a double-sold seat.",
    },
    {
      heading: "Built around how tour operators actually run",
      body: "A tour business is not a shop. Capacity is shared across guides, vehicles, and seasons, and a single excursion may run daily in summer and twice a week in winter. We model that properly: per-departure capacity, seasonal schedules, private versus shared pricing, and guide or vehicle assignment, so you can see at a glance what is committed on any given day. Payments can be taken in full or as a deposit, in the currencies your clients actually use, and every booking lands in one place with contact details, party size, and special requests attached. Multilingual support is standard, because a Marrakech operator sells to French, English, and Spanish travelers in the same week.",
    },
  ],
  "restaurant-reservations": [
    {
      heading: "Take reservations without tying up the phone",
      body: "Every reservation taken by phone costs a staff member's attention during service, and every call that goes unanswered at 7pm is a table you did not fill. Our restaurant reservation system development gives guests a booking flow that reflects your real floor plan and real availability, so they can reserve in thirty seconds from Instagram, Google, or your own site. The host stand gets one live view of the evening instead of a paper book and three half-remembered phone calls. In tourist cities the multilingual side matters as much as the mechanics — a guest booking from Paris should not have to guess at the form.",
    },
    {
      heading: "The features that actually reduce no-shows",
      body: "No-shows are the real cost, and they respond to a small number of specific things. Automated confirmation and reminder messages, sent by email or WhatsApp at the interval that suits your service, reliably cut them. Optional deposits on large parties or peak nights cut them further and give you something to hold when a table of eight evaporates. We also keep guest history, so a regular's usual table and dietary note surface the moment they book again. Table and floor management lets you seat deliberately rather than first-come-first-served, which turns covers faster on the nights it counts.",
    },
  ],
  "event-booking": [
    {
      heading: "Stop paying per-ticket fees on your own audience",
      body: "Third-party ticketing platforms take a cut of every ticket and keep the attendee data that should be yours. For an organizer running events regularly, that is a recurring tax on an audience you built yourself. Our event booking platform development gives you your own ticketing: tiered pricing, early-bird windows, capacity limits, and promo codes, all under your brand and on your domain. Payments settle to your account, attendee records stay in your system, and the mailing list you accumulate across events belongs to you — which means the next event starts with an audience instead of an ad budget.",
    },
    {
      heading: "From ticket sale to door check-in",
      body: "The platform covers the whole arc rather than just the transaction. Buyers receive an automated confirmation with a QR ticket; on the day, your team scans at the door from a phone and the system flags duplicates and invalid tickets instantly, so the queue keeps moving. Behind that sits an attendee list you can search, filter, and export, plus a sales dashboard showing revenue by tier and how fast each release is selling — the numbers you need mid-campaign to decide whether to push harder or open more capacity. Whether you run conferences, workshops, weddings, or a venue with a regular programme, it replaces the spreadsheet-and-Eventbrite arrangement with one system you own.",
    },
  ],
  "ai-chatbots": [
    {
      heading: "An assistant that knows your business, not the internet",
      body: "A generic chatbot that improvises answers about your pricing is worse than no chatbot at all. Our AI chatbot development for business starts from your own material — service pages, pricing, policies, and the questions your team answers a dozen times a week — and constrains the assistant to that. It answers what it actually knows, in the languages your clients use, and says so plainly when a question falls outside its scope. That distinction is the whole difference between a tool that deflects routine questions and one that generates problems for your team to clean up later.",
    },
    {
      heading: "Capture the inquiry, then hand it over cleanly",
      body: "Most inquiries arrive outside working hours, and most people will not wait until morning. The assistant handles routine questions immediately, and when a conversation shows real intent it qualifies the lead — budget, timeline, what they are trying to build — and writes that straight into your CRM, so a salesperson picks up a warm, contextual conversation instead of a cold hello. When a human is needed, the handoff carries the full transcript, so the client never has to repeat themselves. We deploy on your website and on WhatsApp, and the conversation analytics show what people genuinely ask, which tends to be the most useful content brief you will get all year.",
    },
  ],
  "whatsapp-automation": [
    {
      heading: "Automate the channel your customers actually reply on",
      body: "In Morocco and across MENA, email open rates are a rounding error next to WhatsApp. A message sent there is typically read within minutes; the same message by email is often not read at all. Our WhatsApp business automation puts your follow-up where the response actually happens: automatic replies to first contact, structured sequences that chase a quote over the following days, and order or appointment updates that go out without anyone remembering to send them. It runs on the WhatsApp Business API from your own business number, so it scales past what one person can type.",
    },
    {
      heading: "Follow-up that does not depend on someone remembering",
      body: "Most deals are lost to silence rather than rejection — a quote sent on Tuesday, no follow-up, and by Friday the client has booked someone else. Automated sequences close that gap: a check-in the next day, a reminder with the proposal a few days later, each one stopping the moment the client replies so nobody gets chased after they have already said yes. Everything syncs with your CRM, so a WhatsApp conversation updates the same lead record your team works from, and you can see which sequences actually produce replies. Broadcast campaigns handle the other direction, pushing an offer to a segmented list without pasting the same message two hundred times.",
    },
  ],
  "workflow-automation": [
    {
      heading: "The busywork lives between your tools",
      body: "Most teams do not lose their week to the actual work — they lose it to the joins between systems. Copying a form submission into the CRM, re-typing an order into the accounting sheet, chasing a colleague because a status changed and nobody was told. Our business workflow automation removes those joins. We map what your team does by hand each week, identify the steps that follow a predictable rule, and wire them to run themselves using n8n, Zapier, or Make, depending on what fits your stack and your budget rather than what we happen to prefer.",
    },
    {
      heading: "Built to be maintained, not to break quietly",
      body: "An automation that fails silently is worse than the manual process it replaced, because nobody notices until the damage is a month deep. We build error monitoring and alerting into every workflow, so a failed run tells someone instead of disappearing. Data sync between tools is built to be idempotent, so a retry does not quietly create duplicate records. Scheduled jobs handle the recurring work — nightly reports, weekly digests, renewal reminders — and everything is documented so your team can adjust a trigger later without calling us back. We consistently favour a small number of reliable automations over a sprawl of clever ones.",
    },
    {
      heading: "Three good first automations for a small business",
      body: "First, new enquiries: a form on your website creates the contact in your CRM, sends the client a confirmation and alerts the right person on WhatsApp or by email. Second, quote follow-up: if a quote has had no answer after three days, the person in charge gets a reminder with the client's number, and decides whether to call. Third, booking reminders: the client receives a message the day before, with a way to confirm or move the appointment. Each one follows a clear rule, touches few tools and is easy to check, which is why they make sensible starting points.",
    },
    {
      heading: "n8n, Zapier or Make: how to choose",
      body: "Zapier is the quickest to set up and connects to a very wide range of apps, but its price rises with the number of tasks you run. Make suits workflows with several branches, and is also billed by usage. n8n can run on your own server, so your data stays with you and a high volume does not raise the bill in the same way, but someone has to maintain that server. We recommend one after listing your tools, your monthly volume and how sensitive the data is. Whichever you choose, have the account opened in your company's name, so you keep everything if you change provider.",
    },
    {
      heading: "When not to automate",
      body: "Some tasks are better left alone. If a step happens twice a month, automating it may cost more than doing it. If the rule changes every time, a person will decide better than a workflow. And if the process is already confused, automation only makes the confusion faster: fix the process first. On the free call we go through your list and mark what is worth automating now, what can wait and what should stay manual.",
    },
  ],
  "ai-crm": [
    {
      heading: "Point your team at the deals that will actually close",
      body: "A CRM full of leads is not the same as a CRM that tells you anything. Once the pipeline holds a few hundred records, the constraint stops being lead volume and becomes attention: which twenty of these deserve a call today. Our AI-powered CRM development adds lead scoring trained on your own closed-won and closed-lost history rather than a generic template, so the ranking reflects what genuinely converts in your business. Reps open the CRM to a prioritized shortlist instead of a wall of equally weighted names, which is the single change that most reliably lifts a small sales team's output.",
    },
    {
      heading: "Scoring, segmentation, and a pipeline that forecasts",
      body: "Around the scoring sits the rest of what makes it useful. Smart segmentation groups contacts by behavior and fit rather than by tags someone applied inconsistently two years ago. AI-assisted outreach drafts the follow-up in your voice, so a rep edits rather than starting from a blank page. Predictive pipeline analysis flags deals that have gone quiet and estimates where the quarter actually lands, based on how comparable deals behaved rather than on optimism. Automated follow-ups keep the routine cadence running in the background. The result is a system that concentrates limited selling hours where they produce revenue.",
    },
  ],
  "email-automation": [
    {
      heading: "Sequences that keep selling after the first email",
      body: "A single broadcast to your whole list is close to the least effective thing you can do with email. Most people are not ready on the day you happen to send, and one message gives them no second chance. Our email marketing automation setup replaces that with sequences: a welcome series that introduces the business over several days, a nurture track for leads who inquired but did not buy, and a re-engagement path for a list that has gone cold. Each runs continuously in the background, so someone who subscribes today receives the same considered sequence as someone who subscribed last March.",
    },
    {
      heading: "Triggered by behavior, segmented by intent",
      body: "The messages that perform are the ones tied to something the person just did. Abandoned-cart recovery, a follow-up after a pricing page visit, a check-in when a trial is about to lapse — these convert several times better than anything sent on a calendar, because the timing is the relevance. We set up behavior-based triggers across your store or CRM, segment the list so the right message reaches the right group instead of blanketing everyone, and build branded templates that render correctly in the clients your audience actually uses. Reporting shows opens, clicks, and revenue per sequence, so you can tell which ones earn their place and retire the ones that do not.",
    },
  ],
  "user-portals": [
    {
      heading: "Give your clients a place of their own",
      body: "When every document, invoice, and status update goes out as an email attachment, clients cannot find anything and your team spends its week re-sending files. Our custom user portal development gives each client a branded space behind a secure login where the current state of their account is simply there: their details, their history, their documents, their next steps. It removes an entire category of routine email from your team's day, and it makes the business feel considerably more substantial than a competitor operating out of an inbox.",
    },
    {
      heading: "Personalized, permissioned, and built to grow",
      body: "A portal is only useful if what each person sees is genuinely theirs. We build role and permission logic properly, so a client sees their own records, a team member sees their assigned set, and an administrator sees everything — with the boundaries enforced on the server rather than merely hidden in the interface. The dashboard is tailored to what your users need first, whether that is an order history, a project status, a set of downloadable files, or a renewal date. Notifications keep people informed without email threads. Because it is built on your own stack rather than a closed platform, the portal can grow into billing, messaging, or self-service as the business does.",
    },
  ],
  "auth-systems": [
    {
      heading: "Authentication is the part you cannot get wrong twice",
      body: "Every other feature can ship imperfect and be improved next sprint. Authentication cannot — a flaw there exposes every account at once, and the reputational cost arrives all on the same day. Our secure authentication system development builds the login layer to production standards from the start: correctly hashed credentials, secure session handling, protection against the well-understood attacks on password reset and session fixation, and sensible rate limiting on the endpoints attackers actually probe. It is unglamorous work, and it is precisely the work that decides whether a breach is possible.",
    },
    {
      heading: "2FA, SSO, and access control that matches your organization",
      body: "On top of the fundamentals we implement what real applications need. Two-factor and multi-factor authentication through authenticator apps or SMS, so a leaked password is not sufficient on its own. SSO and OAuth against the providers your users already have — Google, Microsoft, or an enterprise identity provider — which removes a password from the equation entirely and is frequently a procurement requirement for business customers. Role-based access control models your actual organization rather than a flat admin-or-user split. Audit logs record who did what and when, which matters the first time you need to reconstruct an incident, and is routinely required for compliance in fintech, healthcare, and enterprise contexts.",
    },
  ],
};

export function getServiceDeepDive(slug: string): DeepDiveSection[] | undefined {
  return serviceDeepDive[slug];
}
