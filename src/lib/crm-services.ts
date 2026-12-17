import type { LucideIcon } from "lucide-react";
import {
  BarChart3, Bot, Boxes, CalendarCheck, Camera, Code, Globe, LayoutDashboard, Mail, Megaphone,
  Palette, PenTool, RefreshCw, Rocket, Search, ShieldCheck, ShoppingCart, Smartphone,
} from "lucide-react";

/* The homepage "What we build" cards, managed in the CRM (Services & Prices →
 * Services on your website) and read from /api/public/services. Each card's
 * price is the live "from" price of a CRM plan, with any active promotion
 * (sale price + badge). Returns null when the CRM is unreachable or has no
 * cards, so the homepage falls back to its built-in six (config/home.ts). */

const CRM_BASE = "https://crm.digitalstudiolf.online";

export const CRM_SERVICE_ICONS: Record<string, LucideIcon> = {
  globe: Globe, refresh: RefreshCw, calendar: CalendarCheck, cart: ShoppingCart, dashboard: LayoutDashboard,
  bot: Bot, boxes: Boxes, code: Code, search: Search, megaphone: Megaphone, smartphone: Smartphone,
  palette: Palette, mail: Mail, chart: BarChart3, rocket: Rocket, camera: Camera, pen: PenTool, shield: ShieldCheck,
};

export type CrmServicePrice = {
  from_usd: number;
  sale_usd: number | null;
  on_sale: boolean;
  badge_text: string;
  badge_color: string;
};

export type CrmService = {
  key: string;
  title: string;
  title_fr: string;
  description: string;
  description_fr: string;
  icon: string;
  href: string;
  price: CrmServicePrice | null;
};

const SAFE_HREF = /^(\/[\w\-./#?=&%]*|https:\/\/[^\s"'<>]+)$/;

function clean(raw: unknown): CrmService | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const title = typeof r.title === "string" ? r.title.trim() : "";
  const description = typeof r.description === "string" ? r.description.trim() : "";
  if (!title || !description) return null;
  const href = typeof r.href === "string" && SAFE_HREF.test(r.href) ? r.href : "/contact";
  const p = r.price as Record<string, unknown> | null | undefined;
  const from = Number(p?.from_usd);
  const sale = p?.sale_usd == null ? null : Number(p.sale_usd);
  const price: CrmServicePrice | null =
    p && Number.isFinite(from) && from > 0
      ? {
          from_usd: from,
          sale_usd: sale != null && Number.isFinite(sale) && sale > 0 && sale < from ? sale : null,
          on_sale: Boolean(p.on_sale) && sale != null && sale < from,
          badge_text: typeof p.badge_text === "string" ? p.badge_text.slice(0, 40) : "",
          badge_color: typeof p.badge_color === "string" ? p.badge_color : "",
        }
      : null;
  return {
    key: String(r.key || title).slice(0, 60),
    title: title.slice(0, 80),
    title_fr: typeof r.title_fr === "string" ? r.title_fr.slice(0, 80) : "",
    description: description.slice(0, 300),
    description_fr: typeof r.description_fr === "string" ? r.description_fr.slice(0, 300) : "",
    icon: typeof r.icon === "string" && r.icon in CRM_SERVICE_ICONS ? r.icon : "globe",
    href,
    price,
  };
}

export async function getCrmServices(): Promise<CrmService[] | null> {
  try {
    const res = await fetch(`${CRM_BASE}/api/public/services`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const data = (await res.json()) as { services?: unknown[] };
    const list = (Array.isArray(data.services) ? data.services : []).map(clean).filter((s): s is CrmService => s !== null);
    return list.length ? list : null;
  } catch {
    console.warn("[crm] fetch failed for /api/public/services");
    return null;
  }
}
