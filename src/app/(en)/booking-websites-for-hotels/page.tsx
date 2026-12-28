import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  pageGraphJson,
  webPageNode,
  webPageId,
  breadcrumbId,
  serviceId,
  faqId,
  SITE_URL,
} from "@/lib/schema";
import RelatedArticles from "@/components/RelatedArticles";
import { madFrOf, TIMELINE, usdOf } from "@/config/pricing";

export const metadata: Metadata = {
  title: "Direct Booking Sites for Hotels & Riads",
  description:
    "Custom direct booking websites for hotels, riads & boutique properties. Stop paying OTA commissions — own your reservations. Morocco & worldwide.",
  alternates: { canonical: "/booking-websites-for-hotels" },
  openGraph: {
    locale: "en_US",
    siteName: "Digital Studio LF",
    type: "website",
    images: ["https://digitalstudiolf.online/images/og-home.jpg"],
    title: "Booking Websites for Hotels & Riads | Digital Studio LF",
    description:
      "Custom direct booking websites for hotels and riads. Take reservations on your own site. Own your guest relationships.",
    url: "https://digitalstudiolf.online/booking-websites-for-hotels",
  },
};

// The page node the graph was missing. Without it the Service, breadcrumb
// and FAQ blocks floated free of any URL and had no link back to the site.
const PATH = "/booking-websites-for-hotels";

const webPage = webPageNode({
  path: PATH,
  name: "Booking Websites for Hotels & Riads",
  description:
    "Custom direct booking websites for independent hotels, riads, and boutique properties in Morocco — availability calendar, secure payments, and a reservation dashboard.",
  breadcrumb: true,
  mainEntity: serviceId(PATH),
});

const serviceSchema = {
  "@type": "Service",
  "@id": serviceId(PATH),
  url: `${SITE_URL}${PATH}`,
  mainEntityOfPage: { "@id": webPageId(PATH) },
  name: "Booking Website for Hotels & Riads",
  // Reference the one business entity by @id instead of restating it — the
  // inline copy here also spelled the city "Marrakech" where the sitewide
  // #business node says "Marrakech", splitting the NAP across two entities.
  provider: { "@id": "https://digitalstudiolf.online/#business" },
  description:
    "Custom direct booking websites for independent hotels, riads, and boutique properties. Includes availability calendar, secure payment integration, multi-language support, and reservation management dashboard.",
  areaServed: [{ "@type": "Country", name: "Morocco" }, "Worldwide"],
  serviceType: "Web Development",
  // No `offers`: the booking build is a custom quote, and an Offer with a
  // currency but no price is an incomplete offer to validators.
};

const breadcrumbSchema = {
  "@type": "BreadcrumbList",
  "@id": breadcrumbId(PATH),
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://digitalstudiolf.online" },
    { "@type": "ListItem", position: 2, name: "Booking Websites for Hotels", item: "https://digitalstudiolf.online/booking-websites-for-hotels" },
  ],
};

const faqSchema = {
  "@type": "FAQPage",
  "@id": faqId(PATH),
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does a hotel booking website cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `A custom booking website starts at ${usdOf("landing")} (${madFrOf("landing")}) for a showcase site with a gallery and inquiry form, and ${usdOf("website")} (${madFrOf("website")}) with a direct booking engine and online deposit for a riad or guesthouse. Hotels with several room categories and seasonal pricing start at ${usdOf("dashboard")} (${madFrOf("dashboard")}), and custom multi-property platforms at ${usdOf("crm")} (${madFrOf("crm")}). Prices are fixed in writing before we start.`,
      },
    },
    {
      "@type": "Question",
      name: "Can I take direct bookings without Booking.com or Airbnb?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. A direct booking website lets guests reserve and pay without going through any OTA. Direct reservations carry no OTA commission. The site integrates a secure payment gateway (Stripe, PayPal, or local options) and sends automated confirmation emails.",
      },
    },
    {
      "@type": "Question",
      name: "Do you build booking websites for riads in Marrakech?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we specialize in booking websites for riads and boutique hotels in Marrakech and across Morocco. We understand the local market: multi-language support (French, English, Arabic), seasonal pricing, and integration with local payment methods.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to build a hotel booking website?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The timeline depends on the number of rooms, languages and the payment setup, and is fixed in your written proposal before any work starts. We start with a brief, design the look, code the booking system, connect payment, and test thoroughly before going live.",
      },
    },
  ],
};

const features = [
  {
    title: "Availability Calendar",
    desc: "Real-time calendar synced to your reservations. Guests see open dates instantly — no back-and-forth emails.",
    icon: "📅",
  },
  {
    title: "Secure Online Payment",
    desc: "Stripe, PayPal, or local gateways. Guests pay at booking with a secure, branded checkout flow.",
    icon: "💳",
  },
  {
    title: "Reservation Dashboard",
    desc: "Manage all bookings from a clean admin panel. See arrivals, departures, occupancy, and guest details.",
    icon: "📊",
  },
  {
    title: "Multi-language Support",
    desc: "Reach French, English, Arabic, and Spanish-speaking guests with a fully translated booking experience.",
    icon: "🌍",
  },
  {
    title: "Automated Emails",
    desc: "Confirmation, reminder, and thank-you emails go out automatically — no manual follow-up needed.",
    icon: "📧",
  },
  {
    title: "Mobile-first Design",
    desc: "Many guests book from a phone. Your site loads fast and books cleanly on any screen.",
    icon: "📱",
  },
];

const faqs = [
  {
    q: "How much does a hotel booking website cost?",
    a: `A custom booking website starts at ${usdOf("landing")} (${madFrOf("landing")}) for a showcase site with a gallery and inquiry form, and ${usdOf("website")} (${madFrOf("website")}) with a direct booking engine and online deposit for a riad or guesthouse. Hotels with several room categories and seasonal pricing start at ${usdOf("dashboard")} (${madFrOf("dashboard")}), and custom multi-property platforms at ${usdOf("crm")} (${madFrOf("crm")}). Prices are fixed in writing before we start.`,
  },
  {
    q: "Can I take direct bookings without Booking.com or Airbnb?",
    a: "Yes. A direct booking website lets guests reserve and pay without going through any OTA. Direct reservations carry no OTA commission. The site integrates a secure payment gateway (Stripe, PayPal, or local options) and sends automated confirmation emails.",
  },
  {
    q: "Do you build booking websites for riads in Marrakech?",
    a: "Yes — we specialize in booking websites for riads and boutique hotels in Marrakech and across Morocco. We understand the local market: multi-language support (French, English, Arabic), seasonal pricing, and integration with local payment methods.",
  },
  {
    q: "How long does it take to build a hotel booking website?",
    a: "The timeline depends on the number of rooms, languages and the payment setup, and is fixed in your written proposal before any work starts. We start with a brief, design the look, code the booking system, connect payment, and test thoroughly before going live.",
  },
];

export default function BookingWebsitesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageGraphJson(webPage, serviceSchema, breadcrumbSchema, faqSchema) }}
      />
      <Navbar />
      <main id="main" className="relative min-h-screen bg-ink text-white">
        {/* Hero */}
        <section className="pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <nav className="text-sm text-white/60 mb-8 flex justify-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">Booking Websites for Hotels</span>
          </nav>
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary-soft text-sm font-medium mb-5">
            Hospitality Web Design
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Booking Websites for{" "}
            <span className="gradient-text">Hotels & Riads</span>
          </h1>
          <p className="text-white/55 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Give guests who already know you a way to book with you directly. A custom direct booking website puts you in control of your reservations and your guest relationships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white font-semibold text-base transition duration-300"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-surface-dark hover:bg-surface-raised text-white/90 font-semibold text-base transition duration-300"
            >
              Read the Blog →
            </Link>
          </div>
        </section>

        {/* OTA commission problem */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="glass rounded-2xl p-8 sm:p-10 border border-white/10">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">Why Direct Bookings Matter</h2>
            <p className="text-white/60 leading-relaxed mb-4">
              Every booking that comes through a third-party platform carries that platform&apos;s commission. Check your own statements to see what it costs you each month — a direct booking website lets the guests who already found you book without it.
            </p>
            <p className="text-white/60 leading-relaxed mb-4">
              OTAs also own the guest relationship. They control the review system, the messaging, and the data. When a guest books through an OTA, you receive a booking — not a loyal customer. You don&apos;t have their email, you can&apos;t market to them again, and they&apos;ll book through the OTA next time too.
            </p>
            <p className="text-white/60 leading-relaxed">
              A direct booking website changes all of this. Guests find you, visit your site, and book directly. You keep the revenue, you own the relationship, and you build a guest list you can market to for free.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-4">
            Everything Your Property Needs
          </h2>
          <p className="text-white/50 text-center max-w-xl mx-auto mb-12">
            A complete booking system built for independent properties — from single-room riads to boutique hotels.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="glass rounded-xl p-6 border border-white/10 hover:border-primary/20 transition duration-300">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why choose us */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="glass rounded-2xl p-8 sm:p-10 border border-white/10">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-6">Why Riads & Hotels Choose Us</h2>
            <div className="space-y-4">
              {[
                { title: "Morocco market expertise", desc: "We are based in Marrakech and work in English, French and Arabic. We plan for the French-speaking guest market, local payment gateways such as CMI, and guests who book from their phone." },
                { title: "Owned and customizable", desc: "Unlike template platforms that lock you into monthly fees and limited design, you own the code. No recurring platform fee — just hosting costs." },
                { title: "Fast delivery", desc: `Most of our projects are delivered in ${TIMELINE.range}, and your booking site's exact timeline is agreed in writing before we start. You don't wait months to start capturing direct reservations.` },
                { title: "Ongoing support", desc: "We stay available after launch for updates, seasonal content changes, and technical fixes. You're not on your own." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex-shrink-0 mt-1 flex items-center justify-center">
                    <span className="text-primary-soft text-xs">✓</span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="glass rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-bold mb-3">{item.q}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related — latest articles pulled live from the CRM + service links */}
        <RelatedArticles
          services={[
            { href: "/services/business-websites", label: "Business Websites" },
            { href: "/web-design-morocco", label: "Web Design Agency in Morocco" },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
