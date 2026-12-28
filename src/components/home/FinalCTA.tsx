import Image from "next/image";
import Button from "@/components/ui/Button";
import { FINAL_CTA, HERO } from "@/config/home";
import { whatsappHref } from "@/config/site";

// Section 9 — short closing call to action. The form itself is in the hero
// (#contact). The picture is our own 3D render: a demo website, CRM and
// dashboard with invented content.
export default function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="pb-6">
      <div className="container-site">
        <div className="grid items-center overflow-hidden rounded-[32px] border border-border-dark bg-ink lg:grid-cols-2">
          <div className="px-6 pt-12 sm:px-10 lg:py-14 lg:ps-14 lg:pe-0">
            <h2 id="cta-title" className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl text-balance">
              {FINAL_CTA.title}
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">{FINAL_CTA.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={HERO.primaryCta.href} size="lg" data-cta="final_cta">{HERO.primaryCta.label}</Button>
              <Button href={whatsappHref()} variant="whatsapp" size="lg" data-cta="final_cta">WhatsApp</Button>
            </div>
          </div>
          <Image
            src="/images/hero/products-square.webp"
            alt="A website, a CRM and a dashboard, examples of what we build"
            width={1200}
            height={1200}
            sizes="(max-width: 1023px) 100vw, 616px"
            className="w-full [mask-image:linear-gradient(#000_80%,transparent)] lg:[mask-image:linear-gradient(90deg,transparent,#000_18%)]"
          />
        </div>
      </div>
    </section>
  );
}
