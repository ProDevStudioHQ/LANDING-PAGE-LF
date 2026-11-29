"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { submitWebsiteLead } from "@/lib/lead";
import { trackSelectService } from "@/lib/analytics";
import { BUDGET_BANDS, projectTypeFromPlanParam } from "@/config/pricing";
import { scrollBehavior } from "@/lib/motion";

// The one project-inquiry form (homepage, /contact, /fr/contact).
// 5 fields: name, email-or-WhatsApp, service, budget, message.
// Validation (client + /api/contact), success message, honeypot spam trap,
// and `?plan=` pre-selection (/?plan=crm#contact).

// Submitted to the CRM as-is (never translated, so CRM categories stay grouped).
const PROJECT_TYPES = [
  "Website",
  "Landing Page",
  "E-commerce",
  "Booking System",
  "CRM",
  "Dashboard",
  "Web Application",
  "Other",
];

export type ContactFormCopy = {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  intro: string;
  successTitle: string;
  successBody: string;
  name: string;
  namePlaceholder: string;
  contact: string;
  contactPlaceholder: string;
  contactHint: string;
  projectType: string;
  budget: string;
  budgetPlaceholder: string;
  budgetHint: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  submitting: string;
  consent: string;
  errName: string;
  errContact: string;
  errBudget: string;
  errMessage: string;
  networkError: string;
  genericError: string;
  notSure: string;
  /** Where a successful submit goes (EN /thank-you, FR /fr/thank-you). */
  thankYouPath: string;
  typeLabels?: Record<string, string>;
};

const EN: ContactFormCopy = {
  eyebrow: "Contact",
  headingLead: "Tell us about",
  headingAccent: "your project",
  intro: "No technical brief needed. Tell us what your business does and what you need. We reply within 24 hours.",
  successTitle: "Thanks! We'll get back to you within 24 hours.",
  successBody: "We'll reply by email or WhatsApp, whichever you gave us.",
  name: "Your name",
  namePlaceholder: "e.g. Sara Benali",
  contact: "Email or WhatsApp",
  contactPlaceholder: "you@email.com or +212 6…",
  contactHint: "We reply where you prefer.",
  projectType: "What do you need?",
  budget: "Budget",
  budgetPlaceholder: "Select a range",
  budgetHint: "USD, with the MAD equivalent.",
  message: "Your project",
  messagePlaceholder: "What does your business do, and what should the website or system help you with?",
  submit: "Get my free quote",
  submitting: "Sending…",
  consent: "We only use your details to reply about your project. No spam.",
  errName: "Please enter your name.",
  errContact: "Enter a valid email or a WhatsApp number (with country code).",
  errBudget: "Please choose a budget range.",
  errMessage: "Please tell us a little about your project (at least 10 characters).",
  networkError: "Network error. Please try again, or message us on WhatsApp.",
  genericError: "Something went wrong. Please try again.",
  notSure: "Not sure yet",
  thankYouPath: "/thank-you",
  typeLabels: { "Web Application": "Custom web application", Other: "Not sure yet / Other" },
};

export const CONTACT_FORM_FR: ContactFormCopy = {
  eyebrow: "Contact",
  headingLead: "Parlons de",
  headingAccent: "votre projet",
  intro: "Pas besoin de cahier des charges. Dites-nous ce que fait votre entreprise et ce dont vous avez besoin. Réponse sous 24 heures.",
  successTitle: "Merci ! Nous vous répondons sous 24 heures.",
  successBody: "Nous vous répondrons par e-mail ou WhatsApp, selon ce que vous avez indiqué.",
  name: "Votre nom",
  namePlaceholder: "ex. Sara Benali",
  contact: "E-mail ou WhatsApp",
  contactPlaceholder: "vous@email.com ou +212 6…",
  contactHint: "Nous répondons là où vous préférez.",
  projectType: "De quoi avez-vous besoin ?",
  budget: "Budget",
  budgetPlaceholder: "Choisissez une fourchette",
  budgetHint: "En USD, avec l'équivalent en MAD.",
  message: "Votre projet",
  messagePlaceholder: "Que fait votre entreprise, et en quoi le site ou l'outil doit-il vous aider ?",
  submit: "Recevoir mon devis gratuit",
  submitting: "Envoi en cours…",
  consent: "Vos coordonnées servent uniquement à vous répondre. Pas de spam.",
  errName: "Indiquez votre nom.",
  errContact: "Indiquez un e-mail valide ou un numéro WhatsApp (avec l'indicatif).",
  errBudget: "Choisissez une fourchette de budget.",
  errMessage: "Décrivez votre projet en quelques mots (10 caractères minimum).",
  networkError: "Erreur réseau. Réessayez, ou écrivez-nous sur WhatsApp.",
  genericError: "Une erreur est survenue. Veuillez réessayer.",
  notSure: "Je ne sais pas encore",
  thankYouPath: "/fr/thank-you",
  typeLabels: {
    "Landing Page": "Landing page",
    Website: "Site web",
    "E-commerce": "Site e-commerce",
    "Booking System": "Système de réservation",
    Dashboard: "Tableau de bord",
    CRM: "CRM",
    "Web Application": "Application web sur mesure",
    Other: "Autre / je ne sais pas encore",
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "you@x.com" → email; "+212 6 12 34 56 78" → phone; anything else → null. */
function parseContact(v: string): { email: string; phone: string } | null {
  const t = v.trim();
  if (t.includes("@")) return EMAIL_RE.test(t) ? { email: t, phone: "" } : null;
  const digits = t.replace(/\D/g, "");
  return digits.length >= 8 && /^[\d+()\s.-]+$/.test(t) ? { email: "", phone: t } : null;
}

type Errors = Partial<Record<"name" | "contact" | "budget" | "message", string>>;

export default function ContactForm({
  copy = EN,
  heading = true,
}: {
  copy?: ContactFormCopy;
  /** false = form card only (the parent section provides id="contact" and the title). */
  heading?: boolean;
} = {}) {
  const uid = useId();
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  // Pre-select the service from the URL: /?plan=crm#contact (canonical).
  // The legacy "#contact?plan=CRM" form is still read so old links work.
  useEffect(() => {
    const applyPlan = () => {
      const { search, hash } = window.location;
      const fromQuery = new URLSearchParams(search).get("plan");
      const fromHash = hash.match(/plan=([^&]+)/)?.[1];
      const raw = fromQuery ?? (fromHash ? decodeURIComponent(fromHash) : null);
      const type = projectTypeFromPlanParam(raw);
      const match = type && PROJECT_TYPES.find((p) => p.toLowerCase() === type.toLowerCase());
      if (match) setProjectType(match);
      if (raw && (hash === "#contact" || hash.startsWith("#contact?"))) {
        document.getElementById("contact")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
      }
    };
    applyPlan();
    window.addEventListener("hashchange", applyPlan);
    window.addEventListener("plan-change", applyPlan);
    return () => {
      window.removeEventListener("hashchange", applyPlan);
      window.removeEventListener("plan-change", applyPlan);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading") return;
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const contactRaw = String(fd.get("contact") || "");
    const budget = String(fd.get("budget") || "");
    const message = String(fd.get("message") || "").trim();
    const website = String(fd.get("website") || ""); // honeypot

    const contact = parseContact(contactRaw);
    const next: Errors = {};
    if (!name) next.name = copy.errName;
    if (!contact) next.contact = copy.errContact;
    if (!budget) next.budget = copy.errBudget;
    if (message.length < 10) next.message = copy.errMessage;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    setStatus("loading");
    setErrorMsg("");
    const result = await submitWebsiteLead(
      { name, email: contact!.email, phone: contact!.phone, projectType, budget, message, website },
      "contact",
    );
    if (!result.ok) {
      setErrorMsg(result.network ? copy.networkError : result.error || copy.genericError);
      setStatus("error");
      return;
    }
    setStatus("success");
    router.push(copy.thankYouPath);
  };

  const field =
    "w-full min-h-12 px-4 py-3 rounded-xl bg-white/[0.05] border text-white placeholder:text-white/55 focus:outline-none focus:border-primary-soft focus:bg-white/[0.07] transition-colors";
  const border = (k: keyof Errors) => (errors[k] ? "border-red-400" : "border-white/15");
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm text-red-300" role="alert">
        {errors[k]}
      </p>
    ) : null;
  const described = (k: keyof Errors, hint?: string) =>
    [errors[k] && `${uid}-${k}-err`, hint].filter(Boolean).join(" ") || undefined;

  const card =
    status === "success" ? (
      <div className="card p-8 sm:p-10 text-center" role="status">
        <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-4" aria-hidden="true" />
        <p className="text-white text-xl font-semibold mb-2">{copy.successTitle}</p>
        <p className="text-white/70">{copy.successBody}</p>
      </div>
    ) : (
      <form
        onSubmit={handleSubmit}
        noValidate
        className="card p-6 sm:p-8 grid gap-5 text-left"
        data-form-id="contact"
        data-clarity-mask="true"
        data-mcp-tool="contact_inquiry"
        data-mcp-description="Project inquiry form: name, email or WhatsApp number, service needed, budget range, project description. Get a fixed-price quote from Digital Studio LF within 24 hours."
      >
        {/* Honeypot: hidden from people and screen readers; bots fill it. */}
        <div aria-hidden="true" className="hp-field">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-white/85 mb-2" htmlFor={`${uid}-name`}>{copy.name}</label>
            <input
              id={`${uid}-name`}
              name="name"
              type="text"
              required
              autoComplete="name"
              maxLength={120}
              placeholder={copy.namePlaceholder}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={described("name")}
              className={`${field} ${border("name")}`}
              data-mcp-field="name"
            />
            {err("name")}
          </div>
          <div>
            <label className="block text-sm font-medium text-white/85 mb-2" htmlFor={`${uid}-contact`}>{copy.contact}</label>
            <input
              id={`${uid}-contact`}
              name="contact"
              type="text"
              required
              inputMode="email"
              autoComplete="email"
              maxLength={254}
              placeholder={copy.contactPlaceholder}
              aria-invalid={Boolean(errors.contact)}
              aria-describedby={described("contact", `${uid}-contact-hint`)}
              className={`${field} ${border("contact")}`}
              data-mcp-field="email_or_whatsapp"
            />
            <p id={`${uid}-contact-hint`} className="mt-1.5 text-xs text-white/60">{copy.contactHint}</p>
            {err("contact")}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-white/85 mb-2" htmlFor={`${uid}-type`}>{copy.projectType}</label>
            <select
              id={`${uid}-type`}
              name="projectType"
              value={projectType}
              onChange={(e) => {
                setProjectType(e.target.value);
                trackSelectService({ service: e.target.value, formId: "contact" });
              }}
              className={`${field} border-white/15`}
              data-mcp-field="projectType"
            >
              {PROJECT_TYPES.map((p) => (
                <option key={p} value={p} className="bg-ink">
                  {copy.typeLabels?.[p] ?? p}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-white/85 mb-2" htmlFor={`${uid}-budget`}>{copy.budget}</label>
            <select
              id={`${uid}-budget`}
              name="budget"
              required
              defaultValue=""
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={described("budget", `${uid}-budget-hint`)}
              className={`${field} ${border("budget")}`}
              data-mcp-field="budget"
            >
              <option value="" disabled className="bg-ink">{copy.budgetPlaceholder}</option>
              {BUDGET_BANDS.map((b) => (
                <option key={b.value} value={b.value} className="bg-ink">
                  {b.mad ? `${b.usd}  (${b.mad})` : copy.notSure}
                </option>
              ))}
            </select>
            <p id={`${uid}-budget-hint`} className="mt-1.5 text-xs text-white/60">{copy.budgetHint}</p>
            {err("budget")}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-white/85 mb-2" htmlFor={`${uid}-message`}>{copy.message}</label>
          <textarea
            id={`${uid}-message`}
            name="message"
            required
            rows={4}
            maxLength={5000}
            placeholder={copy.messagePlaceholder}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={described("message")}
            className={`${field} ${border("message")} resize-y`}
            data-mcp-field="message"
          />
          {err("message")}
        </div>

        {errorMsg && (
          <p className="text-red-300 text-sm" role="alert">{errorMsg}</p>
        )}

        <button type="submit" disabled={status === "loading"} className="btn btn-primary btn-lg btn-block">
          <span>{status === "loading" ? copy.submitting : copy.submit}</span>
        </button>
        <p className="text-white/60 text-xs text-center">{copy.consent}</p>
      </form>
    );

  if (!heading) return card;

  return (
    <section id="contact" className="section-padding relative scroll-mt-24">
      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="tag tag-primary mb-4">{copy.eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            {copy.headingLead} <span className="gradient-text">{copy.headingAccent}</span>
          </h2>
          <p className="text-white/70 text-lg">{copy.intro}</p>
        </div>
        {card}
      </div>
    </section>
  );
}
