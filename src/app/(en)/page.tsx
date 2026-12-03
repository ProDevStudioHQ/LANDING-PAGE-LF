import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientOnlySections from "@/components/ClientOnlySections";
import Hero from "@/components/home/Hero";
import TrustStrip from "@/components/home/TrustStrip";
import ServicesGrid from "@/components/home/ServicesGrid";
import FeaturedWork from "@/components/home/FeaturedWork";
import Industries from "@/components/home/Industries";
import Process from "@/components/home/Process";
import WhyUs from "@/components/home/WhyUs";
import Testimonials from "@/components/home/Testimonials";
import HomeFAQ from "@/components/home/HomeFAQ";
import FinalCTA from "@/components/home/FinalCTA";
import InlineCTA from "@/components/home/InlineCTA";
import { getLandingSeo, getPortfolioList, type PortfolioItem } from "@/lib/crm-content";
import { faqNode, pageGraphJson, webPageNode } from "@/lib/schema";
import { HOME_DESCRIPTION } from "@/config/site";
import { FEATURED_WORK_SLUGS, HOME_FAQ } from "@/config/home";

// Homepage — 9 sections (conversion upgrade, Phase 2). Content: config/home.ts.
//  1 Hero + quote form (#contact — target of every "Get a quote" link)
//  2 Proof strip (tech + checkable facts; TODO(proof): client logos)
//  3 What we build (6 cards) → small CTA
//  4 Selected work (concepts labelled "Concept") → small CTA
//  5 Industries we know
//  6 How we work (5 steps) → small CTA
//  7 Why Digital Studio LF
//  8 FAQ (+ FAQPage schema)
//  9 Final call-to-action band
// Real client testimonials render between 7 and 8 once they exist
// (config/testimonials.ts); until then that component renders nothing.
// Pricing lives on /pricing (service cards show the CRM "from" prices).

// Brand-first title, pinned here (not CRM-editable). Canonical/noindex still
// come from the CRM.
const HOME_TITLE = "Digital Studio LF | Web Design Agency in Marrakech";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const meta: Metadata = {
    title: { absolute: HOME_TITLE },
    description: HOME_DESCRIPTION,
  };
  const seo = await getLandingSeo("home");
  if (seo?.canonical_url) meta.alternates = { canonical: seo.canonical_url };
  if (seo?.noindex) meta.robots = { index: false, follow: false };
  return meta;
}

function pick(items: PortfolioItem[], slugs: string[], n: number): PortfolioItem[] {
  const bySlug = new Map(items.map((i) => [i.slug, i]));
  const chosen = slugs.map((s) => bySlug.get(s)).filter((i): i is PortfolioItem => Boolean(i));
  for (const i of items) {
    if (chosen.length >= n) break;
    if (!chosen.includes(i) && (i.thumbnail_url || i.hero_image_url)) chosen.push(i);
  }
  return chosen.slice(0, n);
}

export default async function Home() {
  const { items } = await getPortfolioList("limit=50");
  const featured = pick(items, FEATURED_WORK_SLUGS, 3);

  const graph = pageGraphJson(
    webPageNode({ path: "", name: HOME_TITLE, description: HOME_DESCRIPTION }),
    faqNode(HOME_FAQ, ""),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph }} />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <TrustStrip />
        <ServicesGrid />
        <InlineCTA location="after_services" />
        <FeaturedWork items={featured} />
        <InlineCTA location="after_work" text="Want something like this for your business?" />
        <Industries />
        <Process />
        <InlineCTA location="after_process" text="Ready for step 1?" />
        <WhyUs />
        <Testimonials />
        <HomeFAQ />
        <FinalCTA />
      </main>
      <ClientOnlySections />
      <Footer />
    </>
  );
}
