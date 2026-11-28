import { LOCALES, type Locale } from "@/config/i18n";

// Language/direction for a locale segment (/fr, later /ar).
//
// The root layout renders a static <html lang="en" dir="ltr"> so every page can
// be statically prerendered. For other locales:
//  1. The wrapper <div lang dir> is in the server HTML, so crawlers and
//     screen readers get the right language and text direction without JS.
//  2. A tiny pre-paint script also corrects <html lang/dir> (whole-document
//     direction for RTL, e.g. scrollbars and form controls).
export default function LocaleRoot({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const { code, dir } = LOCALES[locale];
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(code)};document.documentElement.dir=${JSON.stringify(dir)}`,
        }}
      />
      {/* `contents`: no box of its own, so the body's flex layout is unchanged. */}
      <div lang={code} dir={dir} className={dir === "rtl" ? "contents font-arabic" : "contents"}>
        {children}
      </div>
    </>
  );
}
