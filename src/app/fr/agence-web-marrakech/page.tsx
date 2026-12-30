import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroQuoteForm from "@/components/home/HeroQuoteForm";
import { CityIndustries, CityMeetings } from "@/components/city/CityBlocks";
import { pageGraphJson, webPageNode, breadcrumbId, faqId, faqNode, serviceNode } from "@/lib/schema";
import RelatedArticles from "@/components/RelatedArticles";
import ProjectExamples from "@/components/ProjectExamples";
import { TestimonialSlot } from "@/components/ProofCards";
import { hreflangFor } from "@/config/hreflang-pairs";
import { PLANS, TIMELINE } from "@/config/pricing";

export const metadata: Metadata = {
  title: "Agence Web Marrakech : Création Site Web",
  description:
    "Agence web et digitale à Marrakech : création de site web, boutique en ligne, réservation et CRM. Prix fixe écrit, rendez-vous sur place, devis en 24 h.",
  alternates: {
    // Paired with /web-design-marrakech (seo-fixes-2026-10). The city intent
    // ("agence web marrakech" / "web design marrakech") now has its own page in
    // each language; /web-design-morocco ↔ /fr/creation-site-web-maroc keeps
    // the country intent, so the two pairs no longer compete.
    canonical: "/fr/agence-web-marrakech",
    languages: hreflangFor("/fr/agence-web-marrakech"),
  },
  openGraph: {
    type: "website",
    images: ["https://digitalstudiolf.online/images/og-digital-studio-lf.jpg"],
    title: "Agence Web Marrakech : Création de Site Web | Digital Studio LF",
    description:
      "Création de sites web à Marrakech pour riads, hôtels, restaurants et entreprises. Devis gratuit sous 24 heures.",
    url: "https://digitalstudiolf.online/fr/agence-web-marrakech",
    locale: "fr_MA",
  },
};

// The page node the graph was missing: nothing typed this URL, so the
// breadcrumb and FAQ described no page. `inLanguage: "fr"` matters here —
// the default "en" would have declared these French pages to be English.
const PATH = "/fr/agence-web-marrakech";

// The project images come from the CRM.
export const revalidate = 300;

const webPage = webPageNode({
  path: PATH,
  name: "Agence Web Marrakech",
  description:
    "Agence web à Marrakech : création de sites internet, landing pages et boutiques en ligne sur mesure pour les entreprises marocaines.",
  inLanguage: "fr",
  breadcrumb: true,
  mainEntity: faqId(PATH),
});

const breadcrumbSchema = {
  "@type": "BreadcrumbList",
  "@id": breadcrumbId(PATH),
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://digitalstudiolf.online" },
    { "@type": "ListItem", position: 2, name: "Agence Web Marrakech", item: "https://digitalstudiolf.online/fr/agence-web-marrakech" },
  ],
};

// One list feeds both the visible FAQ and the FAQPage schema, so the two can
// never say different things (Google requires the markup to match the page).
const faqs = [
  {
    q: "Vous êtes vraiment basés à Marrakech ?",
    a: "Oui, Digital Studio LF est une agence web basée à Marrakech. Nous travaillons avec des entreprises de Marrakech et de la région, ailleurs au Maroc et à l'international.",
  },
  {
    q: "Peut-on se rencontrer en personne ?",
    a: "Oui, à Marrakech. On peut se voir dans votre établissement pour le premier rendez-vous et les validations importantes. En dehors de Marrakech, les mêmes étapes se font en visio et sur WhatsApp.",
  },
  {
    q: "Quels types de sites web créez-vous à Marrakech ?",
    a: "Nous créons des sites vitrines, des sites de réservation pour riads et hôtels, des landing pages, des boutiques en ligne, des dashboards d'administration, et des systèmes CRM sur mesure. Chaque projet est développé selon les besoins spécifiques du client.",
  },
  {
    q: "Combien coûte un site web à Marrakech ?",
    a: "Cela dépend du nombre de pages, des langues et des fonctionnalités : réservation, paiement en ligne, espace client. Nous en parlons lors d'un appel gratuit, puis vous recevez un prix fixe par écrit avant le début du projet.",
  },
  {
    q: "Combien de temps faut-il pour créer un site web ?",
    a: TIMELINE.faqAnswerFr,
  },
  {
    q: "Travaillez-vous avec des clients touristiques (riads, hôtels, guides) ?",
    a: "Oui. Pour un riad, un hôtel ou un guide, nous prévoyons un site en plusieurs langues (français, anglais, arabe), la réservation directe, des photos rapides à charger et un calendrier de disponibilité.",
  },
  {
    q: "Le nom de domaine et l'hébergement sont-ils à mon nom ?",
    a: "Oui. Le domaine, l'hébergement et le code vous appartiennent. Nous vous remettons tous les accès à la livraison, sans abonnement obligatoire.",
  },
  {
    q: "M'aidez-vous avec ma fiche Google Business Profile ?",
    a: "Oui. À la mise en ligne, nous vous aidons à créer ou mettre à jour votre fiche pour que le nom, les horaires, l'adresse et le lien correspondent au site. C'est cette fiche qui apparaît sur Google Maps quand on cherche à Marrakech.",
  },
];

const faqSchema = faqNode(
  faqs.map((f) => ({ question: f.q, answer: f.a })),
  PATH
);

const serviceSchema = serviceNode({
  name: "Agence web à Marrakech",
  serviceType: "Création de sites web",
  description:
    "Création de sites web sur mesure pour les entreprises de Marrakech, en français, anglais et arabe.",
  path: PATH,
  keywords: ["agence web Marrakech", "création site web Marrakech", "site internet Marrakech"],
  areaServed: [
    { "@type": "City", name: "Marrakech" },
    { "@type": "AdministrativeArea", name: "Marrakech-Safi" },
  ],
});

// Sections merged from the retired post
// /blog/agence-web-marrakech-top-selection-et-services (seo-fixes-2026-10).
const services = [
  { label: "Site vitrine", desc: "Présenter votre entreprise, votre riad, votre cabinet ou votre restaurant, avec un formulaire de contact et un bouton WhatsApp.", href: "/services/business-websites" },
  { label: "Site e-commerce", desc: "Vendre en ligne au Maroc et à l'international : catalogue, paiement, livraison.", href: "/fr/creation-site-ecommerce-maroc" },
  { label: "Landing page", desc: "Une page unique pour une offre, une campagne Google Ads ou un lancement.", href: "/services/landing-pages" },
  { label: "Refonte de site", desc: "Moderniser un site lent ou daté sans perdre son référencement.", href: "/website-redesign" },
  { label: "Référencement local (SEO)", desc: "Apparaître sur Google quand vos clients cherchent vos services à Marrakech.", href: "/blog/on-page-seo-beginner-morocco" },
  { label: "CRM & dashboards", desc: "Gérer prospects, réservations et clients dans un outil fait pour votre activité.", href: "/services/crm-systems" },
];

const preparation = [
  { titre: "Choisissez un objectif principal", texte: "Des réservations, des appels, des demandes de devis ou des ventes ? Un seul objectif par page : c'est lui qui décide du bouton le plus visible." },
  { titre: "Listez vos pages", texte: "Accueil, une page par service, réalisations, à propos et contact suffisent souvent pour commencer. Le reste peut venir plus tard." },
  { titre: "Rassemblez textes et photos", texte: "Notez les questions que vos clients vous posent chaque semaine : les réponses font de bonnes pages. De vraies photos de votre établissement valent mieux que des images achetées." },
  { titre: "Décidez des langues", texte: "Français, anglais, arabe : choisissez selon vos clients, pas selon l'habitude. Chaque langue demande ses propres textes." },
  { titre: "Gardez les fonctions utiles", texte: "Bouton WhatsApp, plan d'accès, réservation, paiement en ligne : demandez-vous pour chacune qui va l'utiliser, et comment." },
  { titre: "Testez avant la mise en ligne", texte: "Ouvrez le site sur un téléphone, avec la connexion mobile. Envoyez une demande depuis chaque formulaire et vérifiez que vous la recevez." },
];

const checklist = [
  "Le devis détaille chaque livrable, le prix et le délai.",
  "Le portfolio montre des projets consultables en ligne et dit clairement lesquels sont des concepts.",
  "L'agence explique sa méthode de référencement (SEO).",
  "Le site est pensé d'abord pour le mobile.",
  "Le domaine et l'hébergement restent à votre nom.",
  "La maintenance après le lancement est clairement définie.",
  "Les performances peuvent être suivies (Search Console, statistiques).",
];

const priceFactors = [
  "le nombre de pages",
  "les langues (français, anglais, arabe)",
  "les fonctionnalités : réservation, paiement, espace client",
  "le design : sur mesure ou adapté d'un modèle",
  "les besoins en référencement et en contenu",
  "les intégrations (WhatsApp, Google Maps, CRM, calendrier)",
];

export default function AgenceWebMarrakechPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageGraphJson(webPage, breadcrumbSchema, serviceSchema, faqSchema) }}
      />
      <Navbar locale="fr" />
      <main id="main" className="relative min-h-screen bg-ink text-white">
        {/* Hero */}
        <section className="pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <nav className="text-sm text-white/60 mb-8 flex gap-2" aria-label="Fil d'Ariane">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span>/</span>
            <span className="text-white/70">Agence Web Marrakech</span>
          </nav>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] items-center">
          <div className="text-center lg:text-left">
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary-soft text-sm font-medium mb-5">
            Agence web à Marrakech, Maroc
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Agence web à <span className="gradient-text">Marrakech</span> : création de site web
          </h1>
          <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto lg:mx-0 mb-4 leading-relaxed">
            Digital Studio LF est une agence web à Marrakech. Nous créons des sites vitrines, des boutiques en ligne, des systèmes de réservation et des CRM pour les riads, restaurants, agences de voyage, commerces et cabinets de la ville.
          </p>
          <p className="text-white/70 text-base max-w-xl mx-auto lg:mx-0 mb-10">
            Un site vitrine est livré en {PLANS.website.deliveryFr}, à un prix fixé par écrit. Rendez-vous sur place à Marrakech, en français, anglais ou arabe. Devis gratuit sous 24 h.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              href="#contact"
              className="lg:hidden inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white font-semibold text-base transition duration-300"
            >
              Demander un Devis
            </Link>
            <Link
              href="/fr/creation-site-web-maroc"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-surface-dark hover:bg-surface-raised text-white/90 font-semibold text-base transition duration-300"
            >
              Création Site Web Maroc →
            </Link>
          </div>
          </div>
          <div className="mx-auto w-full max-w-[560px]">
            <HeroQuoteForm locale="fr" formId="city-marrakech" />
          </div>
          </div>
        </section>

        {/* Intro text */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="glass rounded-2xl p-8 sm:p-10 border border-white/10">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
              Comment nous travaillons avec les entreprises de Marrakech
            </h2>
            <p className="text-white/60 leading-relaxed mb-4">
              À Marrakech, une même entreprise parle souvent à deux publics : les habitants, qui cherchent en français ou en arabe, et les voyageurs, qui cherchent en anglais, en français ou en espagnol, souvent sur leur téléphone. Un riad veut des réservations directes, un restaurant des tables remplies, un cabinet des rendez-vous. Le site ne se construit pas de la même façon.
            </p>
            <p className="text-white/60 leading-relaxed mb-4">
              Nous commençons donc par votre objectif, puis nous choisissons les pages, les langues et les fonctions utiles : bouton WhatsApp, formulaire de devis, calendrier de réservation ou paiement en ligne. Vous validez la maquette avant le développement et vous suivez l&apos;avancement sur un lien privé.
            </p>
            <p className="text-white/60 leading-relaxed">
              Chaque site est développé sur mesure. À la livraison, le code, le nom de domaine et l&apos;hébergement sont à votre nom, et les corrections sont gratuites pendant 30 jours.
            </p>
          </div>
        </section>

        {/* Projects */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-4">Exemples de sites conçus par le studio</h2>
          <p className="text-white/60 text-center max-w-2xl mx-auto mb-12">
            Ce sont des projets concepts : conçus et développés par le studio pour montrer notre travail, sans client
            commanditaire. Chacun a une démo en ligne que vous pouvez tester.
          </p>
          <ProjectExamples locale="fr" slugs={["dar-zahra-modern-moroccan-restaurant", "atlas-mountains-adventures", "dar-atlas-immobilier"]} />
          <p className="text-center text-sm mt-8">
            <Link href="/portfolio" hrefLang="en" className="text-primary-soft underline underline-offset-2 hover:text-white">Voir toutes nos réalisations (en anglais)</Link>
          </p>
          {/* Client reviews: renders nothing until src/config/testimonials.ts
              has a real one. TODO(owner): add real client reviews there. */}
          <TestimonialSlot className="mt-12 max-w-3xl mx-auto" />
        </section>

        {/* Client types */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-4">
            Les secteurs que nous connaissons à Marrakech
          </h2>
          <p className="text-white/50 text-center max-w-xl mx-auto mb-12">
            De l&apos;artisanat au tourisme, de l&apos;immobilier à la restauration — votre secteur d&apos;activité détermine notre approche.
          </p>
          <CityIndustries locale="fr" />
          <p className="text-white/60 text-sm mt-8 text-center">
            Artisanat et produits marocains vendus au Maroc et à l&apos;étranger :{" "}
            <Link href="/fr/solutions/site-web-artisan-maroc" className="text-primary-soft underline underline-offset-2 hover:text-white">site web pour artisan</Link>.
            Nous créons aussi des sites pour les{" "}
            <Link href="/fr/solutions/site-web-hotel-maroc" className="text-primary-soft underline underline-offset-2 hover:text-white">hôtels</Link>{" "}
            et les{" "}
            <Link href="/fr/solutions/site-web-location-voiture-maroc" className="text-primary-soft underline underline-offset-2 hover:text-white">agences de location de voiture</Link>.
          </p>
        </section>

        <CityMeetings locale="fr" />

        {/* Differentiators */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center mb-12">Ce qui nous distingue</h2>
          <div className="space-y-4">
            {[
              { title: "Connaissance du marché local", desc: "Nous sommes à Marrakech. Nous connaissons les habitudes de recherche de vos clients — en français, en anglais, et en arabe. Les titres et les textes du site partent de ces recherches." },
              { title: "Livraison rapide", desc: `Une landing page livrée en ${PLANS.landing.deliveryFr}, un site vitrine en ${PLANS.website.deliveryFr}. Pas de mois d'attente. Vous avez une visibilité en ligne rapidement.` },
              { title: "Code sur mesure, vous en êtes propriétaire", desc: "Pas de Wix, pas de WordPress sur-pluginé. Votre site est développé proprement avec les technologies modernes. Vous en êtes propriétaire — pas verrouillé dans un abonnement." },
              { title: "Multilingue natif", desc: "Français, anglais, arabe — ou les trois en même temps. Pour Marrakech, le multilinguisme n'est pas une option, c'est une nécessité." },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 items-start glass rounded-xl p-6 border border-white/10">
                <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/30 flex-shrink-0 mt-1 flex items-center justify-center">
                  <span className="text-primary-soft text-xs">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-white mb-1">{item.title}</p>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-4">
            Nos services d&apos;agence web à Marrakech
          </h2>
          <p className="text-white/50 text-center max-w-2xl mx-auto mb-12">
            Pas besoin d&apos;acheter tous les services. Nous commençons par identifier ce qui sera réellement utile à votre activité.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((sv) => (
              <Link key={sv.label} href={sv.href} className="glass rounded-xl p-6 border border-white/10 hover:border-primary/30 transition duration-300">
                <h3 className="text-lg font-bold mb-2">{sv.label}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{sv.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* How to choose */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-4">Comment choisir une agence web à Marrakech ?</h2>
          <p className="text-white/60 leading-relaxed mb-6">
            La bonne agence ne promet pas simplement « un beau site ». Elle pose des questions sur vos offres, vos
            clients, vos concurrents et vos objectifs, puis relie le site à un résultat concret : des réservations,
            des appels, des demandes de devis ou des ventes. Avant de signer, vérifiez ces points :
          </p>
          <ul className="space-y-3 mb-6">
            {checklist.map((item) => (
              <li key={item} className="flex gap-3 items-start text-white/60 text-sm leading-relaxed">
                <span className="text-primary-soft mt-0.5" aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-white/60 leading-relaxed">
            Préparez un court brief (activité, clientèle, langues, fonctionnalités, budget) et comparez deux ou trois
            propositions. Notre guide détaille{" "}
            <Link href="/blog/meilleure-agence-web-design-2026-choisir-le-bon-partenaire" className="text-primary-soft underline underline-offset-2 hover:text-white">
              comment choisir une agence web
            </Link>{" "}
            et les erreurs à éviter.
          </p>
        </section>

        {/* Local SEO */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-4">Création de site à Marrakech et référencement local</h2>
          <p className="text-white/60 leading-relaxed mb-4">
            Un site qui n&apos;apparaît pas sur Google ne rapporte rien. C&apos;est pourquoi le référencement est
            prévu dès la conception : une page par service, des titres et descriptions ciblés sur Marrakech, un
            maillage interne clair, un site rapide sur mobile et des données structurées pour votre entreprise.
          </p>
          <p className="text-white/60 leading-relaxed">
            Nous vous aidons aussi à configurer votre fiche Google Business Profile, l&apos;outil le plus important
            pour apparaître dans la carte Google quand un client cherche une agence près de chez lui.
          </p>
        </section>

        {/* Prepare the project (from the retired post creation-site-web-marrakech-guide-complet) */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-4">Créer un site web à Marrakech : bien préparer votre projet</h2>
          <p className="text-white/60 leading-relaxed mb-6">
            Quelques décisions prises avant le premier rendez-vous font gagner du temps et rendent le devis plus précis.
          </p>
          <ol className="space-y-5">
            {preparation.map((e, i) => (
              <li key={e.titre} className="flex gap-4">
                <span className="shrink-0 whitespace-nowrap text-primary-soft font-bold" aria-hidden="true">{i + 1}.</span>
                <div>
                  <h3 className="font-bold mb-1">{e.titre}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{e.texte}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Pricing */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="glass rounded-2xl p-8 sm:p-10 border border-white/10">
            <h2 className="text-3xl font-extrabold mb-4">Combien coûte un site web à Marrakech ?</h2>
            <p className="text-white/60 leading-relaxed mb-4">
              Chaque projet est différent : nous vous écoutons d&apos;abord, puis nous vous envoyons un prix fixe. Il dépend de :
            </p>
            <ul className="list-disc pl-6 space-y-1 text-white/60 text-sm mb-6">
              {priceFactors.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="text-white/60 leading-relaxed">
              Le prix est fixé par écrit avant de commencer. Consultez notre{" "}
              <Link href="/fr/prix-creation-site-web-maroc" className="text-primary-soft underline underline-offset-2 hover:text-white">
                guide pour comprendre le prix d&apos;un site web au Maroc
              </Link>{" "}
              pour le détail par type de projet.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12">Questions fréquentes</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="glass rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-bold mb-3">{item.q}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pages connexes — derniers articles du CRM (fr) + liens de pages */}
        <RelatedArticles
          heading="Pages Connexes"
          lang="fr"
          services={[
            { href: "/fr/creation-site-web-maroc", label: "Création Site Web Maroc" },
            { href: "/fr/prix-creation-site-web-maroc", label: "Comprendre le Prix d'un Site Web au Maroc" },
            { href: "/web-design-marrakech", label: "Web Design Marrakech (English)" },
            { href: "/fr/solutions/site-web-riad-marrakech", label: "Site web pour riad à Marrakech" },
          ]}
        />
      </main>
      <Footer locale="fr" />
    </>
  );
}
