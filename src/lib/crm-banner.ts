/* The banner of the active CRM promotion (Promotions → "Show a banner"), read
 * from /api/public/promotions/banner. null when there is none or the CRM is
 * unreachable; the announcement bar then shows its built-in messages only. */

const CRM_BASE = "https://crm.digitalstudiolf.online";

export type CrmBanner = { id: string; text: string };

export async function getCrmBanner(): Promise<CrmBanner | null> {
  try {
    const res = await fetch(`${CRM_BASE}/api/public/promotions/banner`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const data = (await res.json()) as { banner?: { promotion_id?: unknown; banner_text?: unknown } | null };
    const b = data.banner;
    const text = typeof b?.banner_text === "string" ? b.banner_text.trim().slice(0, 200) : "";
    if (!b || !text) return null;
    return { id: `promo-${String(b.promotion_id ?? "x").slice(0, 20)}`, text };
  } catch {
    return null;
  }
}
