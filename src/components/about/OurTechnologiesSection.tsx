"use client";

import { m } from "motion/react";
import { FadeSection, Eyebrow, fadeUp, staggerContainer } from "./shared";

/* ─── Tech stack data ───────────────────────────────────────────────────── */
const stack = [
  {
    group: "Frontend",
    chips: ["Next.js", "React", "Vue", "Tailwind", "Framer Motion", "TypeScript"],
  },
  {
    group: "Backend",
    chips: ["Node.js", "NestJS", "Laravel", "Python", "PHP"],
  },
  {
    group: "Databases",
    chips: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Supabase"],
  },
  {
    group: "AI & Automation",
    chips: ["Claude", "OpenAI", "n8n", "Zapier", "Make"],
  },
  {
    group: "Tools",
    chips: ["Figma", "Git", "Vercel", "Cloudflare", "Docker"],
  },
];

export default function OurTechnologiesSection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
        <FadeSection className="mb-12">
          <Eyebrow>Our Stack</Eyebrow>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4 leading-tight">
            Tools and technologies we work with
          </h2>
          <p className="text-muted-dark text-lg">Modern, fast, and built to last.</p>
        </FadeSection>

        <m.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="space-y-6"
        >
          {stack.map((group) => (
            <m.div key={group.group} variants={fadeUp} className="flex flex-wrap items-center gap-3">
              <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-dark w-28 flex-shrink-0">
                {group.group}
              </span>
              <div className="flex flex-wrap gap-2">
                {group.chips.map((chip) => (
                  <span key={chip} className="tag">{chip}</span>
                ))}
              </div>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
