import RootShell from "@/components/RootShell";
import { rootMetadata, rootViewport } from "@/lib/root-metadata";

// Root layout for every English URL. `(en)` is a route group: it adds nothing
// to the URL (/about stays /about). French routes have their own root layout
// in src/app/fr/layout.tsx so they can serve <html lang="fr"> from the server.
export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell locale="en">{children}</RootShell>;
}
