import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteSection from "@/components/QuoteSection";
import PageSchema from "@/components/PageSchema";
import Breadcrumbs from "@/components/Breadcrumbs";
import MobileMotionGate from "@/components/MobileMotionGate";
import PricingPlansSection from "@/components/PricingPlansSection";
import CrmTemplatesSection from "@/components/CrmTemplatesSection";
import Button from "@/components/ui/Button";
import { getTierOverrides } from "@/lib/pricing-tiers";
import { pageMetadata } from "@/lib/seo";
import { TIMELINE } from "@/config/pricing";
import { whatsappHref } from "@/config/site";

// Full plan list ("See all plans →" from the homepage pricing preview), plus
// the ready-made CRM templates block that used to sit on the homepage.
export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Website, Store & CRM Packages in Morocco",
  description: `See what each package includes: landing page, business website, online store, dashboard or CRM. Delivered in ${TIMELINE.range}. Fixed price after a free call.`,
  path: "/pricing",
});

export default async function PricingPage() {
  const overrides = await getTierOverrides();
  return (
    <>
      <Navbar locale="en" />
      <main id="main" className="relative pt-36 sm:pt-44">
        <PageSchema path="/pricing" type="WebPage" name={metadata.title} description={metadata.description} />
        <div className="container-site">
          <Breadcrumbs items={[{ name: "Home", path: "" }, { name: "Packages", path: "/pricing" }]} />
          <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl max-w-3xl">
            Website, store &amp; CRM packages
          </h1>
          <p className="mt-5 text-lg text-white/75 max-w-2xl">
            See what each package includes. Tell us what you need on a free call, and you receive a fixed price in
            writing before we begin. Most projects are delivered in {TIMELINE.range}.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button href="#contact" size="lg">Get a free quote</Button>
            <Button href={whatsappHref()} variant="whatsapp" size="lg">Ask on WhatsApp</Button>
          </div>
        </div>
        {/* The only page that still needs the animation library. */}
        <MobileMotionGate>
          <PricingPlansSection overrides={overrides} />
        </MobileMotionGate>
        <CrmTemplatesSection />
        <QuoteSection
          formId="pricing"
          title="Get your fixed quote"
          text="Tell us which package is closest, or just describe your project. We reply within 24 hours with a price in writing."
        />
      </main>
      <Footer />
    </>
  );
}
