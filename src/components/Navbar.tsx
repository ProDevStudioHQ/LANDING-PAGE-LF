import NavbarClient from "@/components/NavbarClient";
import { navModel } from "@/config/navigation";

// Server wrapper: builds both menus here (navigation config pulls in the French
// sector data), so none of that content ships in the client bundle. The client
// part picks EN or FR from the URL.
export default function Navbar() {
  return <NavbarClient models={{ en: navModel("en"), fr: navModel("fr") }} />;
}
