import { Fragment } from "react";
import Button from "@/components/ui/Button";
import HeroQuoteForm from "@/components/home/HeroQuoteForm";
import { HERO } from "@/config/home";

// Section 1 — Hero. Server Component with one client island (the quote form).
//  - H1 words rise one by one with a CSS animation that uses TRANSFORM ONLY
//    (never opacity), so the headline is painted immediately and LCP is not
//    delayed. prefers-reduced-motion turns it off (globals.css).
//  - Right (below on phones): the short quote form. It is server-rendered, so
//    it takes its space at first paint (no layout shift) and needs no image.
//    Portfolio concepts are shown, labelled, in Featured Work below.
export default function Hero() {
  const words = HERO.headline.split(" ");

  return (
    <section data-section="hero" className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
      {/* Background: soft brand blobs + fading grid (decorative). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-blob hero-blob-a" />
        <div className="hero-blob hero-blob-b" />
        <div className="absolute inset-0 bg-grid-60 opacity-60" />
      </div>

      <div className="container-site grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-center">
        <div className="text-center lg:text-left">
          <p className="tag tag-primary mb-6">{HERO.eyebrow}</p>
          <h1 className="font-display font-extrabold text-[2.375rem] leading-[1.08] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] lg:leading-[1.06]">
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
            {/* On large screens the form is already beside the text. */}
            <Button href={HERO.primaryCta.href} size="lg" className="lg:hidden">{HERO.primaryCta.label}</Button>
            <Button href={HERO.secondaryCta.href} variant="secondary" size="lg">{HERO.secondaryCta.label}</Button>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 justify-center lg:justify-start text-sm text-white/70">
            {HERO.trust.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-[560px]">
          <HeroQuoteForm />
        </div>
      </div>
    </section>
  );
}
