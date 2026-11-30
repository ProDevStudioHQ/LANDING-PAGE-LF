import type { Metadata } from "next";
import UnsubscribePage from "@/components/UnsubscribePage";
import { hreflangFor } from "@/config/hreflang-pairs";

export const metadata: Metadata = {
  title: { absolute: "Se désabonner | Digital Studio LF" },
  description: "Ne plus recevoir d'e-mails de Digital Studio LF.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "/fr/unsubscribe",
    languages: hreflangFor("/fr/unsubscribe"),
  },
};

export default function Page() {
  return <UnsubscribePage locale="fr" />;
}
