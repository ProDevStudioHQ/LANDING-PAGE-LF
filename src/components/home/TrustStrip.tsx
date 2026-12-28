import CountUp from "@/components/motion/CountUp";
import Image from "next/image";
import { CLIENT_LOGOS, STATS, TECH_STACK } from "@/config/home";

// Section 2 — Proof strip: count-up facts, real client logos (only once
// CLIENT_LOGOS has any — TODO(proof)) and the technologies in plain type.
// Stats with no real value are not rendered.
export default function TrustStrip() {
  const stats = STATS.filter((s) => s.value != null).slice(0, 4);
  return (
    <section aria-label="Clients, technologies and key facts" className="py-10 md:py-14">
      <div className="container-site">
        {stats.length > 0 && (
          <dl className={`grid gap-6 ${stats.length === 3 ? "sm:grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
            {stats.map((s) => (
              <div key={s.label} className="flex flex-row-reverse items-baseline justify-end gap-3 sm:flex-col-reverse sm:gap-2">
                <dt className="text-white/70">{s.label}</dt>
                <dd dir="ltr" className="min-w-[4.5ch] font-display text-4xl font-semibold tracking-tight md:text-6xl">
                  {s.prefix}
                  <CountUp value={s.value!} />
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {CLIENT_LOGOS.length > 0 && (
          <ul aria-label="Clients" className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
            {CLIENT_LOGOS.map((l) => (
              <li key={l.name}>
                <Image src={l.src} alt={l.name} width={140} height={48} className="h-10 w-auto object-contain" />
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="marquee container-site mt-10 md:mt-14">
        <ul className="marquee-track" aria-label="Technologies we use">
          {[...TECH_STACK, ...TECH_STACK].map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= TECH_STACK.length ? true : undefined}
              className="shrink-0 whitespace-nowrap pe-12 font-display text-lg font-semibold tracking-tight text-white/60"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
