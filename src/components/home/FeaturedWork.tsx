import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/repeated-icons";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/home/SectionHeader";
import { FEATURED_WORK_DISPLAY, HERO } from "@/config/home";
import { isConceptProject, portfolioCategoryLabel, type PortfolioItem } from "@/lib/crm-content";

// Section 4 — "Selected work": every portfolio project as a card, built like
// the "What we build" cards. Only facts (type, stack), never result numbers:
// these projects are concepts (SOP rule 2). A last card invites the visitor.

/** "Dar Zahra — Modern Moroccan Restaurant" → "Dar Zahra". */
function shortName(p: PortfolioItem): string {
  return FEATURED_WORK_DISPLAY[p.slug]?.name ?? p.title.split(" — ")[0];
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
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {items.map((p, i) => {
            const img = p.thumbnail_url || p.hero_image_url;
            const meta = [portfolioCategoryLabel(p.category) ?? "Website", isConceptProject(p) && "Concept"].filter(Boolean).join(" · ");
            return (
              <Reveal as="li" key={p.slug} index={i % 3} className="flex">
                <article aria-labelledby={`work-${p.slug}`} className="service-card work-card group">
                  {/* Whole card is one link (stretched). */}
                  <Link href={`/portfolio/${p.slug}`} aria-labelledby={`work-${p.slug}`} className="absolute inset-0 z-10 rounded-[inherit]" />
                  <div className="work-media">
                    {img && (
                      <Image src={img} alt={`Preview of the ${p.title} website`} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px" className="object-cover object-top" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6 pt-5">
                    <h3 id={`work-${p.slug}`} className="font-display text-2xl font-semibold leading-snug">{shortName(p)}</h3>
                    {p.short_description && <p className="mt-2 line-clamp-3 leading-relaxed text-white/70">{p.short_description}</p>}
                    <div className="mt-auto pt-6">
                      <div className="flex items-center justify-between gap-3 border-t border-border-dark pt-4 text-[15px] text-white/80">
                        {meta}
                        <span aria-hidden="true" className="service-go"><ArrowRight className="h-5 w-5" /></span>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
          <li className={`flex ${items.length % 2 === 0 ? "sm:max-lg:col-span-2" : ""}`}>
            <Link href={HERO.primaryCta.href} data-cta="work_grid" className="flex min-h-64 w-full flex-col justify-between rounded-[28px] bg-primary p-7 text-white transition-colors hover:bg-primary-hover">
              <ArrowRight className="h-8 w-8" aria-hidden="true" />
              <span>
                <span className="block font-display text-3xl font-semibold leading-tight">Your project could be next</span>
                <span className="mt-3 block font-medium">{HERO.primaryCta.label}</span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
