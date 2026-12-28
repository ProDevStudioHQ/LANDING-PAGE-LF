"use client";

import { usePathname } from "next/navigation";
import { getKnownEmail, submitLead } from "@/lib/crm";
import { WhatsAppIcon } from "@/components/ui/icons";
import { WHATSAPP_NUMBER as DEFAULT_WHATSAPP_NUMBER } from "@/lib/schema";
import { isQuietPath } from "@/lib/ga";

// Floating WhatsApp button — mobile only (bottom-right, above the safe area).
// Desktop already has WhatsApp in the navbar. No animation library: CSS only.
// Ink icon on green: a white icon on #25D366 is 1.98:1 (fails 3:1 for icons).

// Env overrides the default (country code + number, no plus, no spaces).
// e.g. NEXT_PUBLIC_WHATSAPP_NUMBER=212612345678
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;

export default function WhatsAppButton() {
  const pathname = usePathname() || "";
  // Rendered on every page (RootShell). /contact and /start have their own
  // sticky bar in the same place; the unsubscribe page stays quiet.
  const hidden = isQuietPath(pathname) || /^\/(contact|(fr\/)?start)\/?$/.test(pathname);
  const fr = /^\/fr(\/|$)/.test(pathname) || document.documentElement.lang === "fr";
  if (!WHATSAPP_NUMBER || hidden) return null;

  const text = fr
    ? "Bonjour Digital Studio LF, je souhaite un devis pour mon projet."
    : "Hi Digital Studio LF, I'd like to ask about your services";
  const label = fr ? "Écrire sur WhatsApp" : "Chat on WhatsApp";

  const handleClick = () => {
    const email = getKnownEmail();
    if (email) void submitLead({ email, source: "whatsapp_click" });
  };

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer nofollow"
      aria-label={label}
      title={label}
      onClick={handleClick}
      className="md:hidden fixed end-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-ink shadow-[0_8px_24px_-6px_rgba(37,211,102,0.6)] transition-transform duration-300 active:scale-95"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
