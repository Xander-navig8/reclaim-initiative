// Household Impact rollup (PAAT-35, 4 Dec 2026): the data file equals the
// model fixture, banned stale wage / household strings are gone from the
// site, the party columns are direction grades, and the chapter insertions
// landed where the brief put them.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import * as R from "../src/data/household-rollup.js";
import { SCOREBOARD, SHOWDOWN_METRICS, PARTY_NUMERIC_SHOWN, getCell } from "../src/data/projections/scoreboard.js";
import { outcomeTally } from "../src/data/projections/winners.js";
import { GRADES, gradeCoverage, gradeFor, GRADE_LABEL } from "../src/data/projections/party-direction.js";
import { CHAPTERS } from "../src/data/chapter-content.js";
import { read, sourceFiles, ROOT } from "./helpers.mjs";

const fixture = JSON.parse(fs.readFileSync(path.join(ROOT, "tests/fixtures/household-model_out.json"), "utf8"));

test("household-rollup.js equals the model fixtures (integrated middle case; household model as the cautious column)", () => {
  const hm = fixture.household_model;
  const ig = fixture.integrated;
  const y10 = R.TYPICAL_FAMILY.horizons.yr10;
  const y20 = R.TYPICAL_FAMILY.horizons.yr20;
  assert.equal(R.TYPICAL_FAMILY.income, hm.typical_family.income_2026);
  // Survival Deduction (Dec 4 score of the shared-$60K variant) (Dec 4 2026) supersedes the integrated typical-family nets; ranges kept from the integrated run.
  const sd = fixture.survival_deduction_option_a;
  assert.equal(y10.net, sd.typical_family_net.yr10);
  assert.equal(y20.net, sd.typical_family_net.yr20);
  assert.deepEqual(R.INTEGRATED_PRE_SD, { yr10: ig.typical_family.yr10.net, yr20: ig.typical_family.yr20.net });
  assert.deepEqual(y10.range, [ig.typical_family.yr10.net_low, ig.typical_family.yr10.net_high]);
  assert.deepEqual([y20.range[0], y20.range[1], y20.sraBalance, y20.sraBalanceNetOfSS], [ig.typical_family.yr20.net_low, ig.typical_family.yr20.net_high, ig.typical_family.yr20.sra_balance, ig.typical_family.yr20.sra_balance_net_of_ss]);
  // The option-A run gives nets only: no component breakdown is shown.
  assert.equal(y10.taxes, null);
  assert.equal(R.TYPICAL_FAMILY.horizons.yr1, null);
  assert.equal(R.TYPICAL_FAMILY.horizons.yr5, null);
  // Household model kept as the cautious column.
  const hy10 = R.HOUSEHOLD_MODEL.typicalFamily.yr10;
  assert.deepEqual([hy10.taxes, hy10.wages, hy10.health, hy10.net], [hm.typical_family.yr10.taxes, hm.typical_family.yr10.wages, hm.typical_family.yr10.health, hm.typical_family.yr10.net]);
  assert.deepEqual(R.HOUSEHOLD_MODEL.quintileTax, { yr10: hm.quintile_tax_rate.yr10, yr20: hm.quintile_tax_rate.yr20 });
  assert.deepEqual(R.QUINTILE_TAX.today, hm.quintile_tax_rate.today);
  assert.deepEqual(R.HOUSEHOLD_MODEL.quintileNet, hm.quintile_net);
  // Fifths: integrated where given (second to top), household model for the lowest.
  for (const h of ["yr10", "yr20"]) {
    for (let i = 1; i < 5; i++) {
      if (i === 2) continue; // middle fifth: Survival Deduction (Dec 4 score of the shared-$60K variant) values, checked below
      assert.equal(R.QUINTILE_TAX[h][i], ig.fifths_all_in_tax[h][i], `tax ${h} fifth ${i}`);
      assert.equal(R.QUINTILE_NET[h][i], ig.fifths_net[h][i], `net ${h} fifth ${i}`);
    }
    assert.equal(R.QUINTILE_NET[h][2], sd.typical_family_net[h]);
    assert.equal(R.QUINTILE_TAX[h][0], hm.quintile_tax_rate[h][0]);
    assert.equal(R.QUINTILE_NET[h][0], hm.quintile_net[h][0]);
  }
  assert.deepEqual(R.MIDDLE_FIFTH_TAX_RANGE.yr20, ig.middle_fifth_tax_range.yr20);
  assert.equal(R.MIDDLE_FIFTH_TAX_RANGE.yr10, null, "no range for the option-A Year-10 rate");
  assert.equal(R.QUINTILE_TAX.yr10[2], sd.middle_fifth_tax_yr10);
  assert.equal(R.QUINTILE_TAX.yr20[2], ig.fifths_all_in_tax.yr20[2]);
  assert.equal(R.WAGE_EXEMPTION.amount, fixture.wage_exemption.amount);
  assert.equal(R.WAGE_EXEMPTION.rateAbove, fixture.wage_exemption.rate_above_pct);
  assert.equal(R.WAGE_EXEMPTION.rateFlat, fixture.wage_exemption.rate_flat_pct);
  // Honest result: middle and upper fifths pay more at Year 10.
  for (const i of [2, 3, 4]) assert.ok(R.QUINTILE_TAX.yr10[i] > R.QUINTILE_TAX.today[i], `fifth ${i} pays more at Yr 10`);
  assert.deepEqual(R.quintileTaxDelta("yr20"), R.QUINTILE_TAX.yr20.map((v, i) => Math.round((v - R.QUINTILE_TAX.today[i]) * 10) / 10));
  assert.deepEqual(R.QUINTILE_SRA, fixture.quintile_sra);
  assert.equal(y10.sraSavings, hm.typical_family.yr10.sra_savings);
  assert.equal(y20.sraSavings, hm.typical_family.yr20.sra_savings);
  assert.equal(R.fmtUsd(-3458), "−$3,458");
  assert.equal(R.fmtUsd(3260), "+$3,260");
  assert.equal(R.fmtUsd(null), "Model pending");
});

test("no stale wage or household claim anywhere on the site", () => {
  const BANNED = [/\[wage model pending\]/, /4–5%\/yr/, /4–5% per year/, /\+120%/, /every household bracket ahead/i, /Cost of living cut by (more than )?half/, /\+25–40%/, /Trust projected to 52%/, /45–60% trust/];
  const hits = [];
  for (const f of sourceFiles()) {
    if (f.endsWith("issues.json") || /\.md$/.test(f)) continue;
    const text = read(f);
    for (const re of BANNED) {
      const m = text.match(re);
      if (m) hits.push(`${f}: ${re} …${text.slice(Math.max(0, m.index - 60), m.index + 60).replace(/\s+/g, " ")}…`);
    }
  }
  assert.deepEqual(hits, [], hits.join("\n"));
  // The only real-wage gain printed above CBO is the labelled model estimate.
  const all = sourceFiles().filter((f) => /\.(js|jsx)$/.test(f)).map(read).join("\n");
  assert.ok(all.includes("+19% over 10 years"), "the integrated +19% / 10-yr estimate is on the site");
  assert.ok(all.includes("+30% over 20 years"), "the integrated +30% / 20-yr estimate is on the site");
  assert.ok(!all.includes("+16% over 10 years") && !all.includes("+28% over 20 years"), "the superseded lever-model wage figures are gone");
});

test("party columns are direction grades: withheld from every numeric cell, graded from the official platforms", () => {
  assert.equal(PARTY_NUMERIC_SHOWN, false);
  for (const m of SHOWDOWN_METRICS) for (const p of ["gop", "dem", "lib", "soc"]) for (const h of ["yr1", "yr5", "yr10", "yr20"]) {
    const c = getCell(m, p, h);
    assert.equal(c.value, null, `${m.key} ${p} ${h} withheld`);
    assert.equal(c.withheld, true);
  }
  // Grades are never invented: every grade is one of the four values or null.
  for (const [k, row] of Object.entries(GRADES)) for (const [p, g] of Object.entries(row)) {
    assert.ok([null, "better", "same", "worse", "none"].includes(g), `${k}.${p} = ${g}`);
  }
  assert.ok(GRADE_LABEL.pending);
  const cov = gradeCoverage(SHOWDOWN_METRICS.map((m) => m.key));
  assert.equal(cov.total, SHOWDOWN_METRICS.length * 4);
  // Until the grading page is attached nothing is graded (listed in the PR).
  assert.equal(gradeFor("gdp", "gop"), null);
  console.log(`[rollup] party direction grades filled: ${cov.filled} of ${cov.total}`);
});

test("win-count bar: 84 cells graded win / tie / worse / no baseline / untested", () => {
  const o = outcomeTally();
  assert.equal(o.cells, 84);
  assert.equal(o.metrics, 21);
  const sum = Object.values(o.total).reduce((a, b) => a + b, 0);
  assert.equal(sum, 84);
  for (const h of ["yr1", "yr5", "yr10", "yr20"]) assert.equal(Object.values(o.byHorizon[h]).reduce((a, b) => a + b, 0), 21);
  assert.ok(o.total.worse >= 2, "the middle-fifth tax rate counts as worse at Yr 10 and Yr 20");
});

test("chapter insertions: four Ch 33 policies after the insulin sentence; Ch 32 wage exemption after Funding the Transition", () => {
  const ch33 = CHAPTERS.find((c) => c.ch === 33);
  const sec = ch33.sections.find((s) => s.paragraphs.some((p) => p.endsWith("the dietary intervention that eliminates the need for it.")));
  const i = sec.paragraphs.findIndex((p) => p.endsWith("the dietary intervention that eliminates the need for it."));
  const next4 = sec.paragraphs.slice(i + 1, i + 5);
  assert.deepEqual(next4.map((p) => p.split(" ").slice(0, 3).join(" ")), ["Brand-Drug Reference Price", "Medicare Advantage Payment", "Site-Neutral Payment and", "Medicare Savings-Sharing for"]);
  assert.ok(next4[0].includes("about $36–72 billion a year at maturity [estimate]"));
  assert.ok(next4[1].includes("about $22 billion a year from coding alone [estimate]"));
  const ch32 = CHAPTERS.find((c) => c.ch === 32);
  const ft = ch32.sections.find((s) => s.heading === "Funding the Transition");
  const fi = ft.paragraphs.findIndex((p) => p.includes("A named, two-part Legacy-and-Floor Charge starts in Year 5"));
  assert.ok(fi >= 0);
  assert.ok(ft.paragraphs[fi + 1].startsWith("Wage exemption. The first $13,500 of each worker's wages"));
  assert.ok(ft.paragraphs[fi + 1].includes("about 14.5% instead of about 11.58%"));
  // Net-worth audit trigger replaced the 20% cap everywhere.
  const all = CHAPTERS.map((c) => JSON.stringify(c)).join("\n");
  assert.doesNotMatch(all, /20% above (their )?salary/);
  assert.doesNotMatch(all, /20% net worth cap/);
  assert.ok(all.includes("more than 120% of salary in a year"));
  // The Year-20 horizon caption no longer claims a cost-of-living halving.
  const toggle = read("src/components/HorizonToggle.jsx");
  const yr20Desc = /key: "yr20",[\s\S]*?desc: "([^"]+)"/.exec(toggle)[1];
  assert.doesNotMatch(yr20Desc, /half/);
});

test("scoreboard: S&P 500 is off the showdown; housing / small business / cost of living pending; healthcare lever model matches the typed cells", () => {
  const sp = SCOREBOARD.find((m) => m.key === "sp500");
  assert.equal(sp.showdown, false);
  for (const k of ["housing", "smallbiz", "disc", "savings", "savings_rate", "assistance", "freedom", "retirement"]) {
    const m = SCOREBOARD.find((x) => x.key === k);
    for (const h of ["yr5", "yr10", "yr20"]) assert.equal(getCell(m, "rcl", h).value, null, `${k} rcl ${h} pending`);
  }
  // Integrated audit, middle case (DELTA_integrated E17, E30, E61).
  const hc = SCOREBOARD.find((m) => m.key === "healthcare");
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => getCell(hc, "rcl", h).value), [18.9, 19.3, 19.7, null]);
  const col = SCOREBOARD.find((m) => m.key === "col");
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => getCell(col, "rcl", h).value), [null, null, 98.1, 93.6]);
  assert.deepEqual(["yr5", "yr10", "yr20"].map((h) => getCell(col, "cbo", h).value), [100, 100, 100]);
  const hcc = SCOREBOARD.find((m) => m.key === "healthcare_cost");
  assert.deepEqual(["yr5", "yr10", "yr15", "yr20"].map((h) => getCell(hcc, "rcl", h).value), [34.8, 42.7, 53.3, 63.7]);
});
