// Visual Analysis projections (projections-fixes-v3): one source of truth,
// tie-aware win counts, computed fiscal bars and household arithmetic,
// banned stale strings, visible [TO FILL] markers, v3 chapter references.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as A from "../src/data/analysis.js";
import {
  SCOREBOARD,
  SHOWDOWN_METRICS,
  PLATFORM_KEYS,
  SHOWDOWN_HORIZONS,
  ATLAS_HORIZONS,
  FISCAL_HORIZONS,
  getCell,
  allPendingCells,
  healthcareCostSQ,
} from "../src/data/projections/scoreboard.js";
import { tallyWins, findWinners, outcomeTally, cellOutcome } from "../src/data/projections/winners.js";
import { PARTY_NUMERIC_SHOWN, PARTY_WITHHELD_REASON, PARTY_NOT_BEFORE_YR10, modelCentral, bandCell } from "../src/data/projections/scoreboard.js";
import { CBO_GDP_T } from "../src/data/projections/sources.js";
import { HOUSEHOLD_BASE } from "../src/data/projections/households.js";
import { IMPACT_STATS } from "../src/data/impact.js";
import { SECTION_COPY } from "../src/data/economy.js";
import { CHAPTERS } from "../src/data/chapter-content.js";
import { read, chapterRefs, titleTokens, TITLE_ALIASES } from "./helpers.mjs";

const byCh = Object.fromEntries(CHAPTERS.map((c) => [c.ch, c]));
const PIDX = Object.fromEntries(PLATFORM_KEYS.map((p, i) => [p, i]));
const isNum = (v) => typeof v === "number" && Number.isFinite(v);

// ---------------------------------------------------------------------------
// 1. One source of truth: SHOWDOWN, TREND_ATLAS and FISCAL_METRICS agree with
//    the scoreboard table cell for cell (audit P07, P08, P26).
// ---------------------------------------------------------------------------
test("1. every view reads the same value per metric × platform × horizon as the scoreboard table", () => {
  const bad = [];
  for (const h of SHOWDOWN_HORIZONS) {
    for (const row of A.SHOWDOWN[h].metrics) {
      const m = SCOREBOARD.find((x) => x.key === row.key);
      PLATFORM_KEYS.forEach((p, i) => {
        if (row.values[i] !== getCell(m, p, h).value) bad.push(`SHOWDOWN ${row.key} ${p} ${h}`);
      });
    }
  }
  for (const g of A.TREND_ATLAS) {
    for (const met of g.metrics) {
      const m = SCOREBOARD.find((x) => x.key === met.key);
      PLATFORM_KEYS.forEach((p, i) => {
        ATLAS_HORIZONS.forEach((h, hi) => {
          if (met.byPlatform[i][hi] !== getCell(m, p, h).value) bad.push(`ATLAS ${met.key} ${p} ${h}`);
        });
      });
    }
  }
  const FISCAL_KEY = { debt: "debt", healthcare: "healthcare_cost", wages: "wages_cum", inflation: "inflation", housing: "housing_pti", col: "col", trust: "trust", taxation: "taxrate" };
  for (const [fk, sk] of Object.entries(FISCAL_KEY)) {
    const m = SCOREBOARD.find((x) => x.key === sk);
    A.FISCAL_METRICS[fk].series.forEach((d, hi) => {
      const h = FISCAL_HORIZONS[hi];
      for (const p of PLATFORM_KEYS) if (d[p] !== getCell(m, p, h).value) bad.push(`FISCAL ${fk} ${p} ${h}: ${d[p]} vs ${getCell(m, p, h).value}`);
    });
  }
  // employment = 100 − unemployment
  const u = SCOREBOARD.find((x) => x.key === "unemployment");
  A.FISCAL_METRICS.employment.series.forEach((d, hi) => {
    const h = FISCAL_HORIZONS[hi];
    for (const p of PLATFORM_KEYS) {
      const uv = getCell(u, p, h).value;
      const want = uv == null ? null : Math.round((100 - uv) * 10) / 10;
      // Yr 15 is interpolated on each side; allow one rounding step there.
      const ok = want == null ? d[p] === null : h === "yr15" ? Math.abs(d[p] - want) <= 0.11 : d[p] === want;
      if (!ok) bad.push(`FISCAL employment ${p} ${h}`);
    }
  });
  assert.deepEqual(bad, [], bad.join("\n"));
  // The "· CBO x" notes quote the table's own Yr-20 baseline value.
  for (const g of A.SHOWDOWN_HEADLINES) {
    for (const it of g.items) {
      const m = SCOREBOARD.find((x) => x.key === it.key);
      const c = getCell(m, "cbo", "yr20");
      const want = c.value == null ? "[TO FILL" : A.formatMetric(it.key, c.value);
      assert.ok(it.note.includes(want), `${it.key} note "${it.note}" should quote ${want}`);
    }
  }
  for (const g of A.TREND_ATLAS) {
    g.metrics.forEach((met, i) => {
      // Overridden headlines (brief texts): deficit (path to surplus), trust (gov-trust#30), wage (wages#6), housing (housing#11).
      if ((g.id === "fiscal" && (met.key === "deficit" || met.key === "trust")) || (g.id === "wages" && met.key === "wage") || (g.id === "growth" && met.key === "housing")) return;
      const c = getCell(SCOREBOARD.find((x) => x.key === met.key), "cbo", "yr20");
      const want = c.value == null ? "[TO FILL" : A.formatMetric(met.key, c.value);
      assert.ok(g.yr20Headlines[i].includes(want), `${g.id}/${met.key}: "${g.yr20Headlines[i]}" should quote ${want}`);
    });
  }
});

// ---------------------------------------------------------------------------
// 2. Today is one value for every platform (audit P35, P36).
// ---------------------------------------------------------------------------
test("2. every Today value is identical across platforms", () => {
  for (const g of A.TREND_ATLAS) {
    for (const met of g.metrics) {
      const todays = met.byPlatform.map((s) => s[0]);
      assert.equal(new Set(todays).size, 1, `${met.key} Today: ${todays}`);
    }
  }
  for (const [k, fm] of Object.entries(A.FISCAL_METRICS)) {
    const t = fm.series[0];
    assert.equal(t.year, "Today");
    assert.equal(new Set(PLATFORM_KEYS.map((p) => t[p])).size, 1, `${k} Today`);
  }
  assert.equal(SCOREBOARD.find((m) => m.key === "trust").today, 17);
  assert.equal(SCOREBOARD.find((m) => m.key === "unemployment").today, 4.6);
  assert.equal(A.FISCAL_METRICS.employment.series[0].cbo, 95.4);
});

// ---------------------------------------------------------------------------
// 3. Win-count strings equal an independent tie-aware recount.
// ---------------------------------------------------------------------------
test("3. hero / headline / showdown intro / methodology / impact counts equal the tie-aware computation", () => {
  // Independent recount from the rendered SHOWDOWN rows.
  const outright = Object.fromEntries(PLATFORM_KEYS.map((p) => [p, 0]));
  let contests = 0;
  let shared = 0;
  const perYear = {};
  for (const h of SHOWDOWN_HORIZONS) {
    perYear[h] = { rcl: 0, shared: 0 };
    for (const row of A.SHOWDOWN[h].metrics) {
      const nums = row.values.map((v, i) => [v, i]).filter(([v]) => isNum(v));
      if (nums.length < 2) continue;
      contests++;
      const best = row.invert ? Math.min(...nums.map(([v]) => v)) : Math.max(...nums.map(([v]) => v));
      const w = nums.filter(([v]) => v === best).map(([, i]) => i);
      if (w.length === 1) {
        outright[PLATFORM_KEYS[w[0]]]++;
        if (PLATFORM_KEYS[w[0]] === "rcl") perYear[h].rcl++;
      } else {
        shared++;
        perYear[h].shared++;
      }
    }
  }
  const t = tallyWins();
  assert.equal(t.contests, contests);
  assert.equal(t.sharedContests, shared);
  assert.deepEqual(t.outright, outright);
  // Household rollup §5: S&P 500 off the showdown → 21 metrics × 4 horizons
  // = 84 cells, graded Reclaim vs the baseline (and, since PAAT-43, Reclaim
  // vs each party over the same cells).
  assert.equal(SHOWDOWN_METRICS.length, 21);
  assert.ok(!SHOWDOWN_METRICS.some((m) => m.key === "sp500"), "sp500 is off the showdown");
  const o = outcomeTally();
  assert.equal(o.cells, 84, "21 metrics × 4 horizons");
  assert.equal(o.total.win + o.total.tie + o.total.worse + o.total.no_baseline + o.total.untested, 84);
  // Per-opponent outcomes equal an independent recount of the rendered rows.
  for (const opp of ["cbo", "gop", "dem", "lib", "soc"]) {
    const oi = PIDX[opp];
    const want = { win: 0, tie: 0, worse: 0, no_baseline: 0, untested: 0 };
    for (const h of SHOWDOWN_HORIZONS) {
      for (const row of A.SHOWDOWN[h].metrics) {
        const r = row.values[PIDX.rcl];
        const c = row.values[oi];
        if (!isNum(r)) want.untested++;
        else if (!isNum(c)) want.no_baseline++;
        else if (r === c) want.tie++;
        else want[(row.invert ? r < c : r > c) ? "win" : "worse"]++;
      }
    }
    const got = opp === "cbo" ? o : outcomeTally(SHOWDOWN_METRICS, SHOWDOWN_HORIZONS, opp);
    assert.deepEqual(got.total, want, `outcomes vs ${opp}`);
    assert.equal(got.opponent, opp);
  }
  // A six-column contest exists wherever at least two platforms have a number:
  // an outright Reclaim win is a cell it beats the baseline in, or one where the
  // baseline has no number and it beats every party.
  assert.ok(outright.rcl <= o.total.win + o.total.no_baseline, "Reclaim cannot win outright a cell it is worse than the baseline in");
  if (!PARTY_NUMERIC_SHOWN) for (const p of ["gop", "dem", "lib", "soc"]) assert.equal(outright[p], 0, `${p} withheld`);
  if (PARTY_NUMERIC_SHOWN) {
    assert.ok(outright.rcl > outright.cbo + outright.gop + outright.dem + outright.lib + outright.soc, "Reclaim wins more contests outright than the other five combined");
    assert.ok(Object.values(A.WIN_COUNTS.opponents).every((x) => x.cells === 84));
    assert.ok(A.WIN_COUNTS.partySentence.startsWith("Against the party platforms"));
  }
  // Honest cells: the middle-fifth all-in tax rate is WORSE at Year 10 (15.2 vs 14.5) and better at Year 20 (11.8).
  assert.equal(cellOutcome(SCOREBOARD.find((m) => m.key === "taxrate"), "yr10"), "worse");
  assert.equal(cellOutcome(SCOREBOARD.find((m) => m.key === "taxrate"), "yr20"), "win");
  // Debt and spending are worse than the deck claimed but still better than CBO; the deficit path is honest about not reaching balance.
  assert.equal(cellOutcome(SCOREBOARD.find((m) => m.key === "debt"), "yr20"), "win");
  assert.equal(cellOutcome(SCOREBOARD.find((m) => m.key === "healthcare"), "yr20"), "untested");
  assert.equal(cellOutcome(SCOREBOARD.find((m) => m.key === "smallbiz"), "yr20"), "untested");
  assert.equal(cellOutcome(SCOREBOARD.find((m) => m.key === "housing"), "yr20"), "untested");
  const W = A.WIN_COUNTS;
  assert.match(W.hero, new RegExp(`^Reclaim wins ${outright.rcl} of ${contests} scored contests outright against the CBO baseline and the four party platforms`));
  assert.ok(W.hero.includes(`${shared} contests shared`), W.hero);
  assert.ok(W.hero.includes(`${o.total.untested + o.total.no_baseline} of 84 cells are untested or have no baseline position`), W.hero);
  assert.equal(A.ANALYSIS_HEADLINE_STATS[0].v, `${outright.rcl} of ${contests}`);
  assert.ok(W.headline.s.includes(`Reclaim is better than the baseline in ${o.total.win}, tied in ${o.total.tie}, worse in ${o.total.worse}`), W.headline.s);
  assert.ok(W.showdownIntro.includes(`Year 1: Reclaim ${perYear.yr1.rcl}`));
  assert.ok(W.showdownIntro.includes(`Year 20: Reclaim ${perYear.yr20.rcl}`));
  assert.ok(W.methodology.includes(`${outright.rcl} of ${contests}`));
  // impact.js reads the same computation
  const impactWins = IMPACT_STATS[0];
  for (const h of SHOWDOWN_HORIZONS) assert.equal(impactWins.byHorizon[h].v, `${perYear[h].rcl} of ${t.byHorizon[h].contests}`);
  assert.ok(impactWins.byHorizon.yr20.s.includes(`Cumulative ${outright.rcl} of ${contests}`));
  // Ties: every all-equal row is shared, credited to no one.
  assert.deepEqual(findWinners([0, 0, 0, 0, 0, 0], false).winners, [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(findWinners([1, null, 3, null, null, 3], false).winners, [2, 5]);
  assert.deepEqual(findWinners([null, null, null, null, null, 3], false).winners, []);
  // The pages use the generated strings, not typed counts.
  for (const f of ["src/pages/Analysis.jsx", "src/data/impact.js"]) {
    assert.doesNotMatch(read(f), /\b\d+ of (84|88|76)\b/, `${f} must not hard-code a win count`);
  }
});

// ---------------------------------------------------------------------------
// 4. SurplusBars = deficit % × CBO nominal GDP.
// ---------------------------------------------------------------------------
test("4. SurplusBars values equal Reclaim deficit % × CBO GDP (negative = deficit); pending cells carry no number", () => {
  const def = SCOREBOARD.find((m) => m.key === "deficit");
  const bars = A.surplusBars();
  assert.deepEqual(bars.map((b) => b.horizon), FISCAL_HORIZONS);
  for (const b of bars) {
    const pct = getCell(def, "rcl", b.horizon).value;
    if (pct == null) {
      assert.equal(b.value, null);
      assert.match(b.pending, /^\[TO FILL/);
    } else {
      assert.equal(b.value, -Math.round((pct / 100) * CBO_GDP_T[b.horizon] * 1000) || 0);
    }
  }
  // Today = CBO FY2026: 5.8% × $31.9T = $1,850B; caption says $1.85T [CBO].
  assert.equal(bars[0].value, -1850);
  assert.equal(A.SURPLUS_CAPTION, "FY2026 deficit $1.85T [CBO] → about 4.3% of GDP at Year 20 (range 1.2–7.1%), final Dec 4 2026 run, middle case, with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design [estimate]");
  // Integrated fiscal model, middle case (E21): 1.3 / 2.5 / 2.8 / 3.1 % → dollars (no −0).
  const want = ["yr5", "yr10", "yr15", "yr20"].map((h) => -Math.round((getCell(def, "rcl", h).value / 100) * CBO_GDP_T[h] * 1000) || 0).map((x) => x + 0);
  assert.deepEqual(bars.slice(1).map((b) => b.value), want);
  assert.ok(bars.slice(1).every((b) => !Object.is(b.value, -0)), "no −0 bar");
  assert.ok(bars.slice(1).every((b) => /^integrated audit, middle case/.test(b.tag)));
  // No typed dollar deficit remains in the page component.
  assert.doesNotMatch(read("src/pages/Analysis.jsx"), /value: -?\d{3,4},\s*neg:/);
});

// ---------------------------------------------------------------------------
// 5. Household arithmetic.
// ---------------------------------------------------------------------------
test("5. household advantage = discretionary gap; Yr-20 tax label = sum of bars; multiple = RCL ÷ SQ net worth", () => {
  for (const h of A.HOUSEHOLDS) {
    const base = HOUSEHOLD_BASE.find((b) => b.id === h.id);
    h.advantage.forEach((v, i) => {
      assert.equal(v, Math.round((base.discretionary.rcl[i] - base.discretionary.sq[i]) * 10) / 10, `${h.id} advantage[${i}]`);
    });
    const bars = h.yr20Tax.breakdown.filter((r) => isNum(r.value));
    const sum = Math.round(bars.reduce((s, r) => s + r.value, 0) * 10) / 10;
    assert.equal(h.yr20Tax.sum, sum);
    const paid = bars.filter((r) => r.value > 0).reduce((s, r) => s + r.value, 0);
    const saved = -bars.filter((r) => r.value < 0).reduce((s, r) => s + r.value, 0);
    assert.equal(h.yr20Tax.net, `${sum < 0 ? "−" : "+"}$${Math.round(Math.abs(sum))}K (Paid $${Math.round(paid)}K · Saved $${Math.round(saved)}K)`);
    assert.ok(h.yr20Tax.breakdown.some((r) => r.label === "Legacy-and-Floor Charge (Ch 32)" && r.value === null && /household amount pending scored model; two-part charge, about 3\.5% of GDP from Year 5 falling to about 2%, split worker\/employer \(decision 6\)/.test(r.pending)), `${h.id} charge row`);
    const r20 = base.netWorthSeries.rcl[4];
    const s20 = base.netWorthSeries.sq[4];
    if (r20 == null || s20 == null) {
      assert.equal(h.multiple, "[TO FILL — recompute]", `${h.id} multiple pending`);
      assert.equal(h.netWorthYr20.rcl, "[TO FILL — recompute]");
    } else {
      assert.equal(h.multiple, `${(Math.round((r20 / s20) * 10) / 10).toFixed(1)}×`);
    }
    assert.ok(h.summary.includes(`Advantage +$${Math.round(h.advantage[4])}K/yr`), h.summary);
    assert.ok(!("net" in base), "no hand-typed net label in the base table");
  }
  // Known bad cells are pending, not typed (audit P45–P47).
  const h500 = A.HOUSEHOLDS.find((h) => h.id === "h500");
  assert.equal(h500.advantage[4], 246);
  assert.equal(h500.multiple, "[TO FILL — recompute]");
  for (const id of ["h85", "h150", "h500"]) {
    const b = HOUSEHOLD_BASE.find((x) => x.id === id);
    assert.equal(b.netWorthSeries.rcl[3], null);
    assert.equal(b.netWorthSeries.rcl[4], null);
    assert.equal(b.netWorthSeries.sq[4], null);
  }
  // Income badges = discretionary gap from the same tables.
  for (const [h, i] of Object.entries({ yr1: 1, yr5: 2, yr10: 3, yr20: 4 })) {
    A.INCOME_BY_HORIZON[h].forEach((row, bi) => {
      const b = HOUSEHOLD_BASE[bi];
      const gap = Math.round((b.discretionary.rcl[i] - b.discretionary.sq[i]) * 10) / 10;
      assert.equal(row.gapK, gap);
      assert.equal(row.multiple, `${gap < 0 ? "-" : "+"}$${Math.abs(gap)}K/yr`);
      assert.equal(row.rcl, b.earnings.rcl[i]);
      assert.equal(row.sq, b.earnings.sq[i]);
    });
  }
  // Headline stat 2 is the Dec 2026 household rollup, not the deck's gap.
  assert.equal(A.ANALYSIS_HEADLINE_STATS[1].v, "+$8,200/yr");
  assert.ok(A.ANALYSIS_HEADLINE_STATS[1].s.includes("+$4,220 a year at Year 10 (range +$1,836 to +$7,394)"));
  assert.ok(A.ANALYSIS_HEADLINE_STATS[1].s.includes("+$8,208 a year at Year 20 (range +$6,054 to +$12,571)"));
  // Year 10 components from household_parts_final.json; Year 20 components not stored.
  assert.ok(A.ANALYSIS_HEADLINE_STATS[1].s.includes("Year 10: taxes −$673, after-tax wages +$3,993, premium +$718, out-of-pocket +$182; Year 20 components are not stored by the model"), A.ANALYSIS_HEADLINE_STATS[1].s);
  // Cost-of-living headline = the PAAT-42 final run (96.94 / 92.65, shown to one decimal).
  assert.equal(A.ANALYSIS_HEADLINE_STATS[2].v, "92.6");
  assert.ok(A.ANALYSIS_HEADLINE_STATS[2].l.includes("(range 88.9–94.3)"), A.ANALYSIS_HEADLINE_STATS[2].l);
  assert.ok(A.ANALYSIS_HEADLINE_STATS[2].s.startsWith("PAAT-42 final run, middle case: 96.9 at Year 10 (range 94.4–99.1) and 92.6 at Year 20 (88.9–94.3)."), A.ANALYSIS_HEADLINE_STATS[2].s);
  assert.equal(A.formatMetric("col", 100), "100");
  // The Yr-20 range cards quote the final band, never a typed one.
  const wagesCard = A.SHOWDOWN_HEADLINES[0].items.find((i) => i.key === "wages_cum");
  assert.equal(wagesCard.stat, "+24.5–40.9%");
});

// ---------------------------------------------------------------------------
// 6. Banned stale strings on /analysis, /fiscal, /impact.
// ---------------------------------------------------------------------------
const BANNED = [
  /15–17%/, /2\.6×/, /\$1\.4T deficit/, /tariff-funded/, /Tariff-recycled/, /\$196B/, /CBO 155%/, /CBO 3\.2%/,
  /unfunded_liabilities = \$0/, /\(KFF 2024\)/, /chile/i, /interest cap/, /APR cap/, /interest-to-principal/,
];
test("6. no banned string on /analysis, /fiscal or /impact (owned files + derived data); impact.js leftovers are listed", () => {
  const owned = [
    "src/pages/Analysis.jsx",
    "src/pages/Fiscal.jsx",
    "src/data/analysis.js",
    "src/data/projections/sources.js",
    "src/data/projections/households.js",
    "src/data/projections/scoreboard.js",
    "src/data/projections/winners.js",
    "src/data/projections/fiscal.js",
  ];
  const hits = [];
  const scan = (name, text) => {
    for (const re of BANNED) {
      const m = text.match(re);
      if (m) hits.push(`${name}: ${re} …${text.slice(Math.max(0, m.index - 50), m.index + 50).replace(/\s+/g, " ")}…`);
    }
  };
  for (const f of owned) scan(f, read(f));
  scan("analysis.js exports", JSON.stringify(A));
  scan("impact.js IMPACT_STATS[0]", JSON.stringify(IMPACT_STATS[0]));
  scan("economy.js SECTION_COPY.gdp", JSON.stringify(SECTION_COPY.gdp));
  assert.deepEqual(hits, [], hits.join("\n"));
  // Out of scope for this PR (impact.js: only the win-count string may change).
  // These pre-existing /impact strings are reported, not fixed; fail if new ones appear.
  const leftovers = [];
  scan("src/data/impact.js", read("src/data/impact.js").replace(/^\/\/.*$/gm, ""));
  // content-fixes-v3 (P42) replaced the $196B SWF figure; fiscal#25 (Dec 2026) replaced CBO 155%.
  const EXPECTED_LEFTOVERS = [];
  for (const h of hits) leftovers.push(h.split(" …")[0]);
  assert.deepEqual(leftovers, EXPECTED_LEFTOVERS, `impact.js banned-string leftovers changed:\n${hits.join("\n")}`);
  // Old deck claims that quoted the pre-v3 fiscal path are gone from the owned files.
  const all = owned.map(read).join("\n") + JSON.stringify(A);
  for (const re of [/55–78%/, /Surplus territory by/, /two-term presidency/, /\$700B by Year 20/, /\$2\.8T/, /10% blended returns/, /\$28–57K/, /\$40T/, /8–12%/, /66% \(vs CBO/, /5\.5x median household income/, /\+120%/, /4–5%\/yr/, /\[wage model pending\]/, /every household bracket ahead/, /52% by Year 20/, /45–60%/]) {
    assert.doesNotMatch(all, re, `stale claim ${re}`);
  }
});

// ---------------------------------------------------------------------------
// 7. Every [TO FILL] marker from the brief is present (and listed in the PR).
// ---------------------------------------------------------------------------
test("7. every [TO FILL] marker added by the brief is present in the data / pages", () => {
  const all = JSON.stringify(A) + read("src/pages/Analysis.jsx") + read("src/pages/Fiscal.jsx") + JSON.stringify(SECTION_COPY.gdp);
  const expected = [
    "[TO FILL — CBO long-term CPI-U]",
    "[TO FILL — beyond CMS 2034 horizon (20.6% in 2034)]",
    "[TO FILL — CMS path ends 2033; 7.0% (4.6–9.4%) below the extended path]",
    // PAAT-43: party cells the party model leaves empty carry its reason; the withheld marker is gone.
    `[TO FILL — ${PARTY_NOT_BEFORE_YR10}]`,
    "[TO FILL — No model of discretionary-income share for Reclaim or any party]",
    "[TO FILL — Not a measurable outcome; no defined index]",
    "[TO FILL — Undefined index; use housing_pti and pi_share]",
    "[TO FILL — CBO publishes no small-business projection]",
    "[TO FILL — model pending]",
    "[TO FILL — all-in rate not modeled before Year 10]",
    "[TO FILL — not modeled before Year 10]",
    "[TO FILL — undefined index; see Housing price-to-income and payment share]",
    "[TO FILL — recompute]",
    "[TO FILL — household amount pending scored model]",
    "[TO FILL — scored estimate]",
  ];
  for (const m of expected) assert.ok(all.includes(m), `missing marker ${m}`);
  if (PARTY_NUMERIC_SHOWN) assert.ok(!all.includes(`[TO FILL — ${PARTY_WITHHELD_REASON}]`), "no withheld-party marker once the numeric party columns are on");
  // Every null cell in the table has a reason.
  for (const m of SCOREBOARD) {
    for (const p of PLATFORM_KEYS) {
      for (const h of ["yr5", "yr10", "yr15", "yr20"]) {
        const c = getCell(m, p, h);
        if (c.value == null) assert.notEqual(c.pending, "no value", `${m.key} ${p} ${h} is null without a pending reason`);
      }
    }
  }
  assert.ok(allPendingCells().length >= 10);
  // Markers kept visible: the page has no draft switch.
  assert.doesNotMatch(read("src/pages/Analysis.jsx"), /DRAFT_MODE|showDrafts|import\.meta\.env\.\w*DRAFT/);
  // Xander's four decisions removed their choice marks.
  assert.doesNotMatch(all, /\[TO FILL — Xander/);
});

// ---------------------------------------------------------------------------
// Baseline replacements (section 3) and Reclaim changes (section 4) locked in.
// ---------------------------------------------------------------------------
test("baseline (CBO / primary) values match the Feb 2026 files and named sources", () => {
  const v = (k, p, h) => getCell(SCOREBOARD.find((m) => m.key === k), p, h).value;
  assert.deepEqual(["today", "yr1", "yr5", "yr10", "yr15", "yr20"].map((h) => v("debt", "cbo", h)), [100.6, 102.1, 109.6, 120.2, 131.7, 144.5]);
  assert.deepEqual(["today", "yr1", "yr5", "yr10", "yr15", "yr20"].map((h) => v("deficit", "cbo", h)), [5.8, 5.7, 5.9, 6.7, 7.0, 7.7]);
  assert.deepEqual(["today", "yr1", "yr5", "yr10", "yr15", "yr20"].map((h) => v("spending", "cbo", h)), [23.4, 23.3, 23.6, 24.4, 25.1, 26.0]);
  assert.deepEqual(["today", "yr1", "yr5", "yr10", "yr20"].map((h) => v("gdp", "cbo", h)), [2.4, 1.9, 1.8, 1.8, 1.6]);
  assert.deepEqual(["today", "yr1", "yr5", "yr10", "yr20"].map((h) => v("unemployment", "cbo", h)), [4.6, 4.5, 4.3, 4.2, 4.0]);
  assert.deepEqual(["today", "yr1", "yr5", "yr10", "yr15", "yr20"].map((h) => v("inflation", "cbo", h)), [3.7, 2.5, 2.3, 2.3, null, null]);
  assert.deepEqual(["today", "yr1", "yr5", "yr10", "yr20"].map((h) => v("healthcare", "cbo", h)), [18.7, 18.8, 19.8, null, null]);
  assert.equal(v("poverty", "cbo", "today"), 10.2);
  assert.equal(v("trust", "cbo", "today"), 17);
  assert.equal(v("savings_rate", "cbo", "today"), 4);
  assert.deepEqual(["yr1", "yr5", "yr10", "yr15", "yr20"].map((h) => v("wages_cum", "cbo", h)), [0.8, 3.7, 7.2, 10.9, 14.6]);
  assert.equal(v("housing_pti", "cbo", "today"), 4.7);
  assert.equal(v("healthcare_cost", "cbo", "today"), 28.3);
  assert.equal(v("healthcare_cost", "rcl", "yr20"), 63.7);
  assert.equal(healthcareCostSQ(20), 69.2);
  assert.equal(v("healthcare_cost", "cbo", "yr20"), 69.2);
  assert.equal(Math.round(28.303 * Math.pow(1.0457, 20) * 10) / 10, 69.2);
  // Section 4: Reclaim spending path and the fiscal illustration.
  // PAAT-42 final run (reclaim_final_full.json fiscal_path outlays), middle case: 23.23 / 22.21 / 21.68 / 21.25 / 21.17.
  assert.deepEqual(["yr1", "yr5", "yr10", "yr15", "yr20"].map((h) => v("spending", "rcl", h)), [23.2, 22.2, 21.7, 21.3, 21.2]);
  assert.deepEqual(["yr10", "yr20"].map((h) => bandCell(SCOREBOARD.find((m) => m.key === "spending"), "rcl", h)), [{ low: 20.8, high: 22.5 }, { low: 19.3, high: 23.1 }]);
  // final Dec 4 2026 run (Dec 4 2026) supersedes the integrated Yr 10 / Yr 20 cells; Yr 15 interpolated.
  assert.deepEqual(["yr1", "yr5", "yr10", "yr15", "yr20"].map((h) => v("deficit", "rcl", h)), [5.4, 1.8, 3.2, 3.7, 4.3]);
  assert.deepEqual(["yr1", "yr5", "yr10", "yr15", "yr20"].map((h) => v("debt", "rcl", h)), [101.7, 109.1, 108.6, 111.5, 116.9]);
  assert.deepEqual(A.FISCAL_METRICS.debt.alt, []);
  assert.deepEqual(A.FISCAL_METRICS.debt.band, [null, { low: 105.8, high: 112.0 }, { low: 98.2, high: 117.7 }, { low: 92.0, high: 128.5 }, { low: 86.6, high: 143.9 }]);
  // Cumulative real wages: PAAT-42 final run 19.03 / 29.17 (13.71–26.78, 24.53–40.91); Yr 15 interpolated.
  assert.deepEqual(["yr5", "yr10", "yr15", "yr20"].map((h) => v("wages_cum", "rcl", h)), [10, 19, 24.1, 29.2]);
  assert.deepEqual(["yr10", "yr20"].map((h) => bandCell(SCOREBOARD.find((m) => m.key === "wages_cum"), "rcl", h)), [{ low: 13.7, high: 26.8 }, { low: 24.5, high: 40.9 }]);
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => v("purchasing", "rcl", h)), [0, 10, 19, 29.2]);
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => v("wage", "rcl", h)), [0.6, 1.2, 1.8, 2.6]);
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => v("wage", "cbo", h)), [0.8, 0.7, 0.7, 0.7]);
  assert.deepEqual(["today", "yr1", "yr5", "yr10", "yr15", "yr20"].map((h) => v("trust", "cbo", h)), [17, 17, 18, 18, 18, 18]);
  assert.deepEqual(["today", "yr1", "yr5", "yr10", "yr15", "yr20"].map((h) => v("trust", "rcl", h)), [17, 18, 24, 31, 30, 29]);
  assert.deepEqual(["yr5", "yr10", "yr15", "yr20"].map((h) => v("inflation", "rcl", h)), [1.3, 1.3, 1.3, 1.3]);
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => v("gdp", "rcl", h)), [1.9, 2.0, 2.0, 2.2]);
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => v("unemployment", "rcl", h)), [4.5, 4.2, 3.8, 3.6]);
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => v("poverty", "rcl", h)), [10.1, 9.6, 9.1, 8.9]);
  const hc = SCOREBOARD.find((m) => m.key === "healthcare");
  assert.deepEqual(bandCell(hc, "rcl", "yr10"), { low: 19.2, high: 20.1 });
  assert.equal(modelCentral(hc, "yr10"), null, "healthcare no longer derives from a lever-model block");
  // Party columns: the party model gives GDP growth at Yr 10 only (Yr 20 stays null, never interpolated).
  if (!PARTY_NUMERIC_SHOWN) for (const p of ["gop", "dem", "lib", "soc"]) assert.equal(v("gdp", p, "yr20"), null);
  if (PARTY_NUMERIC_SHOWN) for (const p of ["gop", "dem", "lib", "soc"]) { assert.equal(v("gdp", p, "yr20"), null); assert.ok(isNum(v("gdp", p, "yr10"))); }
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => v("healthcare", "rcl", h)), [18.9, 19.3, 19.7, null]);
  // Family premium: PAAT-42 final run $40.8K at Yr 10 (39.6–42.0) and $63.7K at Yr 20; Yr 5 lever model, Yr 15 interpolated.
  assert.deepEqual(["yr5", "yr10", "yr15", "yr20"].map((h) => v("healthcare_cost", "rcl", h)), [34.8, 40.8, 52.3, 63.7]);
  assert.deepEqual(bandCell(SCOREBOARD.find((m) => m.key === "healthcare_cost"), "rcl", "yr10"), { low: 39.6, high: 42.0 });
  // Effective tax rate = middle fifth, all federal taxes (household rollup); cost burden = PAAT-42 final run 96.94 / 92.65.
  assert.equal(v("taxrate", "cbo", "today"), 14.5);
  assert.deepEqual(["yr1", "yr5", "yr10", "yr20"].map((h) => v("taxrate", "rcl", h)), [null, null, 15.2, 11.8]);
  assert.deepEqual(["yr5", "yr10", "yr20"].map((h) => v("col", "rcl", h)), [null, 96.9, 92.6]);
  assert.deepEqual(["yr10", "yr20"].map((h) => bandCell(SCOREBOARD.find((m) => m.key === "col"), "rcl", h)), [{ low: 94.4, high: 99.1 }, { low: 88.9, high: 94.3 }]);
  assert.deepEqual(["yr5", "yr10", "yr20"].map((h) => v("col", "cbo", h)), [100, 100, 100]);
  // E27: the $85K table's effective-rate row is the all-in middle-fifth rate.
  assert.deepEqual(HOUSEHOLD_BASE.find((b) => b.id === "h85").effRate.rcl, [14.5, null, null, 15.2, 11.8]);
  // Bucket arithmetic (Ch 15, v3 Task 8) and the DRAFT strings that quote it.
  assert.deepEqual(A.BUCKETS.bucket1, [324, 523]);
  // Decision 8 (Dec 2026): foreign-aid savings ($50–75B) fund veteran care and leave Bucket 2.
  assert.deepEqual(A.BUCKETS.bucket2, [430, 855]);
  assert.deepEqual(A.BUCKETS.combined, [1004, 2078]);
  assert.equal(A.CAPACITY_RANGE_T, "$1.00–2.08T");
  assert.ok(A.PATH_TO_SURPLUS_TITLE.includes("capacity goal at maturity $1.00–2.08T a year; evidence-based estimate about $0.6T a year (range $0.1–1.3T) [estimate], against a $1.85T FY2026 deficit that CBO projects at $3.1T by 2036"));
  assert.ok(A.PATH_TO_SURPLUS_TITLE.includes("deficit about 3.2% of GDP in Year 10 (1.3–4.8%) and 4.3% in Year 20 (1.2–7.1%)"));
  assert.ok(A.PATH_TO_SURPLUS_INTRO.includes("its midpoint ($1.54T) is below the $1.85T FY2026 deficit"));
  assert.ok(A.PATH_TO_SURPLUS_TITLE.endsWith("[DRAFT FOR XANDER'S REVIEW]"));
  // Target boxes share one set of lines.
  assert.equal(A.FISCAL_TARGET_LINES.spending, "spending ≤ 20% of GDP (target 18%)");
  assert.equal(A.FISCAL_TARGET_LINES.inflation, "price_level = +1%/yr PCE path, about 1.3% CPI-U (vs CBO CPI-U 2.3%)");
  assert.match(A.FISCAL_TARGET_LINES.debt, /debt_to_gdp = 117% \(range 87–144%; vs CBO 144\.5%\), integrated middle case \[estimate\]/);
  assert.match(A.FISCAL_TARGET_LINES.legacyBonds, /legacy_bond_stock = published yearly by the actuaries \(Ch 32\)/);
  assert.match(A.FISCAL_TARGET_LINES.interest, /\$32–38B at CBO's average effective rate/);
  const fiscal = read("src/pages/Fiscal.jsx");
  for (const k of ["spending", "deficit", "debt", "inflation", "interest", "legacyBonds"]) assert.ok(fiscal.includes(`FISCAL_TARGET_LINES.${k}`), `Fiscal.jsx uses ${k}`);
  // SRA timing and band.
  assert.match(A.SRA.annualInjection, /full transition \(Year 25\+\); phased in by age cohort from Year 5/);
  assert.deepEqual(A.SRA.cumulativeChart.map((d) => [d.low, d.high]), [[0, 0], [0, 0], [3.1, 3.3], [12.1, 13.6], [30.4, 36.6]]);
  assert.equal(A.SRA.cumulative[3].year, "Yr 20");
  assert.equal(A.SRA.cumulativeTitle, "$0 → about $30–37T over 20 years [estimate]");
  assert.match(A.SRA.returnsNote, /4% real baseline, with a 2% real stress case and a 6% optimistic case \[estimate\]/);
  assert.match(A.SRA.spProjection.headline, /CBO does not project equity returns/);
  // Removed exports (audit P49).
  for (const k of ["SURPLUS_PATH", "DEBT_TRAJECTORY", "NET_WORTH_FINAL", "NET_WORTH_FINAL_BY_HORIZON"]) assert.ok(!(k in A), `${k} removed`);
});

// ---------------------------------------------------------------------------
// 8. Chapter references on the three pages match the v3 titles.
// ---------------------------------------------------------------------------
// Extra aliases for v3 wording on these pages (the Legacy-and-Floor Charge and
// recognition bonds live in Ch 32; the price-level path in Ch 19; premiums in
// Ch 33). "wage-driven consumption (Ch 17, Ch 31)" is the base branch's own
// Task 0-mapped wording in the SRA section.
const PAGE_ALIASES = {
  32: ["legacy-and-floor", "recognition bond", "legacy_bond_stock", "actuaries"],
  19: ["price-level path"],
  33: ["insurance profit", "premium", "cms"],
  31: ["wage-driven consumption", "raise credit", "employer raise credit"],
  21: ["domestic-production appropriation"],
  37: ["job placement", "benefit-cliff"],
  29: ["caregiver credit", "caregiver tax credit"],
  9: ["compliance cost"],
  22: ["emergency credit"],
};
function windowMatchesChapter(windowText, n) {
  const w = windowText.toLowerCase();
  for (const a of [...(TITLE_ALIASES[n] || []), ...(PAGE_ALIASES[n] || [])]) if (w.includes(a)) return true;
  for (const tok of titleTokens(byCh[n].title)) if (new RegExp(`\\b${tok}`).test(w)) return true;
  return false;
}
test("8. chapter references on /analysis, /fiscal and the projections data resolve to v3 chapters whose titles match the text", () => {
  const sources = [
    ["src/pages/Analysis.jsx", read("src/pages/Analysis.jsx")],
    ["src/pages/Fiscal.jsx", read("src/pages/Fiscal.jsx")],
    ["analysis.js exports", JSON.stringify(A, null, 1)],
  ];
  // Task 0's TITLE-MISMATCH flags for these two are false positives (audit P50).
  const KNOWN_OK = [/Ch 52 \(33% Labor Reinvestment Rule\)/, /Ch 17 \(workforce transition/];
  const failures = [];
  for (const [where, text] of sources) {
    for (const ref of chapterRefs(text)) {
      const n = ref.number;
      if (!byCh[n]) { failures.push(`${where}: Ch ${n} does not exist`); continue; }
      if (ref.list) continue;
      const win = text.slice(Math.max(0, ref.index - 200), ref.index + ref.whole.length + 120).replace(/\s+/g, " ");
      if (KNOWN_OK.some((re) => re.test(win))) continue;
      if (!windowMatchesChapter(win, n)) failures.push(`${where}: Ch ${n} "${byCh[n].title}" — …${win.replace(/\s+/g, " ")}…`);
    }
  }
  assert.deepEqual(failures, [], failures.join("\n"));
  // Fiscal hub cards point at the v3 numbers.
  const fiscal = read("src/pages/Fiscal.jsx");
  assert.match(fiscal, /\{ ch: 15, title: "Path to Surplus/);
  assert.match(fiscal, /\{ ch: 19, title: "Currency Stability & Inflation Reversal"/);
  assert.doesNotMatch(fiscal, /tariff-driven dollar demand/);
});
