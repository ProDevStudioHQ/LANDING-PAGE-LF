import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/repeated-icons";
import SectionHeader from "@/components/home/SectionHeader";
import { HOME_INDUSTRIES } from "@/config/home";
import { iconTone } from "@/config/tones";

// Section 5 — "Industries we know": one icon card per existing industry page.
// Pages that exist only in French carry a visible "FR" badge and hrefLang.
export default function Industries() {
  return (
    <section aria-labelledby="industries-title" className="section-padding">
      <div className="container-site">
        <SectionHeader
          id="industries-title"
          title="Made for your type of business"
          intro="A riad and a dentist need different websites. These are the businesses we know best."
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {HOME_INDUSTRIES.map(({ icon: Icon, ...ind }, i) => (
            <li key={ind.href} className="flex">
              <Link href={ind.href} hrefLang={ind.lang} className="industry-card group" style={iconTone(i)}>
                <span aria-hidden="true" className="icon-tile h-14 w-14 rounded-[18px]">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <span className="flex-1">
                  <span className="block font-display text-lg font-semibold tracking-tight">
                    {ind.label}
                    {ind.lang === "fr" && (
                      <span className="ms-2 rounded bg-surface-raised px-1.5 py-0.5 align-middle text-xs font-semibold">
                        FR<span className="sr-only"> (page in French)</span>
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block leading-snug text-white/70">{ind.text}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 self-start text-white/60 transition-colors group-hover:text-[var(--tone)]" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
