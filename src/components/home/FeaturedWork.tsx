import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/home/SectionHeader";
import { FEATURED_WORK_DISPLAY } from "@/config/home";
import { isConceptProject, portfolioCategoryLabel, type PortfolioItem } from "@/lib/crm-content";

// Section 4 — "Selected work": one full-width project, then pairs. The site
// screenshots do the talking. Only facts next to them (type, stack, live demo),
// never result numbers: these projects are concepts (SOP rule 2).

function demoHref(p: PortfolioItem): string | null {
  const raw = p.demo_url || p.live_url;
  if (!raw) return null;
  return /^https?:\/\//.test(raw) ? raw : `https://${raw}`;
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function FeaturedWork({ items }: { items: PortfolioItem[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="work-title" className="section-padding">
      <div className="container-site">
        <SectionHeader
          id="work-title"
          title="Selected work"
          intro="Designed and built by our studio. Projects marked Concept were made to show what we do, not for a client."
          link={{ label: "View all projects", href: "/portfolio" }}
        />
        <ul className="grid gap-x-5 gap-y-12 md:grid-cols-2">
          {items.map((p, i) => {
            const name = FEATURED_WORK_DISPLAY[p.slug]?.name ?? p.title;
            const img = p.hero_image_url || p.thumbnail_url;
            const type = portfolioCategoryLabel(p.category) ?? "Website";
            const demo = demoHref(p);
            const stack = (p.tech_stack ?? []).slice(0, 2).join(", ");
            const wide = i === 0;

            return (
              <Reveal as="li" key={p.slug} index={i % 2} className={wide ? "md:col-span-2" : ""}>
                <article aria-labelledby={`work-${p.slug}`} className="group">
                  {img && (
                    <Link href={`/portfolio/${p.slug}`} tabIndex={-1} aria-hidden="true" className="work-media">
                      <Image
                        src={img}
                        alt=""
                        fill
                        sizes={wide ? "(max-width: 1279px) 100vw, 1232px" : "(max-width: 767px) 100vw, 610px"}
                        className="object-cover object-top"
                      />
                    </Link>
                  )}
                  <div className={`mt-6 grid gap-4 ${wide ? "md:grid-cols-2 md:gap-5" : ""}`}>
                    <div>
                      <h3 id={`work-${p.slug}`} className="font-display text-2xl font-semibold sm:text-[1.75rem]">
                        <Link href={`/portfolio/${p.slug}`} className="hover:text-primary-soft">{name}</Link>
                      </h3>
                      <p className="mt-1.5 text-white/70">
                        {type}
                        {isConceptProject(p) && " · Concept"}
                        {stack && ` · ${stack}`}
                      </p>
                    </div>
                    <div>
                      {p.short_description && <p className="max-w-xl leading-relaxed text-white/80">{p.short_description}</p>}
                      {demo && (
                        <a
                          href={demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary-soft underline-offset-4 hover:underline"
                          aria-label={`Open the ${name} demo (${hostOf(demo)}) in a new tab`}
                        >
                          Visit live demo
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
