import LocaleRoot from "@/components/LocaleRoot";

// French route segment: lang="fr" in the server HTML (wrapper) and on <html>
// (pre-paint script). See LocaleRoot for why the root layout stays static.
// An Arabic segment (src/app/ar/layout.tsx) uses the same component with
// locale="ar", which adds dir="rtl" and the Arabic font.
export default function FrLayout({ children }: { children: React.ReactNode }) {
  return <LocaleRoot locale="fr">{children}</LocaleRoot>;
}
