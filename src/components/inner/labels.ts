import type { InnerLocale } from "@/components/inner/types";

// Section headings/labels of the inner-page template, per language.
export const INNER_LABELS: Record<InnerLocale, {
  overview: string; challenge: string; solution: string; process: string;
  services: string; technologies: string; tools: string; gallery: string;
  faq: string; viewLive: string; close: string; openImage: string; whatsapp: string; step: string;
  getQuote: string;
}> = {
  en: {
    overview: "Overview", challenge: "The challenge", solution: "The solution", process: "How it works",
    services: "Services included", technologies: "Technologies", tools: "Tools", gallery: "Gallery",
    faq: "Frequently asked questions", viewLive: "View live site", close: "Close", openImage: "Open image",
    whatsapp: "Chat on WhatsApp", step: "Step", getQuote: "Get a free quote",
  },
  fr: {
    overview: "Présentation", challenge: "Le problème", solution: "Notre solution", process: "Comment ça marche",
    services: "Services inclus", technologies: "Technologies", tools: "Outils", gallery: "Galerie",
    faq: "Questions fréquentes", viewLive: "Voir le site", close: "Fermer", openImage: "Agrandir l'image",
    whatsapp: "Écrire sur WhatsApp", step: "Étape", getQuote: "Demander un devis gratuit",
  },
};
