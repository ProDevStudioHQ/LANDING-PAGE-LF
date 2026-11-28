import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InnerPage from "@/components/inner/InnerPage";
import { solutionPageData } from "@/lib/inner-adapters";
import { getPortfolioList } from "@/lib/crm-content";
import { solutions, getSolution, solutionHref } from "@/config/solutions";
import { hreflangFor } from "@/config/hreflang-pairs";

const SITE = "https://digitalstudiolf.online";

type Params = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  const url = `${SITE}${solutionHref(s.slug)}`;
  return {
    // absolute: the root layout appends "| Digital Studio LF", and the SOP caps
    // the title at 60 characters — the suffix would push every one of these over.
    title: { absolute: s.seoTitle },
    description: s.seoDescription,
    alternates: {
      // hreflang only for sectors with an English service page covering the
      // same offer (src/config/hreflang-pairs.ts); the rest have no twin, and
      // declaring an alternate that does not exist is worse than none.
      canonical: solutionHref(s.slug),
      languages: hreflangFor(solutionHref(s.slug)),
    },
    openGraph: {
      type: "website",
      title: s.seoTitle,
      description: s.seoDescription,
      url,
      locale: "fr_MA",
      siteName: "Digital Studio LF",
      images: ["https://digitalstudiolf.online/images/og-home.jpg"],
    },
  };
}

// Service + FAQPage + BreadcrumbList, as one connected @graph.
//
// areaServed is set per the SOP: Marrakech for the city-targeted sectors,
// Morocco for the ones whose keyword is national. The Service node points at
// the sitewide business entity by @id rather than restating it — the root
// layout already emits that node on every page.
function graphFor(slug: string) {
  const s = getSolution(slug)!;
  const url = `${SITE}${solutionHref(s.slug)}`;
  const national = s.slug.endsWith("-maroc");

  return {
    "@context": "https://schema.org",
    "@graph": [
      // The graph had no page node, so nothing typed the crawled URL and the
      // Service/FAQ/breadcrumb blocks hung off nothing. inLanguage is "fr" —
      // these pages are French, and the site default is English.
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: s.h1,
        description: s.seoDescription,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#business` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#service` },
        inLanguage: "fr",
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        name: s.h1,
        serviceType: s.eyebrow,
        description: s.seoDescription,
        url,
        provider: { "@id": `${SITE}/#business` },
        areaServed: national
          ? [{ "@type": "Country", name: "Maroc" }]
          : [
              { "@type": "City", name: "Marrakech" },
              { "@type": "AdministrativeArea", name: "Marrakech-Safi" },
            ],
        availableLanguage: ["Français", "Anglais", "Arabe"],
        offers: {
          "@type": "Offer",
          price: s.packages[0].priceMad.replace(/[^\d]/g, ""),
          priceCurrency: "MAD",
          description: `${s.packages[0].name} — à partir de ${s.packages[0].priceMad}`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        // Exactly the questions shown on the page (the template shows 5).
        mainEntity: s.faqs.slice(0, 5).map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: SITE },
          { "@type": "ListItem", position: 2, name: "Solutions", item: `${SITE}/fr/solutions` },
          { "@type": "ListItem", position: 3, name: s.breadcrumbLabel, item: url },
        ],
      },
    ],
  };
}

export default async function SolutionSlugPage({ params }: Params) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();

  const { items } = await getPortfolioList("limit=50");
  return <InnerPage data={solutionPageData(s, { portfolio: items, jsonLd: JSON.stringify(graphFor(slug)) })} />;
}
