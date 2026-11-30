import RootShell from "@/components/RootShell";
import NotFound from "./(en)/not-found";
import { rootMetadata } from "@/lib/root-metadata";

// 404 for URLs that match no route at all. Needed because the app has two root
// layouts ((en) and fr), so Next.js cannot compose a 404 from a single one.
// Enabled by experimental.globalNotFound in next.config.ts.
const base = rootMetadata("en");

export const metadata = {
  ...base,
  title: { absolute: "Page Not Found (404) | Digital Studio LF" },
  description:
    "The page you're looking for couldn't be found. Explore our services, portfolio, or get in touch with Digital Studio LF.",
  alternates: undefined,
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <RootShell locale="en">
      <NotFound />
    </RootShell>
  );
}
