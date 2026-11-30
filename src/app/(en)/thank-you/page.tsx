import type { Metadata } from "next";
import ThankYou from "@/components/ThankYou";
import { hreflangFor } from "@/config/hreflang-pairs";

export const metadata: Metadata = {
  title: { absolute: "Thank You | Digital Studio LF" },
  description: "Your request reached Digital Studio LF. We reply within 24 hours.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "/thank-you",
    languages: hreflangFor("/thank-you"),
  },
};

export default function Page() {
  return <ThankYou locale="en" />;
}
