// Client side of the one website lead pipeline: every form posts to
// /api/contact, which forwards to the CRM and emails the studio. This adds the
// visit's UTMs (kept in sessionStorage, src/lib/ga.ts) and fires generate_lead
// only after the server has answered ok.

import { getUtm } from "./ga";
import { trackFormSubmit, trackGenerateLead } from "./analytics";
import { identifyVisitor } from "./tracker";

export type LeadFields = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  business?: string;
  projectType?: string;
  budget?: string;
  message?: string;
  /** /contact project-quote form only (optional everywhere). */
  country?: string;
  preferredContact?: string;
  /** Precise service label; projectType stays the CRM grouping value. */
  service?: string;
  /** Quote forms: when they want to start ("Within 1 month"…). */
  start?: string;
  /** Quote forms: their current website, if any ("website" is the honeypot). */
  currentSite?: string;
  /** Page language ("en" | "fr"), noted on the CRM lead. */
  language?: string;
  /** Milliseconds from form render to submit; the API drops instant (bot) posts. */
  elapsedMs?: number;
  /** Honeypot value (must stay empty for real visitors). */
  website?: string;
};

export async function submitWebsiteLead(
  fields: LeadFields,
  formId: string,
): Promise<{ ok: true } | { ok: false; error: string; network?: boolean }> {
  // One request per form at a time: a double-click or a second Enter while the
  // first request is in flight never posts (or counts) the lead twice.
  if (inFlight.has(formId)) return { ok: false, error: "", network: false };
  inFlight.add(formId);
  try {
    return await send(fields, formId);
  } finally {
    inFlight.delete(formId);
  }
}

const inFlight = new Set<string>();

async function send(
  fields: LeadFields,
  formId: string,
): Promise<{ ok: true } | { ok: false; error: string; network?: boolean }> {
  const utm = getUtm();
  let res: Response;
  try {
    res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...fields,
        formId,
        pageUrl: window.location.origin + window.location.pathname,
        referrer: document.referrer || "",
        utmSource: utm.utm_source,
        utmMedium: utm.utm_medium,
        utmCampaign: utm.utm_campaign,
        utmTerm: utm.utm_term,
        utmContent: utm.utm_content,
      }),
    });
  } catch {
    return { ok: false, error: "", network: true };
  }
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) return { ok: false, error: data.error || "" };

  // The server answers ok to honeypot (bot) posts without storing them: not a lead.
  if (!fields.website) {
    trackGenerateLead({ formId, service: fields.projectType, budget: fields.budget, utmCampaign: utm.utm_campaign });
    trackFormSubmit({ formId, formType: "lead" });
  }
  if (fields.email) void identifyVisitor(fields.email);
  return { ok: true };
}
