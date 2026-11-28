import Link from "next/link";
import type { ReactNode } from "react";

// Site-wide card. Styles in globals.css (.card*): rounded-2xl (16px), 1px
// border, soft shadow. `interactive` adds the hover state: lift -4px, gradient
// border fade-in, bigger shadow (300ms ease-out), and image zoom for
// <CardMedia>. With `href` (+ `linkLabel`) the whole card is one link.

type CardProps = {
  children: ReactNode;
  href?: string;
  /** Accessible name of the whole-card link (required with href), e.g. "Atlas Mountains Adventures case study". */
  linkLabel?: string;
  interactive?: boolean;
  /** Permanent gradient border (e.g. "Most popular" plan). */
  highlight?: boolean;
  /** White card for light sections. */
  light?: boolean;
  /** Inner padding. Default p-6 (24px, on the 8px grid). */
  padding?: "none" | "sm" | "md" | "lg";
  className?: string;
  as?: "div" | "article" | "li";
};

const PAD = { none: "", sm: "p-4", md: "p-6", lg: "p-8" } as const;

export default function Card({
  children,
  href,
  linkLabel,
  interactive = Boolean(href),
  highlight = false,
  light = false,
  padding = "md",
  className = "",
  as: Tag = "div",
}: CardProps) {
  const cls = [
    "card",
    interactive && "card-interactive",
    highlight && "card-highlight",
    light && "card-light",
    PAD[padding],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Tag className={cls}>
        {/* Stretched link covering the card. Other links/buttons inside the
            card need `relative z-20` to stay clickable above it. */}
        <Link href={href} aria-label={linkLabel} className="absolute inset-0 z-10 rounded-[inherit]" />
        {children}
      </Tag>
    );
  }
  return <Tag className={cls}>{children}</Tag>;
}

/** Image area that zooms to 1.05 on card hover. Put a next/image with `fill` inside. */
export function CardMedia({ children, className = "aspect-[16/10]" }: { children: ReactNode; className?: string }) {
  return <div className={`card-media relative rounded-b-none ${className}`}>{children}</div>;
}
