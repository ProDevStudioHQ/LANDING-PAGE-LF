import Link from "next/link";
import { FREE_SUPPORT_DAYS, PLANS, TIMELINE, usdOf } from "@/config/pricing";

// Plain-text detail for the short /about/* pages (server component). Facts only:
// prices and delivery come from src/config/pricing.ts, the rest repeats what
// the FAQ and service pages already promise.

type Block = { h: string; p: string; link?: { href: string; label: string } };

const DETAILS: Record<string, { heading: string; blocks: Block[] }> = {
  "our-expertise": {
    heading: "What each service is for",
    blocks: [
      { h: "Landing pages", p: `One page for one offer: a launch, an ad campaign or a single service. They start at ${usdOf("landing")} and take ${PLANS.landing.delivery}.`, link: { href: "/services/landing-pages", label: "Landing page design" } },
      { h: "Business websites", p: `A 5–7 page site that explains what you do and turns visits into calls, messages or quote requests. From ${usdOf("website")}, in ${PLANS.website.delivery}.`, link: { href: "/services/business-websites", label: "Business website development" } },
      { h: "Dashboards", p: `One screen for the numbers your team checks every day, with a different level of access for each role. From ${usdOf("dashboard")}, in ${PLANS.dashboard.delivery}.`, link: { href: "/services/admin-dashboards", label: "Admin dashboard development" } },
      { h: "CRM systems", p: `Contacts, pipeline and follow-ups in a tool shaped around the way you already sell. From ${usdOf("crm")}, in ${PLANS.crm.delivery}, with no monthly fee per user.`, link: { href: "/services/crm-systems", label: "Custom CRM development" } },
    ],
  },
  "our-technologies": {
    heading: "Why we chose these tools",
    blocks: [
      { h: "Fast pages on a phone", p: "Next.js sends finished HTML to the visitor and to Google. The page is readable before any script has loaded, which matters on a mobile network." },
      { h: "Data that stays reliable", p: "Bookings, orders and contacts live in PostgreSQL, a proven open-source database. You can export your data whenever you want." },
      { h: "Code you own", p: "We build with widely used, documented tools, and you receive the source code. Another developer can take over the project without starting again." },
      { h: "Not always custom", p: "Sometimes an existing platform is enough for a small shop. When that is the case, we say so before you pay for custom work.", link: { href: "/contact", label: "Ask us what fits your project" } },
    ],
  },
  "global-clients": {
    heading: "How we work with you, wherever you are",
    blocks: [
      { h: "In Marrakech", p: "We can meet at your riad, restaurant, shop or office for the first meeting and the main approvals.", link: { href: "/web-design-marrakech", label: "Web design in Marrakech" } },
      { h: "Elsewhere in Morocco", p: "The same steps happen by video call and WhatsApp, from the first conversation to the launch.", link: { href: "/web-design-morocco", label: "Web design in Morocco" } },
      { h: "Abroad", p: "We quote in MAD, EUR or USD, and share a private preview link so you can follow the work from your own time zone." },
      { h: "Sites in several languages", p: "Each language gets its own pages, titles and descriptions, so Google can show the right version. Arabic pages are built right-to-left.", link: { href: "/multilingual-website-design", label: "Multilingual website design" } },
    ],
  },
  "how-we-work": {
    heading: "What you receive at each step",
    blocks: [
      { h: "Before we start", p: "A written proposal with the price, the timeline and the list of what is included. Payment is usually 50% on approval and 50% at delivery." },
      { h: "During the work", p: "A private preview link, so you see the site progress and can comment before anything is final." },
      { h: "At launch", p: "Your domain, hosting and code in your name, with every login handed over to you." },
      { h: "After launch", p: `${FREE_SUPPORT_DAYS} days of free support for fixes and small adjustments. After that, changes are quoted on request, with no subscription.`, link: { href: "/pricing", label: "See our prices" } },
    ],
  },
  "our-approach": {
    heading: "What this means for your project",
    blocks: [
      { h: "One goal first", p: "We ask what the site must achieve before we talk about design: bookings, calls, orders or quote requests. That goal decides what gets built." },
      { h: "A price that does not move", p: `The price and the timeline are fixed in writing before work starts. Most projects are delivered in ${TIMELINE.range}.` },
      { h: "Work you can check", p: "Every project in our portfolio says whether it is a concept or client work. Today they are concepts, built to show what we do.", link: { href: "/portfolio", label: "Open the portfolio" } },
    ],
  },
};

export default function AboutDetails({ slug }: { slug: keyof typeof DETAILS & string }) {
  const d = DETAILS[slug];
  if (!d) return null;
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-extrabold mb-10">{d.heading}</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {d.blocks.map((b) => (
          <div key={b.h} className="glass rounded-xl p-6 border border-white/10">
            <h3 className="font-bold text-lg mb-2">{b.h}</h3>
            <p className="text-white/60 text-sm leading-relaxed">{b.p}</p>
            {b.link && (
              <Link href={b.link.href} className="mt-3 inline-block text-sm text-primary-soft hover:underline">
                {b.link.label} →
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
