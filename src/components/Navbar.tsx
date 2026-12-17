import NavbarClient from "@/components/NavbarClient";
import { navModel } from "@/config/navigation";
import { getCrmBanner } from "@/lib/crm-banner";

// Server wrapper: builds both menus here (navigation config pulls in the French
// sector data), so none of that content ships in the client bundle. The client
// part picks EN or FR from the URL.
// The active CRM promotion's banner (if any) leads the announcement bar.
export default async function Navbar() {
  const promo = await getCrmBanner();
  return <NavbarClient models={{ en: navModel("en"), fr: navModel("fr") }} promo={promo} />;
}
