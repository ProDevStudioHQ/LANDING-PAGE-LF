// Motion helpers shared by client components.

/** "auto" (instant) when the visitor prefers reduced motion, else "smooth". */
export function scrollBehavior(): ScrollBehavior {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  } catch {
    return "auto";
  }
}
