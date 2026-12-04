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
// Party and Reclaim columns are hand-typed from "How Reclaim Delivers"
// (Feb 2026) and stay labelled "Reclaim projection, unscored".
// Yr 15 is only used by the fiscal charts; where a column has no Yr 15 it is
// interpolated linearly between Yr 10 and Yr 20 and footnoted.
import { MARK, SOURCES } from "./sources.js";
import {
  householdById,
  REFERENCE_HOUSEHOLD_ID,
  burdenIndex,
} from "./households.js";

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

// Reference household ($85K family of four) — the share-of-income cost index
// and the effective-tax-rate series come from its P&L table.
const REF = householdById(REFERENCE_HOUSEHOLD_ID);
const REF_BURDEN = burdenIndex(REF);
const refSeries = (arr) => h4(arr[1], arr[2], arr[3], arr[4]);
const NO_TABLE = "no household table for this platform under the share-of-income definition";
const noTable = (keys) =>
  Object.fromEntries(
    keys.flatMap((p) => SHOWDOWN_HORIZONS.map((h) => [`${p}.${h}`, NO_TABLE])),
  );
const PARTIES = ["gop", "dem", "lib", "soc"];
const nullRow = () => h4(null, null, null, null);

export const SCOREBOARD = [
  // ── Wages, Earnings & Spending Power ──
  {
    key: "wage", label: "Real Wage Growth", unit: "%", showdown: true,
    today: 0.5, source: "deck",
    values: {
      cbo: h4(0.5, 0.8, 0.8, 0.5), gop: h4(0.8, 1.5, 2.0, 2.0), dem: h4(1.2, 2.0, 2.2, 2.2),
      lib: h4(0.2, 1.5, 2.5, 2.8), soc: h4(2.0, 2.8, 2.0, 1.0), rcl: h4(1.0, 4.2, 4.5, 5.5),
    },
  },
  {
    key: "earn", label: "Avg Earnings", unit: "$K", showdown: true,
    today: 62, source: "deck",
    values: {
      cbo: h4(63, 65, 68, 72), gop: h4(64, 68, 73, 78), dem: h4(64, 67, 72, 76),
      lib: h4(64, 70, 76, 82), soc: h4(63, 57, 56, 58), rcl: h4(64.5, 78, 102, 138),
    },
  },
  {
    key: "purchasing", label: "Purchasing Power", unit: "%", showdown: true,
    today: 0, source: "deck",
    values: {
      cbo: h4(0, -4, -8, -15), gop: h4(0, 5, 8, 12), dem: h4(0, 6, 11, 16),
      lib: h4(0, 11, 18, 26), soc: h4(0, -8, -14, -22), rcl: h4(0, 22, 36, 40),
    },
  },
  {
    key: "disc", label: "Discretionary Income", unit: "%", showdown: true,
    today: 27, source: "deck",
    values: {
      cbo: h4(27, 26, 26, 24), gop: h4(28, 30, 32, 33), dem: h4(27, 28, 29, 28),
      lib: h4(29, 33, 36, 38), soc: h4(25, 22, 19, 15), rcl: h4(32, 39, 44, 48),
    },
  },
  {
    // Replaced per Xander (Dec 4): the former "22%" was a marginal bracket
    // labelled as an effective rate (audit P18). Effective rates are now
    // computed from the $85K household table; the party columns have no
    // household tables and stay pending.
    key: "taxrate", label: "Effective Tax Rate ($85K family)", unit: "%", invert: true, showdown: true,
    today: REF.effRate.sq[0], source: "households",
    baselineLabel: "Status Quo ($85K family table)",
    values: {
      cbo: refSeries(REF.effRate.sq), gop: nullRow(), dem: nullRow(), lib: nullRow(), soc: nullRow(),
      rcl: refSeries(REF.effRate.rcl),
    },
    pending: noTable(PARTIES),
    tags: { rcl: "estimate; unscored", cbo: "computed from the household table" },
    notes: [
      "Effective federal income tax rate for the $85K family of four, computed from the Household P&L table on this page (SQ 2.6% today; the $60K single earner pays 8.3%). Replaces the former 22% figure, which was a marginal bracket.",
    ],
  },
  // ── Savings, Poverty & Dependency ──
  {
    key: "savings", label: "Family Savings", unit: "$/yr", showdown: true,
    today: 200, source: "deck",
    values: {
      cbo: h4(200, 300, 200, -200), gop: h4(250, 2000, 3500, 5000), dem: h4(150, 1250, 2000, 2500),
      lib: h4(750, 3500, 5500, 8500), soc: h4(-250, -1000, -2000, -3500), rcl: h4(9300, 7000, 15000, 20500),
    },
  },
  {
    key: "savings_rate", label: "HH Savings Rate", unit: "%", showdown: true,
    today: 4, source: "bea",
    values: {
      cbo: h4(3.8, 3.5, 3.2, 3.0), gop: h4(4.5, 5.5, 6.5, 7.0), dem: h4(4.4, 5.2, 6.0, 6.5),
      lib: h4(5.2, 7.5, 9.5, 10.0), soc: h4(3.2, 3.0, 2.8, 2.5), rcl: h4(6.5, 9.5, 13.0, 16.5),
    },
    notes: ["Today 4% (BEA Oct 2026: 4.1%) [primary]."],
  },
  {
    key: "poverty", label: "Poverty Rate", unit: "%", invert: true, showdown: true,
    today: 10.6, source: "census",
    values: {
      cbo: h4(11, 10, 10, 10), gop: h4(11, 10, 9.5, 9.2), dem: h4(10, 9.5, 8.8, 8.0),
      lib: h4(11, 10, 10, 9.8), soc: h4(10, 9.8, 9.0, 8.5), rcl: h4(9.5, 7.8, 6.0, 4.8),
    },
    notes: ["Today 10.6% = official measure, 2024 (Census); SPM 12.9% [primary]."],
  },
  {
    key: "assistance", label: "Gov Assistance Recipients", unit: "M", invert: true, showdown: true,
    today: 86, source: "deck",
    values: {
      cbo: h4(85, 84, 83, 82), gop: h4(84, 80, 76, 72), dem: h4(85, 82, 78, 74),
      lib: h4(82, 76, 70, 64), soc: h4(88, 90, 91, 92), rcl: h4(80, 70, 58, 46),
    },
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
    key: "smallbiz", label: "Small Business Growth", unit: "%", showdown: true,
    today: 0, source: "deck",
    values: {
      cbo: h4(0, -5, -10, -15), gop: h4(0, 5, 7, 9), dem: h4(0, 4, 6, 8),
      lib: h4(0, 12, 18, 24), soc: h4(0, -10, -16, -22), rcl: h4(0, 18, 28, 38),
    },
  },
  {
    key: "gdp", label: "GDP Growth", unit: "%", showdown: true,
    today: 2.4, source: "cbo",
    values: {
      cbo: h4(1.9, 1.8, 1.8, 1.6), gop: h4(2.2, 2.8, 2.4, 2.1), dem: h4(1.8, 2.2, 2.1, 1.9),
      lib: h4(1.0, 3.0, 3.2, 3.2), soc: h4(0.2, 1.2, 1.0, 0.2), rcl: h4(1.9, 2.0, 1.9, 1.7),
    },
    tags: { rcl: "estimate: Impact deep dive lever model (range 1.6–1.8% at Yr 20)" },
    notes: [
      "Baseline = real GDP growth, calendar year [CBO Feb 2026]; Yr 20 = 1.6% (2046) from CBO's long-term economic projections (rates_2026-02.csv).",
      "Reclaim column = central estimate from the Impact deep dive lever model (SRA saving, regulation, lower borrowing, tariffs, AI rules, labor supply); range at Yr 10 is 1.8–2.0%, at Yr 20 1.6–1.8% [estimate; unscored]. The former 3.0–4.5% had no model.",
    ],
  },
  {
    key: "healthcare", label: "Healthcare % of GDP", unit: "%", invert: true, showdown: true,
    today: 18.7, source: "cms", baselineLabel: "CMS NHE projections",
    values: {
      cbo: h4(18.8, 19.8, null, null), gop: h4(18.4, 17.8, 17.3, 17.0), dem: h4(18.8, 18.4, 17.8, 17.3),
      lib: h4(18.0, 17.0, 16.2, 15.5), soc: h4(19.2, 19.5, 19.8, 20.0), rcl: h4(18.8, 19.4, 20.3, null),
    },
    pending: {
      "cbo.yr10": "beyond CMS 2034 horizon (20.6% in 2034)",
      "cbo.yr20": "beyond CMS 2034 horizon (20.6% in 2034)",
      "rcl.yr20": "beyond CMS horizon; lever model about 4.1% below baseline (1.4% to 7.6%)",
    },
    tags: {
      "cbo.yr5": "estimate: interpolated 2027–2033",
      rcl: "estimate: lever model on the decided design (state opt-in global budgets); 13–15% stays a target",
    },
    notes: [
      "Baseline is CMS NHE 2025–34, not CBO: 18.7% (2026p), 18.8% (2027p), 19.8% (2031p), 20.6% (2034p).",
      "Reclaim = lever model on the decided design, including the brand-drug reference price, Medicare Advantage coding fix, site-neutral pay with a public-money price ceiling, and Medicare savings-sharing for states that adopt global budgets: about 1.9% below the CMS path at Yr 5 and 3.8% at Yr 10 (range 1.3% to 7.2%) [estimate]. A healthcare share of 13–15% of GDP needs a 27–34% cut from the 2034 share.",
    ],
  },
  {
    key: "unemployment", label: "Unemployment", unit: "%", invert: true, showdown: true,
    today: 4.6, source: "cbo",
    values: {
      cbo: h4(4.5, 4.3, 4.2, 4.0), gop: h4(4.3, 4.0, 3.8, 3.6), dem: h4(4.4, 4.2, 4.0, 3.8),
      lib: h4(4.6, 3.8, 3.5, 3.2), soc: h4(4.8, 5.2, 5.5, 5.8), rcl: h4(4.5, 4.2, 4.0, 3.8),
    },
    tags: { rcl: "estimate: Impact deep dive (range 3.6–4.0% at Yr 20)" },
    notes: [
      "Baseline [CBO Feb 2026]: 4.6% (2026), 4.5% (2027), 4.3% (2031), 4.2% (2036), 4.0% (2046, long-term file). Employment chart = 100 − this value.",
      "Reclaim column = estimate: CBO path less 0.1–0.4 pt from better job matching (portable benefits, benefit-cliff tapers, job placement). Unemployment held far below CBO's sustainable rate would push inflation off the 1% price path (Ch 19) [estimate; unscored].",
    ],
  },
  // ── Fiscal Health, Trust & Freedom ──
  {
    key: "debt", label: "Debt-to-GDP", unit: "%", invert: true, showdown: true,
    today: 100.6, source: "cbo", baselineLabel: "CBO Baseline",
    values: {
      cbo: h5(102.1, 109.6, 120.2, 131.7, 144.5), gop: h4(100, 105, 110, 145), dem: h4(103, 112, 122, 163),
      lib: h4(99, 95, 87, 73), soc: h4(106, 122, 138, 188),
      rcl: h5(101.5, 103.5, 92.5, 84.6, 75.6),
    },
    tags: { rcl: MARK.illustration },
    notes: [
      "Reclaim: auditor lever model, central case with the spending cap enforced (20% by Yr 10, 18% by Yr 20), Legacy-and-Floor Charge and SRA flows included, 1% price path. On identified savings alone: ~103% (Yr 10), ~110% (Yr 20); full range 56–152% at Yr 20 [estimate].",
    ],
  },
  {
    key: "deficit", label: "Deficit % of GDP", unit: "%", invert: true, showdown: true,
    today: 5.8, source: "cbo", baselineLabel: "CBO Baseline",
    values: {
      cbo: h5(5.7, 5.9, 6.7, 7.0, 7.7), gop: h4(5.8, 6.5, 7.5, 9.0), dem: h4(6.5, 7.2, 8.8, 11.0),
      lib: h4(5.5, 4.8, 3.5, 2.5), soc: h4(7.5, 8.5, 10.0, 12.0),
      rcl: h5(5.2, 0.3, 0.2, 0.9, 0.0),
    },
    tags: { rcl: MARK.illustration },
    notes: [
      "Reclaim: auditor lever model with the cap enforced (see Debt-to-GDP); on identified savings alone 2.5% (Yr 10) and 4.3% (Yr 20). Positive = deficit [estimate].",
    ],
  },
  {
    // Redefined per Xander (Dec 4): essential costs as a share of income,
    // Today = 100, computed from the $85K household table (audit P34).
    key: "col", label: "Cost of Living (burden)", unit: "idx", invert: true, showdown: true,
    today: 100, source: "households",
    baselineLabel: "Status Quo ($85K family table)",
    values: {
      cbo: refSeries(REF_BURDEN.sq), gop: nullRow(), dem: nullRow(), lib: nullRow(), soc: nullRow(),
      rcl: refSeries(REF_BURDEN.rcl),
    },
    pending: noTable(PARTIES),
    tags: { rcl: "estimate; unscored", cbo: "computed from the household table" },
    notes: [
      "Index = essential costs as a share of income, Today = 100, computed from the $85K household table on this page. Prices still rise along the 1%-a-year price-level path (Ch 19); the index measures burden, not prices.",
    ],
  },
  {
    key: "trust", label: "Trust in Government", unit: "%", showdown: true,
    today: 17, source: "pew",
    values: {
      cbo: h4(20, 20, 18, 15), gop: h4(21, 25, 27, 28), dem: h4(21, 24, 26, 27),
      lib: h4(20, 22, 24, 26), soc: h4(20, 25, 27, 27), rcl: h4(25, 36, 45, 52),
    },
    notes: ["Today 17% (Pew, Sept 2025) [primary]."],
  },
  {
    key: "freedom", label: "Freedom Index", unit: "", showdown: true,
    today: 50, source: "deck",
    values: {
      cbo: h4(50, 50, 48, 45), gop: h4(53, 56, 59, 61), dem: h4(49, 49, 50, 52),
      lib: h4(61, 66, 70, 75), soc: h4(45, 43, 41, 38), rcl: h4(64, 72, 80, 87),
    },
  },
  {
    key: "sp500", label: "S&P 500 Return", unit: "%", showdown: true,
    today: null, source: "deck",
    values: {
      cbo: h4(7.0, 7.0, 7.0, 7.0), gop: h4(7.2, 7.5, 7.8, 8.0), dem: h4(7.0, 7.2, 7.5, 7.5),
      lib: h4(7.5, 8.0, 8.5, 9.0), soc: h4(6.0, 5.5, 5.0, 4.5), rcl: h4(7.0, 7.0, 7.0, 7.0),
    },
    tags: { rcl: "no return uplift assumed" },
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
      lib: h4(320, 400, 500, 650), soc: h4(280, 260, 220, 180), rcl: h4(350, 480, 650, 750),
    },
  },
  {
    key: "spending", label: "Fed Spending % of GDP", unit: "%", invert: true, showdown: true,
    today: 23.4, source: "cbo",
    values: {
      cbo: h5(23.3, 23.6, 24.4, 25.1, 26.0), gop: h4(23.5, 22.5, 21.5, 20.5), dem: h4(24.5, 24.0, 23.5, 23.0),
      lib: h4(22.0, 20.0, 18.0, 16.0), soc: h4(26.0, 28.0, 30.0, 32.0),
      rcl: h5(23.0, 21.7, 20.0, 19.0, 18.0),
    },
    tags: {
      "rcl.yr5": "estimate: straight line 23.35 → 20",
      "rcl.yr10": "ceiling",
      "rcl.yr15": "estimate: straight line",
      "rcl.yr20": "target; ceiling 20%",
    },
    notes: [
      "Reclaim: at most 20% of GDP by Year 10 (ceiling); 20% ceiling with an 18% target by Year 20 (v3 staged cap). Yr 5 and Yr 15 are straight-line interpolations [estimate].",
      "Bottom-up estimate for Year 20: 15.9–23.7% of GDP, moderate 19.5% [estimate].",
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
      rcl: f4(34.8, 42.7, 53.3, 66.7),
    },
    tags: { cbo: "estimate: 4.57%/yr CMS employer-plan spending per enrollee", rcl: "estimate: lever model, 87.5% pass-through to premiums (CBO)" },
    notes: [
      "Today $28.3K = average total family premium, employer + worker (KFF 2026: $28,303; worker share $7,471) [primary]. Status quo grows at CMS projected employer-plan spending per enrollee, 4.57%/yr 2026–34, held after 2034 → $69.2K at Year 20 [estimate].",
      "Reclaim = lever model: premiums about 3.4% below the status quo at Year 10 and 3.6% at Year 20 (range 1.0% to 6.9%) [estimate]. The worker share falls in proportion; out-of-pocket costs fall about as much as allowed prices do.",
    ],
  },
  {
    key: "wages_cum", label: "Real Wage Growth (cumulative)", unit: "%", showdown: false,
    today: 0, source: "cbo", baselineLabel: "Status Quo (CBO)",
    values: {
      cbo: h5(0.8, 3.7, 7.2, 10.9, 14.6), gop: f4(8, 18, 28, 38), dem: f4(10, 22, 34, 46),
      lib: f4(8, 22, 38, 55), soc: f4(12, 24, 30, 32), rcl: f4(20, 50, 85, 120),
    },
    tags: { "cbo.yr15": MARK.estimate, "cbo.yr20": MARK.estimate },
    notes: [
      "Baseline = CBO ECI wages and salaries ÷ CPI-U, about +0.7%/yr (2027–36) [CBO]; Yr 15 and Yr 20 hold the 2036 rates [estimate].",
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
      lib: f4(null, null, null, null), soc: f4(null, null, null, null), rcl: f4(4.7, 4.7, null, null),
    },
    pending: {
      "cbo.yr15": "CBO projects 10 years only", "cbo.yr20": "CBO projects 10 years only",
      "rcl.yr15": "scored housing model", "rcl.yr20": "scored housing model",
      ...Object.fromEntries(["gop", "dem", "lib", "soc"].flatMap((p) => ["yr5", "yr10", "yr15", "yr20"].map((h) => [`${p}.${h}`, "no scored projection"]))),
    },
    tags: { cbo: "estimate: CBO FHFA HPI ÷ CBO personal income per household", rcl: "estimate: evidence range 4.6–5.0x at Yr 10" },
    notes: [
      "Today 4.7x (2025, JCHS) [primary]; 3.2x average in the 1990s. Status quo: CBO Feb 2026 FHFA house-price index +41.4% and personal income per household +40.6% over 2026–36 keep the ratio at about 4.7x [estimate].",
      "Reclaim Yr 10: central 4.7x, range 4.6–5.0x; the levers mainly lower payments (P&I on a median home about 30% of income vs 33% status quo) [estimate]. Party paths were hand-typed deck values with no model and are withheld under the same standard.",
    ],
  },
];

export const metricByKey = (key) => SCOREBOARD.find((m) => m.key === key);
export const SHOWDOWN_METRICS = SCOREBOARD.filter((m) => m.showdown);

// ---- cell access ----------------------------------------------------------
const isNum = (v) => typeof v === "number" && Number.isFinite(v);

// Returns { value, pending, tag, interpolated } for one platform × horizon.
export function getCell(metric, platform, horizon) {
  const tag = metric.tags?.[`${platform}.${horizon}`] ?? metric.tags?.[platform] ?? null;
  if (horizon === "today") {
    return { value: metric.today ?? null, pending: metric.today == null ? "no Today value" : null, tag: null, interpolated: false };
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
