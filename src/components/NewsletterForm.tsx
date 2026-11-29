"use client";

import { useState } from "react";
import { trackFormSubmit } from "@/lib/analytics";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Small footer newsletter field (posts to the one lead pipeline). Honeypot
// field "website" is ignored by people and silently drops bots server-side.
const COPY = {
  en: { label: "Monthly tips, no spam", invalid: "Enter a valid email.", ok: "Thanks, you're subscribed.", err: "Something went wrong. Try again.", btn: "Subscribe" },
  fr: { label: "Conseils mensuels, sans spam", invalid: "Indiquez un e-mail valide.", ok: "Merci, vous êtes inscrit.", err: "Une erreur est survenue. Réessayez.", btn: "S'inscrire" },
};

export default function NewsletterForm({ locale = "en" }: { locale?: "en" | "fr" }) {
  const c = COPY[locale];
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const website = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      setMessage(c.invalid);
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter subscriber",
          email,
          website,
          projectType: "Newsletter",
          message: "Subscribed via footer newsletter.",
        }),
      });
      if (!res.ok) throw new Error();
      // Diagnostic only — a newsletter sign-up is not counted as a lead.
      if (!website) trackFormSubmit({ formId: "newsletter_footer", formType: "newsletter" });
      setStatus("done");
      setMessage(c.ok);
      setEmail("");
    } catch {
      setStatus("error");
      setMessage(c.err);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      <div aria-hidden="true" className="hp-field">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor="footer-newsletter-email" className="block text-sm font-semibold text-white mb-1">
        {c.label}
      </label>
      <div className="flex gap-2">
        <input
          id="footer-newsletter-email"
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="you@email.com"
          aria-invalid={status === "error"}
          aria-describedby="footer-newsletter-msg"
          className="flex-1 min-w-0 min-h-12 px-4 rounded-full bg-white/[0.06] border border-white/15 text-white placeholder:text-white/55 focus:outline-none focus:border-primary-soft"
        />
        <button type="submit" disabled={status === "loading"} className="btn btn-primary">
          <span>{status === "loading" ? "…" : c.btn}</span>
        </button>
      </div>
      <p
        id="footer-newsletter-msg"
        aria-live="polite"
        className={`mt-2 min-h-5 text-sm ${status === "error" ? "text-red-300" : "text-success"}`}
      >
        {message}
      </p>
    </form>
  );
}
