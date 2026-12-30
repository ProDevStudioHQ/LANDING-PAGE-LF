// Site-wide contact & booking settings. Change them here, not in components.
import { WHATSAPP_NUMBER } from "@/lib/schema";
export { SITE_URL, BUSINESS_PHONE, WHATSAPP_NUMBER } from "@/lib/schema";

export const CONTACT_EMAIL = "hello@digitalstudiolf.online";

// Response-time promise shown on /contact (owner's contact-page SOP, 2026-11-29).
// The 24-hour ceiling is the promise used sitewide; the 2-hour figure applies
// during working hours only. Change both here if the commitment changes.
export const RESPONSE_TIME = {
  working: "Replies within 2 hours during working hours",
  ceiling: "always within 24 hours",
  hours: "Monday – Friday · 09:00 – 18:00 (GMT)",
  hoursFr: "Lundi – vendredi · 9 h – 18 h (GMT)",
} as const;

// The old Calendly link answered 404 (audit, 30 Dec 2026), so this opens the
// contact page. TODO(owner): put a real booking link here if you have one.
// Used by the Enterprise "Book a Strategy Call" button and any "Book a call" CTA.
export const BOOKING_URL = "/contact";

/** Pre-filled WhatsApp chat link. */
export function whatsappHref(text = "Hi Digital Studio LF, I'd like a quote for my project."): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

// ── Homepage SEO copy ──
export const HOME_DESCRIPTION = "Web design agency in Marrakech, Morocco. Custom websites, online stores, booking systems and CRMs in English, French and Arabic. Free quote in 24h.";
/** Shorter variant for social cards (≤ ~125 chars). */
export const HOME_SOCIAL_DESCRIPTION = "Custom websites, online stores, booking systems and CRMs for businesses in Morocco. Free quote in 24h.";
