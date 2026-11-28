import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientOnlySections from "@/components/ClientOnlySections";
import Hero from "@/components/home/Hero";
import TrustStrip from "@/components/home/TrustStrip";
import ServicesGrid from "@/components/home/ServicesGrid";
import FeaturedWork from "@/components/home/FeaturedWork";
import Process from "@/components/home/Process";
import GrowthChart from "@/components/home/GrowthChart";
import PricingPreview from "@/components/home/PricingPreview";
import Testimonials from "@/components/home/Testimonials";
import HomeFAQ from "@/components/home/HomeFAQ";
import FinalCTA from "@/components/home/FinalCTA";
import { getLandingSeo, getPortfolioList, type PortfolioItem } from "@/lib/crm-content";
import { pageGraphJson, webPageNode } from "@/lib/schema";
import { HOME_DESCRIPTION } from "@/config/site";
import { HERO, FEATURED_WORK_SLUGS } from "@/config/home";

// Homepage — 9 sections, simple and fast (Step 5 rebuild):
//  1 Hero · 2 Trust strip · 3 Services · 4 Featured work · 5 Process ·
//  6 Pricing preview (#pricing) · 7 Testimonials (real quotes only) ·
//  8 FAQ · 9 Final CTA + contact form (#contact) · footer.
// Moved off the homepage: industry sectors (navbar mega-menu + /fr/solutions),
// audiences / why-choose-us (/about/*), CRM templates and the full plan list
// (/pricing), newsletter (footer), the bilingual showcase
// (/multilingual-website-design).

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
  const mockups = pick(items, HERO.mockupSlugs, 2);

  const graph = pageGraphJson(webPageNode({ path: "", name: HOME_TITLE, description: HOME_DESCRIPTION }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph }} />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero mockups={mockups} />
        <TrustStrip />
        <ServicesGrid />
        <FeaturedWork items={featured} />
        <GrowthChart />
        <Process />
        <PricingPreview />
        <Testimonials />
        <HomeFAQ />
        <FinalCTA />
      </main>
      <ClientOnlySections />
      <Footer />
    </>
  );
}
