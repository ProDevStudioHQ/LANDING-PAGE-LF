import Link from "next/link";
import {
  ArrowRight, BadgeCheck, MessagesSquare, Gauge, KeyRound, Target, Eye, MapPin, Languages, Clock, CalendarDays,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import Process from "@/components/home/Process";
import { CORE_SERVICES } from "@/config/navigation";
import { SERVICE_ICONS } from "@/config/service-icons-map";
import { TIMELINE, FREE_SUPPORT_DAYS } from "@/config/pricing";
import { toneStyle } from "@/config/tones";
import { whatsappHref } from "@/config/site";

// /about — the studio, told like an agency: positioning, facts, mission,
// capabilities, principles, process, what the client receives, where we work
// and the tools. The six short /about/* pages were joined here (merged-pages.ts).
// Facts only (founding year, location, languages, response time, delivery
// window, support): no invented client counts, revenue or awards.

const SITE = "https://digitalstudiolf.online";

const aboutHubSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE}/about#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "About", item: `${SITE}/about` },
      ],
    },
    {
      "@type": "AboutPage",
      "@id": `${SITE}/about#webpage`,
      url: `${SITE}/about`,
      name: "About Digital Studio LF",
      description:
        "Digital Studio LF is a web design and development agency in Marrakech, Morocco, building websites, online stores, booking systems and CRMs for businesses worldwide.",
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#business` },
      breadcrumb: { "@id": `${SITE}/about#breadcrumb` },
      mainEntity: { "@id": `${SITE}/#business` },
      inLanguage: "en",
    },
  ],
};

const FACTS = [
  { icon: CalendarDays, value: "2025", label: "Studio founded" },
  { icon: MapPin, value: "Marrakech", label: "Morocco · working worldwide" },
  { icon: Clock, value: TIMELINE.range, label: "Typical delivery" },
  { icon: Languages, value: "EN · FR · AR", label: "Languages we work in" },
];

const PRINCIPLES = [
  {
    icon: BadgeCheck,
    title: "Fixed price, in writing",
    text: "Scope, timeline and price are agreed before any work starts. No hourly billing and no surprise invoices.",
  },
  {
    icon: MessagesSquare,
    title: "Direct access to the builder",
    text: "You talk to the people designing and coding your project, on WhatsApp or email. No account managers in between.",
  },
  {
    icon: Gauge,
    title: "Performance by default",
    text: "Fast, accessible, search-ready sites built with Next.js, with Core Web Vitals and SEO handled from the first commit.",
  },
  {
    icon: KeyRound,
    title: "You own everything",
    text: `Code, content, domain and data are yours. We hand over cleanly, with ${FREE_SUPPORT_DAYS} days of free support after launch.`,
  },
];

const RECEIVE = [
  { title: "Before we start", text: "A written proposal with the price, the timeline and the list of what is included. Payment is usually 50% on approval and 50% at delivery." },
  { title: "During the work", text: "A private preview link, so you see the site progress and can comment before anything is final." },
  { title: "At launch", text: "Your domain, hosting and code in your name, with every login handed over to you." },
  { title: "After launch", text: `${FREE_SUPPORT_DAYS} days of free support for fixes and small adjustments. After that, changes are quoted when you ask for them, with no subscription.` },
];

type Fact = { title: string; text: string; link?: { href: string; label: string } };

const WHERE: Fact[] = [
  { title: "In Marrakech", text: "We can meet at your riad, restaurant, shop or office for the first meeting and the main approvals.", link: { href: "/web-design-marrakech", label: "Web design in Marrakech" } },
  { title: "Elsewhere in Morocco", text: "The same steps happen by video call and WhatsApp, from the first conversation to the launch.", link: { href: "/web-design-morocco", label: "Web design in Morocco" } },
  { title: "Abroad", text: "We quote in MAD, EUR or USD and share a private preview link, so you can follow the work from your own time zone." },
  { title: "In your language", text: "We work in English, French and Arabic, including Moroccan Darija. Each language of a site gets its own pages, and Arabic pages read from right to left.", link: { href: "/multilingual-website-design", label: "Multilingual website design" } },
];

const TOOLS: Fact[] = [
  { title: "Fast pages on a phone", text: "Next.js sends finished pages to the visitor and to Google. The text can be read before any script has loaded, which matters on a mobile network." },
  { title: "Data that stays reliable", text: "Bookings, orders and contacts are kept in PostgreSQL, a proven open-source database. You can export your data whenever you want." },
  { title: "Code another developer can take over", text: "We use well-known, documented tools such as React, Node.js and Laravel, and you receive the source code." },
  { title: "Not always custom", text: "Sometimes an existing platform is enough for a small shop. When that is the case, we say so before you pay for custom work.", link: { href: "/contact", label: "Ask us what fits your project" } },
];

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutHubSchema) }} />
      <Navbar locale="en" />

      <main id="main" className="text-white">
        {/* Hero */}
        <section className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
          <div className="container-site">
            <nav aria-label="Breadcrumb" className="text-sm text-white/65 mb-8 flex gap-2">
              <Link href="/" className="hover:text-white">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-white/80">About</span>
            </nav>
            <p className="tag tag-primary mb-6">About Digital Studio LF</p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-7xl leading-[1.04] max-w-4xl">
              We design and build the digital tools that <span className="gradient-text">grow businesses</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed">
              Digital Studio LF is a web design and development agency based in Marrakech. We create websites,
              online stores, booking systems and CRMs for companies in Morocco and around the world, with a
              fixed price, a clear timeline and direct contact with the person who builds your project.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button href="/#contact" size="lg">Start a project</Button>
              <Button href="/portfolio" variant="secondary" size="lg">See our work</Button>
            </div>

            {/* Key facts */}
            <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {FACTS.map((f, i) => (
                <div key={f.label} className="tone-card p-5 flex flex-col-reverse" style={toneStyle(i)}>
                  <dt className="mt-1 text-sm text-white/70">{f.label}</dt>
                  <dd className="flex items-center gap-3">
                    <span className="tone-icon h-10 w-10 rounded-xl shrink-0">
                      <f.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span dir="ltr" className="font-display font-extrabold text-xl sm:text-2xl text-white">{f.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Mission & vision */}
        <section className="section-padding pt-4 md:pt-8">
          <div className="container-site grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Target,
                tone: 0,
                eyebrow: "Our mission",
                title: "Turn every website into a sales tool",
                text: "Most small and mid-sized businesses have a website that looks fine and does nothing. We build sites and systems that bring in enquiries, take bookings and keep clients organized, so the investment pays for itself.",
              },
              {
                icon: Eye,
                tone: 1,
                eyebrow: "Our vision",
                title: "World-class digital work, from Marrakech",
                text: "We want businesses in Morocco to have the same quality of web products as the best international agencies, and international clients to get that quality with the speed and directness of a small senior team.",
              },
            ].map((b, i) => (
              <Reveal key={b.title} index={i} className="flex">
                <div className="tone-card tone-hover relative w-full p-8 overflow-hidden" style={toneStyle(b.tone)}>
                  <span className="tone-icon h-12 w-12 rounded-xl mb-5">
                    <b.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="tone-label text-xs font-bold uppercase tracking-[0.16em]">{b.eyebrow}</p>
                  <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl">{b.title}</h2>
                  <p className="mt-4 text-white/80 leading-relaxed">{b.text}</p>
                  <span aria-hidden="true" className="tone-bar" />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section className="section-padding bg-white/[0.015]">
          <div className="container-site">
            <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="max-w-2xl">
                <p className="tag tag-primary mb-4">What we do</p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                  One studio for your whole digital presence
                </h2>
                <p className="mt-4 text-lg text-white/75">
                  From the first landing page to the internal tools your team uses every day.
                </p>
              </div>
              <Link href="/services" className="inline-flex items-center gap-1.5 font-semibold text-primary-soft hover:text-white shrink-0">
                All services <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CORE_SERVICES.map((s, i) => {
                const Icon = SERVICE_ICONS[s.key];
                return (
                  <Reveal as="li" key={s.key} index={i % 3} className="flex">
                    <Link href={s.href} className="tone-card tone-hover relative flex w-full gap-4 p-6 overflow-hidden" style={toneStyle(i)}>
                      <span className="tone-icon h-12 w-12 rounded-xl shrink-0">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block font-display font-bold text-lg text-white">{s.title.en}</span>
                        <span className="mt-1 block text-white/75 leading-relaxed">{s.desc.en}</span>
                      </span>
                      <span aria-hidden="true" className="tone-bar" />
                    </Link>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Principles */}
        <section className="section-padding">
          <div className="container-site">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <p className="tag tag-primary mb-4">How we are different</p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                Four promises on every project
              </h2>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PRINCIPLES.map((p, i) => (
                <Reveal as="li" key={p.title} index={i} className="flex">
                  <div className="tone-card tone-hover relative w-full p-6 overflow-hidden" style={toneStyle(i + 2)}>
                    <span className="tone-icon h-12 w-12 rounded-xl mb-5">
                      <p.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="font-display font-bold text-lg">{p.title}</h3>
                    <p className="mt-2 text-white/75 leading-relaxed">{p.text}</p>
                    <span aria-hidden="true" className="tone-bar" />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Process (same as homepage) */}
        <Process />

        {/* What you receive (from the former /about/how-we-work) */}
        <section className="section-padding bg-white/[0.015]">
          <div className="container-site">
            <div className="mb-12 max-w-2xl">
              <p className="tag tag-primary mb-4">What to expect</p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">What you receive at each step</h2>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {RECEIVE.map((b, i) => (
                <li key={b.title} className="tone-card relative p-6 overflow-hidden" style={toneStyle(i)}>
                  <h3 className="font-display font-bold text-lg">{b.title}</h3>
                  <p className="mt-2 text-white/75 leading-relaxed">{b.text}</p>
                  <span aria-hidden="true" className="tone-bar" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Where we work + tools (from the former /about/global-clients and /about/our-technologies) */}
        <section className="section-padding">
          <div className="container-site grid lg:grid-cols-2 gap-12">
            {[
              { heading: "Working with us, wherever you are", items: WHERE },
              { heading: "The tools we use, and why", items: TOOLS },
            ].map((col) => (
              <div key={col.heading}>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">{col.heading}</h2>
                <dl className="mt-8 space-y-6">
                  {col.items.map((b) => (
                    <div key={b.title}>
                      <dt className="font-display font-bold text-lg">{b.title}</dt>
                      <dd className="mt-1 text-white/75 leading-relaxed">
                        {b.text}
                        {b.link && (
                          <>
                            {" "}
                            <Link href={b.link.href} className="text-primary-soft underline underline-offset-2 hover:text-white">
                              {b.link.label}
                            </Link>
                          </>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <div className="container-site">
            <div className="rounded-[32px] bg-primary px-6 py-14 sm:p-20 text-center">
              <div className="relative">
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">Let&apos;s build something that works</h2>
                <p className="mt-4 text-lg text-white max-w-xl mx-auto">
                  Free 30-minute consultation and a fixed-price quote within 24 hours.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                  <Button href="/#contact" variant="inverse" size="lg" arrow>Get a quote</Button>
                  <Button href={whatsappHref()} variant="whatsapp" size="lg">Chat on WhatsApp</Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
