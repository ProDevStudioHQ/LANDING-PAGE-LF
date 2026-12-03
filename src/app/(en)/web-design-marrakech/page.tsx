import type { Metadata } from "next";
import Link from "next/link";
import LangBadge from "@/components/ui/LangBadge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroQuoteForm from "@/components/home/HeroQuoteForm";
import { CityIndustries, CityMeetings } from "@/components/city/CityBlocks";
import {
  pageGraphJson,
  webPageNode,
  breadcrumbNode,
  faqNode,
  faqId,
  serviceNode,
  WHATSAPP_NUMBER,
} from "@/lib/schema";
import { hreflangFor } from "@/config/hreflang-pairs";
import { formatMadFr, formatUsd, madFrOf, PLANS, TIMELINE, usdOf } from "@/config/pricing";

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// The English twin of /fr/agence-web-marrakech (seo-fixes-2026-10).
//
// The city intent — "web design marrakech", "affordable website design for
// small business marrakech" — used to ride on /web-design-morocco, which also
// had to carry the country intent ("web design morocco") and ranked for
// neither (position 55). Marrakech now has its own page in each language, and
// /web-design-morocco is free to target Morocco as a whole.
const PATH = "/web-design-marrakech";

const TITLE = "Web Design Marrakech for Small Business | Digital Studio LF";
const DESCRIPTION =
  `Affordable web design in Marrakech for small businesses: custom websites in English, French & Arabic from ${formatUsd(PLANS.landing.fromUsd!)}, fixed price, delivered in ${TIMELINE.range}.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
    languages: hreflangFor(PATH),
  },
  openGraph: {
    locale: "en_US",
    siteName: "Digital Studio LF",
    type: "website",
    title: TITLE,
    description:
      `Custom websites for Marrakech businesses in English, French & Arabic. From ${usdOf("landing")}, fixed price, free quote in 24h.`,
    url: `https://digitalstudiolf.online${PATH}`,
    images: ["https://digitalstudiolf.online/images/og-home.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      `Custom websites for Marrakech businesses in English, French & Arabic. From ${usdOf("landing")}, fixed price, free quote in 24h.`,
    images: ["https://digitalstudiolf.online/images/og-home.jpg"],
  },
};

// Prices are the site's published packages (PricingPlansSection and the FR
// price guide) — not new numbers.
const packages = [
  {
    name: "Landing page",
    price: formatUsd(PLANS.landing.fromUsd!),
    mad: `≈ ${formatMadFr(PLANS.landing.fromUsd!)}`,
    time: capitalize(PLANS.landing.delivery),
    desc: "One focused page for one offer: a riad, a menu and reservations, a service or a campaign. WhatsApp button and contact form included.",
    href: "/services/landing-pages",
  },
  {
    name: "Business website",
    price: formatUsd(PLANS.website.fromUsd!),
    mad: `≈ ${formatMadFr(PLANS.website.fromUsd!)}`,
    time: capitalize(PLANS.website.delivery),
    desc: "A full 5–7 page site for a small business: services, about, gallery, contact, local SEO and Google Business Profile guidance.",
    href: "/services/business-websites",
  },
  {
    name: "Dashboard or booking system",
    price: `from ${formatUsd(PLANS.dashboard.fromUsd!)}`,
    mad: `≈ ${formatMadFr(PLANS.dashboard.fromUsd!)}`,
    time: capitalize(PLANS.dashboard.delivery),
    desc: "When the site has to do work: direct bookings, an admin dashboard, a client area or a link to your CRM.",
    href: "/services/admin-dashboards",
  },
];

const faqs = [
  {
    question: "How much does a website cost in Marrakech?",
    answer:
      `Our packages start at ${usdOf("landing")} (about ${madFrOf("landing")}) for a landing page, ${usdOf("website")} (about ${madFrOf("website")}) for a full small-business website and ${usdOf("dashboard")} (about ${madFrOf("dashboard")}) for a dashboard or booking system. The price is fixed in writing before work starts.`,
  },
  {
    question: "Are you really based in Marrakech?",
    answer:
      "Yes. Digital Studio LF is a web design studio in Marrakech. We work with businesses across Marrakech-Safi, the rest of Morocco and abroad, in English, French and Arabic.",
  },
  {
    question: "How long does it take to build a small-business website?",
    answer:
      `A landing page takes ${PLANS.landing.delivery} and a full business website ${PLANS.website.delivery}. A dashboard takes ${PLANS.dashboard.delivery} and a CRM ${PLANS.crm.delivery}. Booking systems and other custom builds are scoped individually, with the timeline fixed in your written proposal.`,
  },
  {
    question: "Can my website be in English, French and Arabic?",
    answer:
      "Yes. Each language gets its own pages, titles and descriptions so it can rank on its own, and Arabic is built right-to-left. Planning languages from the start costs much less than adding them later.",
  },
  {
    question: "Can we meet in person?",
    answer:
      "Yes, in Marrakech. We can meet at your business for the first call and for the key reviews. Outside Marrakech, the same steps run over video calls and WhatsApp.",
  },
  {
    question: "Do you help with our Google Business Profile?",
    answer:
      "Yes. At launch we help you set up or update your Google Business Profile so its name, hours, address and website link match the site. That listing is what people see on Google Maps when they search in Marrakech.",
  },
  {
    question: "Do I own the website and the domain?",
    answer:
      "Yes. The domain, the hosting account and the code are yours. You get every login when the site is delivered, with no mandatory subscription.",
  },
];

const graph = pageGraphJson(
  webPageNode({
    path: PATH,
    name: "Web Design Marrakech",
    description: DESCRIPTION,
    breadcrumb: true,
    mainEntity: faqId(PATH),
  }),
  breadcrumbNode([
    { name: "Home", path: "" },
    { name: "Web Design Morocco", path: "/web-design-morocco" },
    { name: "Web Design Marrakech", path: PATH },
  ]),
  serviceNode({
    name: "Web Design in Marrakech",
    serviceType: "Web design",
    description:
      "Custom website design and development for small businesses in Marrakech, in English, French and Arabic.",
    path: PATH,
    price: PLANS.landing.fromUsd != null ? String(PLANS.landing.fromUsd) : null,
    keywords: ["web design Marrakech", "website design Marrakech", "small business website Marrakech"],
    areaServed: [
      { "@type": "City", name: "Marrakech" },
      { "@type": "AdministrativeArea", name: "Marrakech-Safi" },
    ],
  }),
  faqNode(faqs, PATH),
);

export default function WebDesignMarrakechPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph }} />
      <Navbar />
      <main id="main" className="relative min-h-screen bg-ink text-white">
        {/* Hero */}
        <section className="pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <nav className="text-sm text-white/60 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/web-design-morocco" className="hover:text-white transition-colors">Web Design Morocco</Link>
            <span className="mx-2">/</span>
            <span className="text-white/70">Web Design Marrakech</span>
          </nav>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] items-center">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary-soft text-sm font-medium mb-5">
              Web Design Agency · Marrakech
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
              Web design in <span className="text-primary-soft">Marrakech</span> for small businesses
            </h1>
            <p className="text-white/60 text-xl leading-relaxed mb-4 max-w-2xl">
              Digital Studio LF is a web design studio in Marrakech. We build custom websites for
              small businesses (riads, restaurants, spas, tour operators, clinics and shops) in English,
              French and Arabic, from {usdOf("landing")} at a fixed price agreed before we start.
            </p>
            <p className="text-white/55 text-base leading-relaxed mb-8 max-w-2xl italic">
              Prefer French?{" "}
              <Link href="/fr/agence-web-marrakech" hrefLang="fr" className="text-primary-soft not-italic underline underline-offset-2 hover:text-white">
                Read this page in French<LangBadge />
              </Link>
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#contact" className="lg:hidden inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-full shadow-lg hover:shadow-primary/30 transition duration-300">
                Get a free quote in 24h
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/15 text-white/70 font-semibold hover:border-white/30 hover:text-white transition duration-300"
              >
                Message us on WhatsApp
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[560px]">
            <HeroQuoteForm formId="city-marrakech" />
          </div>
          </div>
        </section>

        {/* Small business packages */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Small business website packages</h2>
          <p className="text-white/50 text-lg mb-12 max-w-3xl leading-relaxed">
            Affordable does not mean a template everyone else in Marrakech is using. It means a custom
            site at a price a small business can sign off, with the number fixed in writing. Most
            businesses start with a landing page and grow from there.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((p) => (
              <div key={p.name} className="glass rounded-2xl p-7 border border-white/10 flex flex-col">
                <h3 className="text-xl font-bold mb-1">{p.name}</h3>
                <p className="text-3xl font-black text-primary-soft">{p.price}</p>
                <p className="text-white/55 text-sm mb-4">{p.mad} · {p.time}</p>
                <p className="text-white/55 text-sm leading-relaxed mb-6">{p.desc}</p>
                <Link href={p.href} className="mt-auto text-sm text-primary-soft hover:underline">
                  What&apos;s included →
                </Link>
              </div>
            ))}
          </div>
          <p className="text-white/50 text-sm mt-8">
            Full price breakdown, with what changes the price:{" "}
            <Link href="/blog/website-cost-morocco" className="text-primary-soft underline underline-offset-2 hover:text-white">
              website cost in Morocco
            </Link>
            .
          </p>
        </section>

        {/* Sectors */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Websites for Marrakech businesses</h2>
          <p className="text-white/50 text-lg mb-12 max-w-3xl leading-relaxed">
            Marrakech customers are a mix of locals, Moroccans from other cities and visitors from
            abroad. Each sector needs something different from its website.
          </p>
          <CityIndustries locale="en" />
          <p className="text-white/60 text-sm mt-8">
            Shops and artisans selling Moroccan products in Morocco and abroad:{" "}
            <Link href="/services/online-stores" className="text-primary-soft underline underline-offset-2 hover:text-white">online stores</Link>.
          </p>
        </section>

        {/* Portfolio */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Recent work</h2>
          <p className="text-white/60 mb-10 max-w-3xl">Concept projects: built by the studio to show what we do, not for a client.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/portfolio/dar-atlas-immobilier" className="glass rounded-2xl p-7 border border-white/10 hover:border-primary/30 transition duration-300">
              <p className="text-white/60 text-xs uppercase tracking-wider mb-2">Concept · Real estate</p>
              <h3 className="text-xl font-bold mb-2">Dar Atlas Immobilier</h3>
              <p className="text-white/55 text-sm leading-relaxed">
                A real estate website built to present properties clearly and make it simple for buyers
                and renters to find a match and contact the agency.
              </p>
            </Link>
            <Link href="/portfolio/dar-zahra-modern-moroccan-restaurant" className="glass rounded-2xl p-7 border border-white/10 hover:border-primary/30 transition duration-300">
              <p className="text-white/60 text-xs uppercase tracking-wider mb-2">Concept · Restaurant</p>
              <h3 className="text-xl font-bold mb-2">Dar Zahra — Moroccan restaurant</h3>
              <p className="text-white/55 text-sm leading-relaxed">
                A restaurant website that tells the kitchen&apos;s story, presents the menu and leads
                guests to a table reservation.
              </p>
            </Link>
          </div>
          <p className="text-white/50 text-sm mt-8">
            <Link href="/portfolio" className="text-primary-soft underline underline-offset-2 hover:text-white">See the full web design portfolio →</Link>
          </p>
        </section>

        <CityMeetings locale="en" />

        {/* Process */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/5">
          <h2 className="text-3xl sm:text-4xl font-black mb-8">How we work</h2>
          <ol className="space-y-4">
            {[
              { t: "Free call or WhatsApp chat", d: "You tell us what the site has to achieve. We reply with a fixed quote within 24 hours." },
              { t: "Structure and content", d: "We plan the pages, the languages and the keywords your Marrakech customers actually search for." },
              { t: "Design and build", d: "Custom design, built mobile-first, with review rounds on a private preview link." },
              { t: "Launch and handover", d: "We launch, submit the sitemap to Google, help with your Google Business Profile and hand over every login." },
            ].map((step, i) => (
              <li key={step.t} className="glass rounded-xl p-6 border border-white/10 flex gap-4">
                <span className="text-primary-soft font-black text-xl">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-bold mb-1">{step.t}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{step.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/5">
          <h2 className="text-3xl sm:text-4xl font-black mb-12 text-center">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map(({ question, answer }) => (
              <div key={question} className="glass rounded-xl p-6 border border-white/10">
                <h3 className="text-white font-bold mb-2">{question}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA + related */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/5 text-center">
          <h2 className="text-3xl font-black mb-4">Get a fixed quote for your Marrakech website</h2>
          <p className="text-white/55 mb-8">Tell us what you need. You get a clear price and timeline within 24 hours.</p>
          <Link href="#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-full shadow-lg hover:shadow-primary/30 transition duration-300">
            Request a free quote
          </Link>
          <div className="flex flex-wrap gap-3 justify-center mt-12">
            <Link href="/web-design-morocco" className="px-4 py-2 rounded-full border border-white/10 text-white/60 text-sm hover:border-primary/30 hover:text-primary-soft transition-colors">Web design in Morocco</Link>
            <Link href="/multilingual-website-design" className="px-4 py-2 rounded-full border border-white/10 text-white/60 text-sm hover:border-primary/30 hover:text-primary-soft transition-colors">Multilingual websites</Link>
            <Link href="/website-redesign" className="px-4 py-2 rounded-full border border-white/10 text-white/60 text-sm hover:border-primary/30 hover:text-primary-soft transition-colors">Website redesign</Link>
            <Link href="/services/hotel-riad-websites" className="px-4 py-2 rounded-full border border-white/10 text-white/60 text-sm hover:border-primary/30 hover:text-primary-soft transition-colors">Riad websites</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
