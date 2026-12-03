import Link from "next/link";
import { toneStyle } from "@/config/tones";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/home/SectionHeader";
import { HOME_SERVICES } from "@/config/home";
import { planPrice } from "@/config/pricing";

// Section 3 — six service cards (config/home.ts HOME_SERVICES), each linking to its page.
export default function ServicesGrid() {
  return (
    <section aria-labelledby="services-title" className="section-padding">
      <div className="container-site">
        <SectionHeader
          id="services-title"
          eyebrow="Services"
          title="What we build"
          intro="Six things we build, each one aimed at bringing you clients."
          link={{ label: "All services", href: "/services" }}
        />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HOME_SERVICES.map((s, i) => {
            const Icon = s.icon;
            const price = s.plan ? planPrice(s.plan) : null;
            return (
              <Reveal as="li" key={s.key} index={i} className="flex">
                <div className="tone-card tone-hover relative flex flex-col w-full p-6 overflow-hidden" style={toneStyle(i)}>
                  {/* Whole card is one link (stretched). */}
                  <Link href={s.href} aria-label={`${s.title.en}: ${s.desc.en}`} className="absolute inset-0 z-10 rounded-[inherit]" />
                  <span className="tone-icon h-12 w-12 rounded-xl mb-5">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display font-bold text-xl mb-2">{s.title.en}</h3>
                  <p className="text-white/75 mb-6 flex-1">{s.desc.en}</p>
                  <p className="flex items-baseline justify-between gap-3 text-sm">
                    {price ? (
                      <span className="text-white/70">
                        from <strong className="text-white text-base">{price.usd}</strong>{" "}
                        <span className="text-white/60">{price.mad}</span>
                      </span>
                    ) : (
                      <span className="text-white/70">Custom quote</span>
                    )}
                    <span className="tone-label font-semibold" aria-hidden="true">Learn more →</span>
                  </p>
                  <span aria-hidden="true" className="tone-bar" />
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
