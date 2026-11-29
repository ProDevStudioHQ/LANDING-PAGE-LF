import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InnerPage from "@/components/inner/InnerPage";
import GaOnMount from "@/components/GaOnMount";
import { servicePageData } from "@/lib/inner-adapters";
import { getServiceContent } from "@/config/services-content";
import { SERVICE_PAGES } from "@/data/service-pages";
import { PLANS } from "@/config/pricing";
import { getPortfolioList } from "@/lib/crm-content";
import { pageMetadata } from "@/lib/seo";
import { pageGraphJson, webPageNode, serviceNode, breadcrumbNode, faqNode, serviceId } from "@/lib/schema";

// Shared by every service route: /services/[slug] (config) and the 6 former
// hand-built pages (/services/landing-pages, …), which now render the same
// template from src/data/service-pages.ts.

function seo(slug: string) {
  const custom = SERVICE_PAGES[slug];
  const svc = getServiceContent(slug);
  if (custom) return { title: custom.seoTitle, description: custom.seoDescription, absolute: false };
  if (svc) return { title: svc.seoTitle, description: svc.seoDescription, absolute: true };
  return null;
}

export function serviceMetadata(slug: string): Metadata {
  const s = seo(slug);
  const svc = getServiceContent(slug);
  if (!s) return {};
  const path = svc?.href ?? `/services/${slug}`;
  const meta = pageMetadata({ title: s.title, description: s.description, path });
  // Config SEO titles already contain the brand; keep them as-is.
  return s.absolute ? { ...meta, title: { absolute: s.title } } : meta;
}

export async function ServiceRoute({ slug }: { slug: string }) {
  const svc = getServiceContent(slug);
  const custom = SERVICE_PAGES[slug];
  if (!svc && !custom) notFound();
  const path = svc?.href ?? `/services/${slug}`;
  const label = svc?.label ?? custom!.eyebrow;
  const plan = custom?.plan ?? svc?.plan;
  const fromUsd = plan ? PLANS[plan].fromUsd : null;
  const faq = (custom?.faq.length ? custom.faq : svc?.faq ?? []).slice(0, 5);
  const description = custom?.seoDescription ?? svc!.seoDescription;

  // One connected @graph: WebPage → Service (provider → #business) +
  // BreadcrumbList + FAQPage (exactly the questions shown on the page).
  const jsonLd = pageGraphJson(
    webPageNode({ path, name: label, description, breadcrumb: true, mainEntity: serviceId(path) }),
    serviceNode({
      name: label,
      serviceType: svc?.jsonLdServiceType ?? label,
      description,
      path,
      price: fromUsd != null ? String(fromUsd) : null,
      keywords: svc ? [svc.focusKeyword, ...(svc.secondaryKeywords ?? [])] : undefined,
    }),
    breadcrumbNode([
      { name: "Home", path: "" },
      { name: "Services", path: "/services" },
      { name: label, path },
    ]),
    ...(faq.length ? [faqNode(faq, path)] : []),
  );

  const { items } = await getPortfolioList("limit=50");
  const data = servicePageData(slug, { portfolio: items, jsonLd });
  if (!data) notFound();
  // view_service: one per service page view (key re-mounts on client navigation).
  return (
    <>
      <GaOnMount key={slug} name="view_service" params={{ service_slug: slug, service_name: label }} />
      <InnerPage data={data} />
    </>
  );
}
