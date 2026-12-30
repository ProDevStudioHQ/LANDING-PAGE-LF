import Link from "next/link";
import { Mail, Phone, ChevronDown, ArrowUp } from "lucide-react";
import { ArrowUpRight } from "@/components/ui/repeated-icons";
import NewsletterForm from "@/components/NewsletterForm";
import LangBadge from "@/components/ui/LangBadge";
import { WhatsAppIcon } from "@/components/ui/icons";
import { serviceGroups, resolveHref } from "@/config/services";
import { CORE_SERVICES } from "@/config/navigation";
import { solutionsByGroup, solutionHref } from "@/config/solutions";
import { CONTACT_EMAIL, RESPONSE_TIME, whatsappHref } from "@/config/site";
import { BUSINESS_PHONE, ETSY_SHOP_URL, LEGAL_IDS } from "@/lib/schema";

// Site footer (Server Component; only the newsletter field is client-side).
// Layout, top to bottom: brand + contact + 3 link columns · newsletter line ·
// full service directory (collapsed, still crawlable so every service page
// keeps a sitewide internal link) · legal bar.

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
        { label: fr ? "Formules" : "Packages", href: fr ? "/fr/prix-creation-site-web-maroc" : "/pricing" },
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
            { label: "What Affects Website Cost", href: "/blog/website-cost-morocco" },
            { label: "Web Agency in Marrakech", href: "/fr/agence-web-marrakech", lang: "fr" },
            { label: "How Website Quotes Work", href: "/fr/prix-creation-site-web-maroc", lang: "fr" },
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

const linkCls = "text-white/70 transition-colors hover:text-primary-soft";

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
    <Link href="/" className="inline-flex items-center gap-3" aria-label="Digital Studio LF, home">
      <span className="nav-mark" aria-hidden="true">
        <svg width="12" height="19" viewBox="0 0 18 28"><path d="M5 0H13L13 1L5 28H0L0 27L5 0Z" fill="currentColor" /></svg>
      </span>
      <span className="font-display text-xl font-extrabold text-white">Digital Studio LF</span>
    </Link>
  );
}

/** The collapsed directory: every English service, or on French pages the
    French sector pages (they used to list ~40 English links). */
function directory(fr: boolean): { title: string; links: { label: string; href: string }[] }[] {
  if (fr) {
    return solutionsByGroup().map((g) => ({
      title: g.group,
      links: g.items.map((s) => ({ label: s.navLabel, href: solutionHref(s.slug) })),
    }));
  }
  return serviceGroups.map((g) => ({
    title: g.title,
    links: g.items.map((i) => ({ label: i.label, href: resolveHref(i) })),
  }));
}

export default function Footer({ locale = "en" }: { locale?: FooterLocale } = {}) {
  const fr = locale === "fr";
  const year = new Date().getFullYear();
  const phone = BUSINESS_PHONE?.replace(/^\+212(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/, "+212 $1 $2 $3 $4 $5");

  const contact = [
    {
      icon: <WhatsAppIcon className="h-5 w-5" />,
      label: "WhatsApp",
      href: whatsappHref(fr ? "Bonjour Digital Studio LF, je souhaite un devis pour mon projet." : undefined),
      external: true,
    },
    { icon: <Mail className="h-5 w-5" aria-hidden="true" />, label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    ...(phone ? [{ icon: <Phone className="h-5 w-5" aria-hidden="true" />, label: phone, href: `tel:${BUSINESS_PHONE}` }] : []),
  ];

  return (
    <footer className="relative mt-20 border-t border-border-dark text-[15px]">
      <div className="container-site">
        {/* 1. Brand + contact, link columns */}
        <div className="grid gap-14 py-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20 lg:py-20">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs leading-relaxed text-white/70">
              {fr
                ? "Agence web à Marrakech. Sites web, boutiques en ligne, réservation et CRM."
                : "Web design studio in Marrakech. Websites, online stores, booking systems and CRMs."}
            </p>
            <ul className="mt-6 space-y-1">
              {contact.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group inline-flex min-h-10 items-center gap-3 font-medium text-white hover:text-primary-soft"
                  >
                    <span className="text-primary-soft">{c.icon}</span>
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="sr-only">
              {fr ? "Marrakech, Maroc" : "Marrakech, Morocco"}. {fr ? RESPONSE_TIME.hoursFr : RESPONSE_TIME.hours}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3">
            {columns(locale).map((col, i) => (
              <nav key={col.title} aria-label={col.title} className={i === 2 ? "col-span-2 md:col-span-1" : ""}>
                <p className="mb-5 font-sans text-[15px] font-semibold tracking-normal text-white">{col.title}</p>
                <ul className="space-y-3">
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

        {/* 2. Newsletter: one line */}
        <div className="grid items-center gap-5 border-t border-white/10 py-8 md:grid-cols-2">
          <p className="text-white/70">
            <span className="block font-display text-lg font-semibold text-white">
              {fr ? "Des conseils web, une fois par mois" : "Web tips, once a month"}
            </span>
            {fr ? "Pour les petites entreprises. Désinscription en un clic." : "For small businesses. Unsubscribe in one click."}
          </p>
          <div className="w-full max-w-md md:justify-self-end md:pt-5">
            <NewsletterForm locale={locale} />
          </div>
        </div>

        {/* 3. Full service directory — collapsed, still crawlable. */}
        <details className="group border-t border-white/10 py-6">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 text-white/70 hover:text-white [&::-webkit-details-marker]:hidden">
            {fr ? "Toutes nos solutions par secteur" : "All services"}
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <nav aria-label={fr ? "Solutions par secteur" : "All services"} className="mt-6 columns-2 gap-x-8 sm:columns-3 lg:columns-4">
            {directory(fr).map((group) => (
              <div key={group.title} className="mb-6 break-inside-avoid">
                <p className="mb-2.5 text-sm font-semibold text-white">{group.title}</p>
                <ul className="space-y-1.5">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="text-[13px] text-white/70 hover:text-white">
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
    </footer>
  );
}
