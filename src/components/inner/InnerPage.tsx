import Image from "next/image";
import {
  Tag as TagIcon, Clock, BadgeDollarSign, CircleCheck, CalendarDays, Languages, LifeBuoy, Building2,
  AlertTriangle, Lightbulb, Check, ExternalLink, Layers, Wrench, Users, ArrowRight,
} from "lucide-react";
import Link from "next/link";
import LangBadge from "@/components/ui/LangBadge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClientOnlySections from "@/components/ClientOnlySections";
import Button from "@/components/ui/Button";
import Card, { CardMedia } from "@/components/ui/Card";
import Reveal from "@/components/motion/Reveal";
import CountUp from "@/components/motion/CountUp";
import Gallery from "@/components/inner/Gallery";
import HeroQuoteForm from "@/components/home/HeroQuoteForm";
import { INNER_LABELS } from "@/components/inner/labels";
import type { InnerPageData, MetaIcon, ResultItem, StoryCard, StoryIcon } from "@/components/inner/types";
import { whatsappHref } from "@/config/site";
import { toneStyle, toneFor } from "@/config/tones";
import { FEATURE_ICONS, featureIconIndex } from "@/lib/feature-icon";

// THE inner-page template (Step 6). Every service page, industry (solution)
// page and portfolio page renders through this, from data. Section order:
//  1 Breadcrumb · 2 Hero · 3 Meta strip · 4 Overview → Challenge → Solution
//  (+ feature grids) · 5 Results / key benefits · (process, packages) ·
//  6 Services included · 7 Technologies · 8 Tools · 9 Gallery · 10 FAQ ·
//  11 CTA · 12 Related.

const META_ICONS: Record<MetaIcon, typeof Clock> = {
  type: TagIcon, timeline: Clock, price: BadgeDollarSign, status: CircleCheck, year: CalendarDays,
  languages: Languages, support: LifeBuoy, industry: Building2,
};

function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return <h2 id={id} className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl mb-6">{children}</h2>;
}

function Ring({ value, id }: { value: number; id: string }) {
  const r = 30;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 72 72" className="w-20 h-20 -rotate-90" aria-hidden="true">
      <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
      <circle
        cx="36" cy="36" r={r} fill="none" stroke={`url(#${id})`} strokeWidth="6" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(100, value) / 100)}
      />
      <defs>
        {/* Unique id per ring: stops read the card's own tone variables. */}
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--c1)" }} />
          <stop offset="100%" style={{ stopColor: "var(--c2)" }} />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ResultCard({ item, index }: { item: ResultItem; index: number }) {
  return (
    <div className="tone-card tone-hover h-full p-6 text-center flex flex-col items-center overflow-hidden" style={toneStyle(index)}>
      {item.value != null && item.ring && (
        <div className="relative mb-3">
          <Ring value={item.value} id={`ring-${index}`} />
          <span className="absolute inset-0 flex items-center justify-center font-display font-extrabold text-xl">
            <CountUp value={item.value} />
          </span>
        </div>
      )}
      {item.value != null && !item.ring && (
        <p dir="ltr" className="tone-label font-display font-extrabold text-4xl mb-2">
          {item.prefix}<CountUp value={item.value} />{item.suffix}
        </p>
      )}
      <p className="font-semibold text-white">{item.label}</p>
      {item.text && <p className="mt-2 text-sm text-white/75 leading-relaxed">{item.text}</p>}
      <span aria-hidden="true" className="tone-bar" />
    </div>
  );
}

function Points({ points, icon: Icon }: { points: { title?: string; text: string }[]; icon: typeof Check }) {
  return (
    <ul className="space-y-3">
      {points.map((p, i) => (
        <li key={i} className="flex gap-3">
          <Icon className="tone-label w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
          <span className="text-white/80 leading-relaxed">
            {p.title && <strong className="text-white">{p.title}. </strong>}
            {p.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Story cards: problem = terracotta, audience = majorelle, solution = palm.
function FeatureCard({ title, desc, index }: { title: string; desc: string; index: number }) {
  const Icon = FEATURE_ICONS[featureIconIndex(title)];
  return (
    <div className="tone-card tone-hover relative w-full p-6 overflow-hidden" style={toneStyle(index)}>
      <span className="tone-icon h-11 w-11 rounded-xl mb-4">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
      <p className="text-white/75 leading-relaxed">{desc}</p>
      <span aria-hidden="true" className="tone-bar" />
    </div>
  );
}

const STORY: Record<StoryIcon, { Icon: typeof Check; tone: number }> = {
  alert: { Icon: AlertTriangle, tone: 2 },
  users: { Icon: Users, tone: 0 },
  bulb: { Icon: Lightbulb, tone: 5 },
  check: { Icon: Check, tone: 5 },
};

function Story({ card, fallbackHeading, defaultIcon, pointIcon }: { card: StoryCard; fallbackHeading: string; defaultIcon: StoryIcon; pointIcon: StoryIcon }) {
  const head = STORY[card.icon ?? defaultIcon];
  const pt = STORY[pointIcon];
  return (
    <div className="tone-card tone-hover w-full p-8 overflow-hidden" style={toneStyle(head.tone)}>
      <span className="tone-icon h-12 w-12 rounded-xl mb-5">
        <head.Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="font-display font-bold text-2xl mb-4">{card.heading ?? fallbackHeading}</h2>
      {card.paragraphs?.map((p, i) => <p key={i} className="text-white/80 leading-relaxed mb-4">{p}</p>)}
      {card.points && <Points points={card.points} icon={pt.Icon} />}
      <span aria-hidden="true" className="tone-bar" />
    </div>
  );
}

export default function InnerPage({ data }: { data: InnerPageData }) {
  const t = INNER_LABELS[data.locale];
  const d = data;
  const pills = (items: string[], Icon: typeof Check, offset = 0) => (
    <ul className="flex flex-wrap gap-2">
      {items.map((x, i) => (
        <li key={x}>
          <span className="tag tone-pill" style={toneStyle(i + offset)}>
            <Icon aria-hidden="true" />
            {x}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {d.jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: d.jsonLd }} />}
      <Navbar />
      <main id="main" className="relative text-white">
        {/* 1–2. Breadcrumb + hero */}
        <section className="relative overflow-hidden pt-36 pb-12 md:pt-44 md:pb-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="hero-blob hero-blob-a" />
            <div className="absolute inset-0 bg-grid-60 opacity-50" />
          </div>
          <div className="container-site">
            <Breadcrumbs items={d.breadcrumbs} schema={false} className="text-sm text-white/65 mb-8 flex flex-wrap gap-2" />
            <div className={`grid gap-10 items-center ${d.hero.quote || d.hero.image ? "lg:grid-cols-[1fr_1fr]" : ""}`}>
              <div className={d.hero.quote || d.hero.image ? "" : "max-w-3xl"}>
                {d.hero.eyebrow && <p className="tag tag-primary mb-5">{d.hero.eyebrow}</p>}
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">{d.hero.title}</h1>
                {d.hero.subtitle && <p className="mt-5 text-lg sm:text-xl text-white/80 leading-relaxed">{d.hero.subtitle}</p>}
                {d.hero.paragraphs?.map((p, i) => (
                  <p key={i} className="mt-4 text-white/70 leading-relaxed">{p}</p>
                ))}
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  {/* With the quote form beside the text (lg+), the primary button
                      only shows on smaller screens, where it jumps to the form. */}
                  <Button href={d.hero.quote ? "#contact" : d.hero.primary.href} size="lg" className={d.hero.quote ? "lg:hidden" : undefined}>
                    {d.hero.quote ? t.getQuote : d.hero.primary.label}
                  </Button>
                  {d.hero.secondary && (
                    <Button href={d.hero.secondary.href} variant="secondary" size="lg">{d.hero.secondary.label}</Button>
                  )}
                </div>
                {d.hero.liveUrl && (
                  <a href={d.hero.liveUrl} target="_blank" rel={d.hero.liveRel ?? "noopener noreferrer"} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-soft hover:text-white">
                    {t.viewLive} <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
              {d.hero.quote ? (
                <div className="mx-auto w-full max-w-[560px]">
                  <HeroQuoteForm locale={d.locale} defaultNeed={d.hero.quote.need} formId={d.hero.quote.formId} />
                </div>
              ) : d.hero.image && (
                <div className="relative rounded-2xl border border-white/10 bg-surface-dark shadow-[var(--shadow-lift)] overflow-hidden">
                  <div className="flex items-center gap-1.5 px-4 h-8 border-b border-white/10 bg-white/[0.03]" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  </div>
                  <div className="relative aspect-[16/10]">
                    <Image src={d.hero.image.src} alt={d.hero.image.alt} fill priority sizes="(max-width: 1023px) 100vw, 600px" className="object-cover object-top" />
                  </div>
                </div>
              )}
            </div>

            {/* 3. Meta strip */}
            {d.meta.length > 0 && (
              <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
                {d.meta.slice(0, 4).map((m, i) => {
                  const Icon = META_ICONS[m.icon];
                  return (
                    <div key={m.label} className="tone-card p-5" style={toneStyle(i)}>
                      <dt className="flex items-center gap-2.5 text-xs uppercase tracking-[0.12em] text-white/70">
                        <span className="tone-icon h-8 w-8 rounded-lg shrink-0">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        {m.label}
                      </dt>
                      <dd className="mt-2 font-semibold text-white leading-snug">{m.value}</dd>
                    </div>
                  );
                })}
              </dl>
            )}
          </div>
        </section>

        {/* 4. Overview → Challenge → Solution */}
        {(d.overview || d.longform?.length || d.challenge || d.solution) && (
          <section className="section-padding pt-8 md:pt-12">
            <div className="container-site">
              {d.overview && (
                <Reveal className="max-w-3xl mb-14">
                  <H2>{d.overview.heading ?? t.overview}</H2>
                  {d.overview.paragraphs.map((p, i) => (
                    <p key={i} className="text-lg text-white/80 leading-relaxed mb-4">{p}</p>
                  ))}
                </Reveal>
              )}
              {d.longform?.map((l) => (
                <Reveal key={l.heading} className="max-w-3xl mb-12">
                  <H2>{l.heading}</H2>
                  <p className="text-lg text-white/80 leading-relaxed">{l.body}</p>
                </Reveal>
              ))}
              {(d.challenge || d.solution) && (
                <div className="grid md:grid-cols-2 gap-6">
                  {d.challenge && (
                    <Reveal className="flex">
                      <Story card={d.challenge} fallbackHeading={t.challenge} defaultIcon="alert" pointIcon={d.challenge.icon === "users" ? "check" : "alert"} />
                    </Reveal>
                  )}
                  {d.solution && (
                    <Reveal index={1} className="flex">
                      <Story card={d.solution} fallbackHeading={t.solution} defaultIcon="bulb" pointIcon="check" />
                    </Reveal>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Feature grids (data blocks) */}
        {d.blocks?.map((b) => (
          <section key={b.heading} className="section-padding pt-0 md:pt-0">
            <div className="container-site">
              <H2>{b.heading}</H2>
              {b.intro?.map((p, i) => <p key={i} className="text-lg text-white/75 max-w-3xl mb-8 leading-relaxed">{p}</p>)}
              {b.items.length > 0 && (
                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {b.items.map((it, i) => (
                    <Reveal as="li" key={it.title} index={i % 3} className="flex">
                      <FeatureCard title={it.title} desc={it.desc} index={i} />
                    </Reveal>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        {/* 5. Results / key benefits (real data only) */}
        {d.results && d.results.items.length > 0 && (
          <section className="section-padding bg-white/[0.015]">
            <div className="container-site">
              <H2>{d.results.heading}</H2>
              {d.results.note && <p className="text-white/65 -mt-3 mb-8 text-sm">{d.results.note}</p>}
              <ul className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {d.results.items.map((r, i) => (
                  <Reveal as="li" key={r.label} index={i} className="flex">
                    <ResultCard item={r} index={i} />
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Client testimonials (real quotes only) */}
        {d.testimonials && d.testimonials.length > 0 && (
          <section className="section-padding pt-0 md:pt-0">
            <div className="container-site grid md:grid-cols-2 gap-6">
              {d.testimonials.map((q) => (
                <Card key={q.quote} as="div" padding="lg">
                  <figure>
                    <blockquote className="text-lg text-white/90 leading-relaxed">“{q.quote}”</blockquote>
                    <figcaption className="mt-4 text-sm">
                      <strong className="text-white">{q.author}</strong>
                      {q.role && <span className="text-white/65"> · {q.role}</span>}
                    </figcaption>
                  </figure>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Process */}
        {d.process && d.process.length > 0 && (
          <section className="section-padding">
            <div className="container-site">
              <H2>{t.process}</H2>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {d.process.map((s, i) => (
                  <Reveal as="li" key={s.title} index={i} className="flex">
                    <div className="tone-card tone-hover relative w-full p-6 overflow-hidden" style={toneStyle(i)}>
                      <span aria-hidden="true" className="tone-num absolute top-3 end-5 font-display font-extrabold text-5xl leading-none select-none">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="tone-label text-xs font-bold uppercase tracking-[0.16em] mb-2">{t.step} {i + 1}</p>
                      <h3 className="font-display font-bold text-lg mb-2">{s.title}</h3>
                      <p className="text-white/75 leading-relaxed">{s.text}</p>
                      <span aria-hidden="true" className="tone-bar" />
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Packages */}
        {d.packages && d.packages.items.length > 0 && (
          <section className="section-padding bg-white/[0.015]">
            <div className="container-site">
              <H2>{d.packages.heading}</H2>
              {d.packages.intro && <p className="text-white/70 -mt-2 mb-8">{d.packages.intro}</p>}
              <ul className="grid md:grid-cols-3 gap-6">
                {d.packages.items.map((p, i) => (
                  <Reveal as="li" key={p.name} index={i} className="flex">
                    <div className={`tone-card tone-hover w-full p-8 flex flex-col overflow-hidden ${p.featured ? "tone-featured" : ""}`} style={toneStyle(i)}>
                      <h3 className="font-display font-bold text-xl">{p.name}</h3>
                      <p className="mt-4 font-display font-extrabold text-3xl">{p.price}</p>
                      {p.priceSub && <p className="text-sm text-white/65">{p.priceSub}</p>}
                      <p className="mt-1 text-sm text-white/65">{p.delay}</p>
                      <ul className="mt-6 mb-8 space-y-2.5 flex-1">
                        {p.items.map((x) => (
                          <li key={x} className="flex gap-2.5 text-white/80">
                            <Check className="tone-label w-5 h-5 shrink-0" aria-hidden="true" />
                            {x}
                          </li>
                        ))}
                      </ul>
                      <Button href={p.cta.href} variant={p.featured ? "primary" : "secondary"} block>{p.cta.label}</Button>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Example pages we'd build (industry pages) */}
        {d.examplePages && d.examplePages.items.length > 0 && (
          <section className="section-padding pt-0 md:pt-0">
            <div className="container-site">
              <H2>{d.examplePages.heading}</H2>
              {d.examplePages.intro && <p className="text-lg text-white/75 max-w-3xl -mt-2 mb-8 leading-relaxed">{d.examplePages.intro}</p>}
              <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {d.examplePages.items.map((x, i) => (
                  <li key={x} className="card flex items-center gap-4 p-4">
                    <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] font-display font-bold text-primary-soft">
                      {i + 1}
                    </span>
                    <span className="text-white/85">{x}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* 6–8. Services included · Technologies · Tools */}
        {(d.servicesIncluded?.length || d.technologies?.length || d.tools?.length) ? (
          <section className="section-padding">
            <div className="container-site grid gap-10 lg:grid-cols-3">
              {d.servicesIncluded && d.servicesIncluded.length > 0 && (
                <div>
                  <h2 className="font-display font-bold text-xl mb-4">{t.services}</h2>
                  {pills(d.servicesIncluded, Layers)}
                </div>
              )}
              {d.technologies && d.technologies.length > 0 && (
                <div>
                  <h2 className="font-display font-bold text-xl mb-4">{t.technologies}</h2>
                  <ul className="flex flex-wrap gap-2">
                    {d.technologies.map((x) => (
                      <li key={x} className="tone-pill rounded-xl px-3 py-2.5 flex items-center gap-2 text-sm font-semibold whitespace-nowrap [overflow-wrap:normal]" style={toneStyle(toneFor(x))}>
                        <span aria-hidden="true" className="tone-dot" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {d.tools && d.tools.length > 0 && (
                <div>
                  <h2 className="font-display font-bold text-xl mb-4">{t.tools}</h2>
                  {pills(d.tools, Wrench, 3)}
                </div>
              )}
            </div>
          </section>
        ) : null}

        {/* 9. Gallery (lightbox) */}
        {d.gallery && d.gallery.length > 0 && (
          <section className="section-padding pt-0 md:pt-0">
            <div className="container-site">
              <H2>{t.gallery}</H2>
              <Gallery images={d.gallery} labels={{ close: t.close, open: t.openImage }} />
            </div>
          </section>
        )}

        {/* 10. FAQ */}
        {d.faq && d.faq.length > 0 && (
          <section className="section-padding">
            <div className="container-site max-w-3xl">
              <H2>{t.faq}</H2>
              <div className="space-y-3">
                {d.faq.map((f) => (
                  <details key={f.question} className="faq-item group card px-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-white [&::-webkit-details-marker]:hidden">
                      <span>{f.question}</span>
                      <span aria-hidden="true" className="text-primary-soft text-xl leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                    </summary>
                    <p className="faq-answer pb-5 text-white/75 leading-relaxed">{f.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related industries */}
        {d.siblings && d.siblings.items.length > 0 && (
          <section className="section-padding pt-0 md:pt-0">
            <div className="container-site">
              <h2 className="font-display font-bold text-xl mb-4">{d.siblings.heading}</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {d.siblings.items.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="card card-interactive flex items-center justify-between gap-3 p-4 hover:text-white">
                      <span>
                        <span className="block font-semibold text-white">{l.label}</span>
                        {l.text && <span className="block text-sm text-white/70">{l.text}</span>}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0 text-primary-soft" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Further reading */}
        {d.links && d.links.items.length > 0 && (
          <section className="section-padding pt-0 md:pt-0">
            <div className="container-site">
              <h2 className="font-display font-bold text-xl mb-4">{d.links.heading}</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {d.links.items.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} hrefLang={l.lang} className="card card-interactive flex items-center justify-between gap-3 p-4 text-white/85 hover:text-white">
                      <span>{l.label}{l.lang && <LangBadge lang={l.lang} />}</span>
                      <ArrowRight className="w-4 h-4 shrink-0 text-primary-soft" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* 11. CTA */}
        <section className="section-padding pt-0 md:pt-0">
          <div className="container-site">
            <div className="relative overflow-hidden rounded-[28px] p-8 sm:p-12 text-center" style={{ background: "var(--gradient-cta)" }}>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-60 opacity-30" />
              <div className="relative">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">{d.cta.title}</h2>
                <p className="mt-3 text-lg text-white max-w-xl mx-auto">{d.cta.text}</p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                  <Button href={d.cta.primary.href} variant="secondary" size="lg" arrow>
                    {d.cta.primary.label}
                  </Button>
                  <Button href={whatsappHref(d.cta.whatsappText)} variant="whatsapp" size="lg">{t.whatsapp}</Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Related */}
        {d.related && d.related.items.length > 0 && (
          <section className="section-padding pt-0 md:pt-0">
            <div className="container-site">
              <H2>{d.related.heading}</H2>
              {d.related.note && <p className="text-white/70 -mt-2 mb-8 max-w-3xl">{d.related.note}</p>}
              <ul className="grid md:grid-cols-3 gap-6">
                {d.related.items.slice(0, 3).map((r, i) => (
                  <Reveal as="li" key={r.href} index={i} className="flex">
                    <Card href={r.href} linkLabel={r.title} padding="none" className="w-full flex flex-col overflow-hidden">
                      {r.image && (
                        <CardMedia className="aspect-[16/10] rounded-t-2xl">
                          <Image src={r.image} alt={r.title} fill sizes="(max-width: 767px) 100vw, 400px" className="object-cover object-top" />
                        </CardMedia>
                      )}
                      <div className="p-6">
                        {r.meta && <p className="tone-label text-sm mb-1" style={toneStyle(i)}>{r.meta}</p>}
                        <h3 className="font-display font-bold text-lg">{r.title}</h3>
                      </div>
                    </Card>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <ClientOnlySections />
      <Footer locale={d.locale} />
    </>
  );
}
