import Button from "@/components/ui/Button";
import { FINAL_CTA } from "@/config/home";
import { whatsappHref } from "@/config/site";

// Section 9 — closing call-to-action band. The quote form itself lives in the
// hero (id="contact"), so this band sends people back up to it, or straight
// to WhatsApp. No second form on the page.
export default function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="section-padding">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[28px] px-6 py-12 sm:px-10 lg:px-14 lg:py-16 text-center" style={{ background: "var(--gradient-cta)" }}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-60 opacity-30" />
          <div className="relative mx-auto max-w-2xl">
            <h2 id="cta-title" className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight text-white">
              {FINAL_CTA.title}
            </h2>
            <p className="mt-4 text-lg text-white">{FINAL_CTA.text}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Button href="/#contact" size="lg" variant="secondary" data-cta="final_cta">Get a free quote</Button>
              <Button href={whatsappHref()} variant="whatsapp" size="lg" data-cta="final_cta">Chat on WhatsApp</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
