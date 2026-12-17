// Announcement bar (top of every page). Edit messages here — nothing else.
//
//  - `id`: change it whenever you change the messages, so visitors who closed
//    the old bar see the new one (dismissal is remembered per id).
//  - `endsOn` (YYYY-MM-DD, optional): the bar disappears after that day
//    (checked at build/revalidate on the server AND in the browser).
//  - 1 message = static. 2–3 messages = soft fade rotation every 5 s
//    (no rotation with prefers-reduced-motion).
//  - Real offers only. A dated promotion also goes in PROMOTION in pricing.ts.

import { PROMOTION } from "@/config/pricing";

export type AnnouncementMessage = { text: string; linkLabel: string; href: string };

export type Announcement = {
  id: string;
  endsOn?: string;
  messages: Record<"en" | "fr", AnnouncementMessage[]>;
};

export const ANNOUNCEMENT: Announcement | null = {
  id: "consult-2026-11",
  endsOn: PROMOTION?.endsOn,
  messages: {
    en: [
      { text: "🎉 Free 30-min consultation + quote in 24h", linkLabel: "Book now", href: "/#contact" },
      { text: "💬 Talk to us on WhatsApp in English, French or Arabic", linkLabel: "Chat now", href: "/contact" },
    ],
    fr: [
      { text: "🎉 Consultation gratuite de 30 min + devis sous 24h", linkLabel: "Réserver", href: "/fr/contact" },
      { text: "💬 Écrivez-nous sur WhatsApp en français, anglais ou arabe", linkLabel: "Discuter", href: "/fr/contact" },
    ],
  },
};

/** True when the announcement exists and its end date (if any) has not passed. */
export function isAnnouncementActive(a: Announcement | null, now = new Date()): a is Announcement {
  if (!a) return false;
  if (!a.endsOn) return true;
  return now <= new Date(`${a.endsOn}T23:59:59`);
}

export const ANNOUNCEMENT_STORAGE_KEY = "dslf_announcement_dismissed";

/** Inline pre-paint script (root layout <head>): hides the bar before first
 *  paint for visitors who already closed this announcement id. While a CRM
 *  promotion banner shows, its id (promo-<n>) is the one checked, so closing
 *  the usual bar never hides a new promotion. */
export function announcementDismissScript(promoId?: string | null): string {
  const current = promoId || ANNOUNCEMENT?.id;
  if (!current) return "";
  const id = JSON.stringify(current);
  const key = JSON.stringify(ANNOUNCEMENT_STORAGE_KEY);
  return `try{if(localStorage.getItem(${key})===${id})document.documentElement.setAttribute("data-ann-dismissed","")}catch(e){}`;
}
