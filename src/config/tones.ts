import type { CSSProperties } from "react";

// ─────────────────────────────────────────────────────────────────────────
// Card colour palette ("tones") — one colour per card, rotating, so a grid
// never repeats the same colour side by side. Built from the brand:
//   orange · violet (brand) + bougainvillea rose, Majorelle-garden teal,
//   Marrakech-sun amber and palm green (companions).
// c1→c2 = gradient (icon tiles, bars, borders). `label` = light tint for
// coloured TEXT on dark cards (all ≥ 4.5:1 on #121829). White icons on the
// c1→c2 gradients are ≥ 3:1 (WCAG non-text contrast).
// Styles: .tone-* classes in src/app/globals.css, driven by --c1/--c2/--cl.
// ─────────────────────────────────────────────────────────────────────────

export type Tone = { name: string; c1: string; c2: string; label: string };

export const TONES: Tone[] = [
  { name: "orange", c1: "#FF6A1F", c2: "#FFA066", label: "#FF8A4C" },
  { name: "violet", c1: "#7B5CFF", c2: "#A08BFF", label: "#B8A6FF" },
  { name: "rose", c1: "#E11D62", c2: "#FB7185", label: "#FDA4AF" },
  { name: "garden", c1: "#0E7490", c2: "#22D3EE", label: "#67E8F9" },
  { name: "sun", c1: "#B45309", c2: "#FBBF24", label: "#FCD34D" },
  { name: "palm", c1: "#15803D", c2: "#34D399", label: "#4ADE80" },
];

/** Homepage icon tiles: nine distinct hues, all light enough for a dark glyph. */
const ICON_TONES = [
  "#38BDF8", "#FBBF24", "#FB7185", "#F472B6", "#A3E635", "#A78BFA", "#22D3EE", "#34D399", "#FF8A4C",
];

/** `--tone` for card i, used by .icon-tile and the card's hover colour. */
export function iconTone(i: number): CSSProperties {
  return { ["--tone" as string]: ICON_TONES[i % ICON_TONES.length] };
}

export function tone(i: number): Tone {
  return TONES[((i % TONES.length) + TONES.length) % TONES.length];
}

/** CSS variables for a .tone-* element (pass to `style`). */
export function toneStyle(i: number, extra?: CSSProperties): CSSProperties {
  const t = tone(i);
  return { ["--c1" as string]: t.c1, ["--c2" as string]: t.c2, ["--cl" as string]: t.label, ...extra };
}

/** Stable tone for a string (e.g. a tech name), so it keeps its colour on every page. */
export function toneFor(key: string): number {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return h % TONES.length;
}
