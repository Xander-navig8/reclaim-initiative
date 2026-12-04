// ONE table per metric — the single source of truth for every projection on
// /analysis, /fiscal, /impact and the topic pages. SHOWDOWN, TREND_ATLAS,
// FISCAL_METRICS, the "· CBO x" headline notes and the win counts are all
// derived from this file (audit P07, P08, P26, P35, P36).
//
// Shape:
//   {
//     key, label, unit, invert,          // invert = lower is better
//     showdown,                          // true → one of the 22 scoreboard metrics
//     today,                             // ONE value for every platform (or null)
//     values: { cbo, gop, dem, lib, soc, rcl }  // each { yr1?, yr5, yr10, yr15?, yr20 }
//     pending: { "cbo.yr20": "reason" }  // null cells render [TO FILL — reason]
//     tags: { "rcl": "...", "cbo.yr5": "..." }  // visible labels per platform / cell
//     source, baselineLabel, notes: []   // printed under the chart
//   }
//
// Baseline ("cbo") columns carry [CBO] / [primary] values from sources.js.
// Reclaim columns are either the Impact deep-dive model estimates (Dec 2026,
// labelled [estimate] with their range in `band`) or, where no model exists
// yet, the Feb 2026 deck values labelled "Reclaim projection, unscored".
//
// Party columns (gop / dem / lib / soc): the numeric trajectories are the
// deck's hand-typed values ("Reclaim_Visual_V14") and are NOT party or CBO
// projections. Since 4 Dec 2026 (decision 2 of the household rollup) they are
// withheld from every view: `getCell` returns a pending cell for them and the
// pages show a direction grade from each party's official platform instead
// (./party-direction.js). The numbers stay in this file so the alternative
// (numeric party lines with a named source) is one switch away:
// PARTY_NUMERIC_SHOWN.
//
// Yr 15 is only used by the fiscal charts; where a column has no Yr 15 it is
// interpolated linearly between Yr 10 and Yr 20 and footnoted.
//
// Optional per-metric model fields (Dec 2026 Impact deep dives):
//   band:  { rcl: { yr5: [low, high], ... } }  shaded low–high range [estimate]
//   alt:   [{ key, label, values: {...}, tag }]  a second Reclaim path (fiscal)
//   model: { belowPath, path }  lever-model % below a baseline path; the band
//          and central values are computed from it (healthcare, premiums)
import { MARK, SOURCES } from "./sources.js";
import {
  householdById,
  REFERENCE_HOUSEHOLD_ID,
  burdenIndex,
} from "./households.js";
import { QUINTILE_TAX, MIDDLE_FIFTH_INDEX, MIDDLE_FIFTH_TAX_RANGE } from "../household-rollup.js";

// Decision 2 (4 Dec 2026): party trend lines are direction grades, not the
// deck's numbers. Flip to true only with a source line naming who projected
// the party trajectories (open item for Xander).
export const PARTY_NUMERIC_SHOWN = false;
export const PARTY_WITHHELD_REASON =
  "no scored projection for this party; direction grade from its official platform shown instead";

export const PLATFORM_KEYS = ["cbo", "gop", "dem", "lib", "soc", "rcl"];
export const SHOWDOWN_HORIZONS = ["yr1", "yr5", "yr10", "yr20"];
export const ATLAS_HORIZONS = ["today", "yr1", "yr5", "yr10", "yr20"];
export const FISCAL_HORIZONS = ["today", "yr5", "yr10", "yr15", "yr20"];
export const HORIZON_LABEL = {
  today: "Today",
  yr1: "Yr 1",
  yr5: "Yr 5",
  yr10: "Yr 10",
  yr15: "Yr 15",
  yr20: "Yr 20",
};

const h4 = (yr1, yr5, yr10, yr20) => ({ yr1, yr5, yr10, yr20 });
const h5 = (yr1, yr5, yr10, yr15, yr20) => ({ yr1, yr5, yr10, yr15, yr20 });
const f4 = (yr5, yr10, yr15, yr20) => ({ yr5, yr10, yr15, yr20 });
const r1 = (v) => Math.round(v * 10) / 10;

// ---- computed baseline series -------------------------------------------
// KFF 2026 average total family premium (employer + worker) grown at CMS
// projected employer-sponsored spending per enrollee, 2026–34: 4.57%/yr
// (NHE Projections 2025–34, Table 17), held after 2034 [estimate].
export const KFF_2026_FAMILY_PREMIUM_K = 28.303;
export const CMS_ESI_PER_ENROLLEE_GROWTH = 0.0457;
export const healthcareCostSQ = (years) =>
  r1(KFF_2026_FAMILY_PREMIUM_K * Math.pow(1 + CMS_ESI_PER_ENROLLEE_GROWTH, years));

// Reference household ($85K family of four). Until Dec 2026 the share-of-
// income cost index and the effective-tax-rate series came from its P&L
// table; both are now pending / replaced by the household rollup (see the
// `taxrate` and `col` rows). The import stays so the recompute has one place
// to plug back in.
export const REF_HOUSEHOLD = householdById(REFERENCE_HOUSEHOLD_ID);
export const refBurden = () => burdenIndex(REF_HOUSEHOLD);
const NO_TABLE = "no household table for this platform under the share-of-income definition";
const noTable = (keys) =>
  Object.fromEntries(
    keys.flatMap((p) => SHOWDOWN_HORIZONS.map((h) => [`${p}.${h}`, NO_TABLE])),
  );
const PARTIES = ["gop", "dem", "lib", "soc"];
const nullRow = () => h4(null, null, null, null);

// CBO cumulative real wages (ECI wages ÷ CPI-U), typed once; the annual
// "Real Wage Growth" baseline is the annualised change between horizons.
const WAGES_CUM_CBO = h5(0.8, 3.7, 7.2, 10.9, 14.6);
const annualised = (from, to, years) => r1((Math.pow((100 + to) / (100 + from), 1 / years) - 1) * 100);
const WAGE_CBO_ANNUAL = h4(
  WAGES_CUM_CBO.yr1,
  annualised(WAGES_CUM_CBO.yr1, WAGES_CUM_CBO.yr5, 4),
  annualised(WAGES_CUM_CBO.yr5, WAGES_CUM_CBO.yr10, 5),
  annualised(WAGES_CUM_CBO.yr10, WAGES_CUM_CBO.yr20, 10),
);

export const SCOREBOARD = [
  // ── Wages, Earnings & Spending Power ──
  {
    key: "wage", label: "Real Wage Growth", unit: "%", showdown: true,
    today: 0.5, source: "cbo",
    values: {
      // CBO = annualised ECI-÷-CPI-U growth between the wages_cum horizons
      // (0.8% in 2027, about 0.7%/yr after), never typed twice.
      cbo: WAGE_CBO_ANNUAL, gop: h4(0.8, 1.5, 2.0, 2.0), dem: h4(1.2, 2.0, 2.2, 2.2),
      lib: h4(0.2, 1.5, 2.5, 2.8), soc: h4(2.0, 2.8, 2.0, 1.0), rcl: h4(0.6, 1.2, 1.8, 2.6),
    },
    band: { rcl: { yr10: [1.4, 2.5], yr20: [2.4, 3.5] } },
    tags: { rcl: "integrated audit, middle case [estimate]; Yr 1 / Yr 5 interpolated, not modeled", cbo: "derived from the cumulative CBO series" },
    notes: [
      "Baseline = CBO ECI wages and salaries ÷ CPI-U, about +0.7%/yr; Today 0.5% is the deck's figure. Reclaim = integrated audit, middle case: 1.8%/yr at Yr 10 (range 1.4–2.5) and 2.6%/yr at Yr 20 (2.4–3.5); Yr 1 / Yr 5 interpolated from today [estimate].",
    ],
  },
  {
    key: "earn", label: "Avg Earnings", unit: "$K", showdown: true,
    today: 62, source: "integrated",
    values: {
      cbo: h4(63, 65, 68, 72), gop: h4(64, 68, 73, 78), dem: h4(64, 67, 72, 76),
      lib: h4(64, 70, 76, 82), soc: h4(63, 57, 56, 58), rcl: h4(63, 68, 74, 80),
    },
    band: { rcl: { yr10: [71.3, 79.6], yr20: [78.4, 87.6] } },
    tags: { rcl: "integrated audit, middle case, 2026 $ [estimate]; Yr 1 / Yr 5 interpolated" },
    notes: ["Reclaim = integrated audit, middle case: $73.9K (71.3–79.6) at Yr 10 and $80.3K (78.4–87.6) at Yr 20, 2026 dollars; Today 62 and the baseline column are the deck's figures [estimate]."],
  },
  {
    key: "purchasing", label: "Purchasing Power", unit: "%", showdown: true,
    today: 0, source: "integrated",
    values: {
      cbo: h4(0, -4, -8, -15), gop: h4(0, 5, 8, 12), dem: h4(0, 6, 11, 16),
      lib: h4(0, 11, 18, 26), soc: h4(0, -8, -14, -22), rcl: h4(0, 10, 19, 30),
    },
    band: { rcl: { yr10: [15.0, 28.4], yr20: [26.5, 41.3] } },
    tags: { rcl: "integrated audit, middle case (cumulative real wages) [estimate]" },
    notes: ["Reclaim = cumulative real wages, integrated audit middle case: +19.2% (15.0–28.4) at Yr 10, +29.5% (26.5–41.3) at Yr 20 [estimate]. The deck's baseline column (−8 / −15) contradicts CBO's own real-wage path (+7.2% / +14.6%) and is kept only until the row is put on one definition."],
  },
  {
    key: "disc", label: "Discretionary Income", unit: "%", showdown: true,
    today: 27, source: "deck",
    values: {
      cbo: h4(27, 26, 26, 24), gop: h4(28, 30, 32, 33), dem: h4(27, 28, 29, 28),
      lib: h4(29, 33, 36, 38), soc: h4(25, 22, 19, 15), rcl: nullRow(),
    },
    pending: { "rcl.yr1": "no model of discretionary-income share; the tested measure is household net change (typical family +$3,260 Yr 10, +$7,317 Yr 20, middle case)", "rcl.yr5": "no model of discretionary-income share; the tested measure is household net change (typical family +$3,260 Yr 10, +$7,317 Yr 20, middle case)", "rcl.yr10": "no model of discretionary-income share; the tested measure is household net change (typical family +$3,260 Yr 10, +$7,317 Yr 20, middle case)", "rcl.yr20": "no model of discretionary-income share; the tested measure is household net change (typical family +$3,260 Yr 10, +$7,317 Yr 20, middle case)" },
  },
  {
    // Household rollup (Dec 2026): effective federal tax rate for the middle
    // fifth counting ALL federal taxes (TPC method), including the FCT and
    // the Legacy-and-Floor Charge with the revenue-neutral wage exemption.
    // Replaces the $85K-table income-tax-only rate (which omitted both) and,
    // before that, the "22%" marginal bracket (audit P18). Honest result:
    // the middle fifth pays MORE at Year 10 (18.3% vs 14.5%) and about the
    // same at Year 20 (14.8%). The baseline is TPC's 2026 current-law rate
    // held flat, labelled as an assumption; the rollup gives no status-quo
    // path. Years 1 and 5 are not modeled.
    key: "taxrate", label: "Total federal tax rate, middle fifth (all-in)", unit: "%", invert: true, showdown: true,
    today: QUINTILE_TAX.today[MIDDLE_FIFTH_INDEX], source: "tpc",
    baselineLabel: "Today's rate (TPC 2026)",
    values: {
      cbo: h4(QUINTILE_TAX.today[MIDDLE_FIFTH_INDEX], QUINTILE_TAX.today[MIDDLE_FIFTH_INDEX], QUINTILE_TAX.today[MIDDLE_FIFTH_INDEX], QUINTILE_TAX.today[MIDDLE_FIFTH_INDEX]),
      gop: nullRow(), dem: nullRow(), lib: nullRow(), soc: nullRow(),
      rcl: h4(null, null, QUINTILE_TAX.yr10[MIDDLE_FIFTH_INDEX], QUINTILE_TAX.yr20[MIDDLE_FIFTH_INDEX]),
    },
    pending: {
      ...noTable(PARTIES),
      "rcl.yr1": "all-in rate not modeled before Year 10",
      "rcl.yr5": "all-in rate not modeled before Year 10",
    },
    band: { rcl: { yr10: MIDDLE_FIFTH_TAX_RANGE.yr10, yr20: MIDDLE_FIFTH_TAX_RANGE.yr20 } },
    tags: { rcl: "final Dec 4 2026 run, middle case, all federal taxes (income tax, payroll and Legacy-and-Floor Charge, FCT; after the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design, wage exemption and caregiver credit) [estimate]", cbo: "assumption: TPC 2026 current-law rate held flat" },
    notes: [
      "Total federal tax rate for the middle income fifth (income tax, payroll and Legacy-and-Floor Charge, FCT, after the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design, the wage exemption and the Ch 29 caregiver credit): 14.5% today (TPC 2026); Reclaim 15.2% at Year 10 (15.0–15.5%) and 11.8% (11.6–12.1%) at Year 20 (final Dec 4 2026 run, middle case, results_final.json) [estimate]. It rises at Year 10 because only about 40% of payroll has switched to SRAs while the Legacy-and-Floor Charge funds current retirees; by Year 20 about 94% has switched. Replaces the earlier income-tax-only rate (0.9% at Year 10).",
    ],
  },
  // ── Savings, Poverty & Dependency ──
  {
    key: "savings", label: "Family Savings", unit: "$/yr", showdown: true,
    today: 200, source: "deck",
    values: {
      cbo: h4(200, 300, 200, -200), gop: h4(250, 2000, 3500, 5000), dem: h4(150, 1250, 2000, 2500),
      lib: h4(750, 3500, 5500, 8500), soc: h4(-250, -1000, -2000, -3500), rcl: nullRow(),
    },
    pending: { "rcl.yr1": "not defined or modeled; measurable substitute: own SRA deposits $2,389/yr (Yr 10) and $5,544/yr (Yr 20), middle fifth", "rcl.yr5": "not defined or modeled; measurable substitute: own SRA deposits $2,389/yr (Yr 10) and $5,544/yr (Yr 20), middle fifth", "rcl.yr10": "not defined or modeled; measurable substitute: own SRA deposits $2,389/yr (Yr 10) and $5,544/yr (Yr 20), middle fifth", "rcl.yr20": "not defined or modeled; measurable substitute: own SRA deposits $2,389/yr (Yr 10) and $5,544/yr (Yr 20), middle fifth" },
  },
  {
    key: "savings_rate", label: "HH Savings Rate", unit: "%", showdown: true,
    today: 4, source: "bea",
    values: {
      cbo: h4(3.8, 3.5, 3.2, 3.0), gop: h4(4.5, 5.5, 6.5, 7.0), dem: h4(4.4, 5.2, 6.0, 6.5),
      lib: h4(5.2, 7.5, 9.5, 10.0), soc: h4(3.2, 3.0, 2.8, 2.5), rcl: nullRow(),
    },
    pending: { "rcl.yr1": "no model; SRA prefunding raises national saving about 1–3% of GDP, roughly +1–3 points, not +9", "rcl.yr5": "no model; SRA prefunding raises national saving about 1–3% of GDP, roughly +1–3 points, not +9", "rcl.yr10": "no model; SRA prefunding raises national saving about 1–3% of GDP, roughly +1–3 points, not +9", "rcl.yr20": "no model; SRA prefunding raises national saving about 1–3% of GDP, roughly +1–3 points, not +9" },
    notes: ["Today 4% (BEA Oct 2026: 4.1%) [primary]."],
  },
  {
    key: "poverty", label: "Poverty Rate", unit: "%", invert: true, showdown: true,
    today: 10.2, source: "census",
    values: {
      cbo: h4(11, 10, 10, 10), gop: h4(11, 10, 9.5, 9.2), dem: h4(10, 9.5, 8.8, 8.0),
      lib: h4(11, 10, 10, 9.8), soc: h4(10, 9.8, 9.0, 8.5), rcl: h4(10.1, 9.6, 9.1, 8.9),
    },
    band: { rcl: { yr10: [8.4, 9.5], yr20: [7.9, 9.4] } },
    tags: { rcl: "final Dec 4 2026 run, middle case, official measure [estimate]; Yr 1 / Yr 5 interpolated" },
    notes: ["Today 10.2% = official measure, 2025 (Census P60-290); SPM 13.1% [primary].", "Reclaim: final Dec 4 2026 run (results_final.json), middle case, official measure 9.1% at Yr 10 (cautious–as-designed 8.4–9.5%) and 8.9% at Yr 20 (7.9–9.4%); Yr 1 / Yr 5 on the site's interpolation convention. On the Supplemental Poverty Measure: 11.4% at Yr 10 (10.4–12.5%) and 11.2% at Yr 20 (10.1–12.4%), vs 13.1% today, with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design [estimate]."],
  },
  {
    key: "assistance", label: "Gov Assistance Recipients", unit: "M", invert: true, showdown: true,
    today: 86, source: "deck",
    values: {
      cbo: h4(85, 84, 83, 82), gop: h4(84, 80, 76, 72), dem: h4(85, 82, 78, 74),
      lib: h4(82, 76, 70, 64), soc: h4(88, 90, 91, 92), rcl: nullRow(),
    },
    pending: { "rcl.yr1": "no model of recipient counts; evidence supports a decline, not a magnitude", "rcl.yr5": "no model of recipient counts; evidence supports a decline, not a magnitude", "rcl.yr10": "no model of recipient counts; evidence supports a decline, not a magnitude", "rcl.yr20": "no model of recipient counts; evidence supports a decline, not a magnitude" },
  },
  // ── Housing, Small Business & Growth ──
  {
    key: "housing", label: "Housing Affordability", unit: "Δ", showdown: true,
    today: 0, source: "deck",
    values: {
      cbo: h4(0, null, null, null), gop: h4(0, null, null, null), dem: h4(0, null, null, null),
      lib: h4(0, null, null, null), soc: h4(0, null, null, null), rcl: h4(0, null, null, null),
    },
    pending: Object.fromEntries(["cbo", "gop", "dem", "lib", "soc", "rcl"].flatMap((p) => ["yr5", "yr10", "yr20"].map((h) => [`${p}.${h}`, "undefined index; see Housing price-to-income and payment share"]))),
  },
  {
    // Economy deep dive (economy#11): CBO publishes no small-business
    // projection and the former +35–55% / −5 to −15% paths had no model, so
    // every cell after Today is pending until a scored estimate exists.
    key: "smallbiz", label: "Small Business Growth", unit: "%", showdown: true,
    today: 0, source: "deck",
    values: {
      cbo: h4(0, null, null, null), gop: h4(0, 5, 7, 9), dem: h4(0, 4, 6, 8),
      lib: h4(0, 12, 18, 24), soc: h4(0, -10, -16, -22), rcl: h4(0, null, null, null),
    },
    pending: {
      "cbo.yr5": "CBO publishes no small-business projection", "cbo.yr10": "CBO publishes no small-business projection", "cbo.yr20": "CBO publishes no small-business projection",
      "rcl.yr5": "model pending", "rcl.yr10": "model pending", "rcl.yr20": "model pending",
    },
    notes: ["CBO does not project small-business growth, so there is no official baseline; the size of Reclaim's effect (Ch 9 compliance costs, Ch 22 emergency credit, simpler taxes) is not yet modeled [model pending]."],
  },
  {
    key: "gdp", label: "GDP Growth", unit: "%", showdown: true,
    today: 2.4, source: "cbo",
    values: {
      cbo: h4(1.9, 1.8, 1.8, 1.6), gop: h4(2.2, 2.8, 2.4, 2.1), dem: h4(1.8, 2.2, 2.1, 1.9),
      lib: h4(1.0, 3.0, 3.2, 3.2), soc: h4(0.2, 1.2, 1.0, 0.2), rcl: h4(1.9, 2.0, 2.0, 2.2),
    },
    band: { rcl: { yr10: [1.9, 2.2], yr20: [2.0, 2.5] } },
    tags: { rcl: "integrated audit, middle case [estimate]; Yr 1 = CBO, Yr 5 interpolated" },
    notes: [
      "Baseline = real GDP growth, calendar year [CBO Feb 2026]; Yr 20 = 1.6% (2046) from CBO's long-term economic projections (rates_2026-02.csv).",
      "Reclaim column = integrated audit, middle case: 2.04% a year at Yr 10 (1.89–2.22) and 2.21% at Yr 20 (1.95–2.50); GDP level +2.4% (+0.8 to +4.2%) above CBO at Yr 10 and +4.1% (+1.5 to +7.0%) at Yr 20 [estimate]. The former 3.0–4.5% had no model.",
    ],
  },
  {
    key: "healthcare", label: "Healthcare % of GDP", unit: "%", invert: true, showdown: true,
    today: 18.7, source: "cms", baselineLabel: "CMS NHE projections",
    values: {
      cbo: h4(18.8, 19.8, null, null), gop: h4(18.4, 17.8, 17.3, 17.0), dem: h4(18.8, 18.4, 17.8, 17.3),
      lib: h4(18.0, 17.0, 16.2, 15.5), soc: h4(19.2, 19.5, 19.8, 20.0), rcl: h4(18.9, 19.3, 19.7, null),
    },
    pending: {
      "cbo.yr10": "beyond CMS 2034 horizon (20.6% in 2034)",
      "cbo.yr20": "beyond CMS 2034 horizon (20.6% in 2034)",
      "rcl.yr20": "CMS path ends 2033; 7.0% (4.6–9.4%) below the extended path",
    },
    // Integrated audit, middle case (E17): 19.7% of GDP at Yr 10 (19.2–20.1)
    // vs 21.1% on the CMS path extended past 2034; Yr 1 = CMS, Yr 5 interpolated.
    band: { rcl: { yr10: [19.2, 20.1] } },
    // The CMS share past its 2034 horizon, drawn as a dotted baseline
    // continuation so the Yr 10 comparison (20.3 vs 21.1) is visible.
    alt: [
      { key: "cms_extrapolated", platform: "cbo", label: "CMS path, extrapolated past 2034", values: { yr5: 19.8, yr10: 21.1 }, fromToday: false, tag: "estimate: 20.6% in 2034 extrapolated to 2036" },
    ],
    tags: {
      "cbo.yr5": "estimate: interpolated 2027–2033",
      rcl: "integrated audit, middle case; levers only, no cap [estimate]",
    },
    notes: [
      "Baseline is CMS NHE 2025–34, not CBO: 18.7% (2026p), 18.8% (2027p), 19.8% (2031p), 20.6% (2034p).",
      "Reclaim = integrated audit, middle case, levers only, no cap: 19.7% of GDP at Yr 10 (19.2–20.1%) vs 21.1% on the extended CMS path, about 6.6% below it (4.4–9.0%); about 7.0% below (4.6–9.4%) at Yr 20, where CMS gives no level [estimate]. A healthcare share of 13–15% of GDP needs a 27–34% cut from the 2034 share.",
    ],
  },
  {
    key: "unemployment", label: "Unemployment", unit: "%", invert: true, showdown: true,
    today: 4.6, source: "cbo",
    values: {
      cbo: h4(4.5, 4.3, 4.2, 4.0), gop: h4(4.3, 4.0, 3.8, 3.6), dem: h4(4.4, 4.2, 4.0, 3.8),
      lib: h4(4.6, 3.8, 3.5, 3.2), soc: h4(4.8, 5.2, 5.5, 5.8), rcl: h4(4.5, 4.2, 3.8, 3.6),
    },
    band: { rcl: { yr10: [3.6, 4.0], yr20: [3.4, 3.8] } },
    tags: { rcl: "integrated audit, middle case [estimate]; Yr 1 = CBO, Yr 5 interpolated" },
    notes: [
      "Baseline [CBO Feb 2026]: 4.6% (2026), 4.5% (2027), 4.3% (2031), 4.2% (2036), 4.0% (2046, long-term file). Employment chart = 100 − this value.",
      "Reclaim column = integrated audit, middle case: 3.78% (3.57–3.97) at Yr 10 and 3.60% (3.40–3.79) at Yr 20, with a 3.4% floor; better job matching (portable benefits, benefit-cliff tapers, job placement, First Rung) [estimate].",
    ],
  },
  // ── Fiscal Health, Trust & Freedom ──
  {
    key: "debt", label: "Debt-to-GDP", unit: "%", invert: true, showdown: true,
    today: 100.6, source: "cbo", baselineLabel: "CBO Baseline",
    values: {
      cbo: h5(102.1, 109.6, 120.2, 131.7, 144.5), gop: h4(100, 105, 110, 145), dem: h4(103, 112, 122, 163),
      lib: h4(99, 95, 87, 73), soc: h4(106, 122, 138, 188),
      rcl: h5(101.7, 109.1, 108.6, 111.5, 116.9),
    },
    // Final Dec 4 2026 run (results_final.json scoreboard.debt), middle case, cautious–as-designed range.
    band: { rcl: { yr5: [105.8, 112.0], yr10: [98.2, 117.7], yr15: [92.0, 128.5], yr20: [86.6, 143.9] } },
    tags: { rcl: "integrated audit, middle case [estimate]" },
    notes: [
      "Reclaim: integrated fiscal model, middle case, final Dec 4 2026 run with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design (results_final.json): 101.7% of GDP at Yr 1, 109.1% at Yr 5 (105.8–112.0), 108.6% at Yr 10 (98.2–117.7), 111.5% at Yr 15 (92.0–128.5) and 116.9% at Yr 20 (86.6–143.9), vs CBO 120.2% at Yr 10 and 144.5% at Yr 20 [estimate].",
    ],
  },
  {
    key: "deficit", label: "Deficit % of GDP", unit: "%", invert: true, showdown: true,
    today: 5.8, source: "cbo", baselineLabel: "CBO Baseline",
    values: {
      cbo: h5(5.7, 5.9, 6.7, 7.0, 7.7), gop: h4(5.8, 6.5, 7.5, 9.0), dem: h4(6.5, 7.2, 8.8, 11.0),
      lib: h4(5.5, 4.8, 3.5, 2.5), soc: h4(7.5, 8.5, 10.0, 12.0),
      rcl: h5(5.4, 1.8, 3.2, 3.7, 4.3),
    },
    // Final Dec 4 2026 run (results_final.json scoreboard.deficit), middle case, cautious–as-designed range.
    band: { rcl: { yr5: [0.7, 2.7], yr10: [1.3, 4.8], yr20: [1.2, 7.1] } },
    tags: { rcl: "integrated audit, middle case [estimate]" },
    notes: [
      "Reclaim: integrated fiscal model, middle case, final Dec 4 2026 run with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design (results_final.json): 5.4% of GDP at Yr 1, 1.8% at Yr 5 (0.7–2.7), 3.2% at Yr 10 (1.3–4.8), 3.7% at Yr 15 and 4.3% at Yr 20 (1.2–7.1). The Yr 5 dip is the FCT arriving before the Legacy-and-Floor Charge. Positive = deficit [estimate].",
    ],
  },
  {
    // Redefined per Xander (Dec 4): essential costs as a share of income,
    // Today = 100. The household rollup (household#5–#8, Dec 2026) found no
    // cost-of-living model behind the $85K-table index (the topic models
    // give health spending about 3.8% below the CMS path and the mortgage
    // payment share about 3 points lower at Year 10, far from a 40–50% fall
    // in living costs), and CBO publishes no such index, so every cell after
    // Today is pending. The table arithmetic (burdenIndex) is kept in
    // households.js for the recompute.
    key: "col", label: "Cost of Living (burden)", unit: "idx", invert: true, showdown: true,
    today: 100, source: "integrated",
    baselineLabel: "CBO path = 100",
    values: {
      cbo: h4(100, 100, 100, 100), gop: nullRow(), dem: nullRow(), lib: nullRow(), soc: nullRow(),
      rcl: h4(null, null, 98.1, 93.6),
    },
    pending: {
      ...noTable(PARTIES),
      "rcl.yr1": "not modeled before Year 10", "rcl.yr5": "not modeled before Year 10",
    },
    band: { rcl: { yr10: [94.7, 100.9], yr20: [89.6, 95.7] } },
    tags: { rcl: "integrated audit, middle case [estimate]" },
    notes: [
      "Index = essential costs (BLS CEX, middle fifth) over after-tax income, CBO path = 100. Reclaim = integrated audit, middle case: 98.1 at Yr 10 (94.7–100.9; the range crosses 100) and 93.6 at Yr 20 (89.6–95.7) [estimate]. The former series came from the unscored Feb 2026 $85K table.",
    ],
  },
  {
    // Gov Trust Tier B (decided 4 Dec 2026): status quo flat at 17–18%;
    // Reclaim = central scenario 17 → 19 → 20 → 22 → 23 (Yr 15 about 23),
    // range 17–29% at Yr 10 and Yr 20 (up to 39% at Yr 10 only if the
    // platform's economic results also land). Other platforms are not
    // modeled; their rows hold the status-quo path (government-trust#20–#28).
    key: "trust", label: "Trust in Government", unit: "%", showdown: true,
    today: 17, source: "pew", baselineLabel: "Status Quo",
    values: {
      cbo: h5(17, 18, 18, 18, 18), gop: h5(17, 18, 18, 18, 18), dem: h5(17, 18, 18, 18, 18),
      lib: h5(17, 18, 18, 18, 18), soc: h5(17, 18, 18, 18, 18), rcl: h4(18, 24, 31, 29),
    },
    band: { rcl: { yr10: [22, 43], yr20: [23, 39] } },
    tags: {
      rcl: "integrated audit, middle case [estimate]; above the cautious 22% the gain rests on an assumed strong-economy effect; Yr 1 / Yr 5 interpolated",
      gop: "not modeled", dem: "not modeled", lib: "not modeled", soc: "not modeled",
    },
    notes: [
      "Today 17% (Pew, Sept 2025) [primary]. Status quo: flat 17–18% (Pew has stayed in a 15–24% range since 2007). Reclaim = integrated audit, middle case: 31% at Yr 10 (22–43%) and 29% at Yr 20 (23–39%); the cautious case is the gov-trust scenario's 22% [estimate].",
      "Trust measured as % of adults who trust the federal government in Washington to do what is right 'most of the time' or 'just about always' — the Pew/National Election Studies question (17% in Sept 2025; Gallup's different questions read 38% for domestic problems and 32% for Congress). Reclaim path is a scenario (analyst judgment bounded by cited studies), not a measured effect; platforms other than Reclaim are not modeled.",
    ],
  },
  {
    key: "freedom", label: "Freedom Index", unit: "", showdown: true,
    today: 50, source: "deck",
    values: {
      cbo: h4(50, 50, 48, 45), gop: h4(53, 56, 59, 61), dem: h4(49, 49, 50, 52),
      lib: h4(61, 66, 70, 75), soc: h4(45, 43, 41, 38), rcl: nullRow(),
    },
    pending: { "rcl.yr1": "not a measurable outcome; no defined index", "rcl.yr5": "not a measurable outcome; no defined index", "rcl.yr10": "not a measurable outcome; no defined index", "rcl.yr20": "not a measurable outcome; no defined index" },
  },
  {
    // Removed from the showdown (household rollup §5, 4 Dec 2026): a return
    // assumption is not an outcome, and no platform can promise one.
    key: "sp500", label: "S&P 500 Return", unit: "%", showdown: false,
    today: null, source: "deck",
    values: {
      cbo: h4(7.0, 7.0, 7.0, 7.0), gop: h4(7.2, 7.5, 7.8, 8.0), dem: h4(7.0, 7.2, 7.5, 7.5),
      lib: h4(7.5, 8.0, 8.5, 9.0), soc: h4(6.0, 5.5, 5.0, 4.5), rcl: nullRow(),
    },
    pending: { "rcl.yr1": "stock returns are not a policy outcome; row dropped by decision", "rcl.yr5": "stock returns are not a policy outcome; row dropped by decision", "rcl.yr10": "stock returns are not a policy outcome; row dropped by decision", "rcl.yr20": "stock returns are not a policy outcome; row dropped by decision" },
    notes: [
      "CBO does not project equity returns — the baseline column is the deck's status-quo assumption, not a CBO figure. S&P 500 1928–2025: 10.0% nominal, 6.8% real a year (Damodaran, NYU Stern).",
      "Reclaim assumes no uplift: SRA inflows can lift prices while they last but lower expected returns afterward. SRA balances are projected at 4% real (2% stress, 6% optimistic) [estimate].",
    ],
  },
  {
    key: "retirement", label: "Retirement NPV", unit: "$K", showdown: true,
    today: null, source: "deck",
    values: {
      cbo: h4(300, 310, 300, 300), gop: h4(310, 360, 420, 500), dem: h4(305, 340, 380, 450),
      lib: h4(320, 400, 500, 650), soc: h4(280, 260, 220, 180), rcl: nullRow(),
    },
    pending: { "rcl.yr1": "undefined NPV; see workers saving in a plan (56% today; 73.7% Yr 10, 97.1% Yr 20, projected) and the SRA balance table", "rcl.yr5": "undefined NPV; see workers saving in a plan (56% today; 73.7% Yr 10, 97.1% Yr 20, projected) and the SRA balance table", "rcl.yr10": "undefined NPV; see workers saving in a plan (56% today; 73.7% Yr 10, 97.1% Yr 20, projected) and the SRA balance table", "rcl.yr20": "undefined NPV; see workers saving in a plan (56% today; 73.7% Yr 10, 97.1% Yr 20, projected) and the SRA balance table" },
  },
  {
    key: "spending", label: "Fed Spending % of GDP", unit: "%", invert: true, showdown: true,
    today: 23.4, source: "cbo",
    values: {
      cbo: h5(23.3, 23.6, 24.4, 25.1, 26.0), gop: h4(23.5, 22.5, 21.5, 20.5), dem: h4(24.5, 24.0, 23.5, 23.0),
      lib: h4(22.0, 20.0, 18.0, 16.0), soc: h4(26.0, 28.0, 30.0, 32.0),
      rcl: h5(23.2, 22.2, 21.5, 21.0, 20.7),
    },
    band: { rcl: { yr10: [20.6, 22.3], yr20: [18.9, 22.5] } },
    tags: { rcl: "integrated audit, middle case [estimate]" },
    notes: [
      "Reclaim: scored outlays including interest, integrated audit middle case: 21.5% of GDP at Yr 10 (20.6–22.3) and 20.7% at Yr 20 (18.9–22.5) [estimate]. The v3 staged cap (at most 20% by Year 10, 18% target by Year 20) remains the policy target; the scored path does not reach it.",
    ],
  },

  // ── Fiscal-chart-only metrics (not part of the 22-metric scoreboard) ──
  {
    key: "healthcare_cost", label: "Healthcare Cost per Family", unit: "$K", invert: true, showdown: false,
    today: r1(KFF_2026_FAMILY_PREMIUM_K), source: "kff",
    baselineLabel: "Status Quo (KFF 2026 × CMS employer-plan growth)",
    values: {
      cbo: { yr1: healthcareCostSQ(1), yr5: healthcareCostSQ(5), yr10: healthcareCostSQ(10), yr15: healthcareCostSQ(15), yr20: healthcareCostSQ(20) },
      gop: f4(32, 42, 55, 71), dem: f4(36, 44, 52, 60), lib: f4(30, 33, 36, 40), soc: f4(40, 35, 30, 25),
      rcl: f4(34.8, 42.7, 53.3, 63.7),
    },
    band: { rcl: { yr20: [61.7, 65.6] } },
    tags: { cbo: "estimate: 4.57%/yr CMS employer-plan spending per enrollee", rcl: "estimate: lever model, 87.5% pass-through to premiums (CBO)" },
    notes: [
      "Today $28.3K = average total family premium, employer + worker (KFF 2026: $28,303; worker share $7,471) [primary]. Status quo grows at CMS projected employer-plan spending per enrollee, 4.57%/yr 2026–34, held after 2034 → $69.2K at Year 20 [estimate].",
      "Reclaim Yr 20 = integrated audit, middle case: $63.7K vs $69.2K on the current path (range $61.7K–$65.6K); Yr 5–15 = the Dec 2026 lever model (about 3.4% below the status quo at Year 10) [estimate]. The worker share falls in proportion; out-of-pocket costs fall about as much as allowed prices do.",
    ],
  },
  {
    key: "wages_cum", label: "Real Wage Growth (cumulative)", unit: "%", showdown: false,
    today: 0, source: "cbo", baselineLabel: "Status Quo (CBO)",
    values: {
      cbo: WAGES_CUM_CBO, gop: f4(8, 18, 28, 38), dem: f4(10, 22, 34, 46),
      lib: f4(8, 22, 38, 55), soc: f4(12, 24, 30, 32), rcl: f4(10, 19, 24, 30),
    },
    // wages#11: central ≈ +8 / +16 / +22 / +28 with band +5.5–10 / +12–20 /
    // +16–29 / +20–38 [estimate]; CBO +3.7 / +7.2 / +10.9 / +14.6.
    band: { rcl: { yr10: [15.0, 28.4], yr20: [26.5, 41.3] } },
    tags: { "cbo.yr15": MARK.estimate, "cbo.yr20": MARK.estimate, rcl: "integrated audit, middle case [estimate]; Yr 5 and Yr 15 interpolated" },
    notes: [
      "Baseline = CBO ECI wages and salaries ÷ CPI-U, about +0.7%/yr (2027–36) [CBO]; Yr 15 and Yr 20 hold the 2036 rates [estimate].",
      "Reclaim = integrated audit, middle case: about +19% over 10 years (range +15% to +28%) and +30% over 20 years (+26.5% to +41%) vs CBO +7.2% and +14.6% [estimate]. The former 20-year figure in the deck had no model.",
    ],
  },
  {
    key: "inflation", label: "Inflation (CPI-U)", unit: "%", invert: true, showdown: false,
    today: 3.7, source: "cbo", baselineLabel: "Status Quo (CBO)",
    values: {
      cbo: h5(2.5, 2.3, 2.3, null, null), gop: f4(2.5, 2.4, 2.3, 2.3), dem: f4(3.2, 3.0, 2.8, 2.7),
      lib: f4(2.0, 1.8, 1.6, 1.5), soc: f4(4.5, 4.0, 3.5, 3.0), rcl: f4(1.3, 1.3, 1.3, 1.3),
    },
    pending: {
      "cbo.yr15": "CBO long-term CPI-U",
      "cbo.yr20": "CBO long-term CPI-U",
    },
    notes: ["Baseline: CBO Feb 2026 — 2.9% (2026), 2.5% (2027), 2.3% (2031–36)."],
  },
  {
    key: "housing_pti", label: "Housing Price-to-Income", unit: "x", invert: true, showdown: false,
    today: 4.7, source: "jchs", baselineLabel: "Status Quo (JCHS)",
    values: {
      cbo: f4(4.7, 4.7, null, null), gop: f4(null, null, null, null), dem: f4(null, null, null, null),
      lib: f4(null, null, null, null), soc: f4(null, null, null, null), rcl: f4(4.8, 4.7, 4.7, 4.7),
    },
    pending: {
      "cbo.yr15": "CBO projects 10 years only", "cbo.yr20": "CBO projects 10 years only",
      ...Object.fromEntries(["gop", "dem", "lib", "soc"].flatMap((p) => ["yr5", "yr10", "yr15", "yr20"].map((h) => [`${p}.${h}`, "no scored projection"]))),
    },
    band: { rcl: { yr10: [4.6, 4.9], yr15: [4.6, 4.9], yr20: [4.6, 4.9] } },
    tags: { cbo: "estimate: CBO FHFA HPI ÷ CBO personal income per household", rcl: "integrated audit, middle case [estimate]: 4.73 (4.63–4.91) at Yr 10 and Yr 20" },
    notes: [
      "Today 4.7x (2025, JCHS) [primary]; 3.2x average in the 1990s. Status quo: CBO Feb 2026 FHFA house-price index +41.4% and personal income per household +40.6% over 2026–36 keep the ratio at about 4.7x [estimate].",
      "Reclaim: integrated audit, middle case, 4.73x (4.63–4.91) at Yr 10 and Yr 20 — lower rates and higher incomes push prices up; the housing gains are in payments (mortgage payment share 28.9% vs 33.0% at Yr 10) and ownership (67.2% vs 64.0%) [estimate]. Party paths were hand-typed deck values with no model and are withheld under the same standard.",
    ],
  },
];

export const metricByKey = (key) => SCOREBOARD.find((m) => m.key === key);
export const SHOWDOWN_METRICS = SCOREBOARD.filter((m) => m.showdown);

// ---- cell access ----------------------------------------------------------
const isNum = (v) => typeof v === "number" && Number.isFinite(v);

export const isParty = (platform) => PARTIES.includes(platform);

// Returns { value, pending, tag, interpolated } for one platform × horizon.
// Party columns are withheld (decision 2) unless PARTY_NUMERIC_SHOWN.
export function getCell(metric, platform, horizon) {
  const tag = metric.tags?.[`${platform}.${horizon}`] ?? metric.tags?.[platform] ?? null;
  if (horizon === "today") {
    return { value: metric.today ?? null, pending: metric.today == null ? "no Today value" : null, tag: null, interpolated: false };
  }
  if (isParty(platform) && !PARTY_NUMERIC_SHOWN) {
    return { value: null, pending: PARTY_WITHHELD_REASON, tag, interpolated: false, withheld: true };
  }
  const col = metric.values[platform] || {};
  const pending = metric.pending?.[`${platform}.${horizon}`] ?? null;
  if (pending) return { value: null, pending, tag, interpolated: false };
  if (isNum(col[horizon])) return { value: col[horizon], pending: null, tag, interpolated: false };
  if (horizon === "yr15") {
    if (isNum(col.yr10) && isNum(col.yr20)) {
      return { value: r1((col.yr10 + col.yr20) / 2), pending: null, tag, interpolated: true };
    }
    // A Yr 15 that cannot be interpolated inherits the neighbouring pending reason.
    const inherited = metric.pending?.[`${platform}.yr20`] ?? metric.pending?.[`${platform}.yr10`];
    if (inherited) return { value: null, pending: inherited, tag, interpolated: false };
  }
  return { value: null, pending: "no value", tag, interpolated: false };
}

export const cellValue = (metric, platform, horizon) => getCell(metric, platform, horizon).value;

// Lever-model derivation: central = path × (1 − central%), band = path ×
// (1 − high%) … path × (1 − low%). Returns null where the path is pending.
function modelPoint(metric, horizon) {
  const m = metric.model;
  if (!m) return null;
  const path = m.path?.[horizon];
  const row = m.belowPath?.[horizon];
  if (!isNum(path) || !row) return null;
  const [c, lo, hi] = row;
  const at = (pct) => (isNum(pct) ? r1(path * (1 - pct / 100)) : null);
  return { central: at(c), low: at(hi), high: at(lo), path };
}

// Shaded low–high range for a Reclaim (or other) series at a horizon, from
// `band` or from the lever `model`; null when the metric gives no range.
export function bandCell(metric, platform, horizon) {
  const typed = metric.band?.[platform]?.[horizon];
  if (typed) return { low: typed[0], high: typed[1] };
  if (platform !== "rcl") return null;
  const mp = modelPoint(metric, horizon);
  return mp && isNum(mp.low) && isNum(mp.high) ? { low: mp.low, high: mp.high } : null;
}
export const modelCentral = (metric, horizon) => modelPoint(metric, horizon)?.central ?? null;
export const hasBand = (metric) => !!(metric.band?.rcl || metric.model);

// Second Reclaim path (fiscal charts): values only where the model gives
// them; the chart connects the known points as a sparse dashed estimate.
export function altSeries(metric, horizons) {
  return (metric.alt || []).map((a) => ({
    key: a.key,
    label: a.label,
    tag: a.tag,
    platform: a.platform || "rcl",
    values: horizons.map((h) => (h === "today" ? (a.fromToday === false ? null : metric.today ?? null) : isNum(a.values[h]) ? a.values[h] : null)),
  }));
}

export function seriesFor(metric, platform, horizons) {
  return horizons.map((h) => cellValue(metric, platform, h));
}

// Employment rate = 100 − unemployment (null preserved).
export function derivedEmployment() {
  const u = metricByKey("unemployment");
  const flip = (col) =>
    Object.fromEntries(Object.entries(col).map(([h, v]) => [h, isNum(v) ? r1(100 - v) : v]));
  return {
    key: "employment",
    label: "Employment Rate",
    unit: "%",
    showdown: false,
    today: isNum(u.today) ? r1(100 - u.today) : null,
    source: u.source,
    baselineLabel: "Status Quo (CBO)",
    values: Object.fromEntries(PLATFORM_KEYS.map((p) => [p, flip(u.values[p])])),
    pending: u.pending,
    tags: u.tags,
    notes: ["Employment rate = 100 − unemployment rate (derived from the Unemployment metric)."],
  };
}

// Platforms whose Yr 15 is interpolated for a metric (for the footnote).
export function interpolatedPlatforms(metric) {
  return PLATFORM_KEYS.filter((p) => getCell(metric, p, "yr15").interpolated);
}

// Every pending cell of a metric as "[TO FILL — reason]" strings, deduplicated
// per platform so the note stays short.
export function pendingNotes(metric, horizons, labels) {
  const out = [];
  for (const p of PLATFORM_KEYS) {
    // Withheld party columns are direction grades, not pending cells.
    if (isParty(p) && !PARTY_NUMERIC_SHOWN) continue;
    const hs = horizons.filter((h) => getCell(metric, p, h).pending && h !== "today");
    if (!hs.length) continue;
    const reasons = [...new Set(hs.map((h) => getCell(metric, p, h).pending))];
    out.push(`${labels[p]} ${hs.map((h) => HORIZON_LABEL[h]).join("/")}: ${reasons.map((r) => MARK.toFill(r)).join(" ")}`);
  }
  return out;
}

// Sources sentence for a metric.
export function sourceNote(metric) {
  const parts = [SOURCES[metric.source] || SOURCES.deck];
  if (metric.source !== "deck") parts.push(SOURCES.deck);
  return `Sources: ${parts.join(" ")}`;
}

// Every [TO FILL] marker the scoreboard carries (for the PR list / tests).
export function allPendingCells() {
  const out = [];
  for (const m of SCOREBOARD) {
    for (const [cell, reason] of Object.entries(m.pending || {})) out.push({ metric: m.key, cell, reason });
  }
  return out;
}
