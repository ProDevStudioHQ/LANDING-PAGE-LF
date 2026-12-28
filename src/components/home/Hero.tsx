import Button from "@/components/ui/Button";
import HeroQuoteForm from "@/components/home/HeroQuoteForm";
import { HERO } from "@/config/home";
import { whatsappHref } from "@/config/site";

// Section 1 — simple hero: the offer on the left, the contact card on the
// right. The card is the page's only form and carries id="contact", the target
// of every "Get a quote" link. The headline is plain static text (LCP).
// Background: pure CSS drawn from the brand colour (.hero-bg in globals.css),
// no image, so it follows the palette and costs no download.
export default function Hero() {
  return (
    <section data-section="hero" className="relative isolate overflow-hidden pt-36 pb-28 md:pt-44 md:pb-40">
      <div aria-hidden="true" className="hero-bg"><span className="hero-horizon" /></div>
      <div className="container-site grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <p className="font-medium text-primary-soft">{HERO.eyebrow}</p>
          <h1 className="mt-5 font-display font-semibold tracking-[-0.035em] text-[2.625rem] leading-[1.04] sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem] text-balance">
            {HERO.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{HERO.subline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappHref()} variant="whatsapp" size="lg" data-cta="hero">Chat on WhatsApp</Button>
            <Button href={HERO.secondaryCta.href} variant="secondary" size="lg">{HERO.secondaryCta.label}</Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-white/80">
            {HERO.trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span aria-hidden="true" className="tone-dot" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <HeroQuoteForm />
      </div>
    </section>
  );
}
