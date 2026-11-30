import { ServiceRoute, serviceMetadata } from "@/lib/service-route";

// Content: src/data/service-pages.ts · Layout: the shared inner-page template.
export const revalidate = 300;
export const metadata = serviceMetadata("admin-dashboards");

export default function Page() {
  return <ServiceRoute slug="admin-dashboards" />;
}
