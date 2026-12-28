import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, Mail, Phone, FileText } from "lucide-react";
import ProjectQuoteForm from "@/components/ProjectQuoteForm";
import ContactStickyBar from "@/components/ContactStickyBar";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ProofCards, TestimonialSlot } from "@/components/ProofCards";
import { getPortfolioList } from "@/lib/crm-content";
import { WHATSAPP_NUMBER as DEFAULT_WHATSAPP_NUMBER, BUSINESS_PHONE, pageGraphJson } from "@/lib/schema";
import { TIMELINE } from "@/config/pricing";
import { RESPONSE_TIME } from "@/config/site";
import { toneStyle } from "@/config/tones";
import { hreflangFor } from "@/config/hreflang-pairs";

const SITE_URL = "https://digitalstudiolf.online";
const EMAILS = [
  { label: "General inquiries", address: "hello@digitalstudiolf.online" },
  { label: "Contact", address: "contact@digitalstudiolf.online" },
  { label: "Help", address: "help@digitalstudiolf.online" },
  { label: "Team", address: "team@digitalstudiolf.online" },
  { label: "Support", address: "support@digitalstudiolf.online" },
];
const PRIMARY_EMAIL = EMAILS[0].address;
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;
const WHATSAPP_URL = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Digital%20Studio%20LF%2C%20I%27d%20like%20to%20discuss%20a%20project`
  : "";

const PHONE_DISPLAY = "+212 660 762 172";
const QUOTE_HREF = "/contact#project-form";

export const metadata: Metadata = {
  // 58 chars — leads with "Contact Digital Studio LF", then the offer. Uses a
  // pipe, not an em-dash: some SEO crawlers split titles on " — " and only
  // measure the first segment.
  title: { absolute: "Contact Digital Studio LF | Free Website & CRM Consultation" },
  // 140 chars.
  description:
    "Contact Digital Studio LF for websites, landing pages, CRM systems, dashboards and custom business solutions. Free 30-minute consultation.",
  alternates: { canonical: "/contact", languages: hreflangFor("/contact") },
  openGraph: {
    locale: "en_US",
    siteName: "Digital Studio LF",
    type: "website",
    title: "Contact Digital Studio LF | Free Website & CRM Consultation",
    description:
      "Free 30-minute consultation. Morocco-based, serving clients worldwide. WhatsApp, phone, email or a project quote form.",
    url: `${SITE_URL}/contact`,
    images: [{ url: `${SITE_URL}/images/og-digital-studio-lf.jpg`, width: 1200, height: 630, alt: "Contact Digital Studio LF" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_URL}/images/og-digital-studio-lf.jpg`],
  },
};

const breadcrumbSchema = {
  "@type": "BreadcrumbList",
  "@id": `${SITE_URL}/contact#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
  ],
};

// The business identity is rendered once sitewide (root layout, #business node).
// This page only declares itself as the ContactPage ABOUT that entity — a second
// standalone Organization here would conflict with the canonical NAP data.
const contactPageSchema = {
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact#webpage`,
  name: "Contact Digital Studio LF",
  description:
    "Contact Digital Studio LF in Marrakech for a custom website, dashboard, or CRM — free consultation and a proposal within 24 hours.",
  url: `${SITE_URL}/contact`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#business` },
  breadcrumb: { "@id": `${SITE_URL}/contact#breadcrumb` },
  mainEntity: { "@id": `${SITE_URL}/#business` },
  inLanguage: "en",
};

// Proof above the form now comes from the CRM, so the page refreshes on the
// same 5-minute cycle as /portfolio.
export const revalidate = 300;

export default async function ContactPage() {
  const { items } = await getPortfolioList("limit=12");
  const proof = items.slice(0, 3);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageGraphJson(contactPageSchema, breadcrumbSchema) }} />
      <Navbar />
      <main id="main" className="relative min-h-screen bg-ink text-white">
        {/* Hero — conversion-first: WhatsApp is the primary action, then call,
            email and the project-quote form. All four sit above the fold on
            mobile (48px+ targets). Clicks are tracked by src/lib/tracker.ts. */}
        <section className="pt-36 sm:pt-44 pb-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
          <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[min(600px,100vw)] h-[300px] bg-primary/10 rounded-full blur-[130px]" aria-hidden="true" />
          <nav aria-label="Breadcrumb" className="relative text-sm text-white/60 mb-6 sm:mb-10">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white/70">Contact</span>
          </nav>
          <div className="relative text-center max-w-3xl mx-auto">
            <p className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary-soft text-sm font-medium mb-6">
              Contact Digital Studio LF
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-5 sm:mb-6">
              Let&apos;s Build Something That <span className="gradient-text">Grows Your Business.</span>
            </h1>
            <p className="text-white/65 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
              Need a professional website, landing page, CRM, dashboard, booking system or custom
              business application? Tell us what you&apos;re building. We&apos;ll help you find the
              right solution.
            </p>

            <div
              id="contact-hero-actions"
              data-section="contact_hero"
              className="grid grid-cols-2 gap-3 max-w-2xl mx-auto mb-8 sm:flex sm:flex-wrap sm:justify-center"
            >
              {WHATSAPP_URL && (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="btn btn-whatsapp btn-lg col-span-2 sm:w-full"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                </a>
              )}
              {BUSINESS_PHONE && (
                <a href={`tel:${BUSINESS_PHONE}`} className="btn btn-secondary">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
                </a>
              )}
              <a href={`mailto:${PRIMARY_EMAIL}`} className="btn btn-secondary">
                <Mail className="h-4 w-4" aria-hidden="true" /> Send an Email
              </a>
              <a href={QUOTE_HREF} className="btn btn-secondary col-span-2">
                <FileText className="h-4 w-4" aria-hidden="true" /> Request a Project Quote
              </a>
            </div>

            {/* Trust strip — service commitments only, no invented numbers. */}
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/65">
              {[
                "Free 30-minute consultation",
                `${RESPONSE_TIME.working}`,
                "Fixed-price project proposals",
                "English, French and Arabic",
                "Morocco-based, serving worldwide",
              ].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Direct contact cards — one channel each, one link each. */}
        <section data-section="contact_cards" aria-labelledby="direct-contact" className="pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <h2 id="direct-contact" className="sr-only">Contact us directly</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              WHATSAPP_URL && {
                tone: 5,
                icon: <WhatsAppIcon className="h-6 w-6" />,
                title: "Talk to Us on WhatsApp",
                desc: "Get a quick answer about your website, CRM or business system project.",
                value: PHONE_DISPLAY,
                href: WHATSAPP_URL,
                cta: "Start WhatsApp Conversation",
                external: true,
              },
              BUSINESS_PHONE && {
                tone: 0,
                icon: <Phone className="h-6 w-6" aria-hidden="true" />,
                title: "Call Digital Studio LF",
                desc: "Speak directly with the studio about your project requirements.",
                value: PHONE_DISPLAY,
                href: `tel:${BUSINESS_PHONE}`,
                cta: "Call Now",
                external: false,
              },
              {
                tone: 1,
                icon: <Mail className="h-6 w-6" aria-hidden="true" />,
                title: "Send Us an Email",
                desc: "Have a detailed project brief? Send it directly to our team.",
                value: PRIMARY_EMAIL,
                href: `mailto:${PRIMARY_EMAIL}`,
                cta: "Send Project Email",
                external: false,
              },
            ]
              .filter((c): c is Exclude<typeof c, "" | null | false> => Boolean(c))
              .map((c, i, all) => (
                <div
                  key={c.title}
                  className={`tone-card tone-hover flex flex-col p-7 ${all.length === 3 && i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}`}
                  style={toneStyle(c.tone)}
                >
                  <span className="tone-icon w-12 h-12 rounded-xl mb-5" aria-hidden="true">{c.icon}</span>
                  <h3 className="text-lg font-bold mb-1.5">{c.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-3">{c.desc}</p>
                  <p className="tone-label text-[15px] font-semibold mb-6 break-all">{c.value}</p>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})}
                    className={`btn mt-auto ${i === 0 && c.tone === 5 ? "btn-whatsapp" : "btn-secondary"}`}
                  >
                    {c.cta} <span className="btn-arrow" aria-hidden="true">→</span>
                  </a>
                </div>
              ))}
          </div>
        </section>

        {/* Proof above the form — real portfolio projects (labelled as concept
            work where they are), and a testimonial slot that renders nothing
            until a real one is added in src/config/testimonials.ts. */}
        {proof.length > 0 && (
          <section data-section="contact_proof" className="pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold">Recent work</h2>
              <Link href="/portfolio" className="text-primary-soft text-sm font-semibold hover:underline">
                See the full portfolio →
              </Link>
            </div>
            <ProofCards items={proof} />
            <TestimonialSlot className="mt-6" />
          </section>
        )}

        {/* Form + office panel. id="project-form" is the target of every
            "Request a Project Quote" CTA and hides the mobile sticky bar. */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
            {/* Form (feeds the CRM through /api/contact) */}
            <div id="project-form" data-section="contact_form" className="glass rounded-2xl p-6 sm:p-10 border border-white/10 scroll-mt-28">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">Request your free project quote</h2>
              <p className="text-white/60 text-sm mb-8">
                Tell us what you need. You&apos;ll get a reply with next steps and, after a short call,
                a fixed-price proposal. {RESPONSE_TIME.working} — {RESPONSE_TIME.ceiling}.
              </p>
              <ProjectQuoteForm />
            </div>

            {/* Office / company panel */}
            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="glass rounded-2xl p-7 border border-white/10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55 mb-5">
                  Headquarters
                </p>
                <dl className="space-y-4">
                  {[
                    // Address display must match the schema's addressLocality and the
                    // future GBP listing byte-for-byte — it read "Marrakech, Marrakech-Safi",
                    // mixing both spellings of one city in a single address line.
                    { label: "Office", value: "Marrakech, Marrakech-Safi, Morocco" },
                    { label: "Hours", value: "Monday – Friday · 09:00 – 18:00 (GMT)" },
                    { label: "Languages", value: "English · Français · العربية" },
                    // href makes the number tappable — the only place the phone
                    // appears, and it was plain text, so mobile visitors had to
                    // copy it by hand.
                    ...(BUSINESS_PHONE
                      ? [{ label: "Phone / WhatsApp", value: BUSINESS_PHONE, href: `tel:${BUSINESS_PHONE}` }]
                      : []),
                  ].map(({ label, value, href }: { label: string; value: string; href?: string }) => (
                    <div key={label}>
                      <dt className="text-[11px] uppercase tracking-wider text-white/55 font-medium mb-0.5">{label}</dt>
                      <dd className="text-[15px] text-white/85 font-medium">
                        {href ? (
                          <a href={href} className="hover:text-primary-soft transition-colors">
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=31.6295,-7.9811"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-primary-soft text-sm font-semibold hover:underline"
                >
                  View on Google Maps <span aria-hidden="true">→</span>
                </a>
              </div>

              <div className="glass rounded-2xl p-7 border border-white/10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55 mb-5">
                  Direct lines
                </p>
                <ul className="space-y-3">
                  {EMAILS.map((e) => (
                    <li key={e.address} className="flex items-baseline justify-between gap-3">
                      <span className="text-white/55 text-xs whitespace-nowrap">{e.label}</span>
                      <a href={`mailto:${e.address}`} className="text-white/75 text-sm font-medium hover:text-primary-soft transition-colors truncate">
                        {e.address}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass rounded-2xl p-7 border border-primary/20 bg-primary/[0.04]">
                <p className="text-white/85 text-sm leading-relaxed">
                  <span className="text-primary-soft font-bold">No middlemen.</span> Your message goes
                  straight to the founder building your project — not a call center or ticket queue.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* What happens after you reach out */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">What Happens After You Get in Touch</h2>
          <p className="text-white/50 text-lg mb-12 max-w-3xl leading-relaxed">
            Contacting a web design agency shouldn&apos;t feel like shouting into a void. When you
            message Digital Studio LF — by WhatsApp, email, or the form above — you talk directly to
            the people who will actually build your project. No call centres, no account managers,
            no being passed between departments. Here&apos;s exactly what to expect.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "We reply fast",
                desc: "During working hours (Mo–Fr, 9:00–18:00 GMT) we reply within 2 hours. Messages sent outside those hours are answered the next working day — always within 24 hours.",
              },
              {
                step: "02",
                title: "Free 30-minute consultation",
                desc: "We book a short call — in English, French, or Arabic — to understand your business, goals, and what you actually need. No sales pitch, no pressure.",
              },
              {
                step: "03",
                title: "Clear proposal & fixed quote",
                desc: "Within 24 hours of the call you receive a written proposal with a fixed price, a fixed timeline, and a clear scope. Quotes available in USD or MAD.",
              },
              {
                step: "04",
                title: "We start building",
                desc: `Once you approve, we begin. Most projects ship in ${TIMELINE.range}, with direct WhatsApp and email access the whole way through.`,
              },
            ].map((s) => (
              <div key={s.step} className="glass rounded-xl p-6 border border-white/10">
                <span className="text-primary-soft text-2xl font-extrabold">{s.step}</span>
                <h3 className="text-white font-bold mt-3 mb-2">{s.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What to include + who we help */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-5">What to Include in Your Message</h2>
              <p className="text-white/55 leading-relaxed mb-5">
                The more we know up front, the faster and more accurate your quote. You don&apos;t need
                a full brief — just a few lines covering these points helps us give you a realistic
                price and timeline on the first reply:
              </p>
              <ul className="space-y-3 text-white/60 text-[15px] leading-relaxed">
                {[
                  "What you need — a landing page, business website, admin dashboard, custom CRM, or something else.",
                  "A little about your business and who your customers are.",
                  "Any websites you like the look of, or an existing site you want to replace or improve.",
                  "Which languages the site needs — English, French, Arabic, or a mix.",
                  "Your rough budget and ideal launch date, if you have one.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-primary-soft flex-shrink-0 mt-0.5" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-white/55 text-sm leading-relaxed mt-5">
                Don&apos;t have all the answers yet? That&apos;s fine — reach out anyway and we&apos;ll
                figure it out together on the consultation call.
              </p>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-5">Who We Work With</h2>
              <p className="text-white/55 leading-relaxed mb-5">
                We&apos;re a Marrakech-based web design and development studio serving clients both
                locally in Morocco and internationally across Europe and North America. Whether
                you&apos;re a local business making your first move online or a startup scaling fast,
                we&apos;ve likely built something similar:
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Riads, hotels & guesthouses",
                  "Restaurants & cafés",
                  "Travel agencies & tour operators",
                  "Startups & SaaS founders",
                  "Real estate agencies",
                  "Agencies & freelancers",
                  "E-commerce & retail",
                  "Professional services",
                ].map((who) => (
                  <div key={who} className="glass rounded-lg px-4 py-3 border border-white/10 text-white/65 text-sm">
                    {who}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bilingual note */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
          <div className="glass rounded-2xl p-8 border border-white/10 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">Prefer French or Arabic? Aucun problème.</h2>
            <p className="text-white/55 leading-relaxed mb-3">
              We work fluently in English, French, and Arabic — including Moroccan Darija — so
              you can brief your project, ask questions, and review everything in the language
              you&apos;re most comfortable with. Nothing gets lost in translation between you and the
              person building your site.
            </p>
            <p className="text-white/55 leading-relaxed text-[15px]">
              <span className="text-white/70 font-medium">En français :</span> écrivez-nous
              directement en français par WhatsApp, e-mail ou le formulaire ci-dessus. Nous répondons
              sous 24 heures et proposons une consultation gratuite de 30 minutes,
              sans engagement.
            </p>
          </div>
        </section>

        {/* Contact-specific FAQ — visible content only, no FAQPage schema (that
            lives on /faq) to avoid competing for the same rich result. */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/5">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-10">Contacting Us — Common Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: "How quickly will you reply?",
                a: "During working hours (Monday to Friday, 9:00–18:00 Morocco time) we reply within 2 hours. Messages sent in the evening or at weekends are answered the next working day — always within 24 hours. WhatsApp is the fastest way to reach us.",
              },
              {
                q: "Is the consultation really free?",
                a: "Yes. The first 30-minute consultation is completely free with no obligation. We use it to understand your project and advise you honestly — even if that means telling you a smaller scope is all you need.",
              },
              {
                q: "Do I need to know exactly what I want first?",
                a: "Not at all. Many clients come to us with just a goal — 'more bookings', 'look more professional', 'stop losing leads'. We help you translate that into the right website, dashboard, or CRM on the call.",
              },
              {
                q: "Which is the best way to reach you?",
                a: "WhatsApp gets the fastest response for quick questions. For detailed project briefs, the form above or email works best because you can lay everything out. All three reach the same team.",
              },
            ].map(({ q, a }) => (
              <div key={q} className="glass rounded-xl p-6 border border-white/10">
                <h3 className="text-white font-bold mb-2">{q}</h3>
                <p className="text-white/55 text-[15px] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      {/* Room for the mobile contact bar so it never covers the footer's last row. */}
      <div className="h-20 md:hidden" aria-hidden="true" />
      <ContactStickyBar
        whatsappUrl={WHATSAPP_URL}
        phone={BUSINESS_PHONE}
        email={PRIMARY_EMAIL}
        hideWhileVisible={["contact-hero-actions", "project-form"]}
      />
    </>
  );
}
