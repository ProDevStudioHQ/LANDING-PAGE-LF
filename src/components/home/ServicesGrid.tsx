import Card from "@/components/ui/Card";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/home/SectionHeader";
import { CORE_SERVICES } from "@/config/navigation";
import { planPrice } from "@/config/pricing";

// Section 3 — the 6 core services (same list as the navbar mega-menu).
export default function ServicesGrid() {
  return (
    <section aria-labelledby="services-title" className="section-padding">
      <div className="container-site">
        <SectionHeader
          id="services-title"
          eyebrow="Services"
          title="What we build"
          intro="Six services, each built to win you clients."
          link={{ label: "All services", href: "/services" }}
        />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORE_SERVICES.map((s, i) => {
            const Icon = s.icon;
            const price = s.plan ? planPrice(s.plan) : null;
            return (
              <Reveal as="li" key={s.key} index={i} className="flex">
                <Card href={s.href} linkLabel={`${s.title.en}: ${s.desc.en}`} className="flex flex-col w-full">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 border border-primary/30 mb-5">
                    <Icon className="h-6 w-6 text-primary-soft" aria-hidden="true" />
                  </span>
                  <h3 className="font-display font-bold text-xl mb-2">{s.title.en}</h3>
                  <p className="text-white/70 mb-6 flex-1">{s.desc.en}</p>
                  <p className="flex items-baseline justify-between gap-3 text-sm">
                    {price ? (
                      <span className="text-white/65">
                        from <strong className="text-white text-base">{price.usd}</strong>{" "}
                        <span className="text-white/55">{price.mad}</span>
                      </span>
                    ) : (
                      <span className="text-white/65">Custom quote</span>
                    )}
                    <span className="font-semibold text-primary-soft" aria-hidden="true">Learn more →</span>
                  </p>
                </Card>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
