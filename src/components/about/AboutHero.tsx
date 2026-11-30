"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { Eyebrow, fadeUp, staggerContainer } from "./shared";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import { FOUNDER, founderProfiles } from "@/config/founder";

export default function AboutHero() {
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section id="about-intro" className="scroll-mt-24 pt-36 pb-20 lg:pt-44 lg:pb-28 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary/8 rounded-full blur-[140px]" />

      <div className="max-w-[1240px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left — text (60%) */}
          <motion.div
            className="flex-1 lg:max-w-[58%]"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            {/* Visible half of the BreadcrumbList that src/app/about/page.tsx emits. */}
            <Breadcrumbs
              schema={false}
              items={[{ name: "Home", path: "" }, { name: "About", path: "/about" }]}
            />
            <motion.div variants={fadeUp}>
              <Eyebrow>About</Eyebrow>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl lg:text-5xl xl:text-[52px] font-black leading-[1.1] tracking-tight text-white mb-5"
            >
              Digital Studio LF —<br />
              <span className="text-white/90">a web development studio</span>
              <br />
              <span className="text-white/70">that grows businesses.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-muted-dark text-lg leading-relaxed mb-8 max-w-[55ch]"
            >
              Based in Marrakech, Morocco, we help local businesses, startups, and
              global clients launch high-converting websites, landing pages, admin
              dashboards, and custom CRM systems — built to deliver real results,
              not just look good on a screen.
            </motion.p>

            {FOUNDER.name && FOUNDER.story && (
              <motion.p
                variants={fadeUp}
                className="text-white/75 text-base leading-relaxed mb-8 max-w-[55ch] border-l-2 border-primary/50 pl-4"
              >
                {FOUNDER.story}
                <span className="block mt-2 text-sm text-muted-dark">
                  — {FOUNDER.name}, {FOUNDER.role}
                </span>
              </motion.p>
            )}

            {/* Founder bio + public profiles (src/config/founder.ts). Renders
                nothing until the owner supplies real details. */}
            {FOUNDER.name && (FOUNDER.bio || founderProfiles().length > 0) && (
              <motion.div variants={fadeUp} className="mb-8 max-w-[55ch]">
                {FOUNDER.bio && <p className="text-white/70 text-base leading-relaxed">{FOUNDER.bio}</p>}
                {founderProfiles().length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {founderProfiles().map((p) => (
                      <li key={p.url}>
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer me"
                          className="text-primary-soft hover:text-white underline underline-offset-4 transition-colors"
                        >
                          {FOUNDER.name} on {p.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            )}

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-primary to-primary-hover text-white font-semibold rounded-full hover:shadow-xl hover:shadow-[#2F4BFF]/25 hover:scale-[1.02] transition duration-300 text-sm"
              >
                View our work
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/15 text-white font-semibold rounded-full hover:bg-white/5 hover:border-white/25 transition duration-300 text-sm"
              >
                Get in touch →
              </Link>
            </motion.div>

            {/* Trust signals — consistent with the figures shown across the site */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-muted-dark"
            >
              {/* The ★★★★★ glyphs that used to lead this line were removed:
                  there is no review, rating or AggregateRating behind them
                  anywhere on the site or on a Google Business Profile.
                  Displaying a rating you can't substantiate is a trust
                  liability, and it can't earn star treatment in search
                  regardless. Put them back once real reviews exist. */}
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-white/25" aria-hidden="true" />
                Fixed price, agreed in writing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-white/25" aria-hidden="true" />
                English · French · Arabic
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-white/25" aria-hidden="true" />
                Replies within 24 hours
              </span>
            </motion.div>
          </motion.div>

          {/* Right — photo placeholder (40%) */}
          <motion.div
            ref={photoRef}
            className="w-full lg:max-w-[38%] lg:flex-shrink-0"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          >
            <motion.div
              style={{ y: photoY }}
              className="relative rounded-2xl overflow-hidden border border-white/8 shadow-2xl aspect-[4/5] max-h-[520px] hover:scale-[1.02] transition-transform duration-[600ms]"
            >
              {FOUNDER.name && FOUNDER.photo ? (
                <>
                  <Image
                    src={FOUNDER.photo}
                    alt={`${FOUNDER.name}, ${FOUNDER.role} at Digital Studio LF`}
                    fill
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/90 to-transparent">
                    <p className="text-white font-bold">{FOUNDER.name}</p>
                    <p className="text-white/60 text-sm">{FOUNDER.role} · Marrakech</p>
                  </div>
                </>
              ) : (
              /* Branded studio mark, shown until FOUNDER is filled in */
              <div className="absolute inset-0 bg-gradient-to-br from-surface-dark via-surface-raised to-ink flex flex-col items-center justify-center select-none">
                <div className="w-24 h-24 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
                  <svg width="34" height="52" viewBox="0 0 18 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M5 0H13L13 1L5 28H0L0 27L5 0Z" fill="#2F4BFF" />
                  </svg>
                </div>
                <p className="text-white/55 text-sm font-bold tracking-tight">Digital <span className="text-primary-soft">Studio LF</span></p>
                <p className="text-white/20 text-[11px] uppercase tracking-widest font-medium mt-1">Marrakech, Morocco</p>
                {/* Subtle accent marks */}
                <div className="absolute top-6 left-6 w-5 h-5 rounded-full border-2 border-primary/30" />
                <div className="absolute bottom-8 right-8 w-3 h-3 rounded-full bg-primary/15" />
              </div>
              )}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
