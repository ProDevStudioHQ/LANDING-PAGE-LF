#!/usr/bin/env node
// Plan prices from the CRM → src/config/crm-prices.json.
//
//   npm run prices:sync   (also runs automatically before `npm run build`)
//
// Owner decision (3 Dec 2026): prices are controlled in the CRM
// (Services & Prices → /api/public/pricing/tiers, `original_price`). Every
// price the site prints — page copy, FAQs, metadata, structured data, llms.txt
// — reads src/config/pricing.ts, which reads this file. Price cards on /pricing,
// the homepage and /start also re-read the CRM live (60 s), so a change shows
// there within a minute and everywhere else at the next build.
//
// CRM sale prices and badges are ignored on purpose (owner decision, 28 Nov).
// If the CRM is unreachable or returns something unusable, the file is left as
// it is (the last good prices), and the build continues.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "src/config/crm-prices.json");
const API = `${process.env.NEXT_PUBLIC_CRM_API_URL ? new URL(process.env.NEXT_PUBLIC_CRM_API_URL).origin : "https://crm.digitalstudiolf.online"}/api/public/pricing/tiers`;
const TIER_KEYS = ["landing_page", "website", "ecommerce", "dashboard", "crm_system", "enterprise"];

function current() {
  try {
    return JSON.parse(readFileSync(OUT, "utf8"));
  } catch {
    return null;
  }
}

async function main() {
  let data;
  try {
    const res = await fetch(API, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
  } catch (e) {
    console.warn(`[prices] CRM unreachable (${e.message}); keeping ${current() ? "the last synced prices" : "the fallback prices in pricing.ts"}.`);
    return;
  }
  const tiers = Object.fromEntries((data.tiers || []).map((t) => [t.tier_key, t]));
  const prices = {};
  for (const key of TIER_KEYS) {
    const t = tiers[key];
    if (!t) continue;
    const n = Number(t.original_price);
    // Contact-only tiers (enterprise) and missing prices become null = custom quote.
    prices[key] = t.is_contact_only || !Number.isFinite(n) || n <= 0 ? null : n;
  }
  if (!Object.values(prices).some((v) => typeof v === "number")) {
    console.warn("[prices] CRM returned no usable prices; keeping the existing file.");
    return;
  }
  const prev = current();
  const same = prev && JSON.stringify(prev.prices) === JSON.stringify(prices);
  if (same) {
    console.log("[prices] unchanged:", JSON.stringify(prices));
    return;
  }
  writeFileSync(OUT, `${JSON.stringify({ source: API, prices }, null, 2)}\n`);
  console.log("[prices] updated from CRM:", JSON.stringify(prices));
}

main();
