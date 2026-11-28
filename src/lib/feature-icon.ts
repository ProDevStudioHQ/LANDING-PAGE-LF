import type { LucideIcon } from "lucide-react";
import {
  Sparkles, Search, Smartphone, Zap, LifeBuoy, BarChart3, Palette, Mail, Languages, Files, ShieldCheck,
  Users, KanbanSquare, LineChart, Plug, CalendarCheck, CreditCard, Workflow, ListChecks, LayoutDashboard,
  Boxes, Globe, ShoppingCart, MessageCircle, Bot, Layers, Database, Bell, Map, Image as ImageIcon, FileText,
  Gauge, Lock, Clock, Server,
} from "lucide-react";

// Picks a meaningful icon for a feature from its title (EN + FR keywords).
// First match wins, so more specific words come first.
const RULES: [RegExp, LucideIcon][] = [
  [/\b(seo|search|référencement|google)\b/i, Search],
  [/mobile|responsive|smartphone/i, Smartphone],
  [/speed|fast|rapide|performance|load|vitesse/i, Zap],
  [/support|maintenance|assistance/i, LifeBuoy],
  [/analytic|statist|kpi|stats/i, BarChart3],
  [/report|rapport|revenue|chiffre/i, LineChart],
  [/design|brand|marque|visual|identit/i, Palette],
  [/email|newsletter|inbox/i, Mail],
  [/multiling|language|langue|arab|traduction/i, Languages],
  [/page|site vitrine|landing/i, Files],
  [/secur|auth|role|permission|sécur|accès/i, ShieldCheck],
  [/pipeline|kanban|workflow stage|deal/i, KanbanSquare],
  [/lead|client|contact|crm|customer|prospect/i, Users],
  [/integrat|api|connect|sync/i, Plug],
  [/book|réserv|calendar|calendrier|appointment|rendez|availability|disponib/i, CalendarCheck],
  [/pay|paiement|checkout|stripe|invoice|factur/i, CreditCard],
  [/automat|follow-up|relance|trigger/i, Workflow],
  [/task|tâche|todo|checklist/i, ListChecks],
  [/dashboard|tableau de bord|admin|portal|portail/i, LayoutDashboard],
  [/module|custom|sur mesure/i, Boxes],
  [/store|shop|boutique|e-commerce|product|produit|catalog/i, ShoppingCart],
  [/chat|whatsapp|message/i, MessageCircle],
  [/\bai\b|ia\b|bot|intelligen/i, Bot],
  [/data|base de données|database|export|csv/i, Database],
  [/notif|alert|reminder|rappel/i, Bell],
  [/map|carte|location|itinerar/i, Map],
  [/gallery|galerie|photo|image/i, ImageIcon],
  [/content|blog|article|cms|contenu/i, FileText],
  [/core web vitals|lighthouse|optimi/i, Gauge],
  [/privacy|gdpr|rgpd/i, Lock],
  [/deadline|timeline|délai|schedule|planning/i, Clock],
  [/host|deploy|server|hébergement/i, Server],
  [/web|site/i, Globe],
  [/layer|structure/i, Layers],
];

/** All feature icons, by index (static map, safe to look up during render). */
export const FEATURE_ICONS: LucideIcon[] = [...RULES.map(([, icon]) => icon), Sparkles];

/** Index into FEATURE_ICONS for a feature title (last entry = generic). */
export function featureIconIndex(title: string): number {
  const i = RULES.findIndex(([re]) => re.test(title));
  return i === -1 ? RULES.length : i;
}
