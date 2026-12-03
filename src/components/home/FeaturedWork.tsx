import Image from "next/image";
import Card, { CardMedia } from "@/components/ui/Card";
import Tag from "@/components/ui/Tag";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/home/SectionHeader";
import { isConceptProject, portfolioCategoryLabel, type PortfolioItem } from "@/lib/crm-content";

// Section 4 — 3 case-study cards (image zoom on hover). Concept projects are
// labelled as such; no invented results are shown here.
export default function FeaturedWork({ items }: { items: PortfolioItem[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="work-title" className="section-padding bg-white/[0.015]">
      <div className="container-site">
        <SectionHeader
          id="work-title"
          eyebrow="Selected work"
          title="Selected work"
          intro="Websites and booking platforms designed and built by our studio. Projects marked Concept were built to show what we do, not for a client."
          link={{ label: "View all projects", href: "/portfolio" }}
        />
        <ul className="grid md:grid-cols-3 gap-6">
          {items.map((p, i) => {
            const img = p.thumbnail_url || p.hero_image_url;
            const type = portfolioCategoryLabel(p.category) ?? "Project";
            return (
              <Reveal as="li" key={p.slug} index={i} className="flex">
                <Card href={`/portfolio/${p.slug}`} linkLabel={`${p.title} — ${type} case study`} padding="none" className="flex flex-col w-full overflow-hidden">
                  {img && (
                    <CardMedia className="aspect-[16/10] rounded-t-2xl">
                      <Image
                        src={img}
                        alt={`${p.title} — ${type} by Digital Studio LF`}
                        fill
                        sizes="(max-width: 767px) 100vw, 400px"
                        className="object-cover object-top"
                      />
                    </CardMedia>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-sm text-white/65 mb-1">
                      {type}
                      {isConceptProject(p) && <span className="ml-2 rounded border border-white/25 px-1.5 py-0.5 text-xs font-semibold text-white/80">Concept</span>}
                    </p>
                    <h3 className="font-display font-bold text-xl mb-4">{p.title}</h3>
                    <ul className="mt-auto flex flex-wrap gap-2">
                      {(p.tech_stack ?? []).slice(0, 2).map((t) => (
                        <li key={t}>
                          <Tag>{t}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
