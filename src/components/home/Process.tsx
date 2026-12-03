"use client";

import { m } from "motion/react";
import { PhoneCall, FileText, PenTool, Rocket, MessageCircle } from "lucide-react";
import { PROCESS } from "@/config/home";
import { toneStyle } from "@/config/tones";

// Section 6 — "How we work". A colourful 5-step journey (config/home.ts
// PROCESS), one brand colour per step (blue → violet → terracotta → green).
// Each card: gradient icon tile with glow, big gradient step number, soft
// coloured light at the top, gradient border on hover. The connecting line
// "draws" on scroll (scaleX, once). Brand palette only; every text colour
// passes WCAG AA on the dark card (labels use the light "soft" tints).

// Tones: majorelle, violet, terracotta, palm (green = launch), then majorelle.
const STEPS = [
  { icon: PhoneCall, tone: 0 },
  { icon: FileText, tone: 1 },
  { icon: PenTool, tone: 2 },
  { icon: Rocket, tone: 5 },
  { icon: MessageCircle, tone: 0 },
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
            Five clear steps, one fixed price, and you always know what happens next.
          </p>
        </div>

        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {/* Colour line linking the five icons (desktop). */}
          <m.div
            data-motion=""
            aria-hidden="true"
            className="hidden lg:block absolute top-[52px] left-[10%] right-[10%] h-[3px] origin-left rounded-full"
            style={{ background: "linear-gradient(90deg, #2F4BFF, #7B5CFF, #E0582A, #15803D)" }}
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
                className="tone-card tone-hover group relative flex flex-col p-6 pt-7 overflow-hidden"
                style={toneStyle(s.tone)}
              >
                {/* Big gradient step number (decorative). */}
                <span aria-hidden="true" className="tone-num absolute top-3 right-5 font-display font-extrabold text-6xl leading-none select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="tone-icon relative z-10 h-14 w-14 rounded-2xl">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>

                <p className="tone-label mt-6 text-xs font-bold uppercase tracking-[0.16em]">
                  Step {i + 1}
                </p>
                <h3 className="mt-1 font-display font-bold text-xl text-white">{step.title}</h3>
                <p className="mt-2 text-white/75 leading-relaxed">{step.text}</p>

                {/* Bottom colour bar that grows on hover. */}
                <span aria-hidden="true" className="tone-bar" />
              </m.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
