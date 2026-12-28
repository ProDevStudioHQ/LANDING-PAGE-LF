import { BadgeCheck, Zap, Languages, LifeBuoy } from "lucide-react";
import SectionHeader from "@/components/home/SectionHeader";
import { WHY_US } from "@/config/home";
import { iconTone } from "@/config/tones";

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
              <li key={w.title} className="why-card" style={iconTone(i + 5)}>
                <span aria-hidden="true" className="icon-tile h-14 w-14 rounded-[18px]">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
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
