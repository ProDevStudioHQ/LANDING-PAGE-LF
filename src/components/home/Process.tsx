"use client";

import { m } from "motion/react";
import { Search, ClipboardList, Code2, Rocket } from "lucide-react";
import { PROCESS } from "@/config/home";

// Section 5 — "From first call to launch". A colourful 4-step journey, one
// brand colour per step (blue → violet → terracotta → green for launch).
// Each card: gradient icon tile with glow, big gradient step number, soft
// coloured light at the top, gradient border on hover. The connecting line
// "draws" on scroll (scaleX, once). Brand palette only; every text colour
// passes WCAG AA on the dark card (labels use the light "soft" tints).

const STEPS = [
  { icon: Search, from: "#2F4BFF", to: "#7085FF", label: "#8C9CFF" },
  { icon: ClipboardList, from: "#7B5CFF", to: "#A08BFF", label: "#B8A6FF" },
  { icon: Code2, from: "#F26B3A", to: "#F59A6E", label: "#F7A27C" },
  { icon: Rocket, from: "#16A34A", to: "#34D399", label: "#4ADE80" },
];

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="section-padding relative overflow-hidden">
      {/* Soft multi-colour ambient light behind the section. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 process-ambient" />

      <div className="container-site">
        <div className="mb-12 md:mb-16 flex flex-col items-center text-center">
          <p className="tag tag-primary mb-4">How we work</p>
          <h2 id="process-title" className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight max-w-3xl">
            From first call to <span className="process-title-gradient">launch</span>
          </h2>
          <p className="mt-4 text-lg text-white/70 max-w-xl">
            Four clear steps, one fixed price, and you always know what happens next.
          </p>
        </div>

        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Colour line linking the four icons (desktop). */}
          <m.div
            data-motion=""
            aria-hidden="true"
            className="hidden lg:block absolute top-[52px] left-[12.5%] right-[12.5%] h-[3px] origin-left rounded-full"
            style={{ background: "linear-gradient(90deg, #2F4BFF, #7B5CFF, #F26B3A, #16A34A)" }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />

          {PROCESS.map((step, i) => {
            const s = STEPS[i];
            const Icon = s.icon;
            return (
              <m.li
                key={step.title}
                data-motion=""
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
                className="process-card group relative flex flex-col rounded-[20px] p-6 pt-7 overflow-hidden"
                style={{ ["--c1" as string]: s.from, ["--c2" as string]: s.to }}
              >
                {/* Big gradient step number (decorative). */}
                <span aria-hidden="true" className="process-num absolute top-3 right-5 font-display font-extrabold text-6xl leading-none select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="process-icon relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em]" style={{ color: s.label }}>
                  Step {i + 1}
                </p>
                <h3 className="mt-1 font-display font-bold text-2xl text-white">{step.title}</h3>
                <p className="mt-2 text-white/75 leading-relaxed">{step.text}</p>

                {/* Bottom colour bar that grows on hover. */}
                <span aria-hidden="true" className="process-bar absolute left-0 bottom-0 h-1 w-full" />
              </m.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
