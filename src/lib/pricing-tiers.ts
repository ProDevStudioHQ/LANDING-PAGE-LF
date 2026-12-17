import type { TierOverride } from "@/components/PricingPlansSection";
import { formatUsd, formatMad } from "@/config/pricing";

/* Live sale pricing/badges from the CRM Promotions module. Fetched
 * server-side (no CORS) with a 60s revalidate window, so activating a
 * promotion in the CRM shows within a minute. Falls back to the static prices
 * if the CRM is unreachable. Shared by the homepage pricing and /start, so the
 * two can never show different numbers. */
export async function getTierOverrides(): Promise<Record<string, TierOverride>> {
  let base = "https://crm.digitalstudiolf.online";
  try {
    const api = process.env.NEXT_PUBLIC_CRM_API_URL;
    if (api) base = new URL(api).origin;
  } catch {}
  try {
    const res = await fetch(`${base}/api/public/pricing/tiers`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return {};
    const data = await res.json();
    const map: Record<string, TierOverride> = {};
    // Owner decision (17 Dec 2026): CRM promotions show on the site. While a
    // promotion is active in the CRM, its sale price and badge come through
    // here; when it ends the CRM stops sending them.
    for (const t of (data.tiers || []) as TierOverride[]) {
      map[t.tier_key] = {
        tier_key: t.tier_key,
        is_contact_only: t.is_contact_only,
        original_price: t.original_price,
        sale_price: t.on_sale && t.sale_price != null ? Number(t.sale_price) : null,
        currency_label: t.currency_label,
        on_sale: Boolean(t.on_sale && t.sale_price != null),
        badge_text: typeof t.badge_text === "string" ? t.badge_text.slice(0, 40) : "",
        badge_color: typeof t.badge_color === "string" ? t.badge_color : "",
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

export type OfferPrice = {
  /** "$250" */
  price: string;
  /** "2,500 MAD" */
  priceMad: string;
  /** The crossed-out normal price while a CRM promotion is active, else null. */
  was: string | null;
  badge: string | null;
};

/** The "from" price of a built-in plan. Prices are controlled in the CRM
 *  (owner decision, 3 Dec 2026): the live CRM `original_price` wins, so a price
 *  card changes within a minute of an edit in the CRM; `baseUsd` (the price
 *  synced at build time, src/config/pricing.ts) is the fallback when the CRM is
 *  unreachable. Since 17 Dec 2026 an active CRM promotion shows too: the sale
 *  price, the normal price crossed out, and its badge. */
export function offerPrice(baseUsd: number, ov?: TierOverride | undefined): OfferPrice {
  const live = Number(ov?.original_price);
  const usd = ov?.original_price != null && Number.isFinite(live) && live > 0 ? live : baseUsd;
  const sale = Number(ov?.sale_price);
  if (ov?.on_sale && ov.sale_price != null && Number.isFinite(sale) && sale > 0 && sale < usd) {
    return { price: formatUsd(sale), priceMad: formatMad(sale), was: formatUsd(usd), badge: ov.badge_text || "Sale" };
  }
  return { price: formatUsd(usd), priceMad: formatMad(usd), was: null, badge: ov?.badge_text || null };
}
