import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "About Digital Studio LF | Web Agency in Marrakech" },
  description:
    "Meet Digital Studio LF, a web design and development agency in Marrakech building custom websites, dashboards and CRMs for clients in Morocco and abroad.",
  alternates: { canonical: "/about" },
  openGraph: {
    locale: "en_US",
    siteName: "Digital Studio LF",
    type: "website",
    images: ["https://digitalstudiolf.online/images/og-digital-studio-lf.jpg"],
    title: "About Digital Studio LF | Web Agency in Marrakech",
    description:
      "A Marrakech-based web development studio building custom websites, dashboards, CRM systems & automation for businesses in Morocco and worldwide.",
    url: "https://digitalstudiolf.online/about",
  },
};

// Structured data is in page.tsx.
export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
