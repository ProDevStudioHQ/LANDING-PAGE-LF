import Link from "next/link";
import { Mail, Phone, MapPin, ChevronDown } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";
import LangBadge from "@/components/ui/LangBadge";
import { WhatsAppIcon } from "@/components/ui/icons";
import { serviceGroups, resolveHref } from "@/config/services";
import { CORE_SERVICES } from "@/config/navigation";
import { TIMELINE } from "@/config/pricing";
import { CONTACT_EMAIL, whatsappHref } from "@/config/site";
import { BUSINESS_PHONE, ETSY_SHOP_URL, LEGAL_IDS } from "@/lib/schema";

// Site footer (Server Component; only the newsletter field is client-side).
// 4 columns max: Services · Company · Local pages · Legal. Dark background.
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

  return (
    <footer className="relative mt-auto border-t border-border-dark bg-ink-deep text-sm">
      <div className="container-site pt-16 pb-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          {/* Brand + contact + newsletter */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <svg width="16" height="26" viewBox="0 0 18 28" aria-hidden="true">
                <path d="M5 0H13L13 1L5 28H0L0 27L5 0Z" fill="#2F4BFF" />
              </svg>
              <span className="font-display font-extrabold text-lg">
                Digital <span className="text-primary-soft">Studio LF</span>
              </span>
            </Link>
            <p className="text-white/70 leading-relaxed">
              {fr
                ? `Sites web, boutiques en ligne, réservation et CRM. Livrés en ${TIMELINE.rangeFr}.`
                : `Websites, online stores, booking systems and CRMs. Delivered in ${TIMELINE.range}.`}
            </p>
            <ul className="mt-5 space-y-2.5 text-white/75">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-primary-soft shrink-0" aria-hidden="true" />
                {fr ? "Marrakech, Maroc · clients partout dans le monde" : "Marrakech, Morocco · working worldwide"}
              </li>
              {phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-primary-soft shrink-0" aria-hidden="true" />
                  <a href={`tel:${BUSINESS_PHONE}`} className={linkCls}>{phone}</a>
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary-soft shrink-0" aria-hidden="true" />
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkCls}>{CONTACT_EMAIL}</a>
              </li>
            </ul>
            {/* Socials. TODO(owner): add LinkedIn / Instagram / Facebook here
                (and to sameAs in src/lib/schema.ts) once the profiles exist. */}
            <div className="mt-5 flex gap-2">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-dark text-whatsapp hover:bg-white/[0.06]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label="Email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-dark text-white/80 hover:bg-white/[0.06]"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-8">
              <NewsletterForm locale={locale} />
            </div>
          </div>

          {/* 4 link columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {columns(locale).map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="text-white font-semibold mb-4 text-sm">{col.title}</h2>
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

        {/* Full service directory — collapsed, still crawlable. */}
        <details className="group mt-12 border-t border-border-dark pt-6">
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

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border-dark pt-6 text-white/65 text-[13px]">
          <p>© {year} Digital Studio LF. {fr ? "Tous droits réservés." : "All rights reserved."}</p>
          {LEGAL_IDS.length > 0 && <p>{LEGAL_IDS.map((id) => `${id.label}: ${id.value}`).join(" · ")}</p>}
        </div>
      </div>
    </footer>
  );
}
