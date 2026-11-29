"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { submitWebsiteLead } from "@/lib/lead";
import { trackSelectService } from "@/lib/analytics";
import { BUDGET_BANDS, projectTypeFromPlanParam } from "@/config/pricing";
import { whatsappHref } from "@/config/site";

// The project-quote form on /contact (the homepage and /fr/contact keep the
// shorter ContactForm). Same pipeline as every other lead form:
// submitWebsiteLead → /api/contact → CRM + email, with the honeypot, the
// in-flight lock and generate_lead only after the server answered ok.
//
// Field names match /api/contact: name, email, phone, company, business
// (= industry, the CRM's "what the business does"), projectType, budget,
// message, plus country / preferredContact / service (added to the API as
// optional fields, written into the CRM note and the email).

// `projectType` is what the CRM groups on, so it stays one of the values the
// other forms already send. `label` is the precise choice, sent as `service`.
const SERVICES: { label: string; projectType: string }[] = [
  { label: "Business Website", projectType: "Website" },
  { label: "Landing Page", projectType: "Landing Page" },
  { label: "E-commerce Website", projectType: "E-commerce" },
  { label: "CRM System", projectType: "CRM" },
  { label: "Admin Dashboard", projectType: "Dashboard" },
  { label: "Booking & Reservation System", projectType: "Booking System" },
  { label: "Web Application", projectType: "Web Application" },
  { label: "AI & Automation", projectType: "Other" },
  { label: "Website Redesign", projectType: "Website" },
  { label: "Custom Business Solution", projectType: "Web Application" },
  { label: "Not Sure — Need Advice", projectType: "Other" },
];

const INDUSTRIES = [
  "Hotel, riad or guesthouse",
  "Restaurant or café",
  "Travel or tourism",
  "Real estate",
  "E-commerce or retail",
  "Professional services",
  "Health or wellness",
  "Education or training",
  "Startup or SaaS",
  "Agency or freelancer",
  "Other",
];

const CONTACT_METHODS = ["WhatsApp", "Phone Call", "Email"] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Key = "name" | "email" | "phone" | "service" | "message";
type Errors = Partial<Record<Key, string>>;

export default function ProjectQuoteForm() {
  const uid = useId();
  const router = useRouter();
  const [service, setService] = useState("");
  const [preferred, setPreferred] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // /contact?plan=crm pre-selects the service, like /?plan=crm#contact does.
  // Read after hydration (the page is static, so the server never sees ?plan=).
  useEffect(() => {
    const applyPlan = () => {
      const type = projectTypeFromPlanParam(new URLSearchParams(window.location.search).get("plan"));
      const match = type && SERVICES.find((s) => s.projectType.toLowerCase() === type.toLowerCase());
      if (match) setService((cur) => cur || match.label);
    };
    applyPlan();
    window.addEventListener("popstate", applyPlan);
    return () => window.removeEventListener("popstate", applyPlan);
  }, []);

  const needsPhone = preferred === "WhatsApp" || preferred === "Phone Call";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading" || status === "success") return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) || "").trim();
    const name = get("name");
    const email = get("email");
    const phone = get("phone");
    const message = get("message");
    const chosen = SERVICES.find((s) => s.label === service);

    const next: Errors = {};
    if (!name) next.name = "Please enter your full name.";
    if (!EMAIL_RE.test(email)) next.email = "Please enter a valid email address.";
    if (phone && (phone.replace(/\D/g, "").length < 8 || !/^[\d+()\s.-]+$/.test(phone))) {
      next.phone = "Enter a valid number with the country code, e.g. +212 6…";
    } else if (!phone && needsPhone) {
      next.phone = `Add your number so we can reach you by ${preferred === "WhatsApp" ? "WhatsApp" : "phone"}.`;
    }
    if (!chosen) next.service = "Please choose what you need.";
    if (message.length < 10) next.message = "Please describe your project in a few words (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`${uid}-${Object.keys(next)[0]}`)?.focus();
      return;
    }

    setStatus("loading");
    setErrorMsg("");
    const result = await submitWebsiteLead(
      {
        name,
        email,
        phone,
        company: get("company"),
        country: get("country"),
        business: get("industry"),
        projectType: chosen!.projectType,
        service: chosen!.label,
        budget: get("budget"),
        message,
        preferredContact: preferred,
        website: String(fd.get("website") || ""), // honeypot
      },
      "contact",
    );
    if (!result.ok) {
      setErrorMsg(
        result.network
          ? "We couldn't reach the server. Check your connection and try again."
          : result.error
            ? `${result.error}. Please try again.`
            : "Something went wrong on our side. Please try again.",
      );
      setStatus("error");
      return;
    }
    setStatus("success");
    router.push("/thank-you");
  };

  const field =
    "w-full min-h-12 px-4 py-3 rounded-xl bg-white/[0.05] border text-white placeholder:text-white/50 focus:outline-none focus:border-primary-soft focus:bg-white/[0.07] transition-colors";
  const border = (k?: Key) => (k && errors[k] ? "border-red-400" : "border-white/15");
  const labelCls = "block text-sm font-medium text-white/85 mb-2";
  const optional = <span className="text-white/45 font-normal"> (optional)</span>;
  const required = <span className="text-red-300" aria-hidden="true"> *</span>;
  const err = (k: Key) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm text-red-300">
        {errors[k]}
      </p>
    ) : null;
  const described = (k: Key, hint?: string) =>
    [errors[k] && `${uid}-${k}-err`, hint].filter(Boolean).join(" ") || undefined;
  const busy = status === "loading" || status === "success";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={busy}
      className="grid gap-5 text-left"
      data-form-id="contact"
      data-clarity-mask="true"
      data-mcp-tool="contact_inquiry"
      data-mcp-description="Project quote form: full name, business email, optional phone/WhatsApp, company, country, industry, service needed, optional budget, project description, preferred contact method. Digital Studio LF replies with a fixed-price proposal."
    >
      {/* Honeypot: hidden from people and screen readers; bots fill it. */}
      <div aria-hidden="true" className="hp-field">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-xs text-white/55">
        Fields marked <span className="text-red-300">*</span> are required.
      </p>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelCls} htmlFor={`${uid}-name`}>Full name{required}</label>
          <input
            id={`${uid}-name`} name="name" type="text" required autoComplete="name" maxLength={120}
            placeholder="e.g. Sara Benali"
            aria-invalid={Boolean(errors.name)} aria-describedby={described("name")}
            className={`${field} ${border("name")}`} data-mcp-field="name"
          />
          {err("name")}
        </div>
        <div>
          <label className={labelCls} htmlFor={`${uid}-email`}>Business email{required}</label>
          <input
            id={`${uid}-email`} name="email" type="email" required inputMode="email" autoComplete="email" maxLength={254}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)} aria-describedby={described("email")}
            className={`${field} ${border("email")}`} data-mcp-field="email"
          />
          {err("email")}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelCls} htmlFor={`${uid}-company`}>Business / company name{optional}</label>
          <input
            id={`${uid}-company`} name="company" type="text" autoComplete="organization" maxLength={160}
            placeholder="e.g. Riad Atlas"
            className={`${field} ${border()}`} data-mcp-field="company"
          />
        </div>
        <div>
          <label className={labelCls} htmlFor={`${uid}-country`}>Country{optional}</label>
          <input
            id={`${uid}-country`} name="country" type="text" autoComplete="country-name" maxLength={80}
            placeholder="e.g. Morocco"
            className={`${field} ${border()}`} data-mcp-field="country"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelCls} htmlFor={`${uid}-industry`}>Business industry{optional}</label>
          <select
            id={`${uid}-industry`} name="industry" defaultValue=""
            className={`${field} ${border()}`} data-mcp-field="industry"
          >
            <option value="" className="bg-ink">Select your industry</option>
            {INDUSTRIES.map((i) => (
              <option key={i} value={i} className="bg-ink">{i}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor={`${uid}-service`}>What do you need?{required}</label>
          <select
            id={`${uid}-service`} name="service" required value={service}
            onChange={(e) => {
              setService(e.target.value);
              const s = SERVICES.find((x) => x.label === e.target.value);
              if (s) trackSelectService({ service: s.projectType, formId: "contact" });
            }}
            aria-invalid={Boolean(errors.service)} aria-describedby={described("service")}
            className={`${field} ${border("service")}`} data-mcp-field="service"
          >
            <option value="" disabled className="bg-ink">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s.label} value={s.label} className="bg-ink">{s.label}</option>
            ))}
          </select>
          {err("service")}
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor={`${uid}-budget`}>Estimated budget{optional}</label>
        <select
          id={`${uid}-budget`} name="budget" defaultValue=""
          aria-describedby={`${uid}-budget-hint`}
          className={`${field} ${border()}`} data-mcp-field="budget"
        >
          <option value="" className="bg-ink">Select a range</option>
          {BUDGET_BANDS.map((b) => (
            <option key={b.value} value={b.value} className="bg-ink">
              {b.mad ? `${b.usd}  (${b.mad})` : "Need a recommendation"}
            </option>
          ))}
        </select>
        <p id={`${uid}-budget-hint`} className="mt-1.5 text-xs text-white/60">
          USD, with the MAD equivalent. Projects start at {BUDGET_BANDS[0].usd.split(" ")[0]}.
        </p>
      </div>

      <div>
        <label className={labelCls} htmlFor={`${uid}-message`}>Project description{required}</label>
        <textarea
          id={`${uid}-message`} name="message" required rows={5} maxLength={5000}
          placeholder="What does your business do, and what should the website or system help you achieve?"
          aria-invalid={Boolean(errors.message)} aria-describedby={described("message")}
          className={`${field} ${border("message")} resize-y`} data-mcp-field="message"
        />
        {err("message")}
      </div>

      <fieldset>
        <legend className={labelCls}>Preferred contact method{optional}</legend>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {CONTACT_METHODS.map((m) => (
            <label
              key={m}
              className={`flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-2 text-center text-sm font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary-soft ${
                preferred === m
                  ? "border-primary-soft bg-primary/15 text-white"
                  : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/30"
              }`}
            >
              <input
                type="radio" name="preferredContact" value={m} className="sr-only"
                checked={preferred === m}
                onChange={() => setPreferred(m)}
              />
              {m}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelCls} htmlFor={`${uid}-phone`}>
          WhatsApp / phone number{needsPhone ? required : optional}
        </label>
        <input
          id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40}
          placeholder="+212 6…" required={needsPhone}
          aria-invalid={Boolean(errors.phone)} aria-describedby={described("phone", `${uid}-phone-hint`)}
          className={`${field} ${border("phone")}`} data-mcp-field="phone"
        />
        <p id={`${uid}-phone-hint`} className="mt-1.5 text-xs text-white/60">
          With the country code. Needed if you&apos;d like a WhatsApp message or a call.
        </p>
        {err("phone")}
      </div>

      <div aria-live="polite">
        {Object.keys(errors).length > 0 && (
          <p className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            Please fix the {Object.keys(errors).length === 1 ? "highlighted field" : `${Object.keys(errors).length} highlighted fields`} above.
          </p>
        )}
        {errorMsg && (
          <div role="alert" className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            <p>{errorMsg}</p>
            <p className="mt-1">
              Or reach us directly on{" "}
              <a href={whatsappHref("Hi Digital Studio LF, I tried to send a project request on your website.")}
                target="_blank" rel="noopener noreferrer nofollow" className="font-semibold underline">
                WhatsApp
              </a>.
            </p>
          </div>
        )}
      </div>

      <button type="submit" disabled={busy} className="btn btn-primary btn-lg btn-block">
        <span>{busy ? "Sending your request…" : "Request My Free Project Quote"}</span>
      </button>
      <p className="text-white/60 text-xs text-center">
        No obligation. Your information is used only to respond to your inquiry.
      </p>
    </form>
  );
}
