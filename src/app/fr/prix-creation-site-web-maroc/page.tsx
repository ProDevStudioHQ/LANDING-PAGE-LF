import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageGraphJson, webPageNode, breadcrumbId, faqId } from "@/lib/schema";
import { hreflangFor } from "@/config/hreflang-pairs";
import { PLANS, TIMELINE } from "@/config/pricing";

export const metadata: Metadata = {
  // absolute: the " | Digital Studio LF" template suffix would push this past 80 chars.
  title: { absolute: "Prix d'un Site Web au Maroc : Comprendre un Devis" },
  description:
    "Prix de création d'un site web au Maroc : ce qui fait varier un devis, les coûts annexes à prévoir et les questions à poser avant de signer. Devis gratuit.",
  alternates: {
    canonical: "/fr/prix-creation-site-web-maroc",
    // No English translation of this page exists, so this is undefined today
    // (see BLOG_HREFLANG_FR in src/config/blog-slugs.ts).
    languages: hreflangFor("/fr/prix-creation-site-web-maroc"),
  },
  openGraph: {
    type: "website",
    title: "Prix d'un Site Web au Maroc : Comprendre un Devis",
    description:
      "Ce qui fait varier le prix d'un site web au Maroc, les coûts annexes à prévoir et les questions à poser avant de signer un devis.",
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
    "Guide pour comprendre le prix d'un site web au Maroc : facteurs, coûts annexes et questions à poser avant de signer.",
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
    a: "Le prix dépend du nombre de pages, des langues, des fonctionnalités et du niveau de personnalisation. Chez nous, il n'y a pas de tarif unique : nous parlons d'abord de votre projet lors d'un appel gratuit, puis vous recevez un prix fixe par écrit avant de commencer.",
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
    a: "Pas toujours. Un site complet vendu très bas est souvent un template générique installé en quelques heures, lent, mal référencé sur Google et difficile à faire évoluer. Comparez ce qui est inclus, pas seulement le prix : pages, textes, langues, fondations SEO, support et propriété du code.",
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

// Type of project → what moves the quote. No figures (owner decision, 28 Dec 2026).
const projectRows = [
  { type: "Landing page", varies: "Textes à rédiger, formulaire, nombre de langues", delai: PLANS.landing.deliveryFr, href: "/services/landing-pages" },
  { type: "Site vitrine (5–7 pages)", varies: "Nombre de pages, langues, blog, photos à préparer", delai: PLANS.website.deliveryFr, href: "/services/business-websites" },
  { type: "Site de riad avec réservation directe", varies: "Calendrier, acompte en ligne, tarifs par saison", delai: TIMELINE.rangeFr, href: "/fr/solutions/site-web-riad-marrakech" },
  { type: "Site d'hôtel avec réservation", varies: "Catégories de chambres, saisons, connexion à vos outils", delai: TIMELINE.rangeFr, href: "/fr/solutions/site-web-hotel-maroc" },
  { type: "Site e-commerce", varies: "Nombre de produits, variantes, paiement par carte, transporteurs", delai: PLANS.ecommerce.deliveryFr, href: "/fr/creation-site-ecommerce-maroc" },
  { type: "Dashboard / admin sur mesure", varies: "Sources de données, nombre d'écrans, rôles des utilisateurs", delai: PLANS.dashboard.deliveryFr, href: "/services/admin-dashboards" },
  { type: "CRM sur mesure", varies: "Étapes de vente, relances automatiques, reprise des données", delai: PLANS.crm.deliveryFr, href: "/services/crm-systems" },
];

// What each kind of project includes. The lists are the ones already published
// for these packages (riad and e-commerce pages, CRM service page).
const budgets = [
  {
    title: "Landing page ou petit site vitrine",
    example: "Exemple : un riad qui veut présenter ses chambres et recevoir des demandes.",
    items: ["Présentation de l'activité sur une page", "Galerie photo optimisée", "Formulaire de demande", "Google Maps", "Référencement local de base"],
    href: "/portfolio/gym-landing-page-morocco",
    link: "Voir un concept de landing page",
  },
  {
    title: "Site vitrine complet ou première boutique",
    example: "Exemple : une agence immobilière, ou un commerce qui vend jusqu'à 50 produits.",
    items: ["5 à 7 pages", "Ou boutique jusqu'à 50 produits", "Paiement à la livraison", "Gestion de stock simple", "Fondations SEO"],
    href: "/portfolio/dar-atlas-immobilier",
    link: "Voir un concept de site immobilier",
  },
  {
    title: "Boutique complète ou réservation avancée",
    example: "Exemple : une marque de mode qui encaisse par carte et gère ses livraisons.",
    items: ["Paiement par carte (CMI / Payzone)", "Catalogue illimité et variantes", "Intégration des transporteurs", "Tableau de bord et statistiques", "Codes promo"],
    href: "/portfolio/atlas-mode-moroccan-fashion-store",
    link: "Voir un concept de boutique",
  },
  {
    title: "CRM ou plateforme sur mesure",
    example: "Exemple : une équipe commerciale qui suit ses prospects dans un seul outil.",
    items: ["Gestion des contacts et entreprises", "Pipeline de vente sur mesure", "Relances automatiques", "Rapports et tableaux de bord", "Accès par rôle"],
    href: "/services/crm-systems",
    link: "Voir le détail du CRM (en anglais)",
  },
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
    price: "Prix fixe, sur devis",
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
        <section className="pt-40 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <nav className="text-sm text-white/60 mb-8 flex gap-2 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/fr/creation-site-web-maroc" className="hover:text-white transition-colors">Création Site Web Maroc</Link>
            <span>/</span>
            <span className="text-white/70">Prix</span>
          </nav>
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary-soft text-sm font-medium mb-5">
            Guide 2026
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Prix de la Création d&apos;un Site Web au <span className="gradient-text">Maroc</span> en 2026
          </h1>
          <p className="text-white/60 text-lg sm:text-xl leading-relaxed mb-6">
            Combien coûte un site internet au Maroc ? Cela dépend de ce que le site doit faire. Ce guide explique ce qui
            fait varier un devis, ce qu&apos;il doit contenir et les pièges à éviter. Chez nous, vous parlez d&apos;abord de votre
            projet, puis vous recevez un prix fixe par écrit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/fr/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white font-semibold text-base transition duration-300"
            >
              Obtenir un Devis Gratuit sous 24h
            </Link>
            <Link
              href="/fr/creation-site-web-maroc"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-surface-dark hover:bg-surface-raised text-white/90 font-semibold text-base transition duration-300"
            >
              Nos Services de Création Web
            </Link>
          </div>
        </section>

        {/* Pricing table */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Ce qui Fait Varier le Devis, Projet par Projet</h2>
          <p className="text-white/50 mb-8 max-w-2xl">
            Le prix est fixé par écrit avant le début du projet, sans frais cachés.
          </p>
          <div className="article-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Type de site</th>
                  <th scope="col">Ce qui change le prix</th>
                  <th scope="col">Délai</th>
                </tr>
              </thead>
              <tbody>
                {projectRows.map((row) => (
                  <tr key={row.type}>
                    <th scope="row">
                      <Link href={row.href} className="hover:text-primary-soft transition-colors">{row.type}</Link>
                    </th>
                    <td data-label="Ce qui change le prix" className="text-white/70">{row.varies}</td>
                    <td data-label="Délai" className="text-white/70">{row.delai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-white/55 text-sm mt-4">
            Tous nos projets incluent : design sur mesure, version mobile, fondations SEO, formulaire de contact,
            mise en ligne, et 30 jours de support gratuit après livraison.
          </p>
        </section>

        {/* What each budget includes */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Que comprend chaque type de projet ?</h2>
          <p className="text-white/60 mb-10 max-w-2xl">
            Des exemples concrets de ce que vous obtenez. Les projets liés sont des concepts
            conçus par le studio, présentés en anglais.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {budgets.map((b) => (
              <div key={b.title} className="glass rounded-xl p-6 border border-white/10 flex flex-col">
                <h3 className="font-bold text-lg mb-2">{b.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">{b.example}</p>
                <ul className="space-y-2 mb-5">
                  {b.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-white/60 text-sm"><span className="text-primary-soft" aria-hidden="true">✓</span>{it}</li>
                  ))}
                </ul>
                <Link href={b.href} hrefLang="en" className="mt-auto text-sm text-primary-soft hover:underline">{b.link} →</Link>
              </div>
            ))}
          </div>
          <p className="text-white/60 text-sm mt-6">
            Vous vendez en ligne ? Voyez le détail des formules{" "}
            <Link href="/fr/creation-site-ecommerce-maroc" className="text-primary-soft underline underline-offset-2 hover:text-white">création de site e-commerce au Maroc</Link>.
          </p>
        </section>

        {/* Factors */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Qu&apos;est-ce qui Fait Varier le Prix d&apos;un Site Web ?</h2>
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
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Freelance, Agence ou Plateforme : Que Choisir ?</h2>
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
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-6">Les Coûts Annexes à Prévoir (et Ceux à Refuser)</h2>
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
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12">Questions Fréquentes sur les Prix</h2>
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
            <h2 className="text-3xl font-extrabold mb-4">Recevez Votre Devis Personnalisé Gratuit</h2>
            <p className="text-white/55 mb-8 max-w-lg mx-auto">
              Décrivez votre projet en deux lignes — nous répondons sous 24 heures avec un prix fixe,
              un délai précis, et zéro engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/fr/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white font-semibold transition duration-300"
              >
                Demander mon Devis Gratuit
              </Link>
              <Link
                href="/fr/agence-web-marrakech"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-surface-dark hover:bg-surface-raised text-white/90 font-semibold transition duration-300"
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
