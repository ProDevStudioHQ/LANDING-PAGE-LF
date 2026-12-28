import {
  AppWindow, Bot, CalendarCheck, Globe, IdCard, LayoutDashboard, Megaphone, RefreshCw, ShoppingCart,
  type LucideIcon,
} from "lucide-react";

// Icon for a service card. Picked from the card's title because the cards are
// managed in the CRM; anything unknown gets the globe.
// Each kind has its own colour (used by .service-card through --tone).
const RULES: [RegExp, LucideIcon, string][] = [
  [/redesign|refonte/, RefreshCw, "#F472B6"],
  [/commerce|shop|store|boutique/, ShoppingCart, "#FBBF24"],
  [/book|reserv|réserv/, CalendarCheck, "#FB7185"],
  [/subscri|member|abonn/, IdCard, "#FF8A4C"],
  [/crm|management|dashboard/, LayoutDashboard, "#34D399"],
  [/\bai\b|chat|automat/, Bot, "#22D3EE"],
  [/seo|marketing|\bads?\b/, Megaphone, "#A3E635"],
  [/software|application|\bapps?\b/, AppWindow, "#A78BFA"],
];

function match(title: string) {
  const t = title.toLowerCase();
  return RULES.find(([re]) => re.test(t));
}

export function serviceColor(title: string): string {
  return match(title)?.[2] ?? "#38BDF8";
}

export default function ServiceIcon({ title }: { title: string }) {
  const Icon = match(title)?.[1] ?? Globe;
  return (
    <span aria-hidden="true" className="icon-tile h-16 w-16 rounded-[20px]">
      <Icon className="h-7 w-7" strokeWidth={1.75} />
    </span>
  );
}
