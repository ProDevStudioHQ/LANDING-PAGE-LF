import { BadgeCheck, Zap, Languages, LifeBuoy } from "lucide-react";
import SectionHeader from "@/components/home/SectionHeader";
import { WHY_US } from "@/config/home";
import { toneStyle } from "@/config/tones";

// Section 7 — "Why Digital Studio LF": four plain facts, no numbers that
// can't be checked (timeline and support days come from config/pricing.ts).
const ICONS = [BadgeCheck, Zap, Languages, LifeBuoy];

export default function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="section-padding bg-white/[0.015]">
      <div className="container-site">
        <SectionHeader id="why-title" eyebrow="Why us" title="Why Digital Studio LF" align="center" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((w, i) => {
            const Icon = ICONS[i];
            return (
              <li key={w.title} className="tone-card flex flex-col p-6" style={toneStyle(i)}>
                <span className="tone-icon mb-5 h-12 w-12 rounded-xl">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{w.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
