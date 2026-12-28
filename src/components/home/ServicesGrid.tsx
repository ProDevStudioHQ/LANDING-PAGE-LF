import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/home/SectionHeader";
import ServiceIcon, { serviceColor } from "@/components/home/ServiceIcon";
import { HOME_SERVICES } from "@/config/home";
import { formatMad, formatUsd, planPrice } from "@/config/pricing";
import { getCrmServices } from "@/lib/crm-services";

// Section 3 — the service cards. Managed in the CRM (Services & Prices →
// Services on your website, /api/public/services): what you sell, its text,
// link and live "from" price, with any active promotion (sale price +
// badge). If the CRM is unreachable, the built-in six (config/home.ts) show.

type Card = {
  key: string;
  title: string;
  desc: string;
  href: string;
  price: { usd: string; mad: string; was: string | null; badge: string | null } | null;
};

async function cards(): Promise<Card[]> {
  const crm = await getCrmServices();
  if (crm) {
    return crm.map((s) => {
      const p = s.price;
      const shown = p ? (p.on_sale && p.sale_usd != null ? p.sale_usd : p.from_usd) : null;
      return {
        key: s.key,
        title: s.title,
        desc: s.description,
        href: s.href,
        price:
          p && shown != null
            ? {
                usd: formatUsd(shown),
                mad: `≈ ${formatMad(shown)}`,
                was: p.on_sale ? formatUsd(p.from_usd) : null,
                badge: p.badge_text || (p.on_sale ? "Sale" : null),
              }
            : null,
      };
    });
  }
  return HOME_SERVICES.map((s) => {
    const price = s.plan ? planPrice(s.plan) : null;
    return {
      key: s.key, title: s.title.en, desc: s.desc.en, href: s.href,
      price: price ? { ...price, was: null, badge: null } : null,
    };
  });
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
                  <div className="flex items-start justify-between gap-3">
                    <ServiceIcon title={s.title} />
                    {s.price?.badge && (
                      <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">{s.price.badge}</span>
                    )}
                  </div>
                  <h3 className="mt-10 font-display text-2xl font-semibold leading-snug text-balance">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-white/70">{s.desc}</p>
                  <div className="mt-8 flex items-center justify-between gap-3 border-t border-border-dark pt-5">
                    <p className="text-[15px] text-white/80">
                      {s.price ? (
                        <>
                          from{" "}
                          {s.price.was && (
                            <s className="me-1 text-white/60" aria-label={`was ${s.price.was}`}>{s.price.was}</s>
                          )}
                          <strong className="font-semibold text-white">{s.price.usd}</strong>{" "}
                          <span className="text-white/60">{s.price.mad}</span>
                        </>
                      ) : (
                        "Custom quote"
                      )}
                    </p>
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
