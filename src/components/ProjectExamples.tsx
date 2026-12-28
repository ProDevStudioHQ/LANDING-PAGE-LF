import Image from "next/image";
import Link from "next/link";
import { getPortfolioList } from "@/lib/crm-content";
import { projectExample, type ProjectExampleSlug } from "@/config/project-examples";

// Detailed project cards (image, goal, work done, link) for the local landing
// pages. Images come from the CRM; if it is unreachable the cards still render
// without one. Concept projects are always labelled as such.

const COPY = {
  en: { concept: "Concept project", goal: "Goal", work: "What we built", built: (d: number) => `Built in ${d} days`, view: "View the project", alt: (n: string, t: string) => `${n}: ${t.toLowerCase()} designed by Digital Studio LF` },
  fr: { concept: "Projet concept", goal: "Objectif", work: "Travail réalisé", built: (d: number) => `Réalisé en ${d} jours`, view: "Voir le projet (en anglais)", alt: (n: string, t: string) => `${n} : ${t.toLowerCase()} conçu par Digital Studio LF` },
};

export default async function ProjectExamples({ slugs, locale }: { slugs: ProjectExampleSlug[]; locale: "en" | "fr" }) {
  const t = COPY[locale];
  const { items } = await getPortfolioList("limit=50");
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {slugs.map(projectExample).map((p) => {
        const crm = items.find((i) => i.slug === p.slug);
        const img = crm?.thumbnail_url || crm?.hero_image_url;
        const copy = p[locale];
        return (
          <article key={p.slug} className="glass rounded-2xl overflow-hidden border border-white/10 flex flex-col">
            {img && (
              <div className="relative aspect-[16/10] bg-white/5">
                <Image src={img} alt={t.alt(p.name, copy.type)} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              </div>
            )}
            <div className="p-6 flex flex-col flex-1">
              <p className="text-white/60 text-xs uppercase tracking-wider mb-2">
                {p.concept && <>{t.concept} · </>}{copy.type}
              </p>
              <h3 className="text-xl font-bold mb-3">{p.name}</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-2"><strong className="text-white">{t.goal}{locale === "fr" ? " :" : ":"}</strong> {copy.goal}</p>
              <p className="text-white/60 text-sm leading-relaxed mb-3"><strong className="text-white">{t.work}{locale === "fr" ? " :" : ":"}</strong> {copy.work}</p>
              <p className="text-white/55 text-xs mb-4">{t.built(p.days)} · {p.tech}</p>
              <Link href={`/portfolio/${p.slug}`} hrefLang={locale === "fr" ? "en" : undefined} aria-label={`${t.view}: ${p.name}`} data-cta="project_example" className="mt-auto text-sm font-semibold text-primary-soft hover:underline">
                {t.view} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
