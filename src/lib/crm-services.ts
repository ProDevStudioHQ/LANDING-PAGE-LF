import type { LucideIcon } from "lucide-react";
import {
  BarChart3, Bot, Boxes, CalendarCheck, Camera, Code, Globe, LayoutDashboard, Mail, Megaphone,
  Palette, PenTool, RefreshCw, Rocket, Search, ShieldCheck, ShoppingCart, Smartphone,
} from "lucide-react";

/* The homepage "What we build" cards, managed in the CRM (Services & Prices →
 * Services on your website) and read from /api/public/services. The CRM
 * also sends a plan price; it is ignored on purpose (owner decision, 28 Dec
 * 2026: no service price on the site). Returns null when the CRM is unreachable or has no
 * cards, so the homepage falls back to its built-in six (config/home.ts). */

import { fixServiceText } from "@/lib/crm-fixes";

const CRM_BASE = "https://crm.digitalstudiolf.online";

export const CRM_SERVICE_ICONS: Record<string, LucideIcon> = {
  globe: Globe, refresh: RefreshCw, calendar: CalendarCheck, cart: ShoppingCart, dashboard: LayoutDashboard,
  bot: Bot, boxes: Boxes, code: Code, search: Search, megaphone: Megaphone, smartphone: Smartphone,
  palette: Palette, mail: Mail, chart: BarChart3, rocket: Rocket, camera: Camera, pen: PenTool, shield: ShieldCheck,
};

export type CrmService = {
  key: string;
  title: string;
  title_fr: string;
  description: string;
  description_fr: string;
  icon: string;
  href: string;
};

const SAFE_HREF = /^(\/[\w\-./#?=&%]*|https:\/\/[^\s"'<>]+)$/;

function clean(raw: unknown): CrmService | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const title = typeof r.title === "string" ? r.title.trim() : "";
  const description = typeof r.description === "string" ? r.description.trim() : "";
  if (!title || !description) return null;
  const href = typeof r.href === "string" && SAFE_HREF.test(r.href) ? r.href : "/contact";
  return {
    key: String(r.key || title).slice(0, 60),
    title: title.slice(0, 80),
    title_fr: typeof r.title_fr === "string" ? r.title_fr.slice(0, 80) : "",
    description: fixServiceText(description).slice(0, 300),
    description_fr: typeof r.description_fr === "string" ? r.description_fr.slice(0, 300) : "",
    icon: typeof r.icon === "string" && r.icon in CRM_SERVICE_ICONS ? r.icon : "globe",
    href,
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
