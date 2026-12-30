import Link from "next/link";
import { ArrowRight } from "@/components/ui/repeated-icons";
import type { ReactNode } from "react";

// Shared section heading: H2, optional intro + "see all" link.
export default function SectionHeader({
  title,
  intro,
  link,
  id,
  align = "left",
}: {
  title: ReactNode;
  intro?: string;
  link?: { label: string; href: string };
  id?: string;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={`mb-10 md:mb-14 flex flex-col gap-6 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className="max-w-2xl">
        <h2 id={id} className="section-title">{title}</h2>
        {intro && <p className="mt-5 text-lg leading-relaxed text-white/70 text-pretty">{intro}</p>}
      </div>
      {link && (
        <Link href={link.href} className="btn btn-secondary shrink-0 self-start md:self-auto">
          {link.label}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
