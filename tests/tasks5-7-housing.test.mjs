// Tasks 5 and 7 — Ch 24: no interest cap (rule 10), Danish-style fix, portable + assumable package.
import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAPTERS } from "../src/data/chapter-content.js";
import { read, sourceFiles } from "./helpers.mjs";

const byCh = Object.fromEntries(CHAPTERS.map((c) => [c.ch, c]));

test("Task 5: no interest-rate cap anywhere on the site (rule 10 / 5e)", () => {
  const banned = /interest-to-principal|\bI:P\b|front-loaded interest|interest cap|interest[- ]rate cap|APR cap|50% of total payment/i;
  const hits = [];
  for (const f of sourceFiles()) {
    if (/congress-scores\.js$/.test(f)) continue;
    const src = read(f);
    let m;
    const re = new RegExp(banned.source, "gi");
    while ((m = re.exec(src)) !== null) hits.push(`${f}: …${src.slice(Math.max(0, m.index - 60), m.index + 60).replace(/\s+/g, " ")}…`);
  }
  assert.deepEqual(hits, [], hits.join("\n"));
  const c24 = JSON.stringify(byCh[24]);
  assert.match(c24, /The platform does not cap interest rates\./);
  assert.match(c24, /Danish-style match-funded mortgages already work in Denmark; in the U\.S\. the buy-back is tested first as a small, priced pilot\./); // decision 15
  assert.match(c24, /Total-interest disclosure rules and the ban on prepayment penalties and balloon traps published\./);
  assert.match(c24, /replacing predatory loan terms with disclosure, exit rights, and bans on penalty traps/);
  assert.doesNotMatch(c24, /capping predatory interest accumulation/);
  assert.match(JSON.stringify(byCh[55]), /Mortgages you can buy back when rates rise, no prepayment penalties, and total-interest disclosure\./);
});

test("Task 7: portable + assumable package; no $30–50B GDP claim in Ch 24/28/55/56 or the cards; Timeline bullets are the draft's", () => {
  const c24 = JSON.stringify(byCh[24]);
  assert.match(c24, /Portable Mortgages \(revised\)\. A borrower with a new federally backed mortgage may buy a portability rider\./);
  assert.match(c24, /Assumable Mortgages \(new\)\./);
  assert.match(c24, /Fewer than 6,000 FHA loans were assumed in FY2024/);
  assert.match(c24, /What this is not\. The buyer is fully underwritten\./);
  assert.match(c24, /Phase 1 \(0–12 months\): Missed payment stabilization enacted\..*45-day clock/);
  assert.match(c24, /Phase 2 \(1–3 years\): Riders offered on new FHA, VA and GSE loans in a pilot\./);
  assert.match(c24, /Phase 3 \(3–10 years\): Expansion only if the gates are met/);
  assert.match(c24, /Proven abroad|proven abroad \(Canada, UK\)/);
  assert.match(c24, /Danish-style payoff pilot\./);
  assert.match(c24, /Assumable Mortgages Pending poll/);
  assert.doesNotMatch(c24, /no U\.S\. precedent/);
  for (const n of [24, 28, 55, 56]) assert.doesNotMatch(JSON.stringify(byCh[n]), /30–50B|30-50B/, `Ch ${n}`);
  for (const f of ["src/data/platform.js", "src/pages/Housing.jsx", "src/data/favorability.js", "src/data/implementation.js"]) {
    assert.doesNotMatch(read(f), /\$30–50B GDP|30–50B\/yr in unlocked GDP|GDP unlock/, f);
  }
  // Ch 55/56 keep "Portable mortgages that follow you when you move" unchanged (7a.6)
  assert.match(JSON.stringify(byCh[55]), /Portable mortgages that follow you when you move\./);
});
