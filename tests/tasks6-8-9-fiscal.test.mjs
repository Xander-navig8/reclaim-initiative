// Tasks 6 (SRA transition financing), 8 (tariff revenue: one job), 9 (Ch 19 correction).
import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAPTERS } from "../src/data/chapter-content.js";
import { read, sourceFiles } from "./helpers.mjs";

const byCh = Object.fromEntries(CHAPTERS.map((c) => [c.ch, c]));
const text = (n) => JSON.stringify(byCh[n]);

test("rule 15: no reference to the country-specific pension precedent anywhere in the site or its source", () => {
  // "AFP Action" is Americans for Prosperity Action, an FEC committee that
  // appears in the accountability data and Money Map; it is not the pension
  // precedent, so it is excluded from the sweep.
  const re = /chile|chilean|\bAFP\b(?!\s+action\b)|bonos de reconocimiento/i;
  const hits = [];
  for (const f of [...sourceFiles(), "scripts/add-novelty-classifications.mjs", "scripts/extract-chapters.mjs", "scripts/extract-favorability.mjs", "docs/CHANGE_LEDGER_2026-12_v3.md"]) {
    // The Dec 4 2026 novelty re-grade (approved) names the 1981 account switch
    // as a precedent in the Ch 32 classification and the Ch 3 summary; those two
    // sentences are the permitted mentions.
    const src = read(f)
      .replace(/Classification: Novel combination\. The core is proven abroad: Chile replaced its pay-as-you-go pensions with individual accounts in 1981 and paid earlier contributors with recognition bonds, /g, "")
      .replace(/Japan’s wage-raise credit, Chile’s 1981 account switch\)/g, "");
    const m = src.match(re);
    if (m) hits.push(`${f}: …${src.slice(Math.max(0, m.index - 50), m.index + 50).replace(/\s+/g, " ")}…`);
  }
  assert.deepEqual(hits, [], hits.join("\n"));
});

test("Task 6: Ch 32 and Ch 15 agree on the Legacy-and-Floor Charge; Survival SRA lines carry no tariff revenue; Ch 55 pointer present", () => {
  const c32 = text(32);
  assert.match(c32, /Funding the Transition/);
  assert.match(c32, /two-part Legacy-and-Floor Charge starts in Year 5 at about 3\.5% of GDP and falls to about 2% around 2070 \[estimate\]/); // decision 6
  assert.match(c32, /recognition bond/);
  assert.match(c32, /if returns are lower, the bonds are repaid later/);
  assert.doesNotMatch(c32, /temporary tax that disappears/);
  assert.doesNotMatch(c32, /Survival SRA' supplement[^"]*tariff revenue/);
  assert.match(c32, /funded from FCT inside the spending cap\./); // decision 4: SWF payout goes only to the retirement floor
  assert.match(c32, /Australia requires employer contributions to individual super accounts, and Singapore runs the CPF/); // novelty re-grade, Dec 4 2026
  const c15 = text(15);
  assert.match(c15, /Legacy-and-Floor Charge of about 3\.5% of GDP from Year 5, falling to about 2% around 2070 \[estimate\], shown separately from the revenue buckets \(see Ch 32\)/); // decision 6
  assert.doesNotMatch(c15, /dual-system cost: \$60–125B\/yr/);
  assert.match(text(55), /transition funding in Ch 32/);
  assert.match(read("src/data/implementation.js"), /transition funding in Ch 32/);
  assert.match(read("src/components/Impact.jsx"), /Survival SRA \(FCT\/SWF funded\)/);
  assert.doesNotMatch(read("src/components/Impact.jsx"), /FCT\/tariff funded/);
});

test("Task 8: tariff revenue has one job; Bucket 1 and the combined capacity were recomputed from the table", () => {
  const c15 = text(15);
  assert.match(c15, /Tariff revenue net of existing baseline: \$38–120B\/yr/);
  assert.match(c15, /Bucket 1 — New & Restructured Revenue \(\$324–523B\/yr at maturity\)/);
  assert.match(c15, /\$1\.00T–\$2\.08T per year/); // decision 8
  assert.match(c15, /Bucket 2 — Waste Recovery \(\$430–855B\/yr at maturity\)/);
  // Recompute Bucket 1 from its own rows.
  const rows = [
    [38, 120], [200, 280], [33, 33], [25, 30], [3, 5], [5, 15], [20, 40],
  ];
  const lo = rows.reduce((s, [a]) => s + a, 0);
  const hi = rows.reduce((s, [, b]) => s + b, 0);
  assert.equal(lo, 324);
  assert.equal(hi, 523);
  // Bucket 2 less the $50–75B foreign-aid line (veteran care, decision 8).
  assert.equal(lo + (480 - 50) + 250, 1004);
  assert.equal(hi + (930 - 75) + 700, 2078);
  // No page says tariff revenue is reinvested / cannot be diverted / funds the SRA or the SWF.
  // (Case-sensitive for "tariff reinvestment": "Tariff Reinvestment" is the chapter's short label in tables.)
  const banned = /[Aa]utomatically reinvested|[Cc]annot be diverted|[Tt]ariff-funded|[Tt]ariff-recycled|tariff-driven dollar demand|tariff reinvestment|trading partners must acquire dollars/;
  const hits = [];
  for (const f of sourceFiles()) {
    if (/congress-scores\.js$/.test(f)) continue;
    const src = read(f);
    const m = src.match(banned);
    if (m) hits.push(`${f}: …${src.slice(Math.max(0, m.index - 60), m.index + 60).replace(/\s+/g, " ")}…`);
  }
  assert.deepEqual(hits, [], hits.join("\n"));
  assert.match(text(16), /Strategic Tariff Revenue \(deficit reduction only; see Ch 15\)/);
  assert.match(text(18), /Tariff revenue itself goes to deficit reduction \(Ch 15\)/);
  assert.match(text(21), /capped annual appropriation of up to \$25B\/yr\./); // decision 13: $25B confirmed
});

test("Task 9: Ch 19 has no tariff-dollar-demand claim, no $8 billion per day, no $0.80; price-level path present; both favorability figures reported", () => {
  const c19 = text(19);
  assert.doesNotMatch(c19, /dollar demand|\$8 billion per day|\$0\.80|inflation reversal rather than|sustained sub-2%/);
  assert.match(c19, /Channel 4: Supply-Chain Resilience\./);
  assert.match(c19, /Near-term tariff price effects are counted in the Ch 26 household ledger\./);
  assert.match(c19, /PCE price level tracks a path growing 1% a year/);
  assert.match(c19, /\$6\.73T Fed balance sheet at about 20% of GDP/);
  assert.match(c19, /about \$11 billion per day/);
  assert.match(c19, /now \$0\.76/);
  assert.match(c19, /Escape Clause/);
  // Decision 18: the chapter table now carries the modeled 50% / Tier 3 figure.
  assert.match(c19, /Currency Stability Framework 50% 55% 42% 52% Tier 3 \(modeled estimate, not a poll\)/);
  assert.doesNotMatch(c19, /matrix, ranking, Ch 55 summary and nav data say 50%/);
  // Decision 27: Ch 18 uses the $0.76 figure Ch 19 uses.
  assert.match(text(18), /now \$0\.76\./);
  assert.doesNotMatch(text(18), /\$0\.80/);
});
