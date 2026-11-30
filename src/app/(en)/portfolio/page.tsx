import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getPortfolioList, portfolioCategoryLabel, isConceptProject } from "@/lib/crm-content";
import { pageGraphJson, breadcrumbNode, SITE_URL, WEBSITE_ID } from "@/lib/schema";

// ISR — refresh from the CRM every 5 minutes (matches the CRM cache TTL).
export const revalidate = 300;

export const metadata: Metadata = {
  // ≤60 chars rendered incl. the " | Digital Studio LF" template suffix.
  // Leads with the focus keyword "Web Design Portfolio" (matches the H1).
  title: "Web Design Portfolio Morocco",
  description:
    "Web design portfolio from Morocco: real estate, restaurant, e-commerce and CRM projects built by Digital Studio LF in Marrakech. See the work, then get a quote.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    locale: "en_US",
    siteName: "Digital Studio LF",
    type: "website",
    images: ["https://digitalstudiolf.online/images/og-home.jpg"],
    title: "Web Design Portfolio | Digital Studio LF",
    description:
      "A web design portfolio of custom websites, dashboards, CRM systems, and landing pages built for businesses in Morocco and worldwide.",
    url: "https://digitalstudiolf.online/portfolio",
  },
  // Mirrors openGraph. Without its own block the page inherited the root
  // layout's generic homepage Twitter title and description.
  twitter: {
    card: "summary_large_image",
    title: "Web Design Portfolio | Digital Studio LF",
    description:
      "A web design portfolio of custom websites, dashboards, CRM systems, and landing pages built for businesses in Morocco and worldwide.",
    images: ["https://digitalstudiolf.online/images/og-home.jpg"],
  },
};

const PORTFOLIO_URL = `${SITE_URL}/portfolio`;
const BREADCRUMB_ID = `${PORTFOLIO_URL}#breadcrumb`;

export default async function PortfolioPage() {
  // Read live projects from the CRM (one source of truth). If unreachable/empty,
  // the grid shows a graceful empty state below.
  const { items: crmItems } = await getPortfolioList("limit=50");

  // One connected @graph: a CollectionPage (so Google treats /portfolio as a
  // listing page, eligible for the right rich result — not the inherited
  // LocalBusiness graph) whose mainEntity ItemList mirrors the visible grid,
  // linked to the site WebSite and to a BreadcrumbList by @id. Each list item
  // is a CreativeWork carrying its image so the entries are richer.
  const jsonLd = pageGraphJson(
    {
      "@type": "CollectionPage",
      "@id": `${PORTFOLIO_URL}#webpage`,
      name: "Web Design Portfolio",
      description:
        "A web design portfolio of custom websites, dashboards, CRM systems, and landing pages built by Digital Studio LF.",
      url: PORTFOLIO_URL,
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": BREADCRUMB_ID },
      // Omit the ItemList entirely while the CRM has no published projects —
      // an explicit numberOfItems: 0 is a worse signal than no list at all.
      ...(crmItems.length === 0
        ? {}
        : {
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: crmItems.length,
        itemListElement: crmItems.map((p, i) => {
          const img = p.thumbnail_url || p.hero_image_url;
          const category = portfolioCategoryLabel(p.category);
          return {
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "CreativeWork",
              // `#project`, not the bare page URL. The bare URL identifies the
              // *page*, which the detail template types as an ItemPage — giving
              // it to a CreativeWork here declared the same node to be both.
              // The fragment id matches the one the detail page emits, so the
              // listing entry and the project page describe one shared entity.
              "@id": `${SITE_URL}/portfolio/${p.slug}#project`,
              url: `${SITE_URL}/portfolio/${p.slug}`,
              name: p.title,
              ...(category ? { genre: category } : {}),
              ...(img ? { image: img } : {}),
            },
          };
        }),
      },
          }),
    },
    {
      ...breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Portfolio", path: "/portfolio" },
      ]),
      "@id": BREADCRUMB_ID,
    }
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Navbar />
      <main id="main" className="relative min-h-screen bg-ink text-white">
        {/* Hero */}
        <section className="pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <nav className="text-sm text-white/60 mb-8 flex justify-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/70">Portfolio</span>
          </nav>
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary-soft text-sm font-medium mb-5">
            Our Work
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
            Web Design Portfolio
          </h1>
          <p className="text-white/55 text-lg max-w-2xl mx-auto leading-relaxed mb-4">
            Custom websites, dashboards, CRM systems, and landing pages for businesses in Morocco and worldwide.
          </p>
          <p className="text-white/55 text-sm max-w-xl mx-auto">
            Projects marked <span className="text-white/60 font-medium">Concept</span> are
            studio projects built to show what we can do. Client projects name the client.
          </p>
        </section>

        {/* Projects */}
        <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5 pt-24">
          {crmItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {crmItems.map((p, i) => {
                const img = p.thumbnail_url || p.hero_image_url;
                const category = portfolioCategoryLabel(p.category);
                // The first card is the LCP element on this page. next/image
                // lazy-loads by default, which deferred discovery of the single
                // most important above-the-fold image until the lazy observer
                // fired — measured at ~638ms of pure load delay. `priority`
                // makes it eager and sets fetchpriority="high". Only the first:
                // marking more would compete for bandwidth and help nothing.
                const isLcpCandidate = i === 0;
                // A quote CTA after every third project (not after the last one).
                const showCta = (i + 1) % 3 === 0 && i < crmItems.length - 1;
                return (
                  <Fragment key={p.slug}>
                  <Link
                    href={`/portfolio/${p.slug}`}
                    className="group glass rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition duration-300 flex flex-col"
                  >
                    {img && (
                      <div className="relative aspect-[16/10] overflow-hidden bg-white/5">
                        <Image
                          src={img}
                          alt={`${p.title}${category ? ` — ${category}` : ""} built by Digital Studio LF`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          priority={isLcpCandidate}
                          className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {category && (
                          <span className="inline-block px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary-soft text-xs font-medium">
                            {category}
                          </span>
                        )}
                        {isConceptProject(p) ? (
                          <span className="inline-block px-3 py-1 rounded-full border border-white/15 bg-white/5 text-white/60 text-xs font-medium">
                            Concept project
                          </span>
                        ) : (
                          <span className="inline-block px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-300 text-xs font-medium">
                            Client: {p.client_name}
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg font-bold mb-2 text-white group-hover:text-primary-soft transition-colors">{p.title}</h2>
                      {(p.short_description || p.subtitle) && (
                        <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-3">
                          {p.short_description || p.subtitle}
                        </p>
                      )}
                      {p.tech_stack?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-auto">
                          {p.tech_stack.slice(0, 4).map((t) => (
                            <span key={t} className="px-2.5 py-1 rounded-full bg-zinc-800 text-xs text-zinc-400">{t}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>
                  {showCta && (
                    <div className="md:col-span-2 lg:col-span-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-primary/20 bg-primary/[0.05] px-6 py-5">
                      <p className="text-lg font-bold">Want a site like this?</p>
                      <Link
                        href="/start#form"
                        data-cta={`portfolio_inline_${(i + 1) / 3}`}
                        className="inline-flex min-h-12 items-center justify-center px-7 py-3 rounded-full bg-gradient-to-r from-primary to-primary-dark text-white font-semibold hover:scale-[1.03] transition-transform"
                      >
                        Get a quote
                      </Link>
                    </div>
                  )}
                  </Fragment>
                );
              })}
            </div>
          ) : (
            <p className="text-white/55 text-center py-20">New projects are coming soon.</p>
          )}
        </section>

        {/* CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/5 text-center">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Ready to Build Yours?</h2>
          <p className="text-white/50 text-lg mb-8">
            Get a free consultation and custom proposal within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact" className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-full hover:scale-[1.03] transition-transform">
              Start your project
            </Link>
            <Link href="/services" className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/15 text-white/70 font-semibold hover:border-white/30 hover:text-white transition">
              See pricing & services
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
