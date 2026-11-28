import CountUp from "@/components/motion/CountUp";
import { STATS, TECH_STACK } from "@/config/home";

// Section 2 — Trust strip: infinite tech marquee (pure CSS, pauses on hover,
// static under reduced motion) + count-up stats. Stats with no real value
// (TODO in config/home.ts) are not rendered.
export default function TrustStrip() {
  const stats = STATS.filter((s) => s.value != null).slice(0, 4);
  return (
    <section aria-label="Technologies and key facts" className="border-y border-border-dark bg-white/[0.02] py-10">
      <div className="marquee" aria-label="Technologies we use">
        <ul className="marquee-track">
          {[...TECH_STACK, ...TECH_STACK].map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= TECH_STACK.length ? true : undefined}
              className="shrink-0 px-6 text-lg font-display font-bold text-white/60 whitespace-nowrap"
            >
              {t}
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
