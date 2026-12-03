import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/home/SectionHeader";
import { HOME_INDUSTRIES } from "@/config/home";

// Section 5 — "Industries we know": links to the existing industry pages.
// Pages that exist only in French carry a visible "FR" badge and hrefLang.
export default function Industries() {
  return (
    <section aria-labelledby="industries-title" className="section-padding">
      <div className="container-site">
        <SectionHeader
          id="industries-title"
          eyebrow="Industries"
          title="Industries we know"
          intro="Each business type needs different things from its website. These are the ones we build for most."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_INDUSTRIES.map((ind) => (
            <li key={ind.href} className="flex">
              <Link
                href={ind.href}
                hrefLang={ind.lang}
                className="card group flex w-full items-start justify-between gap-4 p-5 hover:border-primary-soft/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>
                  <span className="flex items-center gap-2 font-display text-lg font-bold text-white">
                    {ind.label}
                    {ind.lang === "fr" && (
                      <span className="rounded border border-white/25 px-1.5 py-0.5 text-[11px] font-semibold text-white/75">
                        FR<span className="sr-only"> (page in French)</span>
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-sm text-white/75">{ind.text}</span>
                </span>
                <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-primary-soft transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
