import Link from "next/link";
import { Mail, Phone, MapPin, ChevronDown, ArrowUp } from "lucide-react";
import { toneStyle } from "@/config/tones";
import NewsletterForm from "@/components/NewsletterForm";
import LangBadge from "@/components/ui/LangBadge";
import { WhatsAppIcon } from "@/components/ui/icons";
import { serviceGroups, resolveHref } from "@/config/services";
import { CORE_SERVICES } from "@/config/navigation";
import { TIMELINE } from "@/config/pricing";
import { CONTACT_EMAIL, whatsappHref } from "@/config/site";
import { BUSINESS_PHONE, ETSY_SHOP_URL, LEGAL_IDS } from "@/lib/schema";

// Site footer (Server Component; only the newsletter field is client-side).
// Card layout: contact cards, then brand + newsletter and the 4 link groups
// (Services · Company · Local pages · Legal) each in its own card.
// The full service directory stays in the HTML (collapsed) so every service
// page keeps a sitewide internal link — no SEO loss from the simpler layout.

type FooterLink = { label: string; href: string; lang?: "fr" | "en"; external?: boolean };
type FooterLocale = "en" | "fr";

function columns(locale: FooterLocale): { title: string; links: FooterLink[] }[] {
  const fr = locale === "fr";
  // On French pages, links to English-only pages carry an "EN" badge.
  const en = fr ? ("en" as const) : undefined;
  return [
    {
      title: "Services",
      links: [
        ...CORE_SERVICES.map((s) => ({
          label: s.title[locale],
          href: fr ? (s.hrefFr ?? s.href) : s.href,
          lang: fr && !s.hrefFr ? ("en" as const) : undefined,
        })),
        { label: fr ? "Landing pages" : "Landing pages", href: "/services/landing-pages", lang: en },
      ],
    },
    {
      title: fr ? "Studio" : "Company",
      links: [
        { label: fr ? "À propos" : "About", href: "/about", lang: en },
        { label: fr ? "Réalisations" : "Work", href: "/portfolio", lang: en },
        { label: fr ? "Tarifs" : "Pricing", href: fr ? "/fr/prix-creation-site-web-maroc" : "/pricing" },
        { label: "Blog", href: "/blog", lang: en },
        { label: "FAQ", href: "/faq", lang: en },
        { label: "Contact", href: fr ? "/fr/contact" : "/contact" },
        { label: fr ? "Boutique" : "Shop", href: "/shop", lang: en },
        { label: fr ? "Modèles de CRM (Etsy)" : "CRM templates (Etsy)", href: ETSY_SHOP_URL, external: true },
      ],
    },
    {
      // The local money pages, sitewide (seo-fixes-2026-10).
      title: fr ? "Pages locales" : "Local pages",
      links: fr
        ? [
            { label: "Agence web à Marrakech", href: "/fr/agence-web-marrakech" },
            { label: "Création de site web au Maroc", href: "/fr/creation-site-web-maroc" },
            { label: "Prix d'un site web au Maroc", href: "/fr/prix-creation-site-web-maroc" },
            { label: "Site e-commerce au Maroc", href: "/fr/creation-site-ecommerce-maroc" },
            { label: "Site web pour riad", href: "/fr/solutions/site-web-riad-marrakech" },
            { label: "Tous les secteurs", href: "/fr/solutions" },
            { label: "Web Design Morocco", href: "/web-design-morocco", lang: "en" },
          ]
        : [
            { label: "Web Design Morocco", href: "/web-design-morocco" },
            { label: "Web Design Marrakech", href: "/web-design-marrakech" },
            { label: "Website Prices in Morocco", href: "/blog/website-cost-morocco" },
            { label: "Web Agency in Marrakech", href: "/fr/agence-web-marrakech", lang: "fr" },
            { label: "Website Price Guide", href: "/fr/prix-creation-site-web-maroc", lang: "fr" },
            { label: "Riad Websites", href: "/fr/solutions/site-web-riad-marrakech", lang: "fr" },
            { label: "Sector pages", href: "/fr/solutions", lang: "fr" },
          ],
    },
    {
      title: fr ? "Mentions légales" : "Legal",
      links: [
        { label: fr ? "Confidentialité" : "Privacy Policy", href: "/privacy", lang: en },
        { label: fr ? "Conditions" : "Terms of Service", href: "/terms", lang: en },
        { label: fr ? "Cookies" : "Cookie Policy", href: "/cookies", lang: en },
        { label: "GDPR", href: "/gdpr", lang: en },
        { label: fr ? "Plan du site" : "Sitemap", href: "/sitemap", lang: en },
      ],
    },
  ];
}

const linkCls = "text-white/70 hover:text-white transition-colors";
/** One look for every footer block: each group sits in its own card. */
const cardCls = "rounded-2xl border border-white/10 bg-white/[0.03] p-6";

function FooterAnchor({ l }: { l: FooterLink }) {
  if (l.external) {
    return (
      <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
        {l.label}
      </a>
    );
  }
  return (
    <Link href={l.href} hrefLang={l.lang} className={linkCls}>
      {l.label}
      {l.lang && <LangBadge lang={l.lang} />}
    </Link>
  );
}

export default function Footer({ locale = "en" }: { locale?: FooterLocale } = {}) {
  const fr = locale === "fr";
  const year = new Date().getFullYear();
  const phone = BUSINESS_PHONE?.replace(/^\+212(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/, "+212 $1 $2 $3 $4 $5");

  // How to reach us — the first thing in the footer, one colour each.
  const contacts = [
    {
      icon: <WhatsAppIcon className="h-5 w-5" />,
      label: "WhatsApp",
      value: fr ? "Réponse sous 24 h" : "Reply within 24h",
      href: whatsappHref(fr ? "Bonjour Digital Studio LF, je souhaite un devis pour mon projet." : undefined),
      external: true,
      tone: 5,
    },
    { icon: <Mail className="h-5 w-5" aria-hidden="true" />, label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, tone: 0 },
    ...(phone
      ? [{ icon: <Phone className="h-5 w-5" aria-hidden="true" />, label: fr ? "Téléphone" : "Phone", value: phone, href: `tel:${BUSINESS_PHONE}`, tone: 1 }]
      : []),
    {
      icon: <MapPin className="h-5 w-5" aria-hidden="true" />,
      label: fr ? "Studio" : "Studio",
      value: fr ? "Marrakech, Maroc" : "Marrakech, Morocco",
      href: fr ? "/fr/contact" : "/contact",
      tone: 2,
    },
  ];

  const trust = fr
    ? ["Prix fixe par écrit", "Réponse sous 24 h", `Livraison en ${TIMELINE.rangeFr}`, "FR · EN · AR"]
    : ["Fixed price in writing", "Reply within 24h", `Delivered in ${TIMELINE.range}`, "EN · FR · AR"];

  return (
    <footer className="relative mt-auto border-t border-border-dark bg-ink-deep text-sm overflow-hidden">
      {/* Brand gradient hairline + soft glow */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px" style={{ background: "var(--gradient-brand)" }} />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-72 w-[min(900px,100%)] rounded-full bg-primary/10 blur-3xl" />

      <div className="relative container-site pt-14 pb-8">
        {/* 1. Contact cards */}
        <h2 className="sr-only">{fr ? "Nous contacter" : "Contact us"}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contacts.map((c) => (
            <li key={c.label} className="flex">
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="tone-card tone-hover relative flex w-full items-center gap-4 p-4 overflow-hidden"
                style={toneStyle(c.tone)}
              >
                <span className="tone-icon h-11 w-11 rounded-xl shrink-0">{c.icon}</span>
                <span className="min-w-0">
                  <span className="tone-label block text-xs font-bold uppercase tracking-[0.14em]">{c.label}</span>
                  <span className="block font-semibold text-white">
                    {/* Emails wrap after the @, never mid-word. */}
                    {c.value.includes("@") ? (
                      <>
                        {c.value.split("@")[0]}@<wbr />
                        {c.value.split("@")[1]}
                      </>
                    ) : (
                      c.value
                    )}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* 2. Brand + links */}
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_2fr]">
          <div className={`${cardCls} flex flex-col`}>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <svg width="16" height="26" viewBox="0 0 18 28" aria-hidden="true">
                <defs>
                  <linearGradient id="ft-logo-g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2F4BFF" />
                    <stop offset="50%" stopColor="#7B5CFF" />
                    <stop offset="100%" stopColor="#F26B3A" />
                  </linearGradient>
                </defs>
                <path d="M5 0H13L13 1L5 28H0L0 27L5 0Z" fill="url(#ft-logo-g)" />
              </svg>
              <span className="font-display font-extrabold text-xl">
                Digital <span className="text-primary-soft">Studio LF</span>
              </span>
            </Link>
            <p className="text-white/75 leading-relaxed text-[15px]">
              {fr
                ? "Agence web à Marrakech : sites web, boutiques en ligne, systèmes de réservation et CRM pour les entreprises au Maroc et à l'international."
                : "Web design and development agency in Marrakech: websites, online stores, booking systems and CRMs for businesses in Morocco and worldwide."}
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-2">
              {trust.map((t, i) => (
                <li key={t} className="flex items-center gap-2 text-white/80" style={toneStyle(i)}>
                  <span aria-hidden="true" className="tone-dot shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-white/10 pt-6 lg:mt-auto">
              <NewsletterForm locale={locale} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {columns(locale).map((col, i) => (
              <nav key={col.title} aria-label={col.title} style={toneStyle(i)} className={cardCls}>
                <h2 className="mb-4 flex items-center gap-2 border-b border-white/10 pb-3 text-sm font-bold uppercase tracking-[0.12em] text-white">
                  <span aria-hidden="true" className="tone-dot" />
                  {col.title}
                </h2>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <FooterAnchor l={l} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* 3. Full service directory — collapsed, still crawlable. */}
        <details className={`group mt-4 ${cardCls} py-5`}>
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 text-white/75 hover:text-white [&::-webkit-details-marker]:hidden">
            {fr ? "Tous les services (en anglais)" : "All services"}
            <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <nav aria-label={fr ? "Tous les services" : "All services"} lang={fr ? "en" : undefined} className="mt-6 columns-2 sm:columns-3 lg:columns-4 gap-x-8">
            {serviceGroups.map((group) => (
              <div key={group.title} className="break-inside-avoid mb-6">
                <p className="text-white/65 text-xs font-semibold uppercase tracking-wider mb-2.5">{group.title}</p>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link href={resolveHref(item)} className="text-white/70 text-[13px] hover:text-white">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </details>

        {/* 4. Bottom bar */}
        <div className={`mt-4 ${cardCls} flex flex-col items-center justify-between gap-3 py-4 text-[13px] text-white/70 sm:flex-row`}>
          <p>© {year} Digital Studio LF. {fr ? "Tous droits réservés." : "All rights reserved."}</p>
          {LEGAL_IDS.length > 0 && <p>{LEGAL_IDS.map((id) => `${id.label}: ${id.value}`).join(" · ")}</p>}
          <a href="#main" className="inline-flex items-center gap-1.5 hover:text-white">
            {fr ? "Retour en haut" : "Back to top"}
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
