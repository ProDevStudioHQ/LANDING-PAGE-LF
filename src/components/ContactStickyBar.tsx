"use client";

import { useEffect, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";

// Mobile-only WhatsApp | Call | Email bar for /contact. It is hidden while the
// hero's own contact buttons are on screen (no duplicate CTAs), while the quote
// form is on screen (never covers a field or the submit button), and while
// any form field has focus (the on-screen keyboard is open).
// Clicks are tracked by the one delegated listener in src/lib/tracker.ts
// (click_whatsapp / click_phone / click_email, cta_location=contact_sticky_bar).

export default function ContactStickyBar({
  whatsappUrl,
  phone,
  email,
  hideWhileVisible,
}: {
  whatsappUrl: string;
  phone: string | null;
  email: string;
  /** Element ids: the bar hides while any of them is on screen. */
  hideWhileVisible: string[];
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScreen = new Set<string>();
    let typing = false;
    const update = () => setVisible(onScreen.size === 0 && !typing && window.scrollY > 200);

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target.id);
        else onScreen.delete(e.target.id);
      }
      update();
    });
    hideWhileVisible.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const onFocus = (e: FocusEvent) => {
      typing = (e.target as HTMLElement)?.matches?.("input, select, textarea") ?? false;
      update();
    };
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onFocus);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      io.disconnect();
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onFocus);
      window.removeEventListener("scroll", update);
    };
  }, [hideWhileVisible]);

  const item =
    "flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors";

  return (
    <nav
      aria-label="Quick contact"
      data-cta="contact_sticky_bar"
      // inert + aria-hidden while hidden: off-screen links are not tabbable.
      inert={!visible}
      aria-hidden={!visible}
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex gap-2">
        {whatsappUrl && (
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer nofollow" className={`${item} bg-whatsapp text-ink`}>
            <WhatsAppIcon className="h-5 w-5" /> WhatsApp
          </a>
        )}
        {phone && (
          <a href={`tel:${phone}`} className={`${item} border border-white/20 text-white`}>
            <Phone className="h-4 w-4" aria-hidden="true" /> Call
          </a>
        )}
        <a href={`mailto:${email}`} className={`${item} border border-white/20 text-white`}>
          <Mail className="h-4 w-4" aria-hidden="true" /> Email
        </a>
      </div>
    </nav>
  );
}
