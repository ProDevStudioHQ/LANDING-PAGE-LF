import { ServiceRoute, serviceMetadata } from "@/lib/service-route";

// Content: src/data/service-pages.ts · Layout: the shared inner-page template.
export const revalidate = 300;
export const metadata = serviceMetadata("crm-for-travel-agencies");

export default function Page() {
  return <ServiceRoute slug="crm-for-travel-agencies" />;
}
