import Link from "next/link";
import { toneStyle } from "@/config/tones";
import type { IconType } from "react-icons";
import type { Accent } from "@/config/services-content";

export type ServiceCardProps = {
  href: string;
  title: string;
  description?: string;
  price: string; // already resolved label, e.g. "From $250" / "Contact"
  /** per-category accent — colors the price, arrow, hover border & focus ring */
  accent?: Accent;
  /** per-service glyph, from @/config/service-icons */
  icon?: IconType;
  /** stagger index within a row — drives the fade-in delay */
  index?: number;
};

/**
 * Shared service card for the /services hub.
 *
 * One dark surface, one subtle border, ONE accent effect on hover (border
 * brightens + arrow nudges). Per-category accent color is applied to the price
 * chip, the "Learn more" arrow, the hover border, and the focus ring.
 */
// One brand tone per card (src/config/tones.ts), rotating by position so
// neighbouring cards never share a colour. `accent` is kept in the props for
// compatibility but no longer used.
export default function ServiceCard({ href, title, description, price, icon: Icon, index = 0 }: ServiceCardProps) {
  return (
    <Link
      href={href}
      style={toneStyle(index, { ["--delay" as string]: `${Math.min(index, 6) * 60}ms` })}
      className="svc-card tone-card tone-hover group relative flex h-full flex-col overflow-hidden p-6 sm:p-7"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          {Icon && (
            // Decorative: the heading next to it already names the service.
            <span aria-hidden="true" className="tone-icon mt-0.5 h-10 w-10 shrink-0 rounded-xl">
              <Icon className="h-5 w-5" />
            </span>
          )}
          <h3 className="text-lg font-bold leading-snug text-white">{title}</h3>
        </div>
        <span className="tone-label shrink-0 rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 text-[13px] font-semibold">
          {price}
        </span>
      </div>

      {description && (
        <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-white/75">{description}</p>
      )}

      <span className="tone-label mt-auto inline-flex items-center gap-1.5 text-sm font-semibold">
        Learn more
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </span>
      <span aria-hidden="true" className="tone-bar" />
    </Link>
  );
}
