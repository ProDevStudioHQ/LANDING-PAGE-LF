// Icon per core service, by key. Kept apart from navigation.ts so client
// components (the navbar) can import icons without pulling in content data.
import type { LucideIcon } from "lucide-react";
import { Globe, ShoppingCart, CalendarCheck, LayoutDashboard, Bot, Boxes } from "lucide-react";

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  websites: Globe,
  ecommerce: ShoppingCart,
  booking: CalendarCheck,
  crm: LayoutDashboard,
  ai: Bot,
  custom: Boxes,
};
