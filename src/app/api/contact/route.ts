import { NextResponse } from "next/server";
import { isValidBudget } from "@/config/pricing";

const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const TO_EMAIL = "digitalstudiolf@gmail.com";
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const SITE_URL = "https://digitalstudiolf.online";

// Budget is free text the visitor types (any amount, any currency), capped at
// BUDGET_MAX_LENGTH by isValidBudget in src/config/pricing.ts.

// Rate limit: at most RATE_MAX accepted posts per IP per RATE_WINDOW_MS.
// In memory, so it is per server process — enough for one Node instance and
// a first line against form spam (the honeypot and timing check are the others).
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(k);
  }
  return false;
}

function clientIp(req: Request): string {
  const h = req.headers;
  return (
    h.get("cf-connecting-ip") ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown"
  );
}

// Forms that send elapsedMs (time from render to submit) and come in faster
// than this were filled by a script: answered ok, not stored, like the honeypot.
const MIN_FILL_MS = 2500;

// The one lead pipeline for every website form (/contact, /fr/contact, the
// homepage form, /start). formId tells them apart in the CRM note and email.
type Payload = {
  name: string;
  email: string;
  phone: string;
  company: string;
  business: string;
  country: string;
  preferredContact: string;
  service: string;
  projectType: string;
  budget: string;
  message: string;
  formId: string;
  language: string;
  start: string;
  currentSite: string;
  pageUrl: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
};

function escape(s: string): string {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function str(v: unknown, max = 200): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

const CRM_LEADS_URL =
  process.env.CRM_LEADS_URL || "https://crm.digitalstudiolf.online/api/public/leads";

// The CRM lead stores name/email/phone/company/utmSource/utmMedium/utmCampaign
// as fields. Everything else it has no column for (what the business does, the
// form, utm_term/utm_content) is prefixed onto the message so nothing is lost.
function crmMessage(p: Payload): string {
  const lines = [
    p.formId && `Form: ${p.formId}`,
    p.language && `Language: ${p.language}`,
    p.company && `Business / Company: ${p.company}`,
    p.business && `What the business does: ${p.business}`,
    p.country && `Country: ${p.country}`,
    p.service && `Service requested: ${p.service}`,
    p.start && `Wants to start: ${p.start}`,
    p.currentSite && `Current website: ${p.currentSite}`,
    p.preferredContact && `Preferred contact: ${p.preferredContact}`,
    p.phone && `WhatsApp / phone: ${p.phone}`,
    p.utmTerm && `utm_term: ${p.utmTerm}`,
    p.utmContent && `utm_content: ${p.utmContent}`,
  ].filter(Boolean);
  const body = p.message || "(no message)";
  return lines.length ? `${lines.join("\n")}\n\n${body}` : body;
}

// Forward the inquiry to the CRM so it appears under "Landing Page Leads".
// Server-to-server (no CORS). Non-fatal: a CRM hiccup must not break the form.
async function forwardToCrm(p: Payload): Promise<void> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const apiKey = process.env.CRM_PUBLIC_API_KEY;
  if (apiKey) {
    headers["x-api-key"] = apiKey;
  } else {
    console.warn("[contact] CRM_PUBLIC_API_KEY is NOT set on the landing app — the CRM will reject the lead with 401. Add it in Dokploy env.");
  }
  try {
    const res = await fetch(CRM_LEADS_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        name: p.name,
        email: p.email,
        phone: p.phone || undefined,
        company: p.company || undefined,
        source: "contact_form",
        projectType: p.projectType || "",
        planInterest: p.budget || "", // shows as "Plan Interest" in the CRM
        message: crmMessage(p),
        pageUrl: p.pageUrl || `${SITE_URL}/#contact`,
        referrer: p.referrer || `${SITE_URL}/`,
        utmSource: p.utmSource || undefined,
        utmMedium: p.utmMedium || undefined,
        utmCampaign: p.utmCampaign || undefined,
      }),
    });
    if (!res.ok) {
      console.error("[contact] CRM forward failed", res.status, await res.text().catch(() => ""));
    }
  } catch (e) {
    console.error("[contact] CRM forward error", e);
  }
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill "website". Bots that do get a
  // normal-looking success response, and nothing is stored or emailed.
  if (str(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }
  if (typeof body.elapsedMs === "number" && body.elapsedMs >= 0 && body.elapsedMs < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }
  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few minutes, or message us on WhatsApp" },
      { status: 429, headers: { "Retry-After": String(RATE_WINDOW_MS / 1000) } },
    );
  }

  const name = str(body.name, 120);
  const email = str(body.email, 254);
  const rawPhone = str(body.phone, 40).replace(/[^\d+()\s.-]/g, "");
  // Either an email or a WhatsApp/phone number is required (the homepage form
  // has one "Email or WhatsApp" field). Message is optional: /start asks for
  // "what you need" (projectType) instead of free text.
  if (!name || (!email && !rawPhone)) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  if (!email && rawPhone.replace(/\D/g, "").length < 8) {
    return NextResponse.json({ error: "Invalid phone number" }, { status: 400 });
  }
  const budget = str(body.budget, 60);
  // Empty is allowed: the footer newsletter and /start post without a budget.
  if (!isValidBudget(budget)) {
    return NextResponse.json({ error: "Budget is too long" }, { status: 400 });
  }

  // Only our own pages are accepted as pageUrl; anything else falls back.
  const rawPageUrl = str(body.pageUrl, 300);
  const pageUrl = rawPageUrl.startsWith(`${SITE_URL}/`) ? rawPageUrl : "";

  const payload: Payload = {
    name,
    email,
    phone: rawPhone,
    company: str(body.company, 160),
    business: str(body.business, 300),
    // Optional fields from the /contact project-quote form. Older forms don't
    // send them; preferredContact is limited to the three offered values.
    country: str(body.country, 80),
    preferredContact: ["WhatsApp", "Phone Call", "Email"].includes(str(body.preferredContact, 20))
      ? str(body.preferredContact, 20)
      : "",
    service: str(body.service, 80),
    projectType: str(body.projectType, 60),
    budget,
    message: str(body.message, 5000),
    formId: str(body.formId, 40).replace(/[^\w-]/g, ""),
    start: str(body.start, 40),
    currentSite: str(body.currentSite, 200),
    language: ["en", "fr", "ar"].includes(str(body.language, 5)) ? str(body.language, 5) : "",
    pageUrl,
    referrer: str(body.referrer, 500),
    utmSource: str(body.utmSource, 100),
    utmMedium: str(body.utmMedium, 100),
    utmCampaign: str(body.utmCampaign, 100),
    utmTerm: str(body.utmTerm, 100),
    utmContent: str(body.utmContent, 100),
  };

  // Always push the lead into the CRM (independent of email delivery).
  await forwardToCrm(payload);

  if (!RESEND_API_KEY) {
    console.warn("[contact] RESEND_API_KEY not set — CRM forwarded, email skipped");
    return NextResponse.json({ ok: true, dev: true });
  }

  const p = payload;
  const subject = `New inquiry — ${p.projectType || "Project"}${p.company ? ` · ${p.company}` : ""} (${p.budget || "no budget"})${p.formId ? ` [${p.formId}]` : ""}`;
  const utm = [p.utmSource, p.utmMedium, p.utmCampaign, p.utmTerm, p.utmContent].some(Boolean)
    ? `source=${p.utmSource || "—"} · medium=${p.utmMedium || "—"} · campaign=${p.utmCampaign || "—"} · term=${p.utmTerm || "—"} · content=${p.utmContent || "—"}`
    : "—";
  const html = `
    <h2>New project inquiry</h2>
    <p><strong>Name:</strong> ${escape(p.name)}</p>
    <p><strong>Email:</strong> ${escape(p.email)}</p>
    <p><strong>WhatsApp / phone:</strong> ${escape(p.phone || "—")}</p>
    <p><strong>Business / Company:</strong> ${escape(p.company || "—")}</p>
    <p><strong>What the business does:</strong> ${escape(p.business || "—")}</p>
    <p><strong>Country:</strong> ${escape(p.country || "—")}</p>
    <p><strong>What they need:</strong> ${escape(p.projectType || "—")}${p.service ? ` · ${escape(p.service)}` : ""}</p>
    <p><strong>Wants to start:</strong> ${escape(p.start || "—")}</p>
    <p><strong>Current website:</strong> ${escape(p.currentSite || "—")}</p>
    <p><strong>Preferred contact:</strong> ${escape(p.preferredContact || "—")}</p>
    <p><strong>Budget:</strong> ${escape(p.budget || "—")}</p>
    <p><strong>Form:</strong> ${escape(p.formId || "—")}${p.language ? ` (${escape(p.language)})` : ""} · ${escape(p.pageUrl || "—")}</p>
    <p><strong>Campaign:</strong> ${escape(utm)}</p>
    <p><strong>Project details:</strong></p>
    <p>${escape(p.message || "—").replace(/\n/g, "<br>")}</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Digital Studio LF <${FROM_EMAIL}>`,
        to: TO_EMAIL,
        reply_to: p.email,
        subject,
        html,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("[contact] resend error", res.status, err);
      return NextResponse.json({ error: "Email service failed" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] send failed", e);
    return NextResponse.json({ error: "Send failed" }, { status: 500 });
  }
}
