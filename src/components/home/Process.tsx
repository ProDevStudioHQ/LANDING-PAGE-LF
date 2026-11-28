"use client";

import { m } from "motion/react";
import { Search, ClipboardList, Code2, Rocket } from "lucide-react";
import SectionHeader from "@/components/home/SectionHeader";
import { PROCESS } from "@/config/home";

// Section 5 — 4-step timeline. The connecting line "draws" on scroll with a
// scaleX transform (once). Horizontal on desktop, vertical on mobile.
const ICONS = [Search, ClipboardList, Code2, Rocket];

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="section-padding">
      <div className="container-site">
        <SectionHeader id="process-title" eyebrow="How we work" title="From first call to launch" align="center" />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {/* Line behind the step icons (desktop). */}
          <m.div
            data-motion=""
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-0.5 origin-left rounded-full"
            style={{ background: "var(--gradient-brand)" }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Vertical line (mobile). */}
          <div aria-hidden="true" className="md:hidden absolute left-7 top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b from-primary via-violet to-accent opacity-60" />
          {PROCESS.map((step, i) => {
            const Icon = ICONS[i];
            return (
              <li key={step.title} className="relative flex md:flex-col md:items-center md:text-center gap-5 md:gap-4">
                <span className="relative z-10 inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface-dark border border-primary/40 shadow-[var(--shadow-glow)]">
                  <Icon className="h-6 w-6 text-primary-soft" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60 mb-1">Step {i + 1}</p>
                  <h3 className="font-display font-bold text-xl mb-2">{step.title}</h3>
                  <p className="text-white/70 leading-relaxed">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
