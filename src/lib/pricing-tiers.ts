import type { TierOverride } from "@/components/PricingPlansSection";

/* Packages from the CRM "Services & Prices" page: extra services added there and
 * the show/hide switch. Owner decision (28 Dec 2026): no service price on the
 * site, so prices, promotions and badges in the response are dropped here, on
 * the server, and never reach the page or its source. */
export async function getTierOverrides(): Promise<Record<string, TierOverride>> {
  let base = "https://crm.digitalstudiolf.online";
  try {
    const api = process.env.NEXT_PUBLIC_CRM_API_URL;
    if (api) base = new URL(api).origin;
  } catch {}
  try {
    const res = await fetch(`${base}/api/public/pricing/tiers`, { next: { revalidate: 60 } });
    if (!res.ok) return {};
    const data = await res.json();
    const map: Record<string, TierOverride> = {};
    for (const t of (data.tiers || []) as TierOverride[]) {
      map[t.tier_key] = {
        tier_key: t.tier_key,
        is_contact_only: t.is_contact_only,
        label: t.label,
        description: t.description,
        features: t.features,
        show_on_landing: t.show_on_landing,
      };
    }
    return map;
  } catch {
    return {};
  }
}
