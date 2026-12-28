import { BadgeCheck, Zap, Languages, LifeBuoy } from "lucide-react";
import SectionHeader from "@/components/home/SectionHeader";
import { WHY_US } from "@/config/home";

// Section 7 — "Why Digital Studio LF": four plain facts, no numbers that
// can't be checked (timeline and support days come from config/pricing.ts).
const ICONS = [BadgeCheck, Zap, Languages, LifeBuoy];

export default function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="section-padding">
      <div className="container-site">
        <SectionHeader id="why-title" title="Why work with us" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {WHY_US.map((w, i) => {
            const Icon = ICONS[i];
            return (
              <li key={w.title} className="why-card">
                <Icon className="h-9 w-9 text-primary-soft" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-14 font-display text-xl font-semibold">{w.title}</h3>
                <p className="mt-2.5 leading-relaxed text-white/70">{w.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
