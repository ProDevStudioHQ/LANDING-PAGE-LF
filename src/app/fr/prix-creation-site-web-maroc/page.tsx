import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageGraphJson, webPageNode, breadcrumbId, faqId } from "@/lib/schema";
import { hreflangFor } from "@/config/hreflang-pairs";
import { madFrNumOf, madFrOf, PLANS, TIMELINE, usdFrOf } from "@/config/pricing";

export const metadata: Metadata = {
  // absolute: the " | Digital Studio LF" template suffix would push this past 80 chars.
  title: { absolute: "Prix Création Site Web Maroc 2026 : Tarifs & Guide Complet" },
  description:
    `Combien coûte un site web au Maroc en 2026 ? Tarifs détaillés : landing page dès ${madFrOf("landing")}, site vitrine dès ${madFrOf("website")}, e-commerce, CRM. Devis gratuit.`,
  alternates: {
    canonical: "/fr/prix-creation-site-web-maroc",
    // Paired with the English price guide (a CRM blog post published at
    // /blog/website-cost-morocco). Reciprocal: the blog page emits the same set
    // from BLOG_HREFLANG_FR in src/config/blog-slugs.ts.
    languages: hreflangFor("/fr/prix-creation-site-web-maroc"),
  },
  openGraph: {
    type: "website",
    title: "Prix Création Site Web Maroc 2026 — Tarifs & Guide Complet",
    description:
      "Guide des prix de création de site web au Maroc en 2026 : landing pages, sites vitrines, e-commerce, CRM. Tarifs transparents et devis gratuit sous 24h.",
    url: "https://digitalstudiolf.online/fr/prix-creation-site-web-maroc",
    locale: "fr_MA",
    images: [{ url: "https://digitalstudiolf.online/images/idea-digital.png", width: 1200, height: 630, alt: "Digital Studio LF" }],
  },
};

// The page node the graph was missing: nothing typed this URL, so the
// breadcrumb and FAQ described no page. `inLanguage: "fr"` matters here —
// the default "en" would have declared these French pages to be English.
const PATH = "/fr/prix-creation-site-web-maroc";

const webPage = webPageNode({
  path: PATH,
  name: "Prix Création Site Web Maroc",
  description:
    "Prix de la création d'un site web au Maroc : tarifs détaillés par type de site, en dirhams, fixés par écrit avant de commencer.",
  inLanguage: "fr",
  breadcrumb: true,
  mainEntity: faqId(PATH),
});

const breadcrumbSchema = {
  "@type": "BreadcrumbList",
  "@id": breadcrumbId(PATH),
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://digitalstudiolf.online" },
    { "@type": "ListItem", position: 2, name: "Création Site Web Maroc", item: "https://digitalstudiolf.online/fr/creation-site-web-maroc" },
    { "@type": "ListItem", position: 3, name: "Prix Création Site Web Maroc", item: "https://digitalstudiolf.online/fr/prix-creation-site-web-maroc" },
  ],
};

const faqs = [
  {
    q: "Combien coûte un site web au Maroc en 2026 ?",
    a: `Le prix dépend du nombre de pages, des fonctionnalités et du niveau de personnalisation. Chez nous, une landing page démarre à ${madFrOf("landing")}, un site vitrine à ${madFrOf("website")}, un site e-commerce à ${madFrOf("ecommerce")} et un CRM sur mesure à ${madFrOf("crm")}. Le prix final est fixé par écrit avant de commencer.`,
  },
  {
    q: "Pourquoi les prix varient-ils autant d'une agence à l'autre ?",
    a: "Trois facteurs expliquent les écarts : le niveau de personnalisation (template acheté vs design sur mesure), la technologie utilisée (WordPress avec plugins vs développement moderne type Next.js), et la structure de l'agence (freelance, petite équipe ou grande agence avec commerciaux et chefs de projet dont les salaires se répercutent sur votre facture).",
  },
  {
    q: "Quels sont les coûts cachés à prévoir ?",
    a: "Au-delà de la création, prévoyez : le nom de domaine (renouvelé chaque année), l'hébergement (annuel, selon la qualité) et le certificat SSL (souvent gratuit). Méfiez-vous des offres « pas chères » qui facturent ensuite chaque modification.",
  },
  {
    q: "Un site web très bon marché est-il une bonne affaire ?",
    a: `Pas toujours. Un site complet vendu très bas est souvent un template générique installé en quelques heures, lent, mal référencé sur Google et difficile à faire évoluer. Comparez ce qui est inclus, pas seulement le prix : chez nous, une landing page sur mesure démarre à ${madFrOf("landing")} et un site vitrine complet à ${madFrOf("website")}, avec les fondations SEO incluses et un prix fixé par écrit.`,
  },
  {
    q: "Le référencement (SEO) est-il inclus dans le prix ?",
    a: "Chez nous, oui : chaque site est livré avec les fondations SEO (structure sémantique, balises méta, vitesse de chargement, données structurées, sitemap). Le référencement continu (contenu, netlinking) est un service séparé. Vérifiez toujours ce point dans un devis — beaucoup d'agences facturent le SEO de base en supplément.",
  },
  {
    q: "Combien de temps faut-il pour créer un site web ?",
    a: TIMELINE.faqAnswerFr,
  },
  {
    q: "Proposez-vous un paiement en plusieurs fois ?",
    a: "Oui — en général 50 % à la commande et 50 % à la livraison. Pour les projets plus importants (CRM, e-commerce), un échéancier en 3 paiements est possible.",
  },
];

const faqSchema = {
  "@type": "FAQPage",
  "@id": faqId(PATH),
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

// Our starting prices, all from the CRM (no market figures: we have no source for them).
const pricingRows = [
  { type: "Landing page", our: `dès ${madFrOf("landing")} (${usdFrOf("landing")})`, delai: PLANS.landing.deliveryFr, href: "/services/landing-pages" },
  { type: "Site vitrine (5–8 pages)", our: `dès ${madFrOf("website")} (${usdFrOf("website")})`, delai: PLANS.website.deliveryFr, href: "/services/business-websites" },
  // These two were "sur devis" until the sector pages published real prices.
  // A quote-on-request row next to five priced rows reads as the expensive one.
  { type: "Site de réservation (riad / hôtel)", our: `dès ${madFrOf("landing")} (${usdFrOf("landing")})`, delai: TIMELINE.rangeFr, href: "/fr/solutions/site-web-riad-marrakech" },
  { type: "Site e-commerce", our: `dès ${madFrOf("ecommerce")} (${usdFrOf("ecommerce")})`, delai: PLANS.ecommerce.deliveryFr, href: "/fr/creation-site-ecommerce-maroc" },
  { type: "Dashboard / admin sur mesure", our: `dès ${madFrOf("dashboard")} (${usdFrOf("dashboard")})`, delai: PLANS.dashboard.deliveryFr, href: "/services/admin-dashboards" },
  { type: "CRM sur mesure", our: `dès ${madFrOf("crm")} (${usdFrOf("crm")})`, delai: PLANS.crm.deliveryFr, href: "/services/crm-systems" },
];

const factors = [
  { title: "Nombre de pages et de contenus", desc: "Un site de 3 pages ne demande pas le même travail qu'un site de 15 pages avec blog. Chaque page ajoute du design, de la rédaction et de l'intégration." },
  { title: "Design sur mesure ou template", desc: "Un template acheté et personnalisé rapidement coûte moins cher — mais votre site ressemble à des centaines d'autres. Le sur-mesure reflète votre marque et convertit mieux." },
  { title: "Fonctionnalités spécifiques", desc: "Réservation en ligne, paiement, espace client, multilingue français/arabe/anglais, connexion à un CRM… chaque fonctionnalité ajoute du développement." },
  { title: "Qualité technique et vitesse", desc: "Un site lent perd des visiteurs et des positions Google. Les technologies modernes (Next.js, optimisation des images) coûtent plus cher à développer mais rapportent plus." },
  { title: "Référencement (SEO) inclus ou non", desc: "Structure sémantique, données structurées, vitesse, balises — les fondations SEO faites dès la création coûtent bien moins cher qu'une refonte SEO un an plus tard." },
  { title: "Structure du prestataire", desc: "Grande agence avec commerciaux et chefs de projet = frais de structure sur votre facture. Freelance seul = prix bas mais disponibilité limitée. Petit studio spécialisé = le meilleur ratio qualité/prix." },
];

const comparison = [
  {
    title: "Plateforme DIY (Wix, Shopify…)",
    price: "Abonnement mensuel",
    pros: "Rapide à lancer, pas de développeur",
    cons: "Abonnement à vie, SEO limité, site générique, vous ne possédez pas votre code",
  },
  {
    title: "Freelance low-cost",
    price: "Prix d'entrée bas",
    pros: "Prix d'entrée très bas",
    cons: "Templates recyclés, pas de garantie, souvent injoignable après livraison",
  },
  {
    title: "Studio spécialisé (nous)",
    price: `${madFrNumOf("landing")} – ${madFrOf("crm")}`,
    pros: "Sur mesure, SEO inclus, contact direct avec le développeur, prix fixe, support 30 jours",
    cons: "Plus cher qu'un template — c'est un investissement, pas une dépense",
  },
  {
    title: "Grande agence",
    price: "Budget élevé",
    pros: "Équipe complète, branding global",
    cons: "Frais de structure élevés, délais longs, vous parlez à un commercial, pas au développeur",
  },
];

export default function PrixCreationSiteWebMarocPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageGraphJson(webPage, breadcrumbSchema, faqSchema) }}
      />
      <Navbar />
      <main id="main" className="relative min-h-screen bg-ink text-white">
        {/* Hero */}
        <section className="pt-40 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <nav className="text-sm text-white/60 mb-8 flex gap-2 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/fr/creation-site-web-maroc" className="hover:text-white transition-colors">Création Site Web Maroc</Link>
            <span>/</span>
            <span className="text-white/70">Prix</span>
          </nav>
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary-soft text-sm font-medium mb-5">
            Guide des Tarifs 2026
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight">
            Prix de la Création d&apos;un Site Web au <span className="gradient-text">Maroc</span> en 2026
          </h1>
          <p className="text-white/60 text-lg sm:text-xl leading-relaxed mb-6">
            Combien coûte un site web au Maroc ? Chez nous, une landing page démarre à <strong className="text-white">{madFrOf("landing")}</strong>,
            un site vitrine professionnel à <strong className="text-white">{madFrOf("website")}</strong> et un site e-commerce
            à <strong className="text-white">{madFrOf("ecommerce")}</strong>. Ce guide détaille nos tarifs, les facteurs
            qui font varier le prix d&apos;un site, et les pièges à éviter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/fr/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white font-semibold text-base transition duration-300 shadow-lg shadow-primary/25"
            >
              Obtenir un Devis Gratuit sous 24h
            </Link>
            <Link
              href="/fr/creation-site-web-maroc"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.06] text-white/90 font-semibold text-base transition duration-300"
            >
              Nos Services de Création Web
            </Link>
          </div>
        </section>

        {/* Pricing table */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Tarifs de Création de Site Web au Maroc : le Tableau Complet</h2>
          <p className="text-white/50 mb-8 max-w-2xl">
            Nos tarifs de départ, fixés par écrit avant le début du projet, sans frais cachés.
          </p>
          <div className="overflow-x-auto glass rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10 text-white/55 uppercase tracking-wider text-xs">
                  <th className="p-5">Type de site</th>
                  <th className="p-5">Notre tarif</th>
                  <th className="p-5">Délai</th>
                </tr>
              </thead>
              <tbody>
                {pricingRows.map((row) => (
                  <tr key={row.type} className="border-b border-white/5 last:border-0">
                    <td className="p-5 font-semibold">
                      <Link href={row.href} className="hover:text-primary-soft transition-colors">{row.type}</Link>
                    </td>
                    <td className="p-5 text-primary-soft font-semibold">{row.our}</td>
                    <td className="p-5 text-white/60">{row.delai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-white/55 text-sm mt-4">
            Tous nos tarifs incluent : design sur mesure, version mobile, fondations SEO, formulaire de contact,
            mise en ligne, et 30 jours de support gratuit après livraison.
          </p>
        </section>

        {/* Factors */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Qu&apos;est-ce qui Fait Varier le Prix d&apos;un Site Web ?</h2>
          <p className="text-white/50 mb-10 max-w-2xl">
            Deux devis pour « un site vitrine » peuvent aller du simple au quintuple. Voici les six facteurs
            qui expliquent réellement les écarts de prix au Maroc.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {factors.map((f) => (
              <div key={f.title} className="glass rounded-xl p-6 border border-white/10">
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Freelance, Agence ou Plateforme : Que Choisir ?</h2>
          <p className="text-white/50 mb-10 max-w-2xl">
            Le bon choix dépend de votre budget et de vos ambitions. Comparaison honnête des quatre options
            disponibles au Maroc.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {comparison.map((c) => (
              <div key={c.title} className="glass rounded-xl p-6 border border-white/10">
                <h3 className="font-bold text-lg mb-1">{c.title}</h3>
                <p className="text-primary-soft font-semibold text-sm mb-4">{c.price}</p>
                <p className="text-white/60 text-sm mb-2"><span className="text-emerald-400">✓</span> {c.pros}</p>
                <p className="text-white/60 text-sm"><span className="text-rose-400">✗</span> {c.cons}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Hidden costs */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="glass rounded-2xl p-8 sm:p-10 border border-white/10">
            <h2 className="text-2xl sm:text-3xl font-black mb-6">Les Coûts Annexes à Prévoir (et Ceux à Refuser)</h2>
            <ul className="space-y-4 text-white/60 text-sm sm:text-base leading-relaxed">
              <li><strong className="text-white">Nom de domaine :</strong> un .ma ou un .com, renouvelé chaque année. Il doit être enregistré <em>à votre nom</em>, pas à celui de l&apos;agence.</li>
              <li><strong className="text-white">Hébergement :</strong> un coût annuel qui dépend de la performance. Un hébergement lent ruine votre référencement — ne prenez pas le moins cher.</li>
              <li><strong className="text-white">Certificat SSL (https) :</strong> gratuit aujourd&apos;hui (Let&apos;s Encrypt). Refusez tout devis qui le facture en supplément.</li>
              <li><strong className="text-white">Maintenance :</strong> pas d&apos;abonnement chez nous. Après les 30 jours inclus, les modifications sont chiffrées à la demande.</li>
              <li><strong className="text-white">« Frais de modification » :</strong> le piège classique des offres low-cost. Chez nous, les 30 premiers jours de retouches sont inclus, et vous recevez le code source complet.</li>
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-center mb-12">Questions Fréquentes sur les Prix</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="glass rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-bold mb-3">{item.q}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
          <div className="glass rounded-2xl p-10 border border-primary/20 bg-primary/[0.03]">
            <h2 className="text-3xl font-black mb-4">Recevez Votre Devis Personnalisé Gratuit</h2>
            <p className="text-white/55 mb-8 max-w-lg mx-auto">
              Décrivez votre projet en deux lignes — nous répondons sous 24 heures avec un prix fixe,
              un délai précis, et zéro engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/fr/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white font-semibold transition duration-300 shadow-lg shadow-primary/25"
              >
                Demander mon Devis Gratuit
              </Link>
              <Link
                href="/fr/agence-web-marrakech"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.06] text-white/90 font-semibold transition duration-300"
              >
                Notre Agence à Marrakech →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer locale="fr" />
    </>
  );
}
