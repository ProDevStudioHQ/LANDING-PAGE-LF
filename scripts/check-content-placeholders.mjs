#!/usr/bin/env node
// Scan every published CRM blog post for drafting placeholders
// ([YOUR EXPERIENCE: …], [INSERT …], {{token}}, TODO, lorem ipsum, …).
//
//   npm run check:content            # exit 1 if any strippable placeholder is live
//   npm run check:content -- --json  # machine-readable output
//
// Run it before/after publishing in the CRM, in CI, or on a weekly cron. The
// patterns come from src/lib/content-guard.ts — the same list the site uses to
// strip placeholders at render time — so the check and the guard never drift.
// Requires Node >= 22.18 (loads the .ts module with built-in type stripping).
//
// Reads the public CRM API only (no key needed). Nothing is written anywhere.

import { findPlaceholders } from "../src/lib/content-guard.ts";

const CRM = "https://crm.digitalstudiolf.online";
const asJson = process.argv.includes("--json");
const FIELDS = ["title", "excerpt", "seo_title", "seo_description", "content_html"];

async function getJson(path) {
  const res = await fetch(`${CRM}${path}`);
  if (!res.ok) throw new Error(`${path} → HTTP ${res.status}`);
  return res.json();
}

async function allSlugs() {
  const slugs = new Set();
  for (let page = 1; page < 50; page++) {
    const data = await getJson(`/api/public/news?limit=100&page=${page}`);
    const posts = Array.isArray(data.posts) ? data.posts : [];
    if (!posts.length) break;
    posts.forEach((p) => slugs.add(p.slug));
    if (slugs.size >= (Number(data.total) || 0)) break;
  }
  return [...slugs];
}

const findings = [];
const slugs = await allSlugs();
for (const slug of slugs) {
  const { post } = await getJson(`/api/public/news/${encodeURIComponent(slug)}`);
  if (!post) continue;
  for (const field of FIELDS) {
    for (const m of findPlaceholders(post[field])) {
      findings.push({ slug, field, rule: m.rule, strippable: m.strippable, text: m.text, context: m.context });
    }
  }
}

if (asJson) {
  console.log(JSON.stringify({ scanned: slugs.length, findings }, null, 2));
} else {
  console.log(`Scanned ${slugs.length} published posts.`);
  if (!findings.length) console.log("No placeholders found.");
  for (const f of findings) {
    console.log(`\n✗ ${f.slug}  [${f.field} · ${f.rule}${f.strippable ? "" : " · review"}]`);
    console.log(`  ${f.text.slice(0, 140)}`);
    console.log(`  …${f.context.slice(0, 220)}…`);
  }
}

// Report-only rules (TODO, lorem ipsum…) may be legitimate words; fail only on
// unambiguous drafting markers.
process.exit(findings.some((f) => f.strippable) ? 1 : 0);
