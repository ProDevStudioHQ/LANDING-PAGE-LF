"use client";

import { useId, useState } from "react";
import { Globe, Users, Workflow } from "lucide-react";
import { toneStyle } from "@/config/tones";

// "What a website + CRM changes" — an ILLUSTRATIVE example, clearly labelled
// as such (not client data, no invented results). Two series, one axis:
// monthly enquiries with vs without a website + CRM over 12 months.
// Colours validated (dataviz validator, dark surface #121829): #7085FF and
// #F26B3A pass every check; "without" is also dashed (secondary encoding).
// Hover / focus + arrow keys move a crosshair with a tooltip; a data table is
// available for screen readers and anyone who prefers numbers.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SERIES = [
  { key: "with", name: "With website + CRM", color: "#7085FF", dash: undefined, data: [10, 12, 15, 18, 22, 25, 28, 31, 34, 37, 40, 44] },
  { key: "without", name: "Without", color: "#F26B3A", dash: "6 6", data: [10, 11, 10, 12, 11, 12, 11, 13, 12, 12, 13, 12] },
];

const W = 720;
const H = 320;
const PAD = { t: 20, r: 132, b: 36, l: 40 };
const MAX = 50;
const TICKS = [0, 10, 20, 30, 40, 50];

const x = (i: number) => PAD.l + (i * (W - PAD.l - PAD.r)) / (MONTHS.length - 1);
const y = (v: number) => PAD.t + (1 - v / MAX) * (H - PAD.t - PAD.b);
const path = (d: number[]) => d.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");

const POINTS = [
  { icon: Globe, title: "Found on Google, 24/7", text: "A fast, multilingual website brings in enquiries while you sleep." },
  { icon: Users, title: "No lead forgotten", text: "Every enquiry lands in the CRM with its history, owner and next step." },
  { icon: Workflow, title: "Automatic follow-ups", text: "Reminders and WhatsApp/email follow-ups turn more enquiries into clients." },
];

export default function GrowthChart() {
  const [hover, setHover] = useState<number | null>(null);
  const titleId = useId();
  const descId = useId();
  const withS = SERIES[0].data;

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const i = Math.round(((px - PAD.l) / (W - PAD.l - PAD.r)) * (MONTHS.length - 1));
    setHover(Math.max(0, Math.min(MONTHS.length - 1, i)));
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setHover((h) => Math.min(MONTHS.length - 1, (h ?? -1) + 1));
    if (e.key === "ArrowLeft") setHover((h) => Math.max(0, (h ?? MONTHS.length) - 1));
    if (e.key === "Escape") setHover(null);
  };

  return (
    <section aria-labelledby="growth-title" className="section-padding">
      <div className="container-site grid lg:grid-cols-[1fr_1.5fr] gap-10 items-center">
        <div>
          <p className="tag tag-accent mb-4">Why it matters</p>
          <h2 id="growth-title" className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
            What a website + CRM can change
          </h2>
          <p className="mt-4 text-lg text-white/75">
            Without a website, new clients only come by word of mouth. With a website that ranks and a CRM that
            follows up, enquiries keep growing month after month.
          </p>
          <ul className="mt-8 space-y-4">
            {POINTS.map((p, i) => (
              <li key={p.title} className="flex gap-4" style={toneStyle([0, 5, 1][i])}>
                <span className="tone-icon h-11 w-11 rounded-xl shrink-0">
                  <p.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-white">{p.title}</span>
                  <span className="block text-white/70">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="card p-5 sm:p-6">
          <figcaption className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <span>
              <span id={titleId} className="block font-display font-bold text-lg text-white">Monthly enquiries over one year</span>
              <span className="block text-sm text-white/65">Illustrative example for a small business, not client data</span>
            </span>
            {/* Legend */}
            <span className="flex flex-wrap gap-4 text-sm text-white/80">
              {SERIES.map((s) => (
                <span key={s.key} className="inline-flex items-center gap-2">
                  <svg width="22" height="8" aria-hidden="true">
                    <line x1="1" y1="4" x2="21" y2="4" stroke={s.color} strokeWidth="2.5" strokeDasharray={s.dash} strokeLinecap="round" />
                  </svg>
                  {s.name}
                </span>
              ))}
            </span>
          </figcaption>

          <div className="relative">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="growth-svg w-full h-auto touch-none select-none outline-none rounded-lg focus-visible:ring-2 focus-visible:ring-primary-soft"
              role="img"
              aria-labelledby={titleId}
              aria-describedby={descId}
              tabIndex={0}
              onPointerMove={onMove}
              onPointerLeave={() => setHover(null)}
              onKeyDown={onKey}
              onBlur={() => setHover(null)}
            >
              <desc id={descId}>
                Illustrative example. With a website and CRM, monthly enquiries grow from 10 to 44 over twelve months.
                Without them they stay around 10 to 13.
              </desc>
              {/* Recessive grid + y axis */}
              {TICKS.map((t) => (
                <g key={t}>
                  <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke="rgba(255,255,255,0.07)" />
                  <text x={PAD.l - 10} y={y(t) + 4} textAnchor="end" fill="rgba(255,255,255,0.6)">{t}</text>
                </g>
              ))}
              {MONTHS.map((m, i) => (
                <text key={m} x={x(i)} y={H - 12} textAnchor="middle" fill="rgba(255,255,255,0.6)">{m}</text>
              ))}

              {/* Area under the "with" line */}
              <defs>
                <linearGradient id="growth-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7085FF" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#7085FF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${path(withS)} L${x(11)},${y(0)} L${x(0)},${y(0)} Z`} fill="url(#growth-area)" />

              {SERIES.map((s) => (
                <path
                  key={s.key}
                  d={path(s.data)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2.5"
                  strokeDasharray={s.dash}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="growth-line"
                />
              ))}

              {/* Direct end labels (selective: last point only) */}
              {SERIES.map((s) => (
                <g key={`${s.key}-end`}>
                  <circle cx={x(11)} cy={y(s.data[11])} r="5" fill={s.color} stroke="#121829" strokeWidth="2" />
                  <text x={x(11) + 12} y={y(s.data[11]) + 4} className="growth-end" fill="rgba(255,255,255,0.9)">
                    {s.data[11]} / month
                  </text>
                </g>
              ))}

              {/* Crosshair */}
              {hover != null && (
                <g>
                  <line x1={x(hover)} x2={x(hover)} y1={PAD.t} y2={H - PAD.b} stroke="rgba(255,255,255,0.35)" strokeDasharray="3 3" />
                  {SERIES.map((s) => (
                    <circle key={s.key} cx={x(hover)} cy={y(s.data[hover])} r="5" fill={s.color} stroke="#121829" strokeWidth="2" />
                  ))}
                </g>
              )}
            </svg>

            {/* Tooltip */}
            {hover != null && (
              <div
                role="status"
                className="pointer-events-none absolute top-2 z-10 rounded-xl border border-white/15 bg-ink/95 px-3 py-2 text-sm shadow-[var(--shadow-lift)]"
                style={{
                  left: `${(x(hover) / W) * 100}%`,
                  transform: hover > 7 ? "translateX(calc(-100% - 12px))" : "translateX(12px)",
                }}
              >
                <p className="font-semibold text-white mb-1">{MONTHS[hover]} (example)</p>
                {SERIES.map((s) => (
                  <p key={s.key} className="flex items-center gap-2 text-white/85 whitespace-nowrap">
                    <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full" style={{ background: s.color }} />
                    {s.name}: <strong className="text-white">{s.data[hover]}</strong>
                  </p>
                ))}
              </div>
            )}
          </div>

          <p className="mt-3 text-xs text-white/60">
            Example figures to show the trend only. Real results depend on your market, offer and follow-up.
          </p>

          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-primary-soft hover:text-white">Show the data as a table</summary>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-white/80">
                <caption className="sr-only">Monthly enquiries, illustrative example</caption>
                <thead>
                  <tr className="text-white/65">
                    <th scope="col" className="py-1 pe-3 font-medium">Month</th>
                    {MONTHS.map((m) => <th key={m} scope="col" className="py-1 px-1 font-medium">{m}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {SERIES.map((s) => (
                    <tr key={s.key} className="border-t border-white/10">
                      <th scope="row" className="py-1 pe-3 font-medium whitespace-nowrap">{s.name}</th>
                      {s.data.map((v, i) => <td key={i} className="py-1 px-1 tabular-nums">{v}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </figure>
      </div>
    </section>
  );
}
