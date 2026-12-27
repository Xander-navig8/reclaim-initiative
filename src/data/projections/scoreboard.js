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
// Party columns (gop / dem / lib / soc): since Dec 26 2026 (PAAT-43) every
// party cell is the auditor party-platform model's MIDDLE case, read from
// ./party_series_final.js (PARTY_SERIES_FINAL, generated from
// impact/parties/party_raw.json with the same chains and three cases as the
// Reclaim integrated model). Bands are the cautious–as-designed range. The
// Feb 2026 deck's hand-typed party trajectories were removed from this file
// on the same date so they cannot resurface. Metrics the party model does
// not cover (PARTY_SERIES_FINAL.no_model) carry null party cells with that
// reason; non-fiscal party metrics exist only at Yr 10 and Yr 20, so their
// Yr 1 / Yr 5 cells are null, never interpolated. PARTY_NUMERIC_SHOWN is the
// switch that withheld the deck values (decision 2, 4 Dec 2026); it is now
// true because the source the comment asked for exists.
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
import { PARTY_SERIES_FINAL } from "./party_series_final.js";

// Decision 2 (4 Dec 2026) withheld the deck's party numbers until a source
// line named who projected the party trajectories. That source is
// PARTY_SERIES_FINAL (auditor party-platform model, Dec 2026), so the switch
// is on. Flipping it back shows direction grades (./party-direction.js).
export const PARTY_NUMERIC_SHOWN = true;
export const PARTY_WITHHELD_REASON =
  "no scored projection for this party; direction grade from its official platform shown instead";
export const PARTY_SOURCE_LINE =
  "Party trajectories: auditor party-platform model, Dec 2026, same chains and three cases as the Reclaim integrated model (impact/parties/party_raw.json); Reclaim: PAAT-42 final run (survival-deduction/results_final.json). [estimate]";
export const PARTY_TAG = "auditor party-platform model, middle case [estimate]";
export const PARTY_NOT_BEFORE_YR10 = "party model gives Yr 10 and Yr 20 only; not modeled before Year 10";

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
const PARTIES = ["gop", "dem", "lib", "soc"];
const nullRow = () => h4(null, null, null, null);

// ---- party columns from the staged model file ----------------------------
// `partyCols(key)` → { gop, dem, lib, soc } middle-case series, rounded to
// the site's one-decimal convention; a horizon the model does not give stays
// null. `partyBands(key)` → { gop: { yr10: [lo, hi], ... }, ... } from the
// cautious–as-designed range. `partyPending(key, horizons)` → the pending
// reasons for every party × horizon the model leaves empty, and
// `noModelPending(key)` → every party cell null with the no_model reason.
const PSF = PARTY_SERIES_FINAL.metrics;
const ALL_HORIZONS = ["yr1", "yr5", "yr10", "yr15", "yr20"];
const partyVal = (key, p, h) => {
  const v = PSF[key]?.values?.[p]?.middle?.[h];
  return typeof v === "number" && Number.isFinite(v) ? r1(v) : null;
};
const partyCols = (key) =>
  Object.fromEntries(PARTIES.map((p) => [p, Object.fromEntries(ALL_HORIZONS.filter((h) => partyVal(key, p, h) != null).map((h) => [h, partyVal(key, p, h)]))]));
const partyBands = (key) =>
  Object.fromEntries(
    PARTIES.map((p) => [
      p,
      Object.fromEntries(
        Object.entries(PSF[key]?.band?.[p] || {})
          .filter(([, r]) => Array.isArray(r) && r.length === 2)
          .map(([h, [lo, hi]]) => [h, [r1(lo), r1(hi)]]),
      ),
    ]),
  );
// Pending reasons for party cells the model leaves empty. Yr 15 is never
// listed: getCell interpolates it from Yr 10 / Yr 20 (footnoted).
const partyPending = (key, reasons = {}) =>
  Object.fromEntries(
    PARTIES.flatMap((p) =>
      ["yr1", "yr5", "yr10", "yr20"]
        .filter((h) => partyVal(key, p, h) == null)
        .map((h) => [`${p}.${h}`, reasons[h] || (h === "yr1" || h === "yr5" ? PARTY_NOT_BEFORE_YR10 : `not modeled for parties at ${HORIZON_LABEL[h]}`)]),
    ),
  );
const noModelReason = (key) => (PARTY_SERIES_FINAL.no_model[key] || "no party model").replace(/\.$/, "");
const noModelPending = (key, horizons = SHOWDOWN_HORIZONS) =>
  Object.fromEntries(PARTIES.flatMap((p) => horizons.map((h) => [`${p}.${h}`, noModelReason(key)])));
export const PARTY_METRIC_KEYS = Object.keys(PSF);
// Healthcare % of GDP at Yr 20 exists for parties only as "% below the
// extended CMS path" (no level), quoted in that cell's pending reason.
const PARTY_SHORT_NAME = { gop: "GOP", dem: "Dem", lib: "Lib", soc: "Soc" };
const HEALTH_YR20_BELOW = PARTIES.map((p) => {
  const v = PSF.healthcare?.yr20_pct_below_extended_cms_path?.[p]?.middle?.yr20;
  return typeof v === "number" ? `${PARTY_SHORT_NAME[p]} ${r1(v).toFixed(1)}% below` : null;
}).filter(Boolean).join(", ");
export const PARTY_NO_MODEL = PARTY_SERIES_FINAL.no_model;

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
      cbo: WAGE_CBO_ANNUAL, ...partyCols("wage"), rcl: h4(0.6, 1.2, 1.8, 2.6),
    },
    // Party model: annualised cumulative real wages over 10 years (Yr 10 only).
    pending: partyPending("wage", { yr20: "party model annualises the Yr 10 cumulative series only; see Purchasing Power for Yr 20" }),
    band: { rcl: { yr10: [1.4, 2.5], yr20: [2.4, 3.5] }, ...partyBands("wage") },
    tags: { rcl: "integrated audit, middle case [estimate]; Yr 1 / Yr 5 interpolated, not modeled", cbo: "derived from the cumulative CBO series" },
    notes: [
      "Baseline = CBO ECI wages and salaries ÷ CPI-U, about +0.7%/yr; Today 0.5% is the deck's figure. Reclaim = integrated audit, middle case: 1.8%/yr at Yr 10 (range 1.4–2.5) and 2.6%/yr at Yr 20 (2.4–3.5); Yr 1 / Yr 5 interpolated from today [estimate].",
      "Parties: auditor party-platform model, middle case, annualised from each platform's cumulative real-wage path over 10 years (Yr 10 only; Yr 20 is on the Purchasing Power row) [estimate].",
    ],
  },
  {
    key: "earn", label: "Avg Earnings", unit: "$K", showdown: true,
    today: 62, source: "integrated",
    values: {
      cbo: h4(63, 65, 68, 72), ...partyCols("earn"), rcl: h4(63, 68, 74, 80),
    },
    pending: partyPending("earn"),
    band: { rcl: { yr10: [70.5, 78.6], yr20: [77.2, 87.4] }, ...partyBands("earn") },
    tags: { rcl: "PAAT-42 final run, middle case, 2026 $ [estimate]; Yr 1 / Yr 5 interpolated" },
    notes: [
      "Reclaim = $62K today × (1 + cumulative real wage growth), PAAT-42 final run, middle case: $73.8K (70.5–78.6) at Yr 10 and $80.1K (77.2–87.4) at Yr 20, 2026 dollars; Today 62 and the baseline column are the deck's figures [estimate].",
      "Parties: the same definition ($62K × each platform's cumulative real wage growth), auditor party-platform model, middle case; compare parties with Reclaim on this definition, not with the deck baseline [estimate].",
    ],
  },
  {
    key: "purchasing", label: "Purchasing Power", unit: "%", showdown: true,
    today: 0, source: "integrated",
    values: {
      cbo: h4(0, -4, -8, -15), ...partyCols("purchasing"), rcl: h4(0, 10, 19, 29.2),
    },
    pending: partyPending("purchasing"),
    band: { rcl: { yr10: [13.7, 26.8], yr20: [24.5, 40.9] }, ...partyBands("purchasing") },
    tags: { rcl: "PAAT-42 final run, middle case (cumulative real wages) [estimate]; Yr 5 interpolated" },
    notes: [
      "Reclaim = cumulative real wages, PAAT-42 final run, middle case: +19.0% (13.7–26.8) at Yr 10, +29.2% (24.5–40.9) at Yr 20 [estimate]. The deck's baseline column (−8 / −15) contradicts CBO's own real-wage path (+7.2% / +14.6%) and is kept only until the row is put on one definition.",
      "Parties: cumulative real wages from today, auditor party-platform model, middle case (Yr 10 and Yr 20 only) [estimate].",
    ],
  },
  {
    key: "disc", label: "Discretionary Income", unit: "%", showdown: true,
    today: 27, source: "deck",
    values: {
      cbo: h4(27, 26, 26, 24), gop: nullRow(), dem: nullRow(), lib: nullRow(), soc: nullRow(), rcl: nullRow(),
    },
    pending: { ...noModelPending("disc"), "rcl.yr1": "no model of discretionary-income share; the tested measure is household net change (typical family +$4,220 Yr 10, +$8,208 Yr 20, middle case)", "rcl.yr5": "no model of discretionary-income share; the tested measure is household net change (typical family +$4,220 Yr 10, +$8,208 Yr 20, middle case)", "rcl.yr10": "no model of discretionary-income share; the tested measure is household net change (typical family +$4,220 Yr 10, +$8,208 Yr 20, middle case)", "rcl.yr20": "no model of discretionary-income share; the tested measure is household net change (typical family +$4,220 Yr 10, +$8,208 Yr 20, middle case)" },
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
      ...partyCols("taxrate"),
      rcl: h4(null, null, QUINTILE_TAX.yr10[MIDDLE_FIFTH_INDEX], QUINTILE_TAX.yr20[MIDDLE_FIFTH_INDEX]),
    },
    pending: {
      ...partyPending("taxrate", { yr1: "all-in rate not modeled before Year 10", yr5: "all-in rate not modeled before Year 10" }),
      "rcl.yr1": "all-in rate not modeled before Year 10",
      "rcl.yr5": "all-in rate not modeled before Year 10",
    },
    band: { rcl: { yr10: MIDDLE_FIFTH_TAX_RANGE.yr10, yr20: MIDDLE_FIFTH_TAX_RANGE.yr20 }, ...partyBands("taxrate") },
    tags: { rcl: "final Dec 4 2026 run, middle case, all federal taxes (income tax, payroll and Legacy-and-Floor Charge, FCT; after the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design, wage exemption and caregiver credit) [estimate]", cbo: "assumption: TPC 2026 current-law rate held flat" },
    notes: [
      "Total federal tax rate for the middle income fifth (income tax, payroll and Legacy-and-Floor Charge, FCT, after the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design, the wage exemption and the Ch 29 caregiver credit): 14.5% today (TPC 2026); Reclaim 15.2% at Year 10 (15.0–15.5%) and 11.8% (11.6–12.1%) at Year 20 (final Dec 4 2026 run, middle case, results_final.json) [estimate]. It rises at Year 10 because only about 40% of payroll has switched to SRAs while the Legacy-and-Floor Charge funds current retirees; by Year 20 about 94% has switched. Replaces the earlier income-tax-only rate (0.9% at Year 10).",
      "Parties: the middle fifth's all-in federal rate under each platform's tax planks, auditor party-platform model, middle case (Yr 10 and Yr 20 only). The Libertarian as-designed case balances the budget by cuts that would end most of Social Security, Medicare and Medicaid, which is why its range reaches down to 5.7% [estimate].",
    ],
  },
  // ── Savings, Poverty & Dependency ──
  {
    key: "savings", label: "Family Savings", unit: "$/yr", showdown: true,
    today: 200, source: "deck",
    values: {
      cbo: h4(200, 300, 200, -200), gop: nullRow(), dem: nullRow(), lib: nullRow(), soc: nullRow(), rcl: nullRow(),
    },
    pending: { ...noModelPending("savings"), "rcl.yr1": "not defined or modeled; measurable substitute: own SRA deposits $2,389/yr (Yr 10) and $5,544/yr (Yr 20), middle fifth", "rcl.yr5": "not defined or modeled; measurable substitute: own SRA deposits $2,389/yr (Yr 10) and $5,544/yr (Yr 20), middle fifth", "rcl.yr10": "not defined or modeled; measurable substitute: own SRA deposits $2,389/yr (Yr 10) and $5,544/yr (Yr 20), middle fifth", "rcl.yr20": "not defined or modeled; measurable substitute: own SRA deposits $2,389/yr (Yr 10) and $5,544/yr (Yr 20), middle fifth" },
  },
  {
    key: "savings_rate", label: "HH Savings Rate", unit: "%", showdown: true,
    today: 4, source: "bea",
    values: {
      cbo: h4(3.8, 3.5, 3.2, 3.0), gop: nullRow(), dem: nullRow(), lib: nullRow(), soc: nullRow(), rcl: nullRow(),
    },
    pending: { ...noModelPending("savings_rate"), "rcl.yr1": "no model; SRA prefunding raises national saving about 1–3% of GDP, roughly +1–3 points, not +9", "rcl.yr5": "no model; SRA prefunding raises national saving about 1–3% of GDP, roughly +1–3 points, not +9", "rcl.yr10": "no model; SRA prefunding raises national saving about 1–3% of GDP, roughly +1–3 points, not +9", "rcl.yr20": "no model; SRA prefunding raises national saving about 1–3% of GDP, roughly +1–3 points, not +9" },
    notes: ["Today 4% (BEA Oct 2026: 4.1%) [primary]."],
  },
  {
    key: "poverty", label: "Poverty Rate", unit: "%", invert: true, showdown: true,
    today: 10.2, source: "census",
    values: {
      cbo: h4(11, 10, 10, 10), ...partyCols("poverty"), rcl: h4(10.1, 9.6, 9.1, 8.9),
    },
    pending: partyPending("poverty"),
    band: { rcl: { yr10: [8.4, 9.5], yr20: [7.9, 9.4] }, ...partyBands("poverty") },
    tags: { rcl: "final Dec 4 2026 run, middle case, official measure [estimate]; Yr 1 / Yr 5 interpolated" },
    notes: [
      "Today 10.2% = official measure, 2025 (Census P60-290); SPM 13.1% [primary].",
      "Reclaim: final Dec 4 2026 run (results_final.json), middle case, official measure 9.1% at Yr 10 (cautious–as-designed 8.4–9.5%) and 8.9% at Yr 20 (7.9–9.4%); Yr 1 / Yr 5 on the site's interpolation convention. On the Supplemental Poverty Measure: 11.4% at Yr 10 (10.4–12.5%) and 11.2% at Yr 20 (10.1–12.4%), vs 13.1% today, with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design [estimate].",
      "Parties: official poverty measure, auditor party-platform model, middle case, held at the model's 10.2% baseline where a platform has no plank (Yr 10 and Yr 20 only); the site's baseline column is the deck's 10 [estimate].",
    ],
  },
  {
    key: "assistance", label: "Gov Assistance Recipients", unit: "M", invert: true, showdown: true,
    today: 86, source: "deck",
    values: {
      cbo: h4(85, 84, 83, 82), gop: nullRow(), dem: nullRow(), lib: nullRow(), soc: nullRow(), rcl: nullRow(),
    },
    pending: { ...noModelPending("assistance"), "rcl.yr1": "no model of recipient counts; evidence supports a decline, not a magnitude", "rcl.yr5": "no model of recipient counts; evidence supports a decline, not a magnitude", "rcl.yr10": "no model of recipient counts; evidence supports a decline, not a magnitude", "rcl.yr20": "no model of recipient counts; evidence supports a decline, not a magnitude" },
  },
  // ── Housing, Small Business & Growth ──
  {
    key: "housing", label: "Housing Affordability", unit: "Δ", showdown: true,
    today: 0, source: "deck",
    values: {
      cbo: h4(0, null, null, null), gop: h4(0, null, null, null), dem: h4(0, null, null, null),
      lib: h4(0, null, null, null), soc: h4(0, null, null, null), rcl: h4(0, null, null, null),
    },
    pending: {
      ...Object.fromEntries(["cbo", "rcl"].flatMap((p) => ["yr5", "yr10", "yr20"].map((h) => [`${p}.${h}`, "undefined index; see Housing price-to-income and payment share"]))),
      ...noModelPending("housing", ["yr5", "yr10", "yr20"]),
    },
  },
  {
    // Economy deep dive (economy#11): CBO publishes no small-business
    // projection and the former +35–55% / −5 to −15% paths had no model, so
    // every cell after Today is pending until a scored estimate exists.
    key: "smallbiz", label: "Small Business Growth", unit: "%", showdown: true,
    today: 0, source: "deck",
    values: {
      cbo: h4(0, null, null, null), gop: h4(0, null, null, null), dem: h4(0, null, null, null),
      lib: h4(0, null, null, null), soc: h4(0, null, null, null), rcl: h4(0, null, null, null),
    },
    pending: {
      "cbo.yr5": "CBO publishes no small-business projection", "cbo.yr10": "CBO publishes no small-business projection", "cbo.yr20": "CBO publishes no small-business projection",
      "rcl.yr5": "model pending", "rcl.yr10": "model pending", "rcl.yr20": "model pending",
      ...noModelPending("smallbiz", ["yr5", "yr10", "yr20"]),
    },
    notes: ["CBO does not project small-business growth, so there is no official baseline; the size of Reclaim's effect (Ch 9 compliance costs, Ch 22 emergency credit, simpler taxes) is not yet modeled [model pending]. The party model gives no number for anyone either."],
  },
  {
    key: "gdp", label: "GDP Growth", unit: "%", showdown: true,
    today: 2.4, source: "cbo",
    values: {
      cbo: h4(1.9, 1.8, 1.8, 1.6), ...partyCols("gdp"), rcl: h4(1.9, 2.0, 2.0, 2.2),
    },
    // Party model: CBO's Yr-10 growth scaled by each platform's modeled GDP
    // level gap, annualised (Yr 10 only; the Yr 20 conversion is not staged).
    pending: partyPending("gdp", { yr20: "party model stages Yr 10 annualised growth only; the Yr 20 conversion is unverified" }),
    band: { rcl: { yr10: [1.9, 2.2], yr20: [2.0, 2.5] }, ...partyBands("gdp") },
    tags: { rcl: "integrated audit, middle case [estimate]; Yr 1 = CBO, Yr 5 interpolated" },
    notes: [
      "Baseline = real GDP growth, calendar year [CBO Feb 2026]; Yr 20 = 1.6% (2046) from CBO's long-term economic projections (rates_2026-02.csv).",
      "Reclaim column = integrated audit, middle case: 2.04% a year at Yr 10 (1.89–2.22) and 2.21% at Yr 20 (1.95–2.50); GDP level +2.4% (+0.8 to +4.2%) above CBO at Yr 10 and +4.1% (+1.5 to +7.0%) at Yr 20 [estimate]. The former 3.0–4.5% had no model.",
      "Parties: CBO's 1.8%/yr compounded over 10 years, scaled by each platform's modeled GDP level gap and annualised (auditor party-platform model, middle case, Yr 10 only) [estimate].",
    ],
  },
  {
    key: "healthcare", label: "Healthcare % of GDP", unit: "%", invert: true, showdown: true,
    today: 18.7, source: "cms", baselineLabel: "CMS NHE projections",
    values: {
      cbo: h4(18.8, 19.8, null, null), ...partyCols("healthcare"), rcl: h4(18.9, 19.3, 19.7, null),
    },
    pending: {
      "cbo.yr10": "beyond CMS 2034 horizon (20.6% in 2034)",
      "cbo.yr20": "beyond CMS 2034 horizon (20.6% in 2034)",
      "rcl.yr20": "CMS path ends 2033; 7.0% (4.6–9.4%) below the extended path",
      ...partyPending("healthcare", { yr20: `CMS path ends 2033; party model gives Yr 20 only as % below the extended path (${HEALTH_YR20_BELOW}, middle case)` }),
    },
    // Integrated audit, middle case (E17): 19.7% of GDP at Yr 10 (19.2–20.1)
    // vs 21.1% on the CMS path extended past 2034; Yr 1 = CMS, Yr 5 interpolated.
    band: { rcl: { yr10: [19.2, 20.1] }, ...partyBands("healthcare") },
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
      `Parties: national health spending at Yr 10 under each platform's health planks, auditor party-platform model, middle case, against the same extended CMS path; at Yr 20 only the distance below the path is modeled (${HEALTH_YR20_BELOW}) [estimate].`,
    ],
  },
  {
    key: "unemployment", label: "Unemployment", unit: "%", invert: true, showdown: true,
    today: 4.6, source: "cbo",
    values: {
      cbo: h4(4.5, 4.3, 4.2, 4.0), ...partyCols("unemployment"), rcl: h4(4.5, 4.2, 3.8, 3.6),
    },
    pending: partyPending("unemployment"),
    band: { rcl: { yr10: [3.6, 4.0], yr20: [3.4, 3.8] }, ...partyBands("unemployment") },
    tags: { rcl: "integrated audit, middle case [estimate]; Yr 1 = CBO, Yr 5 interpolated" },
    notes: [
      "Baseline [CBO Feb 2026]: 4.6% (2026), 4.5% (2027), 4.3% (2031), 4.2% (2036), 4.0% (2046, long-term file). Employment chart = 100 − this value.",
      "Reclaim column = integrated audit, middle case: 3.78% (3.57–3.97) at Yr 10 and 3.60% (3.40–3.79) at Yr 20, with a 3.4% floor; better job matching (portable benefits, benefit-cliff tapers, job placement, First Rung) [estimate].",
      "Parties: auditor party-platform model, middle case, held at CBO (4.2% / 4.0%) where a platform has no labor-market plank (Yr 10 and Yr 20 only) [estimate].",
    ],
  },
  // ── Fiscal Health, Trust & Freedom ──
  {
    key: "debt", label: "Debt-to-GDP", unit: "%", invert: true, showdown: true,
    today: 100.6, source: "cbo", baselineLabel: "CBO Baseline",
    values: {
      cbo: h5(102.1, 109.6, 120.2, 131.7, 144.5), ...partyCols("debt"),
      rcl: h5(101.7, 109.1, 108.6, 111.5, 116.9),
    },
    // Final Dec 4 2026 run (results_final.json scoreboard.debt), middle case, cautious–as-designed range.
    band: { rcl: { yr5: [105.8, 112.0], yr10: [98.2, 117.7], yr15: [92.0, 128.5], yr20: [86.6, 143.9] }, ...partyBands("debt") },
    tags: { rcl: "integrated audit, middle case [estimate]" },
    notes: [
      "Reclaim: integrated fiscal model, middle case, final Dec 4 2026 run with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design (results_final.json): 101.7% of GDP at Yr 1, 109.1% at Yr 5 (105.8–112.0), 108.6% at Yr 10 (98.2–117.7), 111.5% at Yr 15 (92.0–128.5) and 116.9% at Yr 20 (86.6–143.9), vs CBO 120.2% at Yr 10 and 144.5% at Yr 20 [estimate].",
      "Parties: each platform's fiscal path from the auditor party-platform model, middle case, Yr 1 to Yr 20. Socialist/DSA debt passes 200% of GDP (the model's debt links are clipped there, so read those cells as much worse, not precise); the Libertarian as-designed case balances the budget by cuts that would end most of Social Security, Medicare and Medicaid [estimate].",
    ],
  },
  {
    key: "deficit", label: "Deficit % of GDP", unit: "%", invert: true, showdown: true,
    today: 5.8, source: "cbo", baselineLabel: "CBO Baseline",
    values: {
      cbo: h5(5.7, 5.9, 6.7, 7.0, 7.7), ...partyCols("deficit"),
      rcl: h5(5.4, 1.8, 3.2, 3.7, 4.3),
    },
    // Final Dec 4 2026 run (results_final.json scoreboard.deficit), middle case, cautious–as-designed range.
    band: { rcl: { yr5: [0.7, 2.7], yr10: [1.3, 4.8], yr20: [1.2, 7.1] }, ...partyBands("deficit") },
    tags: { rcl: "integrated audit, middle case [estimate]" },
    notes: [
      "Reclaim: integrated fiscal model, middle case, final Dec 4 2026 run with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design (results_final.json): 5.4% of GDP at Yr 1, 1.8% at Yr 5 (0.7–2.7), 3.2% at Yr 10 (1.3–4.8), 3.7% at Yr 15 and 4.3% at Yr 20 (1.2–7.1). The Yr 5 dip is the FCT arriving before the Legacy-and-Floor Charge. Positive = deficit [estimate].",
      "Parties: each platform's fiscal path from the auditor party-platform model, middle case, Yr 1 to Yr 20; the Socialist/DSA deficit passes 20% of GDP by Yr 10 and its debt links are clipped, so read it as much worse, not precise [estimate].",
    ],
  },
  {
    // Redefined per Xander (Dec 4): essential costs as a share of income,
    // Today = 100. The household rollup (household#5–#8, Dec 2026) found no
    // cost-of-living model behind the $85K-table index and CBO publishes no
    // such index; the integrated model now gives Yr 10 and Yr 20 (PAAT-42
    // final run), Years 1 and 5 stay pending. The table arithmetic
    // (burdenIndex) is kept in households.js for the recompute.
    key: "col", label: "Cost of Living (burden)", unit: "idx", invert: true, showdown: true,
    today: 100, source: "integrated",
    baselineLabel: "CBO path = 100",
    values: {
      cbo: h4(100, 100, 100, 100), ...partyCols("col"),
      rcl: h4(null, null, 96.9, 92.6),
    },
    pending: {
      ...partyPending("col", { yr1: "not modeled before Year 10", yr5: "not modeled before Year 10" }),
      "rcl.yr1": "not modeled before Year 10", "rcl.yr5": "not modeled before Year 10",
    },
    band: { rcl: { yr10: [94.4, 99.1], yr20: [88.9, 94.3] }, ...partyBands("col") },
    tags: { rcl: "PAAT-42 final run, middle case [estimate]" },
    notes: [
      "Index = essential costs (BLS CEX, middle fifth) over after-tax income, CBO path = 100. Reclaim = PAAT-42 final run (Survival Deduction design D, its offsets and the Ch 31 Raise Credit final design), middle case: 96.9 at Yr 10 (94.4–99.1) and 92.6 at Yr 20 (88.9–94.3) [estimate]. The former series came from the unscored Feb 2026 $85K table.",
      "Parties: the same index under each platform's planks, auditor party-platform model, middle case (Yr 10 and Yr 20 only) [estimate].",
    ],
  },
  {
    // Gov Trust Tier B (decided 4 Dec 2026): status quo flat at 17–18%;
    // Reclaim = integrated middle case, range 22–43% at Yr 10 and 23–39% at
    // Yr 20 (government-trust#20–#28). Parties: the same trust chain applied
    // to each platform's planks (auditor party-platform model), Yr 10 and
    // Yr 20 only; they move little from the 18% status quo.
    key: "trust", label: "Trust in Government", unit: "%", showdown: true,
    today: 17, source: "pew", baselineLabel: "Status Quo",
    values: {
      cbo: h5(17, 18, 18, 18, 18), ...partyCols("trust"), rcl: h4(18, 24, 31, 29),
    },
    pending: partyPending("trust"),
    band: { rcl: { yr10: [22, 43], yr20: [23, 39] }, ...partyBands("trust") },
    tags: {
      rcl: "integrated audit, middle case [estimate]; above the cautious 22% the gain rests on an assumed strong-economy effect; Yr 1 / Yr 5 interpolated",
    },
    notes: [
      "Today 17% (Pew, Sept 2025) [primary]. Status quo: flat 17–18% (Pew has stayed in a 15–24% range since 2007). Reclaim = integrated audit, middle case: 31% at Yr 10 (22–43%) and 29% at Yr 20 (23–39%); the cautious case is the gov-trust scenario's 22% [estimate].",
      "Trust measured as % of adults who trust the federal government in Washington to do what is right 'most of the time' or 'just about always' — the Pew/National Election Studies question (17% in Sept 2025; Gallup's different questions read 38% for domestic problems and 32% for Congress). Reclaim path is a scenario (analyst judgment bounded by cited studies), not a measured effect.",
      "Parties: the same trust chain applied to each platform's planks, auditor party-platform model, middle case (Yr 10 and Yr 20 only); the GOP path is held at the 18% status quo where it has no plank [estimate].",
    ],
  },
  {
    key: "freedom", label: "Freedom Index", unit: "", showdown: true,
    today: 50, source: "deck",
    values: {
      cbo: h4(50, 50, 48, 45), gop: nullRow(), dem: nullRow(), lib: nullRow(), soc: nullRow(), rcl: nullRow(),
    },
    pending: { ...noModelPending("freedom"), "rcl.yr1": "not a measurable outcome; no defined index", "rcl.yr5": "not a measurable outcome; no defined index", "rcl.yr10": "not a measurable outcome; no defined index", "rcl.yr20": "not a measurable outcome; no defined index" },
  },
  {
    // Removed from the showdown (household rollup §5, 4 Dec 2026): a return
    // assumption is not an outcome, and no platform can promise one.
    key: "sp500", label: "S&P 500 Return", unit: "%", showdown: false,
    today: null, source: "deck",
    values: {
      cbo: h4(7.0, 7.0, 7.0, 7.0), gop: nullRow(), dem: nullRow(), lib: nullRow(), soc: nullRow(), rcl: nullRow(),
    },
    pending: { ...noModelPending("sp500"), "rcl.yr1": "stock returns are not a policy outcome; row dropped by decision", "rcl.yr5": "stock returns are not a policy outcome; row dropped by decision", "rcl.yr10": "stock returns are not a policy outcome; row dropped by decision", "rcl.yr20": "stock returns are not a policy outcome; row dropped by decision" },
    notes: [
      "CBO does not project equity returns — the baseline column is the deck's status-quo assumption, not a CBO figure. S&P 500 1928–2025: 10.0% nominal, 6.8% real a year (Damodaran, NYU Stern).",
      "Reclaim assumes no uplift: SRA inflows can lift prices while they last but lower expected returns afterward. SRA balances are projected at 4% real (2% stress, 6% optimistic) [estimate].",
    ],
  },
  {
    key: "retirement", label: "Retirement NPV", unit: "$K", showdown: true,
    today: null, source: "deck",
    values: {
      cbo: h4(300, 310, 300, 300), gop: nullRow(), dem: nullRow(), lib: nullRow(), soc: nullRow(), rcl: nullRow(),
    },
    pending: { ...noModelPending("retirement"), "rcl.yr1": "undefined NPV; see workers saving in a plan (56% today; 73.7% Yr 10, 97.1% Yr 20, projected) and the SRA balance table", "rcl.yr5": "undefined NPV; see workers saving in a plan (56% today; 73.7% Yr 10, 97.1% Yr 20, projected) and the SRA balance table", "rcl.yr10": "undefined NPV; see workers saving in a plan (56% today; 73.7% Yr 10, 97.1% Yr 20, projected) and the SRA balance table", "rcl.yr20": "undefined NPV; see workers saving in a plan (56% today; 73.7% Yr 10, 97.1% Yr 20, projected) and the SRA balance table" },
  },
  {
    key: "spending", label: "Fed Spending % of GDP", unit: "%", invert: true, showdown: true,
    today: 23.4, source: "cbo",
    values: {
      cbo: h5(23.3, 23.6, 24.4, 25.1, 26.0), ...partyCols("spending"),
      rcl: h5(23.2, 22.2, 21.7, 21.3, 21.2),
    },
    // PAAT-42 final run fiscal_path outlays (non-interest + net interest), middle case, cautious–as-designed range.
    band: { rcl: { yr5: [21.9, 22.6], yr10: [20.8, 22.5], yr15: [19.9, 22.6], yr20: [19.3, 23.1] }, ...partyBands("spending") },
    tags: { rcl: "PAAT-42 final run, middle case [estimate]" },
    notes: [
      "Reclaim: scored outlays including interest, PAAT-42 final run (Survival Deduction design D, its offsets and the Ch 31 Raise Credit final design), middle case: 21.7% of GDP at Yr 10 (20.8–22.5), 21.3% at Yr 15 and 21.2% at Yr 20 (19.3–23.1) [estimate]. The v3 staged cap (at most 20% by Year 10, 18% target by Year 20) remains the policy target; the scored path does not reach it.",
      "Parties: non-interest outlays plus net interest from each platform's modeled fiscal path, auditor party-platform model, middle case, Yr 1 to Yr 20 [estimate].",
    ],
  },

  // ── Fiscal-chart-only metrics (not part of the 22-metric scoreboard) ──
  {
    key: "healthcare_cost", label: "Healthcare Cost per Family", unit: "$K", invert: true, showdown: false,
    today: r1(KFF_2026_FAMILY_PREMIUM_K), source: "kff",
    baselineLabel: "Status Quo (KFF 2026 × CMS employer-plan growth)",
    values: {
      cbo: { yr1: healthcareCostSQ(1), yr5: healthcareCostSQ(5), yr10: healthcareCostSQ(10), yr15: healthcareCostSQ(15), yr20: healthcareCostSQ(20) },
      ...partyCols("healthcare_cost"),
      // Yr 5 = the Dec 2026 lever model; Yr 10 / Yr 20 = PAAT-42 final run; Yr 15 interpolated (footnoted).
      rcl: f4(34.8, 40.8, null, 63.7),
    },
    pending: partyPending("healthcare_cost", { yr5: PARTY_NOT_BEFORE_YR10 }),
    band: { rcl: { yr10: [39.6, 42.0], yr20: [61.7, 65.6] }, ...partyBands("healthcare_cost") },
    tags: { cbo: "estimate: 4.57%/yr CMS employer-plan spending per enrollee", rcl: "estimate: PAAT-42 final run, middle case (Yr 10, Yr 20); Yr 5 lever model, 87.5% pass-through to premiums (CBO)" },
    notes: [
      "Today $28.3K = average total family premium, employer + worker (KFF 2026: $28,303; worker share $7,471) [primary]. Status quo grows at CMS projected employer-plan spending per enrollee, 4.57%/yr 2026–34, held after 2034 → $69.2K at Year 20 [estimate].",
      "Reclaim = PAAT-42 final run, middle case: $40.8K at Yr 10 vs $44.2K on the current path (range $39.6K–$42.0K, about 7.7% below) and $63.7K at Yr 20 vs $69.2K (range $61.7K–$65.6K); Yr 5 = the Dec 2026 lever model, Yr 15 interpolated [estimate]. The worker share falls in proportion; out-of-pocket costs fall about as much as allowed prices do.",
      "Parties: the same premium path under each platform's health planks, auditor party-platform model, middle case (Yr 10 and Yr 20 only) [estimate].",
    ],
  },
  {
    key: "wages_cum", label: "Real Wage Growth (cumulative)", unit: "%", showdown: false,
    today: 0, source: "cbo", baselineLabel: "Status Quo (CBO)",
    values: {
      cbo: WAGES_CUM_CBO, ...partyCols("wages_cum"), rcl: f4(10, 19, null, 29.2),
    },
    // PAAT-42 final run, middle case: +19.0% at Yr 10 (13.7–26.8) and +29.2%
    // at Yr 20 (24.5–40.9); CBO +3.7 / +7.2 / +10.9 / +14.6. Yr 5 and Yr 15
    // interpolated on the site convention.
    pending: partyPending("wages_cum", { yr5: PARTY_NOT_BEFORE_YR10 }),
    band: { rcl: { yr10: [13.7, 26.8], yr20: [24.5, 40.9] }, ...partyBands("wages_cum") },
    tags: { "cbo.yr15": MARK.estimate, "cbo.yr20": MARK.estimate, rcl: "PAAT-42 final run, middle case [estimate]; Yr 5 and Yr 15 interpolated" },
    notes: [
      "Baseline = CBO ECI wages and salaries ÷ CPI-U, about +0.7%/yr (2027–36) [CBO]; Yr 15 and Yr 20 hold the 2036 rates [estimate].",
      "Reclaim = PAAT-42 final run, middle case: about +19% over 10 years (range +13.7% to +26.8%) and +29% over 20 years (+24.5% to +40.9%) vs CBO +7.2% and +14.6% [estimate]. The former 20-year figure in the deck had no model.",
      "Parties: cumulative real wages from today under each platform's planks, auditor party-platform model, middle case (Yr 10 and Yr 20; Yr 15 interpolated) [estimate].",
    ],
  },
  {
    key: "inflation", label: "Inflation (CPI-U)", unit: "%", invert: true, showdown: false,
    today: 3.7, source: "cbo", baselineLabel: "Status Quo (CBO)",
    values: {
      cbo: h5(2.5, 2.3, 2.3, null, null), gop: f4(null, null, null, null), dem: f4(null, null, null, null),
      lib: f4(null, null, null, null), soc: f4(null, null, null, null), rcl: f4(1.3, 1.3, 1.3, 1.3),
    },
    pending: {
      "cbo.yr15": "CBO long-term CPI-U",
      "cbo.yr20": "CBO long-term CPI-U",
      ...noModelPending("inflation", ["yr5", "yr10", "yr15", "yr20"]),
    },
    notes: ["Baseline: CBO Feb 2026 — 2.9% (2026), 2.5% (2027), 2.3% (2031–36).", "Parties: the party model has no inflation channel, so no party inflation number exists; Reclaim's line is the Ch 19 1% price path."],
  },
  {
    key: "housing_pti", label: "Housing Price-to-Income", unit: "x", invert: true, showdown: false,
    today: 4.7, source: "jchs", baselineLabel: "Status Quo (JCHS)",
    values: {
      cbo: f4(4.7, 4.7, null, null), ...partyCols("housing_pti"), rcl: f4(4.8, 4.7, 4.7, 4.7),
    },
    pending: {
      "cbo.yr15": "CBO projects 10 years only", "cbo.yr20": "CBO projects 10 years only",
      ...partyPending("housing_pti", { yr5: PARTY_NOT_BEFORE_YR10 }),
    },
    band: { rcl: { yr10: [4.6, 4.9], yr15: [4.6, 4.9], yr20: [4.6, 4.9] }, ...partyBands("housing_pti") },
    tags: { cbo: "estimate: CBO FHFA HPI ÷ CBO personal income per household", rcl: "PAAT-42 final run, middle case [estimate]: 4.70 (4.62–4.87) at Yr 10 and Yr 20" },
    notes: [
      "Today 4.7x (2025, JCHS) [primary]; 3.2x average in the 1990s. Status quo: CBO Feb 2026 FHFA house-price index +41.4% and personal income per household +40.6% over 2026–36 keep the ratio at about 4.7x [estimate].",
      "Reclaim: PAAT-42 final run, middle case, 4.70x (4.62–4.87) at Yr 10 and Yr 20 — lower rates and higher incomes push prices up; the housing gains are in payments (mortgage payment share 28.7% vs 33.0% at Yr 10) and ownership (67.1% vs 64.0%) [estimate].",
      "Parties: auditor party-platform model, middle case (Yr 10 and Yr 20; Yr 15 interpolated). A lower party ratio can come from higher mortgage rates on higher debt holding prices down, not from cheaper homes [estimate].",
    ],
  },
];

export const metricByKey = (key) => SCOREBOARD.find((m) => m.key === key);
export const SHOWDOWN_METRICS = SCOREBOARD.filter((m) => m.showdown);

// ---- cell access ----------------------------------------------------------
const isNum = (v) => typeof v === "number" && Number.isFinite(v);

export const isParty = (platform) => PARTIES.includes(platform);

// Returns { value, pending, tag, interpolated } for one platform × horizon.
// Party columns are the modeled middle case (PARTY_SERIES_FINAL); they are
// withheld as direction grades only if PARTY_NUMERIC_SHOWN is flipped back.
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
// Band per horizon for one platform (null entries where none), for the charts.
export const bandSeries = (metric, platform, horizons) => horizons.map((h) => (h === "today" ? null : bandCell(metric, platform, h)));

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
// per platform so the note stays short; platforms with the same horizons and
// reasons (the four parties, usually) share one entry.
export function pendingNotes(metric, horizons, labels) {
  const groups = new Map();
  for (const p of PLATFORM_KEYS) {
    // Withheld party columns are direction grades, not pending cells.
    if (isParty(p) && !PARTY_NUMERIC_SHOWN) continue;
    const hs = horizons.filter((h) => getCell(metric, p, h).pending && h !== "today");
    if (!hs.length) continue;
    const reasons = [...new Set(hs.map((h) => getCell(metric, p, h).pending))];
    const text = `${hs.map((h) => HORIZON_LABEL[h]).join("/")}: ${reasons.map((r) => MARK.toFill(r)).join(" ")}`;
    if (!groups.has(text)) groups.set(text, []);
    groups.get(text).push(labels[p]);
  }
  return [...groups.entries()].map(([text, ps]) => `${ps.join("/")} ${text}`);
}

// True when the party model gives this metric at least one number.
export const hasPartyNumbers = (metric) =>
  PARTY_NUMERIC_SHOWN && PARTIES.some((p) => Object.values(metric.values[p] || {}).some(isNum));

// Sources sentence for a metric.
export function sourceNote(metric) {
  const parts = [SOURCES[metric.source] || SOURCES.deck];
  if (metric.source !== "deck") parts.push(SOURCES.deck);
  if (hasPartyNumbers(metric)) parts.push(SOURCES.parties);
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
