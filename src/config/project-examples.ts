// Project examples shown on the local landing pages (ProjectExamples.tsx).
//
// Every project here is a CONCEPT built by the studio (no client in the CRM),
// and the component says so on each card. The text only describes what the
// project contains, as documented on its /portfolio page: no client, no result.
//
// TODO(owner): when a real client project can be shown, add it here (with the
// client's permission) and set `concept: false`.

export type ProjectExample = {
  slug: string;
  name: string;
  concept: boolean;
  /** Build time shown on the portfolio page. */
  days: number;
  tech: string;
  en: { type: string; goal: string; work: string };
  fr: { type: string; goal: string; work: string };
};

const EXAMPLES = {
  "dar-atlas-immobilier": {
    name: "Dar Atlas Immobilier",
    concept: true,
    days: 14,
    tech: "Next.js, React, TypeScript",
    en: {
      type: "Real estate website",
      goal: "Help buyers and renters find a property quickly, then contact the agency.",
      work: "Property listings for apartments, villas and houses, simple search and navigation, and a clear path from a listing to an inquiry.",
    },
    fr: {
      type: "Site immobilier",
      goal: "Aider acheteurs et locataires à trouver vite un bien, puis à contacter l'agence.",
      work: "Annonces d'appartements, de villas et de maisons, recherche simple et parcours clair de l'annonce à la demande de contact.",
    },
  },
  "dar-zahra-modern-moroccan-restaurant": {
    name: "Dar Zahra",
    concept: true,
    days: 10,
    tech: "NestJS, React, TypeScript",
    en: {
      type: "Restaurant website",
      goal: "Present the kitchen and the menu, and lead guests to reserve a table.",
      work: "Visual storytelling pages, an online menu and a table reservation path, designed for phones as well as desktop.",
    },
    fr: {
      type: "Site de restaurant",
      goal: "Présenter la cuisine et la carte, puis amener le client à réserver une table.",
      work: "Pages qui racontent la maison, carte en ligne et parcours de réservation de table, sur mobile comme sur ordinateur.",
    },
  },
  "atlas-mountains-adventures": {
    name: "Atlas Mountains Adventures",
    concept: true,
    days: 20,
    tech: "Next.js, Node.js, PostgreSQL",
    en: {
      type: "Tour booking website",
      goal: "Let travellers compare hikes and tours, then book online.",
      work: "Destination guides, detailed itineraries, online booking and payment, interactive maps and multilingual content.",
    },
    fr: {
      type: "Site de réservation de circuits",
      goal: "Permettre aux voyageurs de comparer randonnées et circuits, puis de réserver en ligne.",
      work: "Guides de destinations, itinéraires détaillés, réservation et paiement en ligne, cartes interactives et contenu multilingue.",
    },
  },
  "atlas-mode-moroccan-fashion-store": {
    name: "Atlas Mode",
    concept: true,
    days: 15,
    tech: "Next.js, React, TypeScript",
    en: {
      type: "Fashion online store",
      goal: "Show Moroccan fashion collections and make them easy to buy.",
      work: "Curated collections, product filters, detailed product pages, a wishlist and secure checkout, designed mobile-first.",
    },
    fr: {
      type: "Boutique de mode en ligne",
      goal: "Mettre en valeur des collections marocaines et les rendre faciles à acheter.",
      work: "Collections, filtres produits, fiches détaillées, liste d'envies et paiement sécurisé, conçus d'abord pour le mobile.",
    },
  },
  "premium-sneakers-modern-shopping-and-effortless-style-in-one-digital-experience": {
    name: "UrbanKicks",
    concept: true,
    days: 15,
    tech: "Next.js, React, TypeScript",
    en: {
      type: "Sneaker online store",
      goal: "Help shoppers find the right pair in a large catalogue.",
      work: "Filters by brand, size, colour and price, product pages, a wishlist and secure checkout.",
    },
    fr: {
      type: "Boutique de sneakers en ligne",
      goal: "Aider l'acheteur à trouver la bonne paire dans un grand catalogue.",
      work: "Filtres par marque, pointure, couleur et prix, fiches produits, liste d'envies et paiement sécurisé.",
    },
  },
} satisfies Record<string, Omit<ProjectExample, "slug">>;

export type ProjectExampleSlug = keyof typeof EXAMPLES;

export function projectExample(slug: ProjectExampleSlug): ProjectExample {
  return { slug, ...EXAMPLES[slug] };
}
