// The industry pages, in one place (SOP Phase 3). Edit text here, not in code.
//
// Each industry page already exists in two languages and keeps its own long
// content where it lives today:
//   EN  /services/<slug>         → src/config/services-content.ts (or src/data/service-pages.ts)
//   FR  /fr/solutions/<slug>     → src/config/solutions.ts
// This file adds what the conversion upgrade needs on top, per industry:
//   - need      → the service pre-selected in the hero quote form
//   - problem   → one line on the industry's real problem (hero). No numbers
//                 unless they can be sourced.
//   - examples  → "Example pages we'd build" (what the site would contain)
//   - related   → 2 related industries (internal links)
// Cold emails can link straight here: /services/<slug>?utm_source=coldemail&utm_campaign=<key>
// (UTMs are stored with the lead automatically).

import type { HeroNeed } from "@/components/home/HeroQuoteForm";

export type IndustryKey =
  | "dentists-clinics"
  | "riads-hotels"
  | "restaurants-cafes"
  | "beauty-spa"
  | "gyms-fitness"
  | "law-accounting"
  | "real-estate"
  | "schools-training"
  | "travel-agencies";

type L10n = { en: string; fr: string };

export type Industry = {
  key: IndustryKey;
  label: L10n;
  /** Short line under the label in "related industries" cards. */
  short: L10n;
  enPath: string;
  frPath: string;
  need: HeroNeed;
  problem: L10n;
  examples: { en: string[]; fr: string[] };
  related: [IndustryKey, IndustryKey];
};

export const INDUSTRIES: Industry[] = [
  {
    key: "dentists-clinics",
    label: { en: "Dentists & clinics", fr: "Dentistes & cliniques" },
    short: { en: "Online appointments and treatment pages", fr: "Rendez-vous en ligne et pages de soins" },
    enPath: "/services/medical-websites",
    frPath: "/fr/solutions/site-web-dentiste-maroc",
    need: "booking",
    problem: {
      en: "Patients look for a practice in the evening, when your phone isn't answered. If they can't book online, they book with the clinic that lets them.",
      fr: "Les patients cherchent un cabinet le soir, quand personne ne répond au téléphone. S'ils ne peuvent pas réserver en ligne, ils réservent chez le cabinet qui le permet.",
    },
    examples: {
      en: ["Home with the next free appointment", "One page per treatment, with what to expect", "Team and practitioners", "Book an appointment", "Practical info, hours and map", "Patient FAQ"],
      fr: ["Accueil avec le prochain créneau libre", "Une page par soin, avec son déroulé", "L'équipe et les praticiens", "Prise de rendez-vous", "Infos pratiques, horaires et plan", "FAQ patients"],
    },
    related: ["beauty-spa", "law-accounting"],
  },
  {
    key: "riads-hotels",
    label: { en: "Riads, guest houses & hotels", fr: "Riads, maisons d'hôtes & hôtels" },
    short: { en: "Direct bookings on your own site", fr: "Réservation directe sur votre site" },
    enPath: "/services/hotel-riad-websites",
    frPath: "/fr/solutions/site-web-riad-marrakech",
    need: "booking",
    problem: {
      en: "Guests who already found you on Instagram or Google still book through a platform, and you pay its commission, because your own site can't take a booking.",
      fr: "Des voyageurs qui vous ont déjà trouvé sur Instagram ou Google réservent quand même via une plateforme, et vous payez sa commission, parce que votre site ne prend pas de réservation.",
    },
    examples: {
      en: ["Home with dates and a Book button", "Rooms and suites, one page each", "Direct booking with deposit", "Experiences and excursions", "Gallery", "Getting here from the airport and the medina"],
      fr: ["Accueil avec dates et bouton Réserver", "Chambres et suites, une page chacune", "Réservation directe avec acompte", "Expériences et excursions", "Galerie", "Comment venir depuis l'aéroport et la médina"],
    },
    related: ["restaurants-cafes", "travel-agencies"],
  },
  {
    key: "restaurants-cafes",
    label: { en: "Restaurants & cafés", fr: "Restaurants & cafés" },
    short: { en: "Online menu, table booking, Google profile", fr: "Menu en ligne, réservation, fiche Google" },
    enPath: "/services/restaurant-websites",
    frPath: "/fr/solutions/site-web-restaurant-marrakech",
    need: "booking",
    problem: {
      en: "Your menu is a PDF that doesn't open on a phone, and the only way to book is a call during service, so people book the place next door.",
      fr: "Votre menu est un PDF illisible sur téléphone, et la seule façon de réserver est d'appeler pendant le service : les clients réservent chez le voisin.",
    },
    examples: {
      en: ["Home with today's hours", "Menu that reads well on a phone", "Reserve a table", "Private events and groups", "Gallery", "Find us, with Google Maps"],
      fr: ["Accueil avec les horaires du jour", "Menu lisible sur téléphone", "Réserver une table", "Événements privés et groupes", "Galerie", "Nous trouver, avec Google Maps"],
    },
    related: ["riads-hotels", "beauty-spa"],
  },
  {
    key: "beauty-spa",
    label: { en: "Beauty salons, spas & hammams", fr: "Instituts, spas & hammams" },
    short: { en: "Treatment booking and gift vouchers", fr: "Réservation de soins et bons cadeaux" },
    enPath: "/services/spa-hammam-websites",
    frPath: "/fr/solutions/site-web-spa-marrakech",
    need: "booking",
    problem: {
      en: "The phone rings while you're with a client, and tourists plan their treatments before they land. If they can't book online, they book the hotel spa.",
      fr: "Le téléphone sonne quand vous êtes en cabine, et les touristes planifient leurs soins avant d'arriver. S'ils ne peuvent pas réserver en ligne, ils réservent au spa de leur hôtel.",
    },
    examples: {
      en: ["Home with a Book a treatment button", "Treatment menu with duration and price", "Online booking by treatment and time", "Packages and gift vouchers", "Gallery", "Hours, access and WhatsApp"],
      fr: ["Accueil avec bouton Réserver un soin", "Carte des soins avec durée et prix", "Réservation par soin et créneau", "Forfaits et bons cadeaux", "Galerie", "Horaires, accès et WhatsApp"],
    },
    related: ["riads-hotels", "gyms-fitness"],
  },
  {
    key: "gyms-fitness",
    label: { en: "Gyms & fitness studios", fr: "Salles de sport & coachs" },
    short: { en: "Memberships and class timetables", fr: "Abonnements et planning des cours" },
    enPath: "/services/gym-fitness-websites",
    frPath: "/fr/solutions/site-web-salle-de-sport-maroc",
    need: "website",
    problem: {
      en: "People decide to join on a Sunday evening, but they have to come in on Monday to sign up, and by then the motivation is gone.",
      fr: "On décide de s'inscrire un dimanche soir, mais il faut passer à la salle le lundi pour le faire, et d'ici là l'envie est retombée.",
    },
    examples: {
      en: ["Home with a Join now button", "Memberships and prices", "Class timetable", "Coaches", "Online sign-up", "Find us, with Google Maps"],
      fr: ["Accueil avec bouton S'inscrire", "Formules et tarifs", "Planning des cours", "Les coachs", "Inscription en ligne", "Nous trouver, avec Google Maps"],
    },
    related: ["beauty-spa", "schools-training"],
  },
  {
    key: "law-accounting",
    label: { en: "Lawyers, notaries & accountants", fr: "Avocats, notaires & comptables" },
    short: { en: "A professional profile and consultation requests", fr: "Un profil professionnel et des demandes de rendez-vous" },
    enPath: "/services/law-firm-websites",
    frPath: "/fr/solutions/site-web-avocat-maroc",
    need: "website",
    problem: {
      en: "Clients check your website before they call. An outdated page, or no clear way to ask for a consultation, sends them to the next firm on the list.",
      fr: "Les clients consultent votre site avant d'appeler. Une page datée, ou aucun moyen clair de demander un rendez-vous, et ils passent au cabinet suivant.",
    },
    examples: {
      en: ["Home with your areas of practice", "One page per practice area", "The firm and the team", "Request a consultation", "Articles and guides", "Office address and hours"],
      fr: ["Accueil avec vos domaines d'intervention", "Une page par domaine", "Le cabinet et l'équipe", "Demande de rendez-vous", "Articles et guides", "Adresse du cabinet et horaires"],
    },
    related: ["dentists-clinics", "real-estate"],
  },
  {
    key: "real-estate",
    label: { en: "Real estate agencies", fr: "Agences immobilières" },
    short: { en: "Property listings and a lead CRM", fr: "Annonces et CRM des contacts" },
    enPath: "/services/real-estate-websites",
    frPath: "/fr/solutions/site-web-agence-immobiliere-maroc",
    need: "website",
    problem: {
      en: "Your listings are scattered across portals and WhatsApp, and enquiries arrive without a budget or criteria, so your agents chase the wrong leads.",
      fr: "Vos annonces sont dispersées entre portails et WhatsApp, et les demandes arrivent sans budget ni critères : vos agents relancent les mauvais contacts.",
    },
    examples: {
      en: ["Home with property search", "Listings with filters", "Property page with a viewing request", "Sell or let with us", "The agents", "Contact"],
      fr: ["Accueil avec recherche de biens", "Annonces avec filtres", "Fiche bien avec demande de visite", "Vendre ou louer avec nous", "Les agents", "Contact"],
    },
    related: ["law-accounting", "riads-hotels"],
  },
  {
    key: "schools-training",
    label: { en: "Private schools & training centres", fr: "Écoles privées & centres de formation" },
    short: { en: "Programme pages and online registration", fr: "Pages formations et inscription en ligne" },
    enPath: "/services/educational-websites",
    frPath: "/fr/solutions/site-web-ecole-maroc",
    need: "website",
    problem: {
      en: "Parents and students compare schools online before they visit. If programmes, fees and how to enrol aren't clear, they enrol somewhere else.",
      fr: "Parents et étudiants comparent les écoles en ligne avant de visiter. Si les formations, les frais et l'inscription ne sont pas clairs, ils s'inscrivent ailleurs.",
    },
    examples: {
      en: ["Home with the next intake", "One page per programme", "Admissions and online registration", "Fees", "Campus and student life", "News and events"],
      fr: ["Accueil avec la prochaine rentrée", "Une page par formation", "Admissions et inscription en ligne", "Frais de scolarité", "Le campus et la vie étudiante", "Actualités et événements"],
    },
    related: ["gyms-fitness", "law-accounting"],
  },
  {
    key: "travel-agencies",
    label: { en: "Travel agencies & tour operators", fr: "Agences de voyage & tour-opérateurs" },
    short: { en: "Quote requests and a CRM", fr: "Demandes de devis et CRM" },
    enPath: "/services/crm-for-travel-agencies",
    frPath: "/fr/solutions/site-web-agence-voyage-maroc",
    need: "crm",
    problem: {
      en: "Enquiries arrive by WhatsApp, email and your website, each with half the details missing, and quotes get lost between them.",
      fr: "Les demandes arrivent par WhatsApp, e-mail et site web, chacune avec la moitié des informations, et les devis se perdent entre les trois.",
    },
    examples: {
      en: ["Home with featured tours", "Tours and excursions catalogue", "Tour page with a quote request", "Tailor-made trips", "Group and B2B enquiries", "Contact and WhatsApp"],
      fr: ["Accueil avec circuits à la une", "Catalogue des circuits et excursions", "Fiche circuit avec demande de devis", "Voyages sur mesure", "Demandes groupes et B2B", "Contact et WhatsApp"],
    },
    related: ["riads-hotels", "restaurants-cafes"],
  },
];

/**
 * French sector pages outside the 9 above. They get the hero quote form with a
 * sensible pre-selected service, but no extra blocks (they keep their own
 * "related sectors").
 */
export const FR_EXTRA_NEEDS: Record<string, HeroNeed> = {
  "/fr/solutions/site-web-hotel-maroc": "booking",
  "/fr/solutions/site-web-location-voiture-maroc": "booking",
  "/fr/solutions/site-web-artisan-maroc": "ecommerce",
};

export function industryByPath(path: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.enPath === path || i.frPath === path);
}

export function industryByKey(key: IndustryKey): Industry {
  return INDUSTRIES.find((i) => i.key === key)!;
}
