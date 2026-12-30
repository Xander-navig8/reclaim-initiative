// Household Impact rollup (PAAT-35, 4 Dec 2026): the data file equals the
// model fixture, banned stale wage / household strings are gone from the
// site, the party columns are direction grades, and the chapter insertions
// landed where the brief put them.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import * as R from "../src/data/household-rollup.js";
import { SCOREBOARD, SHOWDOWN_METRICS, PARTY_NUMERIC_SHOWN, PARTY_SOURCE_LINE, getCell, bandCell } from "../src/data/projections/scoreboard.js";
import { PARTY_SERIES_FINAL } from "../src/data/projections/party_series_final.js";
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
  // Final Dec 4 2026 run (results_final.json site_cells) supersedes the integrated typical-family nets and ranges.
  const sd = fixture.survival_deduction;
  assert.equal(y10.net, sd.typical_family_net.yr10);
  assert.equal(y20.net, sd.typical_family_net.yr20);
  assert.deepEqual(y10.range, sd.typical_family_range.yr10);
  assert.deepEqual(y20.range, sd.typical_family_range.yr20);
  assert.deepEqual(R.INTEGRATED_PRE_SD, { yr10: ig.typical_family.yr10.net, yr20: ig.typical_family.yr20.net });
  assert.deepEqual([y20.sraBalance, y20.sraBalanceNetOfSS], [ig.typical_family.yr20.sra_balance, ig.typical_family.yr20.sra_balance_net_of_ss]);
  // Year 10 components = the final run's household_parts_yr10 (PAAT-42,
  // household_parts_final.json), and they sum to the net; Year 20 components
  // are not stored by the model, so they stay null.
  const parts = sd.household_parts_yr10;
  assert.deepEqual([y10.taxes, y10.wages, y10.health, y10.oop], [parts.middle.taxes, parts.middle.wages_after_tax, parts.middle.premium, parts.middle.oop]);
  assert.equal(y10.taxes + y10.wages + y10.health + y10.oop, y10.net);
  for (const c of ["cautious", "design"]) {
    const p = y10.partsByCase[c];
    assert.deepEqual([p.taxes, p.wages, p.health, p.oop], [parts[c].taxes, parts[c].wages_after_tax, parts[c].premium, parts[c].oop], `${c} parts`);
    assert.ok(Math.abs(p.taxes + p.wages + p.health + p.oop - p.net) <= 1, `${c} parts sum to the net (rounding)`);
  }
  assert.deepEqual([y10.partsByCase.cautious.net, y10.partsByCase.design.net], y10.range);
  assert.equal(sd.household_parts_yr20, null);
  for (const k of ["taxes", "wages", "health", "oop"]) assert.equal(y20[k], null, `yr20 ${k} not stored by the model`);
  assert.match(y20.componentsPending, /not stored by the model/);
  assert.equal(R.TYPICAL_FAMILY.horizons.yr1, null);
  assert.equal(R.TYPICAL_FAMILY.horizons.yr5, null);
  // Net worth added through the SRA by fifth (net_worth_final.json): gross,
  // Social Security PV given up and net, every case, plus the young family.
  const nwf = fixture.net_worth_final;
  for (const h of ["yr10", "yr20"]) {
    R.NET_WORTH_FINAL.middle[h].forEach((row, i) => {
      const src = nwf.middle[h][i];
      assert.deepEqual([row.gross, row.givenUp, row.net], [src.gross, src.ss_pv_given_up, src.net], `middle ${h} fifth ${i}`);
    });
    assert.deepEqual(R.NET_WORTH_FINAL.cautious[h], nwf.cautious[h].map((r) => r.net));
    assert.deepEqual(R.NET_WORTH_FINAL.design[h], nwf.design[h].map((r) => r.net));
  }
  for (const h of ["yr10", "yr20", "retirement_age65"]) {
    const k = h === "retirement_age65" ? "retirementAge65" : h;
    const src = nwf.middle.young_family_84k[h];
    assert.deepEqual([R.NET_WORTH_FINAL.middle.youngFamily84k[k].gross, R.NET_WORTH_FINAL.middle.youngFamily84k[k].givenUp, R.NET_WORTH_FINAL.middle.youngFamily84k[k].net], [src.gross, src.ss_pv_given_up, src.net]);
    assert.equal(R.NET_WORTH_FINAL.cautious.youngFamily84k[k], nwf.cautious.young_family_84k[h].net);
    assert.equal(R.NET_WORTH_FINAL.design.youngFamily84k[k], nwf.design.young_family_84k[h].net);
  }
  // The middle fifth's Year-20 SRA figures quoted elsewhere (about $78K gross, $9K net) still hold.
  assert.equal(Math.round(R.NET_WORTH_FINAL.middle.yr20[2].gross / 1000) * 1000, y20.sraBalance);
  assert.equal(Math.round(R.NET_WORTH_FINAL.middle.yr20[2].net / 1000) * 1000, y20.sraBalanceNetOfSS);
  // Household model kept as the cautious column.
  const hy10 = R.HOUSEHOLD_MODEL.typicalFamily.yr10;
  assert.deepEqual([hy10.taxes, hy10.wages, hy10.health, hy10.net], [hm.typical_family.yr10.taxes, hm.typical_family.yr10.wages, hm.typical_family.yr10.health, hm.typical_family.yr10.net]);
  assert.deepEqual(R.HOUSEHOLD_MODEL.quintileTax, { yr10: hm.quintile_tax_rate.yr10, yr20: hm.quintile_tax_rate.yr20 });
  assert.deepEqual(R.QUINTILE_TAX.today, hm.quintile_tax_rate.today);
  assert.deepEqual(R.HOUSEHOLD_MODEL.quintileNet, hm.quintile_net);
  // Every fifth: results_final.json QUINTILE_TAX / QUINTILE_NET (middle fifth = the typical family).
  assert.deepEqual({ yr10: R.QUINTILE_TAX.yr10, yr20: R.QUINTILE_TAX.yr20 }, sd.quintile_tax);
  assert.deepEqual(R.QUINTILE_NET, sd.quintile_net);
  assert.deepEqual(R.QUINTILE_NET_RANGE, sd.quintile_net_range);
  for (const h of ["yr10", "yr20"]) assert.equal(R.QUINTILE_NET[h][2], sd.typical_family_net[h]);
  assert.deepEqual(R.MIDDLE_FIFTH_TAX_RANGE, sd.middle_fifth_tax_range);
  assert.deepEqual(R.QUINTILE_TAX_RANGE.yr10[2], sd.middle_fifth_tax_range.yr10);
  assert.equal(R.QUINTILE_TAX.yr10[2], sd.middle_fifth_tax_yr10);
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
  assert.ok(all.includes("+19% over 10 years"), "the PAAT-42 +19% / 10-yr estimate is on the site");
  assert.ok(all.includes("+29% over 20 years"), "the PAAT-42 +29% / 20-yr estimate is on the site");
  assert.ok(!all.includes("+16% over 10 years") && !all.includes("+28% over 20 years") && !all.includes("+30% over 20 years"), "the superseded lever-model and pre-final wage figures are gone");
});

// PAAT-43 (Dec 26 2026): party columns are the auditor party-platform
// model's middle case (party_series_final.js), never the deck's numbers.
const PARTY_KEYS_4 = ["gop", "dem", "lib", "soc"];
const MODELED = { wage: ["yr10"], earn: ["yr10", "yr20"], purchasing: ["yr10", "yr20"], taxrate: ["yr10", "yr20"], poverty: ["yr10", "yr20"], gdp: ["yr10"], healthcare: ["yr10"], unemployment: ["yr10", "yr20"], debt: ["yr1", "yr5", "yr10", "yr15", "yr20"], deficit: ["yr1", "yr5", "yr10", "yr15", "yr20"], col: ["yr10", "yr20"], trust: ["yr10", "yr20"], spending: ["yr1", "yr5", "yr10", "yr15", "yr20"], healthcare_cost: ["yr10", "yr20"], wages_cum: ["yr10", "yr20"], housing_pti: ["yr10", "yr20"] };
const NO_MODEL = ["disc", "savings", "savings_rate", "assistance", "housing", "smallbiz", "freedom", "retirement", "sp500", "inflation"];
const r1 = (v) => Math.round(v * 10) / 10;

test("party columns are the modeled middle case from party_series_final.js: 16 metrics numeric where modeled, 8 unmodeled metrics blank with the reason", () => {
  assert.equal(PARTY_NUMERIC_SHOWN, true);
  assert.equal(Object.keys(PARTY_SERIES_FINAL.metrics).filter((k) => SCOREBOARD.some((m) => m.key === k)).length, 16, "16 modeled metrics map onto the scoreboard");
  assert.deepEqual(Object.keys(PARTY_SERIES_FINAL.no_model).sort(), [...NO_MODEL].sort());
  for (const [key, horizons] of Object.entries(MODELED)) {
    const m = SCOREBOARD.find((x) => x.key === key);
    const psf = PARTY_SERIES_FINAL.metrics[key];
    assert.deepEqual(psf.horizons_modeled, horizons, `${key} horizons_modeled`);
    for (const p of PARTY_KEYS_4) {
      for (const h of ["yr1", "yr5", "yr10", "yr15", "yr20"]) {
        const c = getCell(m, p, h);
        assert.equal(c.withheld, undefined, `${key} ${p} ${h} not withheld`);
        if (horizons.includes(h)) {
          assert.equal(c.value, r1(psf.values[p].middle[h]), `${key} ${p} ${h} = staged middle case`);
          assert.equal(c.interpolated, false);
          const band = bandCell(m, p, h);
          const [lo, hi] = psf.band[p][h];
          assert.deepEqual(band, { low: r1(lo), high: r1(hi) }, `${key} ${p} ${h} band`);
          assert.ok(band.low <= c.value && c.value <= band.high, `${key} ${p} ${h} middle inside the band`);
        } else if (h === "yr15" && horizons.includes("yr10") && horizons.includes("yr20")) {
          assert.equal(c.interpolated, true, `${key} ${p} yr15 interpolated (footnoted)`);
        } else {
          assert.equal(c.value, null, `${key} ${p} ${h} not modeled → null, never interpolated`);
          assert.ok(c.pending && c.pending !== "no value", `${key} ${p} ${h} has a reason: ${c.pending}`);
        }
      }
    }
  }
  // The 8 showdown metrics (and 2 fiscal-only ones) the party model does not cover: every party cell null with the no_model reason.
  for (const key of NO_MODEL) {
    const m = SCOREBOARD.find((x) => x.key === key);
    for (const p of PARTY_KEYS_4) for (const h of ["yr5", "yr10", "yr20"]) {
      const c = getCell(m, p, h);
      assert.equal(c.value, null, `${key} ${p} ${h} is blank`);
      assert.equal(c.pending, PARTY_SERIES_FINAL.no_model[key].replace(/\.$/, ""), `${key} ${p} ${h} carries the no_model reason`);
    }
  }
  assert.equal(SHOWDOWN_METRICS.filter((m) => NO_MODEL.includes(m.key)).length, 8, "8 showdown metrics stay unmodeled for parties");
  // The deck's hand-typed party trajectories are gone from the table source.
  const src = read("src/data/projections/scoreboard.js");
  for (const deck of ["gop: h4(0.8, 1.5, 2.0, 2.0)", "soc: h4(106, 122, 138, 188)", "lib: h4(99, 95, 87, 73)", "lib: f4(8, 22, 38, 55)", "dem: h4(103, 112, 122, 163)"]) {
    assert.ok(!src.includes(deck), `deck party series removed: ${deck}`);
  }
  assert.match(src, /PARTY_NUMERIC_SHOWN = true/);
  assert.match(PARTY_SOURCE_LINE, /auditor party-platform model, Dec 2026, same chains and three cases as the Reclaim integrated model \(impact\/parties\/party_raw\.json\); Reclaim: PAAT-42 final run \(survival-deduction\/results_final\.json\)\. \[estimate\]$/);
  // Spot checks against the brief: Socialist debt passes 200% of GDP; Libertarian balances only as designed.
  const debt = SCOREBOARD.find((m) => m.key === "debt");
  assert.ok(getCell(debt, "soc", "yr10").value > 200 && getCell(debt, "soc", "yr20").value > 300);
  assert.equal(bandCell(SCOREBOARD.find((m) => m.key === "deficit"), "lib", "yr10").low, 0);
  // Verdict changes named in the brief (middle case): debt Yr 10 Reclaim 108.6 beats Libertarian 111.0; price-to-income Yr 10 / Yr 20 ties the Democratic 4.7.
  assert.equal(getCell(debt, "lib", "yr10").value, 111);
  const pti = SCOREBOARD.find((m) => m.key === "housing_pti");
  for (const h of ["yr10", "yr20"]) assert.equal(getCell(pti, "dem", h).value, getCell(pti, "rcl", h).value);
  // Direction grades are the fallback only: still never invented.
  for (const [k, row] of Object.entries(GRADES)) for (const [p, g] of Object.entries(row)) {
    assert.ok([null, "better", "same", "worse", "none"].includes(g), `${k}.${p} = ${g}`);
  }
  assert.ok(GRADE_LABEL.pending);
  assert.equal(gradeCoverage(SHOWDOWN_METRICS.map((m) => m.key)).total, SHOWDOWN_METRICS.length * 4);
  assert.equal(gradeFor("gdp", "gop"), null);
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
  // PAAT-42 final run (reclaim_final_full.json): col 96.94 / 92.65, premium 40.81 / 63.69 (Yr 15 interpolated).
  const col = SCOREBOARD.find((m) => m.key === "col");
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => getCell(col, "rcl", h).value), [null, null, 96.9, 92.6]);
  assert.deepEqual(["yr5", "yr10", "yr20"].map((h) => getCell(col, "cbo", h).value), [100, 100, 100]);
  const hcc = SCOREBOARD.find((m) => m.key === "healthcare_cost");
  assert.deepEqual(["yr5", "yr10", "yr15", "yr20"].map((h) => getCell(hcc, "rcl", h).value), [34.8, 40.8, 52.3, 63.7]);
  assert.equal(getCell(hcc, "rcl", "yr15").interpolated, true);
});
