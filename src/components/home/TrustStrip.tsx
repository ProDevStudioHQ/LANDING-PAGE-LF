import CountUp from "@/components/motion/CountUp";
import Image from "next/image";
import { CLIENT_LOGOS, STATS, TECH_STACK } from "@/config/home";
import { toneStyle } from "@/config/tones";

// Section 2 — Proof strip: real client logos (only once CLIENT_LOGOS has
// any — TODO(proof)), the tech marquee (pure CSS, pauses on hover, static
// under reduced motion) and count-up facts. Stats with no real value are not
// rendered.
export default function TrustStrip() {
  const stats = STATS.filter((s) => s.value != null).slice(0, 4);
  return (
    <section aria-label="Clients, technologies and key facts" className="border-y border-border-dark bg-white/[0.02] py-10">
      {CLIENT_LOGOS.length > 0 && (
        <ul aria-label="Clients" className="container-site mb-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {CLIENT_LOGOS.map((l) => (
            <li key={l.name}>
              <Image src={l.src} alt={l.name} width={140} height={48} className="h-10 w-auto object-contain opacity-80" />
            </li>
          ))}
        </ul>
      )}
      <div className="marquee" aria-label="Technologies we use">
        <ul className="marquee-track">
          {[...TECH_STACK, ...TECH_STACK].map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= TECH_STACK.length ? true : undefined}
              className="shrink-0 px-2"
            >
              {/* Each technology in its own brand tone (same colour on every page). */}
              <span
                className="tone-pill inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-display font-bold text-base whitespace-nowrap"
                style={toneStyle(i % TECH_STACK.length)}
              >
                <span aria-hidden="true" className="tone-dot" />
                <span className="tone-label">{t}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {stats.length > 0 && (
        <dl className={`container-site mt-10 grid gap-6 text-center ${stats.length === 3 ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-white/65">{s.label}</dt>
              <dd dir="ltr" className="font-display font-extrabold text-4xl md:text-5xl text-white">
                {s.prefix}
                <CountUp value={s.value!} />
                {s.suffix}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
