import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageSchema from "@/components/PageSchema";
import Breadcrumbs from "@/components/Breadcrumbs";
import PricingPlansSection from "@/components/PricingPlansSection";
import CrmTemplatesSection from "@/components/CrmTemplatesSection";
import Button from "@/components/ui/Button";
import { getTierOverrides } from "@/lib/pricing-tiers";
import { pageMetadata } from "@/lib/seo";
import { PLANS, TIMELINE, formatUsd } from "@/config/pricing";
import { whatsappHref } from "@/config/site";

// Full plan list ("See all plans →" from the homepage pricing preview), plus
// the ready-made CRM templates block that used to sit on the homepage.
export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Website & CRM Pricing in Morocco",
  description: `Fixed starting prices: websites from ${formatUsd(PLANS.landing.fromUsd!)}, online stores from ${formatUsd(PLANS.ecommerce.fromUsd!)}, CRMs from ${formatUsd(PLANS.crm.fromUsd!)}. Delivered in ${TIMELINE.range}. Free quote in 24h.`,
  path: "/pricing",
});

export default async function PricingPage() {
  const overrides = await getTierOverrides();
  return (
    <>
      <Navbar />
      <main id="main" className="relative pt-36 sm:pt-44">
        <PageSchema path="/pricing" type="WebPage" name={metadata.title} description={metadata.description} />
        <div className="container-site">
          <Breadcrumbs items={[{ name: "Home", path: "" }, { name: "Pricing", path: "/pricing" }]} />
          <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl max-w-3xl">
            Pricing for websites, stores &amp; CRMs
          </h1>
          <p className="mt-5 text-lg text-white/75 max-w-2xl">
            Every plan shows where it starts, in USD with the MAD equivalent. Your final price depends on scope and
            is fixed in writing before we begin. Most projects are delivered in {TIMELINE.range}.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button href="/#contact" size="lg">Get a free quote</Button>
            <Button href={whatsappHref()} variant="whatsapp" size="lg">Ask on WhatsApp</Button>
          </div>
        </div>
        <PricingPlansSection overrides={overrides} />
        <CrmTemplatesSection />
      </main>
      <Footer />
    </>
  );
}
