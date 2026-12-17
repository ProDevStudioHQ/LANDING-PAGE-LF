import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { toneStyle } from "@/config/tones";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/home/SectionHeader";
import { HOME_SERVICES } from "@/config/home";
import { formatMad, formatUsd, planPrice } from "@/config/pricing";
import { CRM_SERVICE_ICONS, getCrmServices } from "@/lib/crm-services";

// Section 3 — the service cards. Managed in the CRM (Services & Prices →
// Services on your website, /api/public/services): what you sell, its text,
// icon, link and live "from" price, with any active promotion (sale price +
// badge). If the CRM is unreachable, the built-in six (config/home.ts) show.

type Card = {
  key: string;
  icon: LucideIcon;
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
        icon: CRM_SERVICE_ICONS[s.icon] ?? CRM_SERVICE_ICONS.globe,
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
      key: s.key, icon: s.icon, title: s.title.en, desc: s.desc.en, href: s.href,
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
          eyebrow="Services"
          title="What we build"
          intro="What we build, each one aimed at bringing you clients."
          link={{ label: "All services", href: "/services" }}
        />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((s, i) => {
            const Icon = s.icon;
            const external = s.href.startsWith("https://");
            return (
              <Reveal as="li" key={s.key} index={i} className="flex">
                <div className="tone-card tone-hover relative flex flex-col w-full p-6 overflow-hidden" style={toneStyle(i)}>
                  {/* Whole card is one link (stretched). */}
                  <Link
                    href={s.href}
                    aria-label={`${s.title}: ${s.desc}`}
                    className="absolute inset-0 z-10 rounded-[inherit]"
                    {...(external ? { target: "_blank", rel: "noopener" } : {})}
                  />
                  {s.price?.badge && (
                    <span className="absolute top-4 end-4 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold text-white">
                      {s.price.badge}
                    </span>
                  )}
                  <span className="tone-icon h-12 w-12 rounded-xl mb-5">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display font-bold text-xl mb-2">{s.title}</h3>
                  <p className="text-white/75 mb-6 flex-1">{s.desc}</p>
                  <p className="flex items-baseline justify-between gap-3 text-sm">
                    {s.price ? (
                      <span className="text-white/70">
                        from{" "}
                        {s.price.was && (
                          <s className="text-white/50 me-1" aria-label={`was ${s.price.was}`}>{s.price.was}</s>
                        )}
                        <strong className="text-white text-base">{s.price.usd}</strong>{" "}
                        <span className="text-white/60">{s.price.mad}</span>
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
