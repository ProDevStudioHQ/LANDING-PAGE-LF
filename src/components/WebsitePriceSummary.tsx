import Link from "next/link";
import LangBadge from "@/components/ui/LangBadge";
import { PLANS, formatUsd, formatMadFr, type PlanKey } from "@/config/pricing";

// The site's published starting prices (PricingPlansSection and the FR price
// guide), shown on the English price guide. Keep in step with those two.
// Prices and delivery come from src/config/pricing.ts.
const rows = ([
  { plan: "landing", type: "Landing page", href: "/services/landing-pages" },
  { plan: "website", type: "Business website (5–7 pages)", href: "/services/business-websites" },
  { plan: "ecommerce", type: "Online store", href: "/services/online-stores" },
  { plan: "dashboard", type: "Admin dashboard", href: "/services/admin-dashboards" },
  { plan: "crm", type: "Custom CRM", href: "/services/crm-systems" },
] as { plan: PlanKey; type: string; href: string }[]).map(({ plan, ...row }) => ({
  ...row,
  price: `from ${formatMadFr(PLANS[plan].fromUsd!)} (${formatUsd(PLANS[plan].fromUsd!)})`,
  time: PLANS[plan].delivery,
}));

export default function WebsitePriceSummary() {
  return (
    <aside className="mb-12 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-7 sm:px-8">
      <h2 className="text-xl font-black text-white mb-2">Our website prices in Morocco</h2>
      <p className="text-white/60 text-sm mb-5">
        Fixed starting prices, agreed in writing before work starts. The factors below explain what
        moves a project above them.
      </p>
      <ul className="divide-y divide-white/5 text-sm">
        {rows.map((r) => (
          <li key={r.type} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3">
            <Link href={r.href} className="text-white hover:text-primary-soft transition-colors">
              {r.type}
            </Link>
            <span className="text-white/70">
              {r.price} <span className="text-white/55">· {r.time}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="text-white/50 text-sm mt-5">
        See every service on our{" "}
        <Link href="/web-design-morocco" className="text-primary-soft hover:underline">
          web design in Morocco
        </Link>{" "}
        page, or read the{" "}
        <Link href="/fr/prix-creation-site-web-maroc" hrefLang="fr" className="text-primary-soft hover:underline">
          price guide in French<LangBadge />
        </Link>
        .
      </p>
    </aside>
  );
}
