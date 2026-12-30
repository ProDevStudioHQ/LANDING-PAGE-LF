import Link from "next/link";
import { MapPin, Video, MessageCircle } from "lucide-react";
import { ArrowRight } from "@/components/ui/repeated-icons";
import { INDUSTRIES } from "@/config/industries";

// Shared blocks for the city pages (SOP Phase 4: Marrakech only).
// Written per language, not translated word for word.

const MEETINGS = {
  en: {
    heading: "How we meet",
    items: [
      {
        icon: MapPin,
        title: "In person in Marrakech",
        text: "If your business is in Marrakech, we can meet at your riad, restaurant, clinic or office for the first call and the key reviews. Seeing the place helps us understand what your customers see.",
      },
      {
        icon: Video,
        title: "By video elsewhere",
        text: "Elsewhere in Morocco and abroad, the same steps run over video calls, with a private preview link where you review the site and leave comments.",
      },
      {
        icon: MessageCircle,
        title: "WhatsApp in between",
        text: "Quick questions, photos and texts go through WhatsApp. You talk to the people building your site, not an account manager.",
      },
    ],
  },
  fr: {
    heading: "Comment on se rencontre",
    items: [
      {
        icon: MapPin,
        title: "En personne à Marrakech",
        text: "Si votre établissement est à Marrakech, on peut se voir sur place (riad, restaurant, cabinet ou bureau) pour le premier rendez-vous et les validations importantes. Voir les lieux nous aide à comprendre ce que voient vos clients.",
      },
      {
        icon: Video,
        title: "En visio ailleurs",
        text: "Ailleurs au Maroc et à l'étranger, les mêmes étapes se font en visio, avec un lien de prévisualisation privé pour relire le site et laisser vos commentaires.",
      },
      {
        icon: MessageCircle,
        title: "WhatsApp entre deux",
        text: "Questions rapides, photos et textes passent par WhatsApp. Vous parlez directement à ceux qui construisent votre site, sans intermédiaire.",
      },
    ],
  },
};

export function CityMeetings({ locale }: { locale: "en" | "fr" }) {
  const t = MEETINGS[locale];
  return (
    <section aria-labelledby="meet-title" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
      <h2 id="meet-title" className="text-3xl sm:text-4xl font-extrabold mb-10">{t.heading}</h2>
      <ul className="grid gap-6 md:grid-cols-3">
        {t.items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="glass rounded-2xl p-7 border border-white/10">
            <Icon className="h-6 w-6 text-primary-soft mb-4" aria-hidden="true" />
            <h3 className="text-lg font-bold mb-2">{title}</h3>
            <p className="text-white/70 text-sm leading-relaxed">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The 9 industry pages, with a Marrakech-specific line each. */
const LOCAL_LINE: Record<string, { en: string; fr: string }> = {
  "riads-hotels": {
    en: "Direct bookings in the languages your guests speak, so the guests who find you can book with you.",
    fr: "La réservation directe dans les langues de vos voyageurs, pour que ceux qui vous trouvent réservent chez vous.",
  },
  "restaurants-cafes": {
    en: "Menu, story, table reservations and a Google Maps listing that matches the site.",
    fr: "Menu, histoire de la maison, réservation de table et une fiche Google Maps cohérente avec le site.",
  },
  "beauty-spa": {
    en: "Treatment menus and booking for locals, and for visitors who plan their hammam before they land.",
    fr: "Carte des soins et réservation, pour les habitants comme pour les visiteurs qui réservent leur hammam avant d'arriver.",
  },
  "travel-agencies": {
    en: "Tour pages and quote requests that turn Instagram followers into customers.",
    fr: "Des fiches circuits et des demandes de devis qui transforment les abonnés Instagram en clients.",
  },
  "real-estate": {
    en: "Property listings with search and lead capture for local and foreign buyers.",
    fr: "Annonces avec recherche et demandes de visite, pour les acheteurs locaux et étrangers.",
  },
  "dentists-clinics": {
    en: "Clear treatments, opening hours and appointment requests for patients in Marrakech.",
    fr: "Soins clairs, horaires et prise de rendez-vous pour les patients de Marrakech.",
  },
  "gyms-fitness": {
    en: "Memberships and class timetables, with sign-up online.",
    fr: "Formules et planning des cours, avec inscription en ligne.",
  },
  "law-accounting": {
    en: "A professional profile and a clear way to request a consultation, in French and English.",
    fr: "Un profil professionnel et une demande de rendez-vous claire, en français et en anglais.",
  },
  "schools-training": {
    en: "Programme pages and online registration for parents and students.",
    fr: "Pages formations et inscription en ligne pour les parents et les étudiants.",
  },
};

const ORDER = [
  "riads-hotels", "restaurants-cafes", "beauty-spa", "travel-agencies", "real-estate",
  "dentists-clinics", "gyms-fitness", "law-accounting", "schools-training",
] as const;

export function CityIndustries({ locale }: { locale: "en" | "fr" }) {
  const fr = locale === "fr";
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {ORDER.map((key) => {
        const ind = INDUSTRIES.find((i) => i.key === key)!;
        return (
          <li key={key} className="flex">
            <Link
              href={fr ? ind.frPath : ind.enPath}
              className="group glass flex w-full flex-col rounded-xl p-6 border border-white/10 hover:border-primary/30 transition duration-300"
            >
              <h3 className="text-primary-soft font-bold mb-2 flex items-center justify-between gap-3">
                {ind.label[locale]}
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">{LOCAL_LINE[key][locale]}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
