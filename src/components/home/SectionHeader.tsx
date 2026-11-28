import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

// Shared section heading: eyebrow tag, H2, optional intro + "see all" link.
export default function SectionHeader({
  eyebrow,
  title,
  intro,
  link,
  id,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  link?: { label: string; href: string };
  id?: string;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={`mb-10 md:mb-12 flex flex-col gap-4 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <p className="tag tag-primary mb-4">{eyebrow}</p>}
        <h2 id={id} className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">{title}</h2>
        {intro && <p className="mt-4 text-lg text-white/70">{intro}</p>}
      </div>
      {link && (
        <Link href={link.href} className="group inline-flex items-center gap-1.5 font-semibold text-primary-soft hover:text-white shrink-0">
          {link.label}
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
