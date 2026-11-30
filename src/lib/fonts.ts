import localFont from "next/font/local";

// Fonts via next/font/local: the woff2 files are vendored in src/fonts (from
// @fontsource, OFL-licensed), so builds never depend on fetching from Google
// (next/font/google failed builds intermittently on network hiccups).
// next/font still generates size-adjusted fallbacks (no layout shift) and
// exposes CSS variables consumed by the @theme tokens in globals.css.
//
// Declared once here and shared by every root layout (src/components/RootShell.tsx),
// so the English and French documents load identical font files.
export const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

export const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-jakarta",
});

// Not preloaded: only downloaded when Arabic text actually renders.
export const plexArabic = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", weight: "600" },
    { path: "../fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-plex-arabic",
});

export const fontVariables = `${inter.variable} ${jakarta.variable} ${plexArabic.variable}`;
