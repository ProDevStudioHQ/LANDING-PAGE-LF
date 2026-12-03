import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/home/SectionHeader";
import { FEATURED_WORK_DISPLAY } from "@/config/home";
import { isConceptProject, portfolioCategoryLabel, type PortfolioItem } from "@/lib/crm-content";

// Section 4 — "Selected work" as full-width showcase bands: text on one side,
// the site on the other, alternating. Each band ends with three facts. They
// are facts (type, stack, live demo), never result numbers: these projects are
// concepts, and the CRM's self-scored percentages are not proof (SOP rule 2).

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
    <section aria-labelledby="work-title" className="section-padding bg-white/[0.015]">
      <div className="container-site">
        <SectionHeader
          id="work-title"
          eyebrow="Selected work"
          title="Selected work"
          intro="Websites designed and built by our studio. Projects marked Concept were built to show what we do, not for a client."
          link={{ label: "View all projects", href: "/portfolio" }}
        />
        <ul className="space-y-8 lg:space-y-10">
          {items.map((p, i) => {
            const extra = FEATURED_WORK_DISPLAY[p.slug];
            const name = extra?.name ?? p.title;
            const tagline = p.subtitle && p.subtitle !== name ? p.subtitle : null;
            const img = p.hero_image_url || p.thumbnail_url;
            const type = portfolioCategoryLabel(p.category) ?? "Website";
            const demo = demoHref(p);
            const stack = (p.tech_stack ?? []).slice(0, 2).join(" · ");
            const flip = i % 2 === 1;
            const style = { "--accent": extra?.accent ?? "#7B5CFF" } as CSSProperties;

            return (
              <Reveal as="li" key={p.slug} index={i}>
                <article
                  aria-labelledby={`work-${p.slug}`}
                  style={style}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-deep"
                >
                  {/* Accent glow + bottom band, as on the showcase reference. */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(60% 80% at ${flip ? "100%" : "0%"} 0%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                    style={{ background: "linear-gradient(to top, color-mix(in srgb, var(--accent) 30%, transparent), transparent)" }}
                  />

                  <div className="relative grid items-center gap-8 p-5 sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-12">
                    {/* Text */}
                    <div className={`order-2 ${flip ? "lg:order-2" : "lg:order-1"}`}>
                      <p className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                        <span>{type}</span>
                        {isConceptProject(p) && (
                          <span className="rounded-full border border-white/30 px-2 py-0.5 normal-case tracking-normal text-white/85">Concept</span>
                        )}
                      </p>
                      <h3 id={`work-${p.slug}`} className="font-display text-2xl sm:text-3xl leading-tight">
                        <Link href={`/portfolio/${p.slug}`} className="font-extrabold text-white hover:underline underline-offset-4">
                          {name}
                        </Link>
                        {tagline && <span className="font-medium text-[0.85em] text-white/75"> – {tagline}</span>}
                      </h3>
                      {p.short_description && (
                        <p className="mt-4 max-w-xl text-white/75 leading-relaxed">{p.short_description}</p>
                      )}

                      <dl className="mt-8 grid grid-cols-3 gap-3 sm:gap-4 border-t border-white/15 pt-6">
                        <div className="flex flex-col">
                          <dt className="text-xs text-white/65">Project type</dt>
                          <dd className="order-first mb-1 font-display text-[15px] leading-snug font-extrabold text-white sm:text-xl">{type}</dd>
                        </div>
                        <div className="flex flex-col">
                          <dt className="text-xs text-white/65">Built with</dt>
                          <dd className="order-first mb-1 font-display text-[15px] leading-snug font-extrabold text-white sm:text-xl">{stack || "—"}</dd>
                        </div>
                        <div className="flex flex-col">
                          <dt className="text-xs text-white/65">Live demo</dt>
                          <dd className="order-first mb-1 font-display text-[15px] leading-snug font-extrabold sm:text-xl">
                            {demo ? (
                              <a
                                href={demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-white hover:underline underline-offset-4"
                                aria-label={`Open the ${name} demo (${hostOf(demo)}) in a new tab`}
                              >
                                Visit
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              </a>
                            ) : (
                              <span className="text-white">On request</span>
                            )}
                          </dd>
                        </div>
                      </dl>

                      <Link
                        href={`/portfolio/${p.slug}`}
                        className="mt-8 inline-flex items-center gap-2 font-semibold text-white underline-offset-4 hover:underline"
                      >
                        See the project
                        <span className="sr-only">: {name}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                      </Link>
                    </div>

                    {/* Site preview in a browser frame */}
                    {img && (
                      <div className={`order-1 ${flip ? "lg:order-1" : "lg:order-2"}`}>
                        <div
                          className={`overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl shadow-black/60 transition-transform duration-500 motion-reduce:transition-none lg:group-hover:rotate-0 ${
                            flip ? "lg:-rotate-2" : "lg:rotate-2"
                          }`}
                        >
                          <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.06] px-3 py-2" aria-hidden="true">
                            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                            {demo && <span className="ml-3 truncate text-[11px] text-white/60">{hostOf(demo)}</span>}
                          </div>
                          <div className="relative aspect-[16/10]">
                            <Image
                              src={img}
                              alt={`${name}: ${type.toLowerCase()} designed by Digital Studio LF`}
                              fill
                              sizes="(max-width: 1023px) 100vw, 560px"
                              className="object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>
                    )}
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
