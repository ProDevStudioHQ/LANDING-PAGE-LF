import Image from "next/image";
import Button from "@/components/ui/Button";
import { FINAL_CTA, HERO } from "@/config/home";
import { whatsappHref } from "@/config/site";

// Section 9 — short closing call to action. The form itself is in the hero
// (#contact). The picture is our own illustration (transparent background, so
// it sits on any colour): a demo online store, booking screen and request list.
export default function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="pb-6">
      <div className="container-site">
        <div className="grid items-center overflow-hidden rounded-[32px] cta-panel lg:grid-cols-2">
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
            src="/images/hero/project-preview.webp"
            alt="Illustration of an online store, a booking screen and a list of client requests"
            width={1280}
            height={1280}
            sizes="(max-width: 1023px) 100vw, 616px"
            className="h-auto w-full p-4 sm:p-8"
          />
        </div>
      </div>
    </section>
  );
}
