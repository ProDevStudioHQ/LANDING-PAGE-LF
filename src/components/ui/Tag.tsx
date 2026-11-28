import type { ReactNode } from "react";

// Small pill used for Services / Technologies / Tools / badges, everywhere.
// Styles: .tag* in globals.css. Pass a lucide icon or a tech logo as `icon`.

export type TagTone = "neutral" | "primary" | "accent" | "success";

export default function Tag({
  children,
  icon,
  tone = "neutral",
  className = "",
}: {
  children: ReactNode;
  icon?: ReactNode;
  tone?: TagTone;
  className?: string;
}) {
  const cls = ["tag", tone !== "neutral" && `tag-${tone}`, className].filter(Boolean).join(" ");
  return (
    <span className={cls}>
      {icon && <span aria-hidden="true" className="inline-flex">{icon}</span>}
      {children}
    </span>
  );
}

/** A wrapping row of tags as a semantic list. */
export function TagList({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <ul className={`flex flex-wrap gap-2 ${className}`}>{children}</ul>;
}
