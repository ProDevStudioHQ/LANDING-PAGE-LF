import type { Metadata } from "next";
import UnsubscribePage from "@/components/UnsubscribePage";
import { hreflangFor } from "@/config/hreflang-pairs";

// Cold emails link here as /unsubscribe?t=TOKEN (and, before tokens existed,
// /unsubscribe or /unsubscribe?email=…). Not in the sitemap; noindex, nofollow.
export const metadata: Metadata = {
  title: { absolute: "Unsubscribe | Digital Studio LF" },
  description: "Stop receiving emails from Digital Studio LF.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "/unsubscribe",
    languages: hreflangFor("/unsubscribe"),
  },
};

export default function Page() {
  return <UnsubscribePage locale="en" />;
}
