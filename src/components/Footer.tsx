import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ChevronDown, ArrowUp, ArrowUpRight } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";
import LangBadge from "@/components/ui/LangBadge";
import { WhatsAppIcon } from "@/components/ui/icons";
import { serviceGroups, resolveHref } from "@/config/services";
import { CORE_SERVICES } from "@/config/navigation";
import { CONTACT_EMAIL, RESPONSE_TIME, whatsappHref } from "@/config/site";
import { BUSINESS_PHONE, ETSY_SHOP_URL, LEGAL_IDS } from "@/lib/schema";

// Site footer (Server Component; only the newsletter field is client-side).
// Layout, top to bottom: brand + newsletter · 3 link columns + contact column ·
// full service directory (collapsed, still crawlable so every service page
// keeps a sitewide internal link) · legal bar · large wordmark.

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
        { label: "Landing pages", href: "/services/landing-pages", lang: en },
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
  ];
}

function legalLinks(locale: FooterLocale): FooterLink[] {
  const fr = locale === "fr";
  const en = fr ? ("en" as const) : undefined;
  return [
    { label: fr ? "Confidentialité" : "Privacy", href: "/privacy", lang: en },
    { label: fr ? "Conditions" : "Terms", href: "/terms", lang: en },
    { label: "Cookies", href: "/cookies", lang: en },
    { label: "GDPR", href: "/gdpr", lang: en },
    { label: fr ? "Plan du site" : "Sitemap", href: "/sitemap", lang: en },
  ];
}

const linkCls = "text-white/70 transition-colors hover:text-white";
const headCls = "mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/55";

function FooterAnchor({ l, className = linkCls }: { l: FooterLink; className?: string }) {
  if (l.external) {
    return (
      <a href={l.href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 ${className}`}>
        {l.label}
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    );
  }
  return (
    <Link href={l.href} hrefLang={l.lang} className={className}>
      {l.label}
      {l.lang && <LangBadge lang={l.lang} />}
    </Link>
  );
}

function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Digital Studio LF, home">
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
      <span className="font-display text-xl font-extrabold text-white">
        Digital <span className="text-primary-soft">Studio LF</span>
      </span>
    </Link>
  );
}

export default function Footer({ locale = "en" }: { locale?: FooterLocale } = {}) {
  const fr = locale === "fr";
  const year = new Date().getFullYear();
  const phone = BUSINESS_PHONE?.replace(/^\+212(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/, "+212 $1 $2 $3 $4 $5");

  const contact = [
    {
      icon: <WhatsAppIcon className="h-4 w-4" />,
      label: "WhatsApp",
      href: whatsappHref(fr ? "Bonjour Digital Studio LF, je souhaite un devis pour mon projet." : undefined),
      external: true,
    },
    { icon: <Mail className="h-4 w-4" aria-hidden="true" />, label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    ...(phone ? [{ icon: <Phone className="h-4 w-4" aria-hidden="true" />, label: phone, href: `tel:${BUSINESS_PHONE}` }] : []),
  ];

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/10 bg-ink-deep text-sm">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px" style={{ background: "var(--gradient-brand)" }} />

      <div className="relative container-site">
        {/* 1. Brand + newsletter */}
        <div className="grid gap-10 border-b border-white/10 py-14 lg:grid-cols-2 lg:items-end">
          <div className="max-w-md">
            <Logo />
            <p className="mt-5 text-[15px] leading-relaxed text-white/70">
              {fr
                ? "Agence web à Marrakech. Sites web, boutiques en ligne, systèmes de réservation et CRM pour les entreprises au Maroc et à l'international."
                : "Web design and development studio in Marrakech. Websites, online stores, booking systems and CRMs for businesses in Morocco and worldwide."}
            </p>
          </div>
          <div className="w-full max-w-md lg:justify-self-end">
            <p className="font-display text-lg font-bold text-white">
              {fr ? "Des conseils web, une fois par mois" : "Web tips, once a month"}
            </p>
            <p className="mb-4 mt-1 text-white/65">
              {fr ? "Pour les petites entreprises. Désinscription en un clic." : "For small businesses. Unsubscribe in one click."}
            </p>
            <NewsletterForm locale={locale} />
          </div>
        </div>

        {/* 2. Link columns + contact */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-14 md:grid-cols-4">
          {columns(locale).map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className={headCls}>{col.title}</h2>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <FooterAnchor l={l} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h2 className={headCls}>{fr ? "Contact" : "Get in touch"}</h2>
            <ul className="space-y-3">
              {contact.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`inline-flex items-center gap-2.5 break-all ${linkCls}`}
                  >
                    <span className="text-white/55">{c.icon}</span>
                    {c.label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2.5 text-white/70">
                <MapPin className="h-4 w-4 text-white/55" aria-hidden="true" />
                {fr ? "Marrakech, Maroc" : "Marrakech, Morocco"}
              </li>
              <li className="flex items-start gap-2.5 text-white/70">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-white/55" aria-hidden="true" />
                {fr ? "Réponse sous 24 h" : "Reply within 24 hours"}
                <span className="sr-only">. {RESPONSE_TIME.hours}</span>
              </li>
            </ul>
            <Link
              href={fr ? "/fr/contact" : "/contact"}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-semibold text-ink transition hover:bg-white/90"
            >
              {fr ? "Demander un devis" : "Get a free quote"}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 3. Full service directory — collapsed, still crawlable. */}
        <details className="group border-t border-white/10 py-6">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 text-white/70 hover:text-white [&::-webkit-details-marker]:hidden">
            {fr ? "Tous les services (en anglais)" : "All services"}
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <nav aria-label={fr ? "Tous les services" : "All services"} lang={fr ? "en" : undefined} className="mt-6 columns-2 gap-x-8 sm:columns-3 lg:columns-4">
            {serviceGroups.map((group) => (
              <div key={group.title} className="mb-6 break-inside-avoid">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-white/55">{group.title}</p>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link href={resolveHref(item)} className="text-[13px] text-white/70 hover:text-white">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </details>

        {/* 4. Legal bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-[13px] text-white/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Digital Studio LF. {fr ? "Tous droits réservés." : "All rights reserved."}
            {LEGAL_IDS.length > 0 && <span className="block md:inline md:ml-2">{LEGAL_IDS.map((id) => `${id.label}: ${id.value}`).join(" · ")}</span>}
          </p>
          <nav aria-label={fr ? "Mentions légales" : "Legal"}>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalLinks(locale).map((l) => (
                <li key={l.href}>
                  <FooterAnchor l={l} className="text-white/65 transition-colors hover:text-white" />
                </li>
              ))}
              <li>
                <a href="#main" className="inline-flex items-center gap-1.5 text-white/65 hover:text-white">
                  {fr ? "Haut de page" : "Back to top"}
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* 5. Large wordmark (decorative) */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p
          className="container-site translate-y-[12%] whitespace-nowrap text-center font-display font-black leading-none tracking-tight text-transparent"
          style={{
            fontSize: "clamp(2.25rem, 10.5vw, 10.5rem)",
            backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0.10), rgba(255,255,255,0))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          Digital Studio LF
        </p>
      </div>
    </footer>
  );
}
