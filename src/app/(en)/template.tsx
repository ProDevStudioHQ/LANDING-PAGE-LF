"use client";

import { useEffect } from "react";
import { m } from "motion/react";

// Soft fade between routes (Step 7). A template re-mounts on every client
// navigation, so the fade runs on route changes only:
//  - NOT on the first page load (initial={false}): the server HTML is fully
//    visible, so LCP is never delayed by an animation.
//  - Opacity only — a transform here would make this wrapper the containing
//    block of the fixed header and break it.
//  - Reduced motion: forced to the end state in CSS ([data-motion]).
let hasHydrated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hasHydrated;
  useEffect(() => {
    hasHydrated = true;
  }, []);
  return (
    <m.div
      data-motion=""
      className="flex flex-1 flex-col"
      initial={animate ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {children}
    </m.div>
  );
}
