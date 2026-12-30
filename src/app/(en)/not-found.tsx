import type { Metadata } from "next";
import NotFoundLazy from "@/components/NotFoundLazy";
import { getCrmBanner } from "@/lib/crm-banner";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found (404) | Digital Studio LF" },
  description:
    "The page you're looking for couldn't be found. Explore our services, portfolio, or get in touch with Digital Studio LF.",
  robots: { index: false, follow: true },
};

export default async function NotFound() {
  return <NotFoundLazy promo={await getCrmBanner()} />;
}
