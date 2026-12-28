import {
  AppWindow, Bot, CalendarCheck, Globe, IdCard, LayoutDashboard, Megaphone, RefreshCw, ShoppingCart,
  type LucideIcon,
} from "lucide-react";

// Icon for a service card. Picked from the card's title because the cards are
// managed in the CRM; anything unknown gets the globe.
// Each kind has its own colour (used by .service-card through --tone).
const RULES: [RegExp, LucideIcon, string][] = [
  [/redesign|refonte/, RefreshCw, "#FB7185"],
  [/commerce|shop|store|boutique/, ShoppingCart, "#34D399"],
  [/book|reserv|réserv/, CalendarCheck, "#38BDF8"],
  [/subscri|member|abonn/, IdCard, "#F472B6"],
  [/crm|management|dashboard/, LayoutDashboard, "#A78BFA"],
  [/\bai\b|chat|automat/, Bot, "#22D3EE"],
  [/seo|marketing|\bads?\b/, Megaphone, "#FBBF24"],
  [/software|application|\bapps?\b/, AppWindow, "#60A5FA"],
];

function match(title: string) {
  const t = title.toLowerCase();
  return RULES.find(([re]) => re.test(t));
}

export function serviceColor(title: string): string {
  return match(title)?.[2] ?? "#FF8A4C";
}

export default function ServiceIcon({ title }: { title: string }) {
  const Icon = match(title)?.[1] ?? Globe;
  return (
    <span aria-hidden="true" className="service-icon">
      <Icon strokeWidth={1.75} />
    </span>
  );
}
