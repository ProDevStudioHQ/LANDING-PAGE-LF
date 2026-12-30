import { FREE_SUPPORT_DAYS, PLANS } from "@/config/pricing";

// Sections this site adds above a CRM article, keyed by PUBLIC slug. Written
// for posts Google crawled but did not index (Dec 2026): each gives the
// concrete answer the article was missing. No service prices (owner
// decision, 28 Dec 2026); worked examples are labelled as examples. No invented
// clients or results.

export type ExtraSection = {
  heading: string;
  text?: string[];
  list?: string[];
  ordered?: boolean;
  table?: { head: string[]; rows: string[][] };
  /** Paragraph after the list or table. */
  note?: string;
  links?: { href: string; label: string }[];
};

export type BlogExtra = {
  /** Date these sections last changed (dateModified, sitemap). */
  updated: string;
  sections: ExtraSection[];
};

/** Example only: a 4,000 MAD stay with a 15% commission (same as the riad page). */
const STAY = 4000;
const COMMISSION = 600;

/** Sections added when overlapping articles were joined (30 Dec 2026). */
const JOINED = "2026-12-30";

export const BLOG_EXTRAS: Record<string, BlogExtra> = {
  "website-cost-morocco": {
    updated: JOINED,
    sections: [
      {
        heading: "What changes the cost, by type of website",
        table: {
          head: ["Project", "What changes the quote", "Typical delivery"],
          rows: [
            ["Landing page", "Texts to write, form, number of languages", PLANS.landing.delivery],
            ["Business website (5–7 pages)", "Number of pages, languages, blog, photos to prepare", PLANS.website.delivery],
            ["Online store", "Number of products, sizes and colours, card payment, couriers", PLANS.ecommerce.delivery],
            ["Admin dashboard", "Data sources, number of screens, user roles", PLANS.dashboard.delivery],
            ["Custom CRM", "Sales steps, automatic reminders, moving old data", PLANS.crm.delivery],
          ],
        },
        links: [{ href: "/pricing", label: "See what each package includes" }],
      },
      {
        heading: "Seven questions to compare two quotes",
        ordered: true,
        list: [
          "Is the price fixed in writing, or can it change during the work?",
          "How many pages and languages are included?",
          "Who writes the texts and prepares the photos?",
          "Are the domain and hosting registered in your name?",
          "Do you receive the source code?",
          "What is fixed for free after launch, and for how long?",
          "What will you pay every year afterwards?",
        ],
        note: "If one quote is much lower, compare the answers to these questions before you compare the totals.",
      },
      {
        heading: "How a small business can spend less without a weaker site",
        list: [
          "Start with the pages that bring customers: home, one page per main service, contact. Add the blog and the rest later.",
          "Write the first version of the texts yourself. Nobody knows your customers' questions better than you.",
          "Take clear photos in daylight. A good phone is enough to begin.",
          "Launch in one language if most of your customers share it, and plan the site so a second language can be added.",
          "Leave out features nobody has asked for. Online payment or a client area can come when you need it.",
        ],
        note: "Do not save on three things: speed on a phone, a domain registered in your own name, and access to your own site.",
      },
    ],
  },

  "riad-website-cost-marrakesh": {
    updated: JOINED,
    sections: [
      {
        heading: "Three kinds of riad website",
        text: ["Most riads need one of these three. The first question is simple: should the site only present the riad, or also take bookings?"],
        table: {
          head: ["What you need", "What changes the quote", "Typical delivery"],
          rows: [
            ["One-page site: rooms, photos, location, WhatsApp button", "Languages, photos to prepare, texts to write", PLANS.landing.delivery],
            ["Full site with a booking calendar, deposits and automatic confirmations", "Payment method, number of room types, automatic messages", PLANS.website.delivery],
            ["Same, plus seasonal rates, calendar sync or several properties", "Booking platforms to connect, number of properties, reports", PLANS.dashboard.delivery],
          ],
        },
        links: [{ href: "/services/hotel-riad-websites", label: "What our hotel and riad websites include" }, { href: "/services/hotel-booking-systems", label: "How a hotel booking system works" }],
      },
      {
        heading: "When does the website pay for itself?",
        text: [
          `Take an example: a guest books a ${STAY.toLocaleString("en-US")} MAD stay through a platform that charges 15%. The commission is ${COMMISSION} MAD. A guest who books the same stay on your own site leaves that amount with you.`,
          "Do the sum with your own figures: look up the commission rate in your platform contract, multiply it by your average stay, then divide your website quote by the result. That is the number of direct stays that pays for the site. Card fees and advertising are extra, so leave some margin.",
        ],
      },
      {
        heading: "What to prepare before you ask for a quote",
        list: [
          "Number of rooms, and whether prices change by season",
          "Languages your guests actually speak",
          "Whether you want instant booking or a request you confirm yourself",
          "Your current booking tools and channel manager, if you have one",
          "Good photos: they matter more than any effect on the page",
        ],
      },
    ],
  },

  "crm-systems-cost-timeline-morocco": {
    updated: JOINED,
    sections: [
      {
        heading: "What changes the cost of a CRM",
        text: ["The price of a CRM follows the work behind it. These are the three usual sizes of project:"],
        table: {
          head: ["Project", "What changes the quote", "Typical delivery"],
          rows: [
            ["Admin dashboard: view and edit your data in one place", "Data sources, number of screens, user roles", PLANS.dashboard.delivery],
            ["Custom CRM: contacts, pipeline, tasks, user roles", "Sales steps, automatic reminders, number of users", PLANS.crm.delivery],
            ["Several branches, accounting links or migration of old data", "Quality of the old data, software to connect", "Set in your proposal"],
          ],
        },
        note: `Every project includes ${FREE_SUPPORT_DAYS} days of free fixes after launch.`,
        links: [{ href: "/services/crm-systems", label: "What our custom CRM includes" }],
      },
      {
        heading: "Do you need a custom CRM at all?",
        text: ["Not always. Before you ask for a quote, check the cheaper options:"],
        table: {
          head: ["Your situation", "Reasonable choice"],
          rows: [
            ["One person, a short client list", "A well-kept spreadsheet"],
            ["One computer, a standard trade such as a salon or a garage", "A ready-made desktop application"],
            ["A sales team with ordinary steps", "A monthly subscription CRM"],
            ["Your own steps, several roles, or tools that must talk to each other", "A custom CRM"],
          ],
        },
        links: [{ href: "/shop", label: "See our ready-made CRM applications for Windows" }],
      },
      {
        heading: "How to compare a custom CRM with a subscription",
        text: ["Compare the cost over three years, not the first month. For a subscription, multiply the monthly price by the number of users and by 36. For a custom CRM, add hosting and any changes you expect after launch. Then ask both sellers one question: can I export all my data if I leave?"],
      },
    ],
  },

  "7-reasons-to-choose-custom-crm-vs-excel-for-growth": {
    updated: JOINED,
    sections: [
      {
        heading: "The 7 reasons, in short",
        ordered: true,
        list: [
          "One record per client. A CRM can warn you about a duplicate; a spreadsheet lets you type the same client three times.",
          "A history of every exchange. Calls, quotes and messages sit on the client's page, not in someone's memory.",
          "Reminders. The system tells you who to call back today. A spreadsheet waits for you to look.",
          "Access by role. A salesperson sees their own clients, and the manager sees everything.",
          "Fewer accidents. One wrong sort or deleted column can scramble a spreadsheet; a CRM keeps each field in its place.",
          "Live figures. Open quotes and sales are counted for you, without rebuilding a report each month.",
          "Connections. A form on your website can create the client directly, with nobody retyping it.",
        ],
      },
      {
        heading: "When Excel is still the right choice",
        text: [
          "Stay with Excel if one person manages the list, you have few clients, and nobody needs a reminder to follow up. A CRM that nobody fills in is worth less than a tidy spreadsheet.",
          "A custom CRM is a real investment, so the need should be real too.",
        ],
        links: [{ href: "/blog/crm-systems-cost-timeline-morocco", label: "See what changes the cost of a CRM, and the cheaper options" }],
      },
      {
        heading: "How to move from Excel without losing data",
        ordered: true,
        list: [
          "Make a copy of the file and stop editing the old one.",
          "Keep one row per client and one piece of information per column.",
          "Write phone numbers the same way everywhere, for example +212 6…",
          "Remove duplicates and clients you will never contact again.",
          "Import 20 clients first, check them, then import the rest.",
        ],
      },
    ],
  },

  "on-page-seo-beginner-morocco": {
    updated: JOINED,
    sections: [
      {
        heading: "A worked example: before and after",
        text: ["Here is what on-page SEO changes on a real type of page. The restaurant is invented for the example."],
        table: {
          head: ["Element", "Before", "After"],
          rows: [
            ["Page title", "Home", "Moroccan Restaurant in Gueliz, Marrakech | Dar Example"],
            ["Description", "Welcome to our website", "Tagines, grills and vegetarian dishes in Gueliz. See the menu with prices and book a table on WhatsApp."],
            ["Main heading (H1)", "Welcome", "Moroccan restaurant in Gueliz, Marrakech"],
            ["Menu", "A PDF file", "A normal web page with dishes and prices"],
            ["Photo description (alt)", "IMG_2041", "Lamb tagine with prunes served on the terrace"],
          ],
        },
        note: "Nothing here is a trick. Each change tells Google, and the customer, what the page is about.",
      },
      {
        heading: "Check your own page in 10 minutes",
        ordered: true,
        list: [
          "Search Google for site:yourdomain.com. If a page is missing, it is probably not indexed.",
          "Read the title in the results. Does it name your service and your city?",
          "Open the page on your phone with mobile data, not Wi-Fi. Is it usable within a few seconds?",
          "Look for one main heading that says what you do.",
          "Check that your address, phone number and opening hours are written as text, not only in an image.",
          "Make sure at least two other pages of your site link to it.",
        ],
        links: [{ href: "/blog/local-business-website-seo-7-practical-optimization-tips", label: "Next step: local SEO and Google Maps" }],
      },
      {
        heading: "French, Arabic or English: one page per language",
        text: ["Do not mix languages on the same page. Give each language its own address, for example /fr/ and /ar/, translate the title and description too, and link the versions together with hreflang tags so Google shows the right one."],
      },
    ],
  },

  "reduce-payment-failure-rate-woocommerce": {
    updated: JOINED,
    sections: [
      {
        heading: "Start here: what the order status tells you",
        text: ["Before changing any setting, open WooCommerce > Orders and sort the unpaid orders by status. Each status points to a different problem."],
        table: {
          head: ["Status", "What it usually means", "What to do first"],
          rows: [
            ["Pending payment", "The customer reached the payment step and did not finish", "Try the checkout yourself on a phone, up to the bank page"],
            ["Failed", "The payment was refused or interrupted", "Read the reason in the order notes, then in your payment provider's account"],
            ["On hold", "Payment is waiting for confirmation, as with a bank transfer", "Check the money arrived, then update the order"],
            ["Paid at the bank, but still pending in the store", "The confirmation from the payment provider did not reach your site", "Check the callback address and WooCommerce > Status > Logs"],
          ],
        },
      },
      {
        heading: "Three points specific to Morocco",
        list: [
          "Currency: charge Moroccan customers in dirhams through a payment provider licensed in Morocco. A payment in foreign currency can be refused when the card is not enabled for it.",
          "The bank code: customers usually confirm a card payment with a code sent by their bank. Tell them before they pay to keep their phone nearby.",
          "Cash on delivery: offer it next to card payment. When a card is refused, the customer can still order.",
        ],
      },
      {
        heading: "A message to send after a failed payment",
        text: [
          "Send it soon after the failure, on WhatsApp or by email, and only to customers who gave you their contact details for the order:",
          "“Hello, your payment did not go through and your bank has not confirmed the order. Your basket is saved here: [link]. You can try another card or choose cash on delivery. Need help? Reply to this message.”",
        ],
        links: [{ href: "/services/online-stores", label: "Need a checkout rebuilt? See our online stores" }],
      },
    ],
  },

  "services-de-creation-de-sites-e-commerce-guide-complet": {
    updated: JOINED,
    sections: [
      {
        heading: "Ce qui fait varier le budget",
        text: [`Une première boutique en ligne est livrée en ${PLANS.ecommerce.deliveryFr}. Chez nous, le prix est fixé par écrit après un appel gratuit. Voici ce qui le fait monter :`],
        list: [
          "un catalogue long à saisir, ou des produits avec beaucoup de tailles et de couleurs ;",
          "une deuxième langue, surtout l'arabe, qui se lit de droite à gauche ;",
          "la connexion à un logiciel de stock, de caisse ou de comptabilité ;",
          "la reprise d'une ancienne boutique avec ses clients et ses commandes.",
        ],
        links: [{ href: "/fr/creation-site-ecommerce-maroc", label: "Voir notre offre de création de site e-commerce au Maroc" }],
      },
      {
        heading: "Paiement et livraison : les choix à faire au Maroc",
        table: {
          head: ["Choix", "Avantage", "À prévoir"],
          rows: [
            ["Paiement à la livraison", "Rassure un client qui ne vous connaît pas", "Confirmer la commande par téléphone ou WhatsApp pour limiter les refus de colis"],
            ["Carte bancaire", "Commande payée avant l'envoi", "Un contrat avec un établissement agréé (établissement de paiement ou banque) et des frais par transaction"],
            ["Virement", "Simple à mettre en place", "Vérifier la réception avant d'expédier"],
            ["Retrait sur place", "Aucun frais de livraison", "Des horaires clairs et un message quand la commande est prête"],
          ],
        },
      },
      {
        heading: "Le trajet d'une commande, étape par étape",
        ordered: true,
        list: [
          "Le client commande et reçoit une confirmation.",
          "Vous confirmez l'adresse et le numéro de téléphone.",
          "Vous préparez le colis et le stock se met à jour.",
          "Le transporteur prend le colis et le client reçoit le numéro de suivi.",
          "Le client paie à la livraison, sauf s'il a déjà payé en ligne.",
          "Vous pointez l'argent reçu et traitez les retours.",
        ],
        note: "Demandez à chaque prestataire de vous montrer ces six étapes dans une boutique de démonstration. C'est le meilleur moyen de comparer deux devis.",
      },
    ],
  },

  "riad-booking-website-cut-ota-commissions": {
    updated: JOINED,
    sections: [
      {
        heading: "What a direct booking page needs",
        text: ["A guest who already likes your riad should be able to book in a few minutes, on a phone. Check these points on your own site:"],
        list: [
          "The first screen says what the riad is and where it is, and has one clear booking button.",
          "The guest sees free rooms and the total price before giving any personal detail.",
          "The form asks only for what you need: dates, number of guests, name, email or phone.",
          "Cancellation rules and the deposit amount are written next to the button, not in a separate document.",
          "Photos show the real rooms, the courtyard and the terrace.",
          "A WhatsApp button helps guests who have a question before they pay.",
          "A confirmation arrives straight away, with your address and how to find the riad in the medina.",
        ],
        links: [{ href: "/services/hotel-riad-websites", label: "See what our hotel and riad websites include" }],
      },
      {
        heading: "Do you have to leave Booking.com?",
        text: ["No. The platforms bring guests who have never heard of you. Your own site is for the others: guests who come back, friends they send, and people who saw you on a platform and then search for your name on Google. Give them a simple reason to book with you, such as a free airport transfer or breakfast on the terrace, and check that your platform contract allows it."],
      },
    ],
  },

  "multilingual-riad-website-morocco-seo": {
    updated: JOINED,
    sections: [
      {
        heading: "Booking in two languages: what to check",
        text: ["Many riad sites translate the home page and forget the booking steps. Go through a full booking in each language and look at these points:"],
        list: [
          "The language button keeps the guest on the same page, with the same dates and the same room.",
          "Room names, cancellation rules and error messages are translated, not only the menus.",
          "The confirmation email arrives in the language the guest used.",
          "Prices show the currency clearly. If you show euros for information, say which currency is charged.",
          "Dates cannot be misread: write “5 March” rather than “05/03”.",
          "A person has read every page. Automatic translation often gets room types and food wrong.",
        ],
        links: [{ href: "/multilingual-website-design", label: "How we build multilingual websites" }],
      },
    ],
  },

  "tour-booking-landing-page-morocco": {
    updated: JOINED,
    sections: [
      {
        heading: "What travelers want to know before they book",
        text: ["Put these answers on the tour page itself, near the booking button:"],
        list: [
          "Departure point, start time and total duration",
          "What the price includes, and what is paid on the spot",
          "Group size, or whether the tour is private",
          "Level of difficulty and minimum age",
          "Pick-up from the hotel or riad, and the area covered",
          "Languages the guide speaks",
          "Cancellation rules, including bad weather",
        ],
      },
      {
        heading: "One tour, two languages",
        text: ["French and English visitors need the same facts, but not a word-for-word copy. Give each language its own page with its own title, keep the layout the same so your team can update both, and translate the form and the confirmation message too. Then link the two versions with hreflang tags, so Google shows the right one."],
        links: [{ href: "/services/tour-reservations", label: "See our online tour reservation system" }],
      },
    ],
  },

  "local-business-website-seo-7-practical-optimization-tips": {
    updated: JOINED,
    sections: [
      {
        heading: "The 7 tips",
        ordered: true,
        list: [
          "Complete your Google Business Profile: right category, opening hours, phone number, photos and a link to your site.",
          "Write your name, address and phone number the same way on your site, on Google and on social networks.",
          "Name your service and your city in the page title, for example “Dentist in Gueliz, Marrakech”.",
          "Give each main service its own page. One long page for ten services is hard to find on Google.",
          "Ask customers for a review after a good experience, and answer every review, even the bad ones. Never buy reviews.",
          "Make the site quick on a phone with mobile data: lighter photos, a button to call and one for WhatsApp.",
          "Get mentioned by real local partners: a supplier, an association, a neighboring hotel, the local press.",
        ],
        note: "Start with the first two. They cost nothing and take about an hour.",
      },
    ],
  },

  "ai-document-privacy-morocco": {
    updated: JOINED,
    sections: [
      {
        heading: "What Moroccan law says",
        text: [
          "In Morocco, personal data is covered by law 09-08, and the authority in charge is the CNDP. The law applies to client names, phone numbers, identity documents and medical or booking details, including when they sit in a file you give to an AI tool.",
          "Two points matter most here. Processing personal data generally has to be notified to the CNDP. Sending it abroad has its own rules and can need authorization first, and many AI tools keep files on servers outside Morocco. Ask the CNDP or a lawyer about your own case before you start.",
        ],
        links: [{ href: "https://www.cndp.ma", label: "Official CNDP website" }],
      },
      {
        heading: "Before you upload a client file to an AI tool",
        ordered: true,
        list: [
          "Ask if you need the whole file. Often one paragraph is enough.",
          "Remove names, ID numbers, phone numbers and signatures.",
          "Read in the settings whether your files can be used to train the tool, and turn that off if you can.",
          "Check how long files are kept and how to delete them.",
          "Use a business account your company controls, not an employee's personal account.",
          "Write a short rule for your team: what may be uploaded, and what may not.",
        ],
      },
    ],
  },
};

// "Keep reading" links by topic. The CRM suggests the newest posts whatever
// the subject, so older posts got almost no internal links. Every post is
// linked from at least two others. A post missing here uses the CRM's list.
export const BLOG_RELATED: Record<string, string[]> = {
  "riad-website-cost-marrakesh": ["riad-booking-website-cut-ota-commissions", "multilingual-riad-website-morocco-seo", "website-cost-morocco", "local-business-website-seo-7-practical-optimization-tips"],
  "riad-booking-website-cut-ota-commissions": ["riad-website-cost-marrakesh", "multilingual-riad-website-morocco-seo", "tour-booking-landing-page-morocco"],
  "multilingual-riad-website-morocco-seo": ["riad-booking-website-cut-ota-commissions", "riad-website-cost-marrakesh", "tour-booking-landing-page-morocco"],
  "secure-client-portal-riads-marrakesh": ["multilingual-riad-website-morocco-seo", "ai-document-privacy-morocco", "crm-systems-cost-timeline-morocco", "riad-booking-website-cut-ota-commissions"],
  "tour-booking-landing-page-morocco": ["riad-booking-website-cut-ota-commissions", "landing-page-mistakes-avoid-errors", "multilingual-riad-website-morocco-seo"],
  "website-cost-morocco": ["landing-page-vs-website-morocco", "riad-website-cost-marrakesh", "crm-systems-cost-timeline-morocco"],
  "custom-web-development-for-business-growth": ["website-cost-morocco", "crm-systems-cost-timeline-morocco", "7-reasons-to-choose-custom-crm-vs-excel-for-growth", "reduce-payment-failure-rate-woocommerce"],
  "landing-page-vs-website-morocco": ["landing-page-mistakes-avoid-errors", "website-cost-morocco", "on-page-seo-beginner-morocco"],
  "landing-page-mistakes-avoid-errors": ["landing-page-vs-website-morocco", "riad-booking-website-cut-ota-commissions", "on-page-seo-beginner-morocco", "reduce-payment-failure-rate-woocommerce"],
  "on-page-seo-beginner-morocco": ["local-business-website-seo-7-practical-optimization-tips", "landing-page-mistakes-avoid-errors", "landing-page-vs-website-morocco", "multilingual-riad-website-morocco-seo"],
  "local-business-website-seo-7-practical-optimization-tips": ["on-page-seo-beginner-morocco", "website-cost-morocco", "landing-page-vs-website-morocco", "landing-page-mistakes-avoid-errors"],
  "crm-systems-cost-timeline-morocco": ["7-reasons-to-choose-custom-crm-vs-excel-for-growth", "website-cost-morocco", "ai-document-privacy-morocco"],
  "7-reasons-to-choose-custom-crm-vs-excel-for-growth": ["crm-systems-cost-timeline-morocco", "ai-document-privacy-morocco", "local-business-website-seo-7-practical-optimization-tips"],
  "ai-document-privacy-morocco": ["7-reasons-to-choose-custom-crm-vs-excel-for-growth", "crm-systems-cost-timeline-morocco", "on-page-seo-beginner-morocco"],
  "reduce-payment-failure-rate-woocommerce": ["landing-page-mistakes-avoid-errors", "website-cost-morocco", "landing-page-vs-website-morocco"],
  "meilleure-agence-web-design-2026-choisir-le-bon-partenaire": ["services-de-creation-de-sites-e-commerce-guide-complet", "crm-immobilier-au-maroc-comment-choisir-en-2027", "claude-ai-au-maroc-nouveautes-prix-et-usages-en-2026"],
  "services-de-creation-de-sites-e-commerce-guide-complet": ["meilleure-agence-web-design-2026-choisir-le-bon-partenaire", "claude-ai-au-maroc-nouveautes-prix-et-usages-en-2026", "crm-immobilier-au-maroc-comment-choisir-en-2027"],
  "tendances-du-marketing-digital-en-2026": ["meilleure-agence-web-design-2026-choisir-le-bon-partenaire", "services-de-creation-de-sites-e-commerce-guide-complet"],
  "crm-immobilier-au-maroc-comment-choisir-en-2027": ["claude-ai-au-maroc-nouveautes-prix-et-usages-en-2026", "meilleure-agence-web-design-2026-choisir-le-bon-partenaire", "services-de-creation-de-sites-e-commerce-guide-complet"],
  "claude-ai-au-maroc-nouveautes-prix-et-usages-en-2026": ["crm-immobilier-au-maroc-comment-choisir-en-2027", "services-de-creation-de-sites-e-commerce-guide-complet", "meilleure-agence-web-design-2026-choisir-le-bon-partenaire"],
};

/** The later of the CRM date and the date this site's own sections changed. */
export function blogUpdatedAt(slug: string, crmDate: string | null | undefined): string | undefined {
  const own = BLOG_EXTRAS[slug]?.updated;
  if (!own) return crmDate || undefined;
  return crmDate && crmDate.slice(0, 10) > own ? crmDate : own;
}
