import { Fragment } from "react";
import { getImageProps } from "next/image";
import Button from "@/components/ui/Button";
import { HERO } from "@/config/home";
import type { PortfolioItem } from "@/lib/crm-content";

// Section 1 — Hero. Server Component.
//  - H1 words rise one by one with a CSS animation that uses TRANSFORM ONLY
//    (never opacity), so the headline is painted immediately and LCP is not
//    delayed.
//  - Right: two real portfolio projects as browser mockups. The large one
//    (likely LCP on desktop) is NOT animated; only the small one floats.
//    On phones the mockups are hidden (`hidden md:block`) and download
//    NOTHING: see DesktopOnlyImage.

// 1×1 transparent GIF: what the <img> itself points at. Phones never match the
// <source> media query, so they "load" this inline data URI — no request.
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

// Next.js-optimized image that is only fetched at md+ (≥768px).
//
// A plain next/image inside a `display:none` container is still downloaded:
// the eager LCP image always (and with fetchpriority=high, competing with the
// mobile LCP), the lazy one in some browsers. Art direction with <picture> is
// the documented way to vary the image per viewport (getImageProps): the
// optimized srcset sits on a <source media="(min-width: 768px)">, and the
// fallback <img> points at an inline blank, so below 768px the browser
// requests no image file at all. Desktop behaviour is unchanged: same
// /_next/image URLs, same sizes, same fetchpriority.
function DesktopOnlyImage({
  src,
  sizes,
  priority = false,
  className,
}: {
  src: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const {
    props: { srcSet, sizes: imgSizes, src: _optimizedSrc, ...imgProps },
  } = getImageProps({
    src,
    alt: "",
    fill: true,
    sizes,
    className,
    ...(priority ? { fetchPriority: "high" as const, loading: "eager" as const } : {}),
  });
  void _optimizedSrc;
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={srcSet} sizes={imgSizes} />
      {/* Props come from next/image getImageProps (optimizer URLs, sizing, fill styles). */}
      <img {...imgProps} src={BLANK} alt="" />
    </picture>
  );
}

function shotOf(p: PortfolioItem | undefined): string | null {
  return p?.hero_image_url || p?.thumbnail_url || null;
}

export default function Hero({ mockups }: { mockups: PortfolioItem[] }) {
  const words = HERO.headline.split(" ");
  const [main, second] = mockups;
  const mainSrc = shotOf(main);
  const secondSrc = shotOf(second) ?? mainSrc;

  return (
    <section data-section="hero" className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
      {/* Background: soft brand blobs + fading grid (decorative). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-blob hero-blob-a" />
        <div className="hero-blob hero-blob-b" />
        <div className="absolute inset-0 bg-grid-60 opacity-60" />
      </div>

      <div className="container-site grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-10 items-center">
        <div className="text-center lg:text-left">
          <p className="tag tag-primary mb-6">{HERO.eyebrow}</p>
          <h1 className="font-display font-extrabold text-[2.375rem] leading-[1.08] sm:text-5xl lg:text-[4rem] xl:text-[4.5rem] lg:leading-[1.04]">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden align-bottom pb-[0.08em]">
                  <span className="hero-rise inline-block" style={{ ["--d" as string]: `${i * 40}ms` }}>
                    {i === words.length - 1 ? <span className="gradient-text">{w}</span> : w}
                  </span>
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-white/75 max-w-xl mx-auto lg:mx-0 leading-relaxed">{HERO.subline}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <Button href={HERO.primaryCta.href} size="lg">{HERO.primaryCta.label}</Button>
            <Button href={HERO.secondaryCta.href} variant="secondary" size="lg">{HERO.secondaryCta.label}</Button>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 justify-center lg:justify-start text-sm text-white/70">
            {HERO.trust.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        {mainSrc && (
          <div className="relative hidden md:block mx-auto w-full max-w-[560px] mb-14 lg:mb-0" aria-hidden="true">
            {/* Browser mockup — static (LCP candidate). */}
            <div className="relative rounded-2xl border border-white/10 bg-surface-dark shadow-[var(--shadow-lift)] overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 h-8 border-b border-white/10 bg-white/[0.03]">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>
              <div className="relative aspect-[16/10]">
                <DesktopOnlyImage
                  src={mainSrc}
                  priority
                  sizes="(max-width: 1023px) 90vw, 600px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            {/* Second project — smaller browser window, gentle float
                (transform only). The CRM only has desktop screenshots, so no
                fake phone frame. */}
            {secondSrc && (
              <div className="hero-float absolute -bottom-14 -right-4 lg:-right-8 w-[52%] rounded-xl border border-white/15 bg-surface-dark shadow-[var(--shadow-lift)] overflow-hidden">
                <div className="flex items-center gap-1 px-3 h-5 border-b border-white/10 bg-white/[0.03]">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                </div>
                <div className="relative aspect-[16/10]">
                  <DesktopOnlyImage src={secondSrc} sizes="320px" className="object-cover object-top" />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
