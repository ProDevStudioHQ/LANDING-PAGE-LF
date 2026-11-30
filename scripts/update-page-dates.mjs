#!/usr/bin/env node
// Per-page last-modified dates for the XML sitemap (src/app/sitemap.ts).
//
//   npm run sitemap:dates   (also runs automatically before `npm run build`)
//
// Writes src/config/page-lastmod.json: { "/about": "2026-11-28", … }.
//
// A page's date is the latest COMMIT that changed its own content:
//   - its page.tsx (and a layout.tsx in the same folder), followed across
//     renames — but a pure move (git rename at 100% similarity, e.g. the
//     src/app/(en) route-group move) is NOT a content change and is skipped;
//   - the slice of a shared content file that belongs to it (its entry in
//     services-content.ts, service-pages.ts, solutions.ts, about-menu.ts),
//     read with `git log -L`, so editing one service does not re-date all 40;
//   - a few hand-listed content files (EXTRA_SOURCES).
// Shared chrome (navbar, footer, design tokens) is deliberately ignored: a
// footer tweak does not change what a page says.
//
// Uncommitted edits are not counted — commit first, then build. When git is
// unavailable (e.g. building from an archive) the committed JSON is kept as-is.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = process.cwd();
const OUT = "src/config/page-lastmod.json";

function git(args) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
}

try {
  git(["rev-parse", "--is-inside-work-tree"]);
} catch {
  console.log(`[sitemap:dates] git not available — keeping ${OUT}`);
  process.exit(0);
}

const toPosix = (p) => p.split(sep).join("/");

// Renames not committed yet (e.g. a route moved into a group and staged):
// history still lives under the old path.
const pendingRenames = new Map();
for (const line of git(["status", "--porcelain=v1", "-M"]).split("\n")) {
  const m = line.match(/^R. (.+) -> (.+)$/);
  if (m) pendingRenames.set(m[2].replace(/^"|"$/g, ""), m[1].replace(/^"|"$/g, ""));
}

// What a visitor or crawler reads in a source file: string literals and JSX
// text, minus imports, comments and CSS class lists. Two versions with the
// same signature differ only in code/styling, which is not a content change.
function contentSignature(src) {
  const code = src
    .replace(/^\s*import[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:"'`])\/\/.*$/gm, "$1")
    .replace(/className=(\{`[^`]*`\}|"[^"]*"|\{[^{}]*\})/g, "")
    // Attributes that never carry visible/indexable text.
    .replace(/\b(id|key|data-[\w-]+|rel|target|role|aria-hidden|type|viewBox|d|fill|stroke|strokeWidth|xmlns|width|height|loading|sizes|style|variant|size|tone|icon)=("[^"]*"|\{`[^`]*`\}|\{[^{}]*\})/g, "");
  const strings = code.match(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g) ?? [];
  const jsxText = (code.match(/>[^<>{}]*[A-Za-zÀ-ÿ][^<>{}]*</g) ?? []).map((t) => t.replace(/\s+/g, " ").trim());
  return [...strings, ...jsxText].join("\n");
}

function showFile(commit, path) {
  try {
    return git(["show", `${commit}:${path}`]);
  } catch {
    return null;
  }
}

/**
 * Latest commit date (YYYY-MM-DD) that changed the file's content. Skips pure
 * renames and commits that only touched code/styling (same contentSignature).
 */
function fileDate(path) {
  if (!existsSync(join(ROOT, path))) return null;
  const historyPath = pendingRenames.get(path) ?? path;
  let out = "";
  try {
    out = git(["log", "--follow", "-M", "--format=@%H %cs", "--name-status", "--", historyPath]);
  } catch {
    return null;
  }
  // Blocks: "@<sha> 2026-11-28\n\nM\tpath" or "@<sha> 2026-11-29\n\nR100\told\tnew"
  for (const block of out.split("@").filter(Boolean)) {
    const [head, ...rest] = block.trim().split("\n").filter(Boolean);
    const [sha, date] = head.split(" ");
    const change = rest.map((l) => l.split("\t")).find(Boolean);
    if (!change) continue;
    const [status, ...paths] = change;
    if (status === "R100") continue;
    if (status === "A") return date;
    const after = showFile(sha, paths.at(-1));
    const before = showFile(`${sha}^`, paths[0]);
    if (after != null && before != null && contentSignature(after) === contentSignature(before)) continue;
    return date;
  }
  return null;
}

/** Latest commit date touching the lines from `startRe` to the next `endRe`. */
function rangeDate(path, startRe, endRe) {
  try {
    const out = git(["log", "-1", "--format=@%cs", "-s", `-L/${startRe}/,/${endRe}/:${path}`]);
    const m = out.match(/@(\d{4}-\d{2}-\d{2})/);
    return m ? m[1] : null;
  } catch {
    return null;
  }
}

const latest = (...dates) => dates.filter(Boolean).sort().at(-1) ?? null;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

// ── Static routes: every page.tsx under src/app (route groups stripped) ──
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : name === "page.tsx" ? [p] : [];
  });
}

const dates = {};
for (const file of walk(join(ROOT, "src/app"))) {
  const rel = toPosix(relative(join(ROOT, "src/app"), file));
  if (rel.includes("[")) continue; // dynamic routes are dated below / from the CRM
  const route = "/" + rel.replace(/(^|\/)\([^/]+\)/g, "").replace(/\/?page\.tsx$/, "").replace(/^\//, "");
  const dir = toPosix(relative(ROOT, file)).replace(/page\.tsx$/, "");
  dates[route === "/" ? "/" : route.replace(/\/$/, "")] = latest(fileDate(`${dir}page.tsx`), fileDate(`${dir}layout.tsx`));
}

// Content that lives outside the page file.
const EXTRA_SOURCES = {
  "/": ["src/config/home.ts", "src/data/home-faqs.ts", "src/components/home/Hero.tsx", "src/components/home/ServicesGrid.tsx",
        "src/components/home/PricingPreview.tsx", "src/components/home/Process.tsx", "src/components/home/HomeFAQ.tsx",
        "src/components/home/FeaturedWork.tsx", "src/components/home/FinalCTA.tsx", "src/components/home/TrustStrip.tsx"],
  "/about": ["src/components/about/AboutHero.tsx"],
  "/faq": ["src/data/faq-page.ts"],
  "/pricing": ["src/components/PricingPlansSection.tsx"],
  "/blog": ["src/components/BlogList.tsx"],
  "/portfolio": [],
  "/start": ["src/components/start/StartLanding.tsx"],
  "/fr/start": ["src/components/start/StartLanding.tsx"],
  "/thank-you": ["src/components/ThankYou.tsx"],
  "/fr/thank-you": ["src/components/ThankYou.tsx"],
  "/services": ["src/components/ServicesBrowser.tsx"],
  "/sitemap": ["src/components/SitemapGraph.tsx", "src/lib/sitemap-tree.ts"],
};
for (const [route, files] of Object.entries(EXTRA_SOURCES)) {
  if (route in dates) dates[route] = latest(dates[route], ...files.map(fileDate));
}

// ── /services/<slug>: entry in services-content.ts (+ service-pages.ts) ──
const SC = "src/config/services-content.ts";
for (const [, slug] of readFileSync(SC, "utf8").matchAll(/^\s{4}slug: "([^"]+)",/gm)) {
  const route = `/services/${slug}`;
  dates[route] = latest(dates[route], rangeDate(SC, `^    slug: "${esc(slug)}",`, "^  },"));
}
const SP = "src/data/service-pages.ts";
for (const [, slug] of readFileSync(SP, "utf8").matchAll(/^ {2}"([a-z0-9-]+)": \{/gm)) {
  const route = `/services/${slug}`;
  dates[route] = latest(dates[route], rangeDate(SP, `^  "${esc(slug)}": {`, "^  },"));
}

// ── /fr/solutions/<slug>: entry in solutions.ts ──
const SOL = "src/config/solutions.ts";
for (const [, slug] of readFileSync(SOL, "utf8").matchAll(/^\s{4}slug: "([^"]+)",/gm)) {
  dates[`/fr/solutions/${slug}`] = rangeDate(SOL, `^    slug: "${esc(slug)}",`, "^  },");
}

// ── /about/<slug>: entry in about-menu.ts + its section component ──
const AM = "src/config/about-menu.ts";
const SECTION = {
  "our-approach": "OurApproachSection", "how-we-work": "HowWeWorkSection", "our-expertise": "OurExpertiseSection",
  "why-choose-us": "WhyChooseUsSection", "our-technologies": "OurTechnologiesSection", "global-clients": "GlobalClientsSection",
};
for (const [slug, comp] of Object.entries(SECTION)) {
  const route = `/about/${slug}`;
  dates[route] = latest(dates[route], rangeDate(AM, `^    slug: "${esc(slug)}",`, "^  },"), fileDate(`src/components/about/${comp}.tsx`));
}

const sorted = Object.fromEntries(Object.entries(dates).filter(([, d]) => d).sort(([a], [b]) => a.localeCompare(b)));
const next = JSON.stringify(sorted, null, 2) + "\n";
const prev = existsSync(OUT) ? readFileSync(OUT, "utf8") : "";
if (next !== prev) writeFileSync(OUT, next);
console.log(`[sitemap:dates] ${Object.keys(sorted).length} routes dated${next === prev ? " (unchanged)" : ` → ${OUT}`}`);
