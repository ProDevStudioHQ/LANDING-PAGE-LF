import NavbarClient from "@/components/NavbarClient";
import { navModel } from "@/config/navigation";
import { getCrmBanner } from "@/lib/crm-banner";

// Server wrapper: builds the menu here (navigation config pulls in the French
// sector data), so none of that content ships in the client bundle. Every page
// says its language, so only that menu is sent to the browser.
// The active CRM promotion's banner (if any) leads the announcement bar.
export default async function Navbar({ locale }: { locale: "en" | "fr" }) {
  const promo = await getCrmBanner();
  return <NavbarClient nav={navModel(locale)} promo={promo} locale={locale} />;
}
