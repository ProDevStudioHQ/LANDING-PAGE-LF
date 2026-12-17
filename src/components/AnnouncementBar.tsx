"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { ANNOUNCEMENT, ANNOUNCEMENT_STORAGE_KEY, isAnnouncementActive, type AnnouncementMessage } from "@/config/announcement";
import type { CrmBanner } from "@/lib/crm-banner";

// Top announcement bar (max 40px, brand gradient). Content: src/config/announcement.ts,
// led by the active CRM promotion's banner (Promotions → "Show a banner") when there is one.
// Dismissal is remembered in localStorage per announcement id. A pre-paint
// script in the root layout (announcementDismissScript, config/announcement.ts) hides it before first
// paint for visitors who already closed it, so there is no flash/layout shift.

export default function AnnouncementBar({ locale, promo = null }: { locale: "en" | "fr"; promo?: CrmBanner | null }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const builtIn = isAnnouncementActive(ANNOUNCEMENT) ? ANNOUNCEMENT : null;
  const promoMessage: AnnouncementMessage | null = promo
    ? locale === "fr"
      ? { text: promo.text, linkLabel: "Voir les prix", href: "/fr/prix-creation-site-web-maroc" }
      : { text: promo.text, linkLabel: "See prices", href: "/pricing" }
    : null;
  // Dismissal is remembered per id: a promotion has its own (promo-<n>).
  const ann = promo ? { id: promo.id } : builtIn;
  const messages = [...(promoMessage ? [promoMessage] : []), ...(builtIn ? builtIn.messages[locale] : [])];

  useEffect(() => {
    if (messages.length < 2 || paused) return;
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {}
    if (reduce) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % messages.length), 5000);
    return () => window.clearInterval(t);
  }, [messages.length, paused]);

  if (!ann || !messages.length || hidden) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(ANNOUNCEMENT_STORAGE_KEY, ann.id);
    } catch {}
    document.documentElement.setAttribute("data-ann-dismissed", "");
    setHidden(true);
  };

  return (
    <div
      className="ann-bar relative h-10 text-white text-[13px] sm:text-sm font-medium"
      style={{ background: "var(--gradient-cta)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-label={locale === "fr" ? "Annonce" : "Announcement"}
    >
      <div className="relative h-full container-site pe-12">
        {messages.map((m, i) => (
          <p
            key={m.text}
            aria-hidden={i !== index}
            className={`absolute inset-0 px-4 pe-12 flex items-center justify-center gap-2 transition-opacity duration-500 ${
              i === index ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <span className="truncate">{m.text}</span>
            <Link
              href={m.href}
              tabIndex={i === index ? 0 : -1}
              className="shrink-0 font-semibold underline underline-offset-2 decoration-white/60 hover:decoration-white"
            >
              {m.linkLabel}
              <span aria-hidden="true"> →</span>
            </Link>
          </p>
        ))}
      </div>
      <button
        type="button"
        onClick={dismiss}
        className="absolute end-1 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full text-white/90 hover:bg-white/15 hover:text-white"
        aria-label={locale === "fr" ? "Fermer l'annonce" : "Close announcement"}
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
