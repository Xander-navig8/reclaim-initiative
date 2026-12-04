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

test("household-rollup.js equals impact/household/model_out.json (fixture)", () => {
  const tf = fixture.typical_family;
  const y10 = R.TYPICAL_FAMILY.horizons.yr10;
  const y20 = R.TYPICAL_FAMILY.horizons.yr20;
  assert.equal(R.TYPICAL_FAMILY.income, tf.income_2026);
  assert.deepEqual([y10.taxes, y10.wages, y10.health, y10.net], [tf.yr10.taxes, tf.yr10.wages, tf.yr10.health, tf.yr10.net]);
  assert.deepEqual(y10.range, [tf.yr10.net_low, tf.yr10.net_high]);
  assert.deepEqual([y10.homebuyer.housing, y10.homebuyer.net], [tf.yr10.homebuyer_housing, tf.yr10.homebuyer_net]);
  assert.deepEqual(y10.homebuyer.range, [tf.yr10.homebuyer_low, tf.yr10.homebuyer_high]);
  assert.deepEqual([y20.taxes, y20.wages, y20.health, y20.net], [tf.yr20.taxes, tf.yr20.wages, tf.yr20.health, tf.yr20.net]);
  assert.deepEqual(y20.range, [tf.yr20.net_low, tf.yr20.net_high]);
  assert.equal(R.TYPICAL_FAMILY.horizons.yr1, null);
  assert.equal(R.TYPICAL_FAMILY.horizons.yr5, null);
  // Net = taxes + wages + health, as the model states it (rounding ±1).
  for (const y of [y10, y20]) assert.ok(Math.abs(y.taxes + y.wages + y.health - y.net) <= 1, `net adds up ${y.net}`);
  assert.deepEqual(R.QUINTILE_TAX, fixture.quintile_tax_rate);
  assert.deepEqual(R.QUINTILE_NET, fixture.quintile_net);
  assert.equal(R.WAGE_EXEMPTION.amount, fixture.wage_exemption.amount);
  assert.equal(R.WAGE_EXEMPTION.rateAbove, fixture.wage_exemption.rate_above_pct);
  assert.equal(R.WAGE_EXEMPTION.rateFlat, fixture.wage_exemption.rate_flat_pct);
  // Honest result: middle and upper fifths pay more at Year 10.
  for (const i of [2, 3, 4]) assert.ok(R.QUINTILE_TAX.yr10[i] > R.QUINTILE_TAX.today[i], `fifth ${i} pays more at Yr 10`);
  assert.deepEqual(R.quintileTaxDelta("yr20"), R.QUINTILE_TAX.yr20.map((v, i) => Math.round((v - R.QUINTILE_TAX.today[i]) * 10) / 10));
  assert.deepEqual(R.QUINTILE_SRA, fixture.quintile_sra);
  assert.equal(y10.sraSavings, tf.yr10.sra_savings);
  assert.equal(y20.sraSavings, tf.yr20.sra_savings);
  assert.equal(R.fmtUsd(-3458), "−$3,458");
  assert.equal(R.fmtUsd(64), "+$64");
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
  assert.ok(all.includes("+16% over 10 years"), "the +16% / 10-yr estimate is on the site");
  assert.ok(all.includes("+28% over 20 years"), "the +28% / 20-yr estimate is on the site");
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
  for (const k of ["housing", "smallbiz", "col"]) {
    const m = SCOREBOARD.find((x) => x.key === k);
    for (const h of ["yr5", "yr10", "yr20"]) assert.equal(getCell(m, "rcl", h).value, null, `${k} rcl ${h} pending`);
  }
  const hc = SCOREBOARD.find((m) => m.key === "healthcare");
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => getCell(hc, "rcl", h).value), [18.8, 19.4, 20.3, null]);
  assert.equal(hc.model.path.yr10, 21.1);
  const hcc = SCOREBOARD.find((m) => m.key === "healthcare_cost");
  assert.deepEqual(["yr5", "yr10", "yr15", "yr20"].map((h) => getCell(hcc, "rcl", h).value), [34.8, 42.7, 53.3, 66.7]);
});
