// ─────────────────────────────────────────────────────────────────────────
// MEASURED project metrics — real numbers only.
//
// Concept projects (no client in the CRM) must never show invented business
// results such as "Customer Trust 95%". The CRM "results" for those projects
// are shown as "Project goals" (labels only, no numbers). To show numbers,
// measure them and add them here, keyed by portfolio slug:
//
//   "atlas-mountains-adventures": {
//     measuredOn: "2026-12-01",              // when you ran the test
//     source: "PageSpeed Insights (mobile)", // where the numbers come from
//     metrics: [
//       { label: "Performance", value: 98, unit: "/100" },
//       { label: "SEO", value: 100, unit: "/100" },
//       { label: "Accessibility", value: 96, unit: "/100" },
//       { label: "Largest Contentful Paint", value: 1.4, unit: "s" },
//       { label: "Pages", value: 8 },
//     ],
//   },
//
// TODO(owner): run PageSpeed Insights on each live demo and fill this in.
// ─────────────────────────────────────────────────────────────────────────

export type MeasuredMetric = { label: string; value: number; unit?: string };
export type ProjectMetrics = { measuredOn: string; source: string; metrics: MeasuredMetric[] };

export const PORTFOLIO_METRICS: Record<string, ProjectMetrics> = {};

/** "20" → "20 days", "10 day" → "10 days", "7 days" unchanged. Falls back to duration_days. */
export function formatTimeline(timeline: string | null | undefined, durationDays?: number | null): string | null {
  const t = (timeline ?? "").trim();
  if (/^\d+$/.test(t)) return `${t} ${t === "1" ? "day" : "days"}`;
  if (/^\d+\s*day$/i.test(t) && !/^1\s*day$/i.test(t)) return t.replace(/day$/i, "days");
  if (t) return t;
  if (durationDays) return `${durationDays} ${durationDays === 1 ? "day" : "days"}`;
  return null;
}

/** A CRM metric label like "Customer Trust —" cleaned for display as a goal. */
export function goalLabel(metric: string): string {
  return metric.replace(/[\s—–:-]+$/u, "").trim();
}
