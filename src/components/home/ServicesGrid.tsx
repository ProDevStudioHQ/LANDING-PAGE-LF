import Link from "next/link";
import { ArrowRight } from "@/components/ui/repeated-icons";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/home/SectionHeader";
import ServiceIcon, { serviceColor } from "@/components/home/ServiceIcon";
import { HOME_SERVICES } from "@/config/home";
import { getCrmServices } from "@/lib/crm-services";

// Section 3 — the service cards. Managed in the CRM (Services & Prices →
// Services on your website, /api/public/services): what you sell, its text,
// and link. No prices (owner decision, 28 Dec 2026). If the CRM is unreachable, the built-in six (config/home.ts) show.

type Card = {
  key: string;
  title: string;
  desc: string;
  href: string;
};

async function cards(): Promise<Card[]> {
  const crm = await getCrmServices();
  if (crm) {
    return crm.map((s) => ({ key: s.key, title: s.title, desc: s.description, href: s.href }));
  }
  return HOME_SERVICES.map((s) => ({ key: s.key, title: s.title.en, desc: s.desc.en, href: s.href }));
}

export default async function ServicesGrid() {
  const list = await cards();
  return (
    <section aria-labelledby="services-title" className="section-padding">
      <div className="container-site">
        <SectionHeader
          id="services-title"
          title="What we build"
          intro="Pick what your business needs. Every project starts with a free call and a fixed price."
          link={{ label: "All services", href: "/services" }}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {list.map((s, i) => {
            const external = s.href.startsWith("https://");
            return (
              <Reveal as="li" key={s.key} index={i % 3} className="flex">
                <div className="service-card group" style={{ ["--tone" as string]: serviceColor(s.title) }}>
                  {/* Whole card is one link (stretched). */}
                  <Link
                    href={s.href}
                    aria-label={`${s.title}: ${s.desc}`}
                    className="absolute inset-0 z-10 rounded-[inherit]"
                    {...(external ? { target: "_blank", rel: "noopener" } : {})}
                  />
                  <ServiceIcon title={s.title} />
                  <h3 className="mt-10 font-display text-2xl font-semibold leading-snug text-balance">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-white/70">{s.desc}</p>
                  <div className="mt-8 flex items-center justify-between gap-3 border-t border-border-dark pt-5">
                    <p className="text-[15px] text-white/80">Get a free quote</p>
                    <span aria-hidden="true" className="service-go">
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
