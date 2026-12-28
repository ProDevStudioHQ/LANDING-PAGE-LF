// Site-wide contact & booking settings. Change them here, not in components.
import { WHATSAPP_NUMBER } from "@/lib/schema";
import { PLANS, formatUsd } from "@/config/pricing";
export { SITE_URL, BUSINESS_PHONE, WHATSAPP_NUMBER } from "@/lib/schema";

export const CONTACT_EMAIL = "hello@digitalstudiolf.online";

// Response-time promise shown on /contact (owner's contact-page SOP, 2026-11-29).
// The 24-hour ceiling is the promise used sitewide; the 2-hour figure applies
// during working hours only. Change both here if the commitment changes.
export const RESPONSE_TIME = {
  working: "Replies within 2 hours during working hours",
  ceiling: "always within 24 hours",
  hours: "Monday – Friday · 09:00 – 18:00 (GMT+1)",
} as const;

// TODO(owner): replace with your real Calendly (or Cal.com) booking link.
// Used by the Enterprise "Book a Strategy Call" button and any "Book a call" CTA.
export const BOOKING_URL = "https://calendly.com/digitalstudiolf/strategy-call";

/** Pre-filled WhatsApp chat link. */
export function whatsappHref(text = "Hi Digital Studio LF, I'd like a quote for my project."): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

// ── Homepage SEO copy (built from the pricing config so it can't drift) ──
export const HOME_DESCRIPTION = `Web design agency in Marrakech, Morocco. Websites from ${formatUsd(PLANS.landing.fromUsd!)}, online stores from ${formatUsd(PLANS.ecommerce.fromUsd!)}, CRMs from ${formatUsd(PLANS.crm.fromUsd!)}. Fixed price, free quote in 24h.`;
/** Shorter variant for social cards (≤ ~125 chars). */
export const HOME_SOCIAL_DESCRIPTION = `Websites from ${formatUsd(PLANS.landing.fromUsd!)}, online stores from ${formatUsd(PLANS.ecommerce.fromUsd!)}, CRMs from ${formatUsd(PLANS.crm.fromUsd!)}. Free quote in 24h.`;
