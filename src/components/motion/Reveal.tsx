import type { CSSProperties, ReactNode } from "react";

// Scroll reveal: fade-up 16px, 500ms ease-out, once. `index` staggers grid
// items by 80ms. Plain HTML + CSS ([data-reveal] in globals.css); one small
// observer for the whole page (RevealObserver, in RootShell) starts the fades.
// Without JavaScript, or with reduced motion, the content is simply visible.
// Phones fade without the movement.
export default function Reveal({
  children,
  index = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  index?: number;
  className?: string;
  as?: "div" | "li";
}) {
  return (
    <Tag
      data-reveal=""
      className={className}
      style={index ? ({ "--reveal-i": index } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
