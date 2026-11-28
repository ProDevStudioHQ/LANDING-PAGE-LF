import Button from "@/components/ui/Button";
import ContactForm from "@/components/ContactForm";
import { FINAL_CTA } from "@/config/home";
import { whatsappHref } from "@/config/site";

// Section 9 — big gradient CTA + the contact form. Owns id="contact", the
// target of every "Get a quote" link (/#contact, /?plan=crm#contact).
export default function FinalCTA() {
  return (
    <section id="contact" aria-labelledby="cta-title" className="section-padding scroll-mt-20">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[28px] p-6 sm:p-10 lg:p-14" style={{ background: "var(--gradient-cta)" }}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-60 opacity-30" />
          <div className="relative grid lg:grid-cols-[1fr_1.15fr] gap-10 items-center">
            <div className="text-center lg:text-left">
              <h2 id="cta-title" className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight text-white">
                {FINAL_CTA.title}
              </h2>
              <p className="mt-4 text-lg text-white max-w-md mx-auto lg:mx-0">{FINAL_CTA.text}</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Button href={whatsappHref()} variant="whatsapp" size="lg">Chat on WhatsApp</Button>
              </div>
              <p className="mt-4 text-sm text-white">Prefer WhatsApp? We reply within 24 hours.</p>
            </div>
            <div className="[&_.card]:bg-ink/85 [&_.card]:border-white/15">
              <ContactForm heading={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
