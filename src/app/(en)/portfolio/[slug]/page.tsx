import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPortfolioItem, portfolioCategoryLabel } from "@/lib/crm-content";
import InnerPage from "@/components/inner/InnerPage";
import { portfolioPageData } from "@/lib/inner-adapters";
import GaOnMount from "@/components/GaOnMount";
import { pageGraphJson, breadcrumbNode, SITE_URL, WEBSITE_ID, BUSINESS_ID } from "@/lib/schema";

// ISR rather than force-dynamic. The old setting made every article render
// per-request and ship `Cache-Control: private, no-cache, no-store` — public
// marketing content opted out of caching at every layer, and cf-cache-status
// was DYNAMIC on 100% of these pages. It bought nothing in freshness either:
// the underlying CRM fetch is already cached for 300s, so force-dynamic only
// skipped the page cache, not the data cache.
//
// generateStaticParams is exported empty rather than omitted: with no such
// export at all, Next classifies the segment as fully dynamic and skips the
// page cache entirely, so `revalidate` on its own changed nothing. Exporting
// it (dynamicParams defaults to true) marks the route as ISR with zero
// prebuilt paths — slugs created after the last deploy still render on
// demand, but the result is cached and revalidated on the same 300s cycle.
export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPortfolioItem(slug);
  if (!data) return { title: "Project not found" };
  const { item } = data;
  // CRM-fed copy can overflow SERP limits — clamp on a word boundary so
  // titles/metas never truncate mid-sentence in results.
  const clamp = (s: string, max: number) => {
    const t = s.trim();
    if (t.length <= max) return t;
    const cut = t.slice(0, max - 1);
    return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 21))}…`;
  };
  const title = clamp(item.meta_title || `${item.title} — Portfolio`, 60);
  const description = clamp(
    item.meta_description || item.short_description || item.subtitle || "Project by Digital Studio LF.",
    158,
  );
  const image = item.hero_image_url || item.thumbnail_url || undefined;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/portfolio/${slug}` },
    openGraph: {
      locale: "en_US",
      siteName: "Digital Studio LF",
      title: { absolute: title },
      description,
      url: `${SITE_URL}/portfolio/${slug}`,
      type: "article",
      images: image ? [image] : undefined,
    },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getPortfolioItem(slug);
  if (!data) notFound();
  const { item, testimonials, related } = data;

  // One connected @graph, matching /portfolio and the rest of the site.
  //
  // The page used to emit a bare CreativeWork plus a floating BreadcrumbList,
  // which typed this URL wrong in two ways: nothing declared the *page* (so the
  // crawled URL had no WebPage entity to hang `isPartOf`/`breadcrumb` off), and
  // the CreativeWork had no @id, so the ItemList entry on /portfolio pointed at
  // an entity that did not exist here. Now the page is an ItemPage (the precise
  // type for a page about one item) whose mainEntity is the project, and the
  // project carries a `#project` @id the listing can reference.
  const category = portfolioCategoryLabel(item.category);
  const PAGE_URL = `${SITE_URL}/portfolio/${item.slug}`;
  const WEBPAGE_ID = `${PAGE_URL}#webpage`;
  const PROJECT_ID = `${PAGE_URL}#project`;
  const BREADCRUMB_ID = `${PAGE_URL}#breadcrumb`;
  const projectImage = item.hero_image_url || item.thumbnail_url || undefined;
  const projectDescription = item.short_description || item.subtitle || undefined;

  const jsonLd = pageGraphJson(
    {
      "@type": "ItemPage",
      "@id": WEBPAGE_ID,
      url: PAGE_URL,
      name: item.title,
      ...(projectDescription ? { description: projectDescription } : {}),
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": BREADCRUMB_ID },
      mainEntity: { "@id": PROJECT_ID },
      inLanguage: "en",
    },
    {
      "@type": "CreativeWork",
      "@id": PROJECT_ID,
      name: item.title,
      headline: item.title,
      ...(projectDescription ? { description: projectDescription } : {}),
      ...(projectImage ? { image: projectImage } : {}),
      url: PAGE_URL,
      mainEntityOfPage: { "@id": WEBPAGE_ID },
      ...(category ? { genre: category } : {}),
      ...(item.completed_date || item.published_at
        ? { dateCreated: item.completed_date || item.published_at }
        : {}),
      creator: { "@id": BUSINESS_ID },
      ...(item.tags?.length ? { keywords: item.tags.join(", ") } : {}),
    },
    {
      ...breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Portfolio", path: "/portfolio" },
        { name: item.title, path: `/portfolio/${item.slug}` },
      ]),
      "@id": BREADCRUMB_ID,
    }
  );

  // CRM may store either field, and empty strings / bare domains are common —
  // only render the button for something a browser can actually open.
  const rawLive = (item.live_url || item.demo_url || "").trim();
  const liveUrl = rawLive
    ? /^https?:\/\//i.test(rawLive)
      ? rawLive
      : `https://${rawLive.replace(/^\/+/, "")}`
    : null;

  // Every portfolio demo currently lives on a subdomain of digitalstudiolf.online
  // (gym., aurum., sneaker., …). Semrush counts those as outgoing external links
  // because the hostname differs, and they were carrying rel="nofollow" — which
  // means the site was telling Google not to follow links to its own property.
  // These are the proof of work the portfolio exists to show, so they get
  // followed. A genuine client domain keeps nofollow: it is not ours, ownership
  // can change, and it should be reviewed case by case before vouching for it.
  let liveUrlIsFirstParty = false;
  if (liveUrl) {
    try {
      liveUrlIsFirstParty = /(^|\.)digitalstudiolf\.online$/i.test(new URL(liveUrl).hostname);
    } catch {
      liveUrlIsFirstParty = false;
    }
  }
  const liveUrlRel = liveUrlIsFirstParty
    ? "noopener noreferrer"
    : "noopener noreferrer nofollow";

  return (
    <>
      <GaOnMount key={item.slug} name="select_content" params={{ content_type: "portfolio", content_id: item.slug, project_slug: item.slug }} />
      <InnerPage data={portfolioPageData(item, { related, jsonLd, liveUrl, liveRel: liveUrlRel, testimonials })} />
    </>
  );
}
