"use client";

import dynamic from "next/dynamic";
import type { CrmBanner } from "@/lib/crm-banner";

// Next.js puts the not-found page into the data of EVERY page. Written as a
// plain server component, the whole 404 page (a second menu and footer, about
// a quarter of the page data) was sent to and parsed by every visitor's phone.
// Behind next/dynamic, normal pages carry only a reference to it; a real 404
// is still fully rendered on the server.
const NotFoundContent = dynamic(() => import("@/components/NotFoundContent"));

export default function NotFoundLazy({ promo }: { promo: CrmBanner | null }) {
  return <NotFoundContent promo={promo} />;
}
