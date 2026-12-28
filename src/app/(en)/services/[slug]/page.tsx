import type { Metadata } from "next";
import { getTemplatedSlugs } from "@/config/services-content";
import { ServiceRoute, serviceMetadata } from "@/lib/service-route";

// Every templated service (src/config/services-content.ts). The 6 services
// with their own folder (landing-pages, crm-systems, …) take precedence over
// this dynamic segment and render the same template.
export function generateStaticParams() {
  return getTemplatedSlugs().map((slug) => ({ slug }));
}

// dynamicParams is deliberately left at its default (true). With `false`, all
// 34 of these pages answered 404 in production (audit of 25 Dec 2026) while
// /fr/solutions/[slug], the same setup without it, kept working. An unknown
// slug still returns a real 404: ServiceRoute calls notFound().
export const revalidate = 300;

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  return serviceMetadata(slug);
}

export default async function ServiceSlugPage({ params }: Params) {
  const { slug } = await params;
  return <ServiceRoute slug={slug} />;
}
