import Link from "next/link";
import {
  ArrowRight, BadgeCheck, MessagesSquare, Gauge, KeyRound, Target, Eye, MapPin, Languages, Clock, CalendarDays,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import Process from "@/components/home/Process";
import { aboutPages } from "@/config/about-menu";
import { CORE_SERVICES } from "@/config/navigation";
import { SERVICE_ICONS } from "@/config/service-icons-map";
import { TIMELINE, FREE_SUPPORT_DAYS } from "@/config/pricing";
import { toneStyle } from "@/config/tones";
import { whatsappHref } from "@/config/site";

// /about — the studio, told like an agency: positioning, facts, mission,
// capabilities, principles, process and the six deep-dive pages.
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

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutHubSchema) }} />
      <Navbar />

      <main id="main" className="text-white">
        {/* Hero */}
        <section className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="hero-blob hero-blob-a" />
            <div className="hero-blob hero-blob-b" />
            <div className="absolute inset-0 bg-grid-60 opacity-50" />
          </div>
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
              fixed price, a clear timeline and senior people on every project.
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

        {/* Deep-dive pages */}
        <section className="section-padding bg-white/[0.015]">
          <div className="container-site">
            <div className="mb-12 max-w-2xl">
              <p className="tag tag-primary mb-4">Explore the studio</p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">Get to know us better</h2>
              <p className="mt-4 text-lg text-white/75">How we work, what we build, and why clients choose us. Each one is a short read.</p>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {aboutPages.map((p, i) => (
                <li key={p.slug} className="flex">
                  <Link href={`/about/${p.slug}`} className="tone-card tone-hover relative flex w-full flex-col p-6 overflow-hidden" style={toneStyle(i)}>
                    <span className="tone-icon h-11 w-11 rounded-xl mb-4 text-xl" aria-hidden="true">{p.emoji}</span>
                    <span className="font-display font-bold text-lg text-white">{p.label}</span>
                    <span className="mt-2 flex-1 text-white/75 leading-relaxed text-[15px]">{p.intro}</span>
                    <span className="tone-label mt-4 text-sm font-semibold">Read more →</span>
                    <span aria-hidden="true" className="tone-bar" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <div className="container-site">
            <div className="relative overflow-hidden rounded-[28px] p-8 sm:p-12 text-center" style={{ background: "var(--gradient-cta)" }}>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-60 opacity-30" />
              <div className="relative">
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">Let&apos;s build something that works</h2>
                <p className="mt-4 text-lg text-white max-w-xl mx-auto">
                  Free 30-minute consultation and a fixed-price quote within 24 hours.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                  <Button href="/#contact" variant="secondary" size="lg" arrow>Get a quote</Button>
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
