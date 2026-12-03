"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { submitWebsiteLead } from "@/lib/lead";
import { trackSelectService } from "@/lib/analytics";
import { BUDGET_MAX_LENGTH, projectTypeFromPlanParam } from "@/config/pricing";
import { whatsappHref } from "@/config/site";

// Short quote form (homepage hero; industry pages reuse it with a pre-selected
// service). Six fields: name, email OR WhatsApp, what they need, when they want
// to start, budget (free text) and current website. It posts through the one
// lead pipeline (submitWebsiteLead → /api/contact → CRM + email), so GA4
// generate_lead (service + budget), UTMs, the honeypot and the rate limit work
// exactly as on the other forms. On success it stays on the page and offers
// WhatsApp as the fast follow-up.

/** `id` is stable (analytics, pre-selection); `projectType` is the value the
    CRM groups on (same list as ContactForm / ProjectQuoteForm). */
export const HERO_NEEDS = [
  { id: "website", projectType: "Website" },
  { id: "redesign", projectType: "Website" },
  { id: "booking", projectType: "Booking System" },
  { id: "ecommerce", projectType: "E-commerce" },
  { id: "crm", projectType: "CRM" },
  { id: "automation", projectType: "Other" },
  { id: "unsure", projectType: "Other" },
] as const;
export type HeroNeed = (typeof HERO_NEEDS)[number]["id"];

const STARTS = ["asap", "1month", "1to3months", "looking"] as const;

const COPY = {
  en: {
    title: "Get a free quote",
    intro: "Tell us what you need. We reply within 24 hours.",
    name: "Your name",
    contact: "Email or WhatsApp",
    contactPlaceholder: "you@company.com",
    need: "What do you need?",
    needs: {
      website: "New website",
      redesign: "Redesign of my website",
      booking: "Online booking",
      ecommerce: "E-commerce",
      crm: "CRM / dashboard",
      automation: "Automation",
      unsure: "Not sure yet",
    } as Record<HeroNeed, string>,
    start: "When to start?",
    startChoose: "Choose",
    starts: { asap: "As soon as possible", "1month": "Within 1 month", "1to3months": "In 1–3 months", looking: "Just looking" } as Record<string, string>,
    budget: "Budget",
    budgetPlaceholder: "Your budget, in MAD or €",
    site: "Current website",
    sitePlaceholder: "yoursite.com",
    optional: "(optional)",
    submit: "Send my request",
    sending: "Sending…",
    consentBefore: "We only use your details to reply about your project. See our ",
    privacy: "privacy policy",
    preferWa: "Prefer WhatsApp?",
    preferWaLink: "Message us directly",
    errName: "Please enter your name.",
    errContact: "Enter a valid email, or a WhatsApp number with the country code (+212…).",
    error: "Something went wrong. Please try again, or message us on WhatsApp.",
    network: "We couldn't reach the server. Check your connection and try again.",
    doneTitle: "Thanks! Your request is in.",
    doneEmail: "We'll reply by email within 24 hours. Want a faster answer?",
    donePhone: "We'll reply on WhatsApp within 24 hours. Want a faster answer?",
    doneWhatsapp: "Continue on WhatsApp",
    waText: (name: string, need: string) =>
      `Hi Digital Studio LF, I'm ${name}. I just sent a quote request on your website (${need}).`,
    waDirect: "Hi Digital Studio LF, I'd like a quote for my project.",
  },
  fr: {
    title: "Devis gratuit",
    intro: "Dites-nous ce dont vous avez besoin. Réponse sous 24 heures.",
    name: "Votre nom",
    contact: "E-mail ou WhatsApp",
    contactPlaceholder: "vous@entreprise.ma",
    need: "De quoi avez-vous besoin ?",
    needs: {
      website: "Nouveau site web",
      redesign: "Refonte de mon site",
      booking: "Réservation en ligne",
      ecommerce: "E-commerce",
      crm: "CRM / tableau de bord",
      automation: "Automatisation",
      unsure: "Je ne sais pas encore",
    } as Record<HeroNeed, string>,
    start: "Démarrage souhaité",
    startChoose: "Choisir",
    starts: { asap: "Dès que possible", "1month": "D'ici 1 mois", "1to3months": "Dans 1 à 3 mois", looking: "Je me renseigne" } as Record<string, string>,
    budget: "Budget",
    budgetPlaceholder: "Votre budget, en MAD ou €",
    site: "Site actuel",
    sitePlaceholder: "votresite.ma",
    optional: "(facultatif)",
    submit: "Envoyer ma demande",
    sending: "Envoi…",
    consentBefore: "Nous utilisons vos coordonnées uniquement pour vous répondre. Voir notre ",
    privacy: "politique de confidentialité",
    preferWa: "Vous préférez WhatsApp ?",
    preferWaLink: "Écrivez-nous directement",
    errName: "Indiquez votre nom.",
    errContact: "Indiquez un e-mail valide, ou un numéro WhatsApp avec l'indicatif (+212…).",
    error: "Une erreur est survenue. Réessayez ou écrivez-nous sur WhatsApp.",
    network: "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.",
    doneTitle: "Merci ! Votre demande est bien reçue.",
    doneEmail: "Nous vous répondons par e-mail sous 24 heures. Envie d'une réponse plus rapide ?",
    donePhone: "Nous vous répondons sur WhatsApp sous 24 heures. Envie d'une réponse plus rapide ?",
    doneWhatsapp: "Continuer sur WhatsApp",
    waText: (name: string, need: string) =>
      `Bonjour Digital Studio LF, je suis ${name}. Je viens d'envoyer une demande de devis sur votre site (${need}).`,
    waDirect: "Bonjour Digital Studio LF, je voudrais un devis pour mon projet.",
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** One "Email or WhatsApp" field → { email } or { phone }, or null if neither is valid. */
function parseContact(v: string): { email: string; phone: string } | null {
  const t = v.trim();
  if (t.includes("@")) return EMAIL_RE.test(t) ? { email: t, phone: "" } : null;
  return t.replace(/\D/g, "").length >= 8 && /^[\d+()\s.-]+$/.test(t) ? { email: "", phone: t } : null;
}

type Key = "name" | "contact";

export default function HeroQuoteForm({
  locale = "en",
  defaultNeed = "website",
  formId = "hero",
  title,
}: {
  locale?: "en" | "fr";
  defaultNeed?: HeroNeed;
  /** Analytics / CRM form id ("hero" on the homepage, e.g. "industry-riads" elsewhere). */
  formId?: string;
  /** Override the card title (industry pages). */
  title?: string;
}) {
  const t = COPY[locale];
  const uid = useId();
  const startedAt = useRef(0);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const [need, setNeed] = useState<HeroNeed>(defaultNeed);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [done, setDone] = useState({ wa: "", byPhone: false });

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // Pre-select from the URL, like the old homepage form: /?plan=crm#contact
  // (plan keys / CRM project types) or ?need=redesign (this form's ids).
  // Also re-applied on "plan-change" (pricing cards on the same page).
  useEffect(() => {
    const apply = () => {
      const q = new URLSearchParams(window.location.search);
      const raw = q.get("need") ?? q.get("plan") ?? window.location.hash.match(/plan=([^&]+)/)?.[1] ?? null;
      if (!raw) return;
      const v = decodeURIComponent(raw).toLowerCase();
      const byId = HERO_NEEDS.find((n) => n.id === v);
      const type = projectTypeFromPlanParam(v)?.toLowerCase();
      const byType = HERO_NEEDS.find((n) => n.projectType.toLowerCase() === type) ??
        (type === "landing page" ? HERO_NEEDS[0] : type === "dashboard" ? HERO_NEEDS.find((n) => n.id === "crm") : undefined);
      const hit = byId ?? byType;
      if (hit) setNeed(hit.id);
    };
    apply();
    window.addEventListener("hashchange", apply);
    window.addEventListener("plan-change", apply);
    return () => {
      window.removeEventListener("hashchange", apply);
      window.removeEventListener("plan-change", apply);
    };
  }, []);
  useEffect(() => {
    if (status === "success") doneRef.current?.focus();
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) || "").trim();
    const name = get("name");
    const contact = parseContact(get("contact"));

    const next: Partial<Record<Key, string>> = {};
    if (!name) next.name = t.errName;
    if (!contact) next.contact = t.errContact;
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    const chosen = HERO_NEEDS.find((n) => n.id === need) ?? HERO_NEEDS[0];
    const start = get("start");
    setStatus("loading");
    setErrorMsg("");
    const r = await submitWebsiteLead(
      {
        name,
        email: contact!.email,
        phone: contact!.phone,
        projectType: chosen.projectType,
        service: COPY.en.needs[chosen.id], // CRM / email always in one language
        budget: get("budget"),
        start: start ? COPY.en.starts[start] : "",
        currentSite: get("currentSite"),
        preferredContact: contact!.phone ? "WhatsApp" : "Email",
        message: `Quote request (${formId} form): ${COPY.en.needs[chosen.id]}`,
        language: locale,
        elapsedMs: startedAt.current ? Date.now() - startedAt.current : undefined,
        website: get("website"), // honeypot
      },
      formId,
    );
    if (!r.ok) {
      setErrorMsg(r.network ? t.network : r.error ? `${r.error}.` : t.error);
      setStatus("error");
      return;
    }
    setDone({ wa: whatsappHref(t.waText(name, t.needs[chosen.id])), byPhone: Boolean(contact!.phone) });
    setStatus("success");
  }

  const field =
    "w-full min-h-12 px-4 py-3 rounded-xl bg-white/[0.06] border text-white placeholder:text-white/55 focus:outline-none focus:border-primary-soft focus:bg-white/[0.08] transition-colors";
  const border = (k?: Key) => (k && errors[k] ? "border-red-400" : "border-white/20");
  const label = "block text-sm font-medium text-white/85 mb-1.5";
  const opt = <span className="font-normal text-white/60"> {t.optional}</span>;
  const err = (k: Key) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1 text-sm text-red-300">
        {errors[k]}
      </p>
    ) : null;
  const describedBy = (k: Key) => (errors[k] ? `${uid}-${k}-err` : undefined);
  const waButton =
    "inline-flex min-h-12 items-center justify-center rounded-full bg-[#1B8A4B] px-7 py-3 font-semibold text-white hover:bg-[#167540] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <div
      id="contact"
      className="scroll-mt-28 rounded-2xl border border-white/15 bg-surface-dark/90 p-6 sm:p-7 shadow-[var(--shadow-lift)] text-left"
    >
      {status === "success" ? (
        <div role="status" className="py-4">
          <h2 ref={doneRef} tabIndex={-1} className="font-display text-2xl font-bold focus:outline-none">
            {t.doneTitle}
          </h2>
          <p className="mt-3 text-white/80">{done.byPhone ? t.donePhone : t.doneEmail}</p>
          <a href={done.wa} target="_blank" rel="noopener noreferrer" data-cta={`${formId}_form_success`} className={`mt-6 ${waButton}`}>
            {t.doneWhatsapp}
          </a>
        </div>
      ) : (
        <>
          <form
            onSubmit={onSubmit}
            noValidate
            aria-busy={status === "loading"}
            aria-labelledby={`${uid}-title`}
            data-form-id={formId}
            data-clarity-mask="true"
            className="grid gap-4"
          >
            <div>
              <h2 id={`${uid}-title`} className="font-display text-2xl font-bold">{title ?? t.title}</h2>
              <p className="mt-1 text-sm text-white/75">{t.intro}</p>
            </div>

            {/* Honeypot: hidden from people and screen readers; bots fill it. */}
            <div aria-hidden="true" className="hp-field">
              <label htmlFor={`${uid}-website`}>Website</label>
              <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={`${uid}-name`} className={label}>{t.name}</label>
                <input
                  id={`${uid}-name`} name="name" type="text" required autoComplete="name" maxLength={120}
                  aria-invalid={Boolean(errors.name)} aria-describedby={describedBy("name")}
                  className={`${field} ${border("name")}`}
                />
                {err("name")}
              </div>
              <div>
                <label htmlFor={`${uid}-contact`} className={label}>{t.contact}</label>
                <input
                  id={`${uid}-contact`} name="contact" type="text" required autoComplete="email" maxLength={254}
                  placeholder={t.contactPlaceholder}
                  aria-invalid={Boolean(errors.contact)} aria-describedby={describedBy("contact")}
                  className={`${field} ${border("contact")}`}
                />
                {err("contact")}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={`${uid}-need`} className={label}>{t.need}</label>
                <select
                  id={`${uid}-need`} name="need" value={need}
                  onChange={(e) => {
                    setNeed(e.target.value as HeroNeed);
                    trackSelectService({ service: e.target.value, formId });
                  }}
                  className={`${field} ${border()}`}
                >
                  {HERO_NEEDS.map((n) => (
                    <option key={n.id} value={n.id} className="bg-ink">{t.needs[n.id]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={`${uid}-start`} className={label}>{t.start}{opt}</label>
                <select id={`${uid}-start`} name="start" defaultValue="" className={`${field} ${border()}`}>
                  <option value="" className="bg-ink">{t.startChoose}</option>
                  {STARTS.map((s) => (
                    <option key={s} value={s} className="bg-ink">{t.starts[s]}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={`${uid}-budget`} className={label}>{t.budget}{opt}</label>
                <input
                  id={`${uid}-budget`} name="budget" type="text" maxLength={BUDGET_MAX_LENGTH}
                  placeholder={t.budgetPlaceholder}
                  className={`${field} ${border()}`}
                />
              </div>
              <div>
                <label htmlFor={`${uid}-site`} className={label}>{t.site}{opt}</label>
                <input
                  id={`${uid}-site`} name="currentSite" type="text" inputMode="url" autoComplete="url" maxLength={200}
                  placeholder={t.sitePlaceholder}
                  className={`${field} ${border()}`}
                />
              </div>
            </div>

            {status === "error" && (
              <p role="alert" className="text-sm text-red-300">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full min-h-12 rounded-full bg-gradient-to-r from-primary to-primary-dark px-8 py-3.5 font-semibold text-white transition hover:shadow-lg hover:shadow-primary/25 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {status === "loading" ? t.sending : t.submit}
            </button>

            <p className="text-xs text-white/70">
              {t.consentBefore}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-white">{t.privacy}</Link>.
            </p>
          </form>
          <p className="mt-4 border-t border-white/10 pt-4 text-sm text-white/80">
            {t.preferWa}{" "}
            <a
              href={whatsappHref(t.waDirect)}
              target="_blank"
              rel="noopener noreferrer"
              data-cta={`${formId}_prefer_whatsapp`}
              className="font-semibold text-[#4ADE80] underline underline-offset-2 hover:text-white"
            >
              {t.preferWaLink}
            </a>
          </p>
        </>
      )}
    </div>
  );
}
