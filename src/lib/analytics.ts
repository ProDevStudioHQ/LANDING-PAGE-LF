// Centralised GA4 conversion events (GA4 conversion-tracking SOP).
//
// Transport is the existing gaEvent() in ./ga — it reuses the one gtag.js
// install from Analytics.tsx (G-HK99HXQ451) and queues events fired before
// gtag loads. This file never loads a script or calls gtag("config").
//
// Privacy rule for every function here: no email address, phone number,
// WhatsApp message, name or free text typed by a visitor is ever sent.
// Link URLs are reduced to scheme/host, and link text is scrubbed.

import { gaEvent } from "./ga";

type Primitive = string | number | boolean;
export type EventParams = Record<string, Primitive | undefined | null>;

const EVENT_NAME = /^[a-z][a-z0-9_]{0,39}$/;
const PARAM_NAME = /^[a-z][a-z0-9_]{0,39}$/;
const MAX_VALUE_LEN = 100; // GA4 limit for event parameter values

const EMAIL_RE = /[^\s@]+@[^\s@]+\.[^\s@]+/g;
// 7+ digits with optional spaces/dots/dashes/brackets/plus: phone-like.
const PHONE_RE = /\+?\d[\d\s().-]{5,}\d/g;

/** Remove email addresses (and, for visible text, phone numbers); trim; cap length. */
export function scrubText(v: string, phones = false): string {
  let s = v.replace(EMAIL_RE, "[email]");
  if (phones) s = s.replace(PHONE_RE, "[phone]");
  return s
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_VALUE_LEN);
}

function cleanParams(params: EventParams): Record<string, Primitive> {
  const out: Record<string, Primitive> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v == null || !PARAM_NAME.test(k)) continue;
    if (typeof v === "string") {
      // Phone scrub only on visible text: ids, paths and dated UTMs keep digits.
      const s = scrubText(v, k === "link_text");
      if (s) out[k] = s;
    } else if (typeof v === "number") {
      if (Number.isFinite(v)) out[k] = v;
    } else if (typeof v === "boolean") {
      out[k] = v;
    }
  }
  return out;
}

/* ── Duplicate guard ──
   One click / one success = one event. A double-tap, a duplicated handler or
   a re-render that fires the same event with the same key inside the window
   is dropped. */
const recent = new Map<string, number>();
function isDuplicate(key: string, windowMs: number): boolean {
  const now = Date.now();
  const last = recent.get(key);
  if (last !== undefined && now - last < windowMs) return true;
  recent.set(key, now);
  if (recent.size > 100) {
    for (const [k, t] of recent) if (now - t > 60_000) recent.delete(k);
  }
  return false;
}

function page(): string {
  return typeof window === "undefined" ? "" : window.location.pathname;
}

/** Validated, PII-scrubbed GA4 event. Returns false if it was not sent. */
export function trackEvent(eventName: string, parameters: EventParams = {}): boolean {
  if (typeof window === "undefined" || !EVENT_NAME.test(eventName)) return false;
  gaEvent(eventName, cleanParams(parameters));
  return true;
}

/* ── Links ── */

type LinkKind = "whatsapp" | "email" | "phone";

/** Which contact channel a link opens, or null. WhatsApp *share* links
    (wa.me/?text=… with no number, ShareButtons) are not contact clicks. */
export function contactLinkKind(href: string | null | undefined): LinkKind | null {
  if (!href) return null;
  const h = href.trim();
  if (/^mailto:/i.test(h)) return "email";
  if (/^tel:/i.test(h)) return "phone";
  try {
    const u = new URL(h, "https://digitalstudiolf.online");
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "wa.me") return /^\/\d{6,}/.test(u.pathname) ? "whatsapp" : null;
    if (host === "api.whatsapp.com" || host === "web.whatsapp.com" || host === "whatsapp.com") {
      return u.searchParams.get("phone") ? "whatsapp" : null;
    }
  } catch {}
  return null;
}

/** Only the scheme + host — never the number, the address or the prefilled message. */
function safeLinkUrl(href: string): { link_url: string; link_domain: string } {
  if (/^mailto:/i.test(href)) return { link_url: "mailto:", link_domain: "" };
  if (/^tel:/i.test(href)) return { link_url: "tel:", link_domain: "" };
  try {
    const u = new URL(href, window.location.origin);
    return { link_url: `${u.protocol}//${u.hostname}/`, link_domain: u.hostname };
  } catch {
    return { link_url: "", link_domain: "" };
  }
}

type LinkContext = { text?: string; location?: string };

function trackContactClick(eventName: string, url: string, ctx: LinkContext): boolean {
  const { link_url, link_domain } = safeLinkUrl(url);
  if (isDuplicate(`${eventName}|${link_url}|${ctx.location || ""}`, 1000)) return false;
  return trackEvent(eventName, {
    link_url,
    link_domain: link_domain || undefined,
    link_text: ctx.text,
    cta_location: ctx.location,
    page: page(),
  });
}

export function trackWhatsAppClick(url: string, ctx: LinkContext = {}): boolean {
  // The one WhatsApp event (25 Dec 2026): it used to go out twice per click, as
  // click_whatsapp here and as whatsapp_click from src/lib/tracker.ts.
  return trackContactClick("whatsapp_click", url, ctx);
}

export function trackEmailClick(url: string, ctx: LinkContext = {}): boolean {
  return trackContactClick("click_email", url, ctx);
}

export function trackPhoneClick(url: string, ctx: LinkContext = {}): boolean {
  return trackContactClick("click_phone", url, ctx);
}

/* ── Quote CTAs ──
   A link to a quote form: /#contact, /contact, /fr/contact, /start, /fr/start,
   or /?plan=… (pre-selects the service in the homepage form). */
export function isQuoteHref(href: string | null | undefined): boolean {
  if (!href || typeof window === "undefined") return false;
  try {
    const u = new URL(href, window.location.origin);
    if (u.origin !== window.location.origin) return false;
    const p = u.pathname.replace(/\/+$/, "") || "/";
    if (["/contact", "/fr/contact", "/start", "/fr/start"].includes(p)) return true;
    if ((p === "/" || p === "/fr") && (u.hash === "#contact" || u.searchParams.has("plan"))) return true;
  } catch {}
  return false;
}

export function trackGetQuoteClick(href: string, ctx: LinkContext = {}): boolean {
  let destination = "";
  try {
    const u = new URL(href, window.location.origin);
    destination = u.pathname + (u.hash === "#contact" ? "#contact" : "");
  } catch {}
  if (isDuplicate(`click_get_quote|${destination}|${ctx.location || ""}`, 1000)) return false;
  return trackEvent("click_get_quote", {
    link_text: ctx.text,
    cta_location: ctx.location,
    destination,
    page: page(),
  });
}

/* ── Forms ── */

/** Successful lead only — call after the server confirmed the submission. */
export function trackGenerateLead(parameters: {
  formId: string;
  service?: string;
  /** Free text the visitor typed; never sent, only whether it was filled in. */
  budget?: string;
  utmCampaign?: string;
}): boolean {
  if (isDuplicate(`generate_lead|${parameters.formId}`, 5000)) return false;
  // No currency/value: there is no genuine monetary value per lead.
  return trackEvent("generate_lead", {
    form_id: parameters.formId,
    lead_source: `website_${parameters.formId}`,
    service: parameters.service,
    // The budget is free text a visitor types, so it could hold a name or a phone
    // number: only whether one was given is sent. The CRM lead has the text.
    budget: parameters.budget ? "(given)" : "(none)",
    utm_campaign: parameters.utmCampaign || "(none)",
    page: page(),
  });
}

/** Diagnostic: any form the server accepted (leads and newsletter alike).
    Named form_submit_success, not form_submit, so it cannot collide with
    GA4 Enhanced Measurement's automatic form_submit (which fires on every
    submit attempt, failures included). */
export function trackFormSubmit(parameters: { formId: string; formType: "lead" | "newsletter" }): boolean {
  if (isDuplicate(`form_submit_success|${parameters.formId}`, 5000)) return false;
  return trackEvent("form_submit_success", {
    form_id: parameters.formId,
    form_type: parameters.formType,
    page: page(),
  });
}

/* ── Services ── */

export function trackViewService(parameters: { slug: string; name?: string }): boolean {
  return trackEvent("view_service", {
    service_slug: parameters.slug,
    service_name: parameters.name,
    page: page(),
  });
}

/** The visitor picked a service in a quote form (fixed option list, not free text). */
export function trackSelectService(parameters: { service: string; formId: string }): boolean {
  if (isDuplicate(`select_service|${parameters.formId}|${parameters.service}`, 1000)) return false;
  return trackEvent("select_service", {
    service: parameters.service,
    form_id: parameters.formId,
    page: page(),
  });
}
