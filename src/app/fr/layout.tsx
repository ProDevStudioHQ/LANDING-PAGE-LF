import RootShell from "@/components/RootShell";
import { rootMetadata, rootViewport } from "@/lib/root-metadata";

// Root layout for /fr/*. It renders <html lang="fr"> in the server HTML
// (previously the document said lang="en" and a client script patched it).
// Shares the document shell with the English root layout (src/components/RootShell.tsx).
export const metadata = rootMetadata("fr");
export const viewport = rootViewport;

export default function FrenchRootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="fr">{children}</RootShell>;
}
