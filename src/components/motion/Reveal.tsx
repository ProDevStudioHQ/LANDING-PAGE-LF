"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

// Scroll reveal: fade-up 16px, 500ms ease-out, once. `index` staggers grid
// items by 80ms. Transform + opacity only. Reduced motion (and mobile, via
// MobileMotionGate) renders the content in place with no animation.
// Never wrap the hero / LCP element in this.
export default function Reveal({
  children,
  index = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  index?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = as === "li" ? m.li : m.div;
  return (
    <Tag
      data-motion=""
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
    >
      {children}
    </Tag>
  );
}
