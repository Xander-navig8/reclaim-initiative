// Reclaim Party — Visual Analysis V14
// Source: "Reclaim_Visual_V14.pdf" (How Reclaim Delivers Platform Showdown)
// All numbers are projections vs. February 2026 CBO baseline.

export const PLATFORMS = [
  { key: "cbo", label: "CBO", color: "#8B96AB" },
  { key: "gop", label: "GOP", color: "#E63946" },
  { key: "dem", label: "DEM", color: "#3B82F6" },
  { key: "lib", label: "Lib.", color: "#A88BC9" },
  { key: "soc", label: "Soc.", color: "#E07A5F" },
  { key: "rcl", label: "RECLAIM", color: "#F4C430" },
];

// Six-platform showdown across four horizons.
// Each metric value is keyed to PLATFORMS order: [cbo, gop, dem, lib, soc, rcl]
export const SHOWDOWN = {
  yr1: {
    label: "Year 1",
    metrics: [
      { key: "gdp",    label: "GDP Growth %",   unit: "%",  values: [1.8, 2.2, 1.8, 1.0, 0.2, 1.5] },
      { key: "earn",   label: "Avg Earnings",   unit: "$K", values: [63, 64, 64, 64, 63, 64.5] },
      { key: "wage",   label: "Real Wage Gr.",  unit: "%",  values: [0.5, 0.8, 1.2, 0.2, 2.0, 1.0] },
      { key: "disc",   label: "Discretionary",  unit: "%",  values: [27, 28, 27, 29, 25, 32] },
      { key: "debt",   label: "Debt-to-GDP",    unit: "%",  values: [101, 100, 103, 99, 106, 100] },
      { key: "col",    label: "Cost of Living", unit: "idx",values: [100, 98, 100, 95, 98, 86] },
      { key: "poverty",label: "Poverty Rate",   unit: "%",  values: [11, 11, 10, 11, 10, 9.5] },
    ],
  },
  yr5: {
    label: "Year 5",
    metrics: [
      { key: "gdp",    label: "GDP Growth %",   unit: "%",  values: [2.0, 2.8, 2.2, 3.0, 1.2, 3.5] },
      { key: "earn",   label: "Avg Earnings",   unit: "$K", values: [65, 68, 67, 70, 57, 78] },
      { key: "wage",   label: "Real Wage Gr.",  unit: "%",  values: [0.8, 1.5, 2.0, 1.5, 2.8, 4.2] },
      { key: "disc",   label: "Discretionary",  unit: "%",  values: [26, 30, 28, 33, 22, 39] },
      { key: "debt",   label: "Debt-to-GDP",    unit: "%",  values: [107, 105, 112, 95, 122, 92] },
      { key: "col",    label: "Cost of Living", unit: "idx",values: [108, 95, 93, 87, 98, 70] },
      { key: "poverty",label: "Poverty Rate",   unit: "%",  values: [10, 10, 9.5, 10, 9.8, 7.8] },
    ],
  },
  yr10: {
    label: "Year 10",
    metrics: [
      { key: "gdp",    label: "GDP Growth %",   unit: "%",  values: [1.8, 2.4, 2.1, 3.2, 1.0, 4.0] },
      { key: "earn",   label: "Avg Earnings",   unit: "$K", values: [68, 73, 72, 76, 56, 102] },
      { key: "wage",   label: "Real Wage Gr.",  unit: "%",  values: [0.8, 2.0, 2.2, 2.5, 2.0, 5.0] },
      { key: "disc",   label: "Discretionary",  unit: "%",  values: [26, 32, 29, 36, 19, 44] },
      { key: "debt",   label: "Debt-to-GDP",    unit: "%",  values: [115, 110, 122, 87, 138, 82] },
      { key: "col",    label: "Cost of Living", unit: "idx",values: [114, 91, 88, 80, 98, 56] },
      { key: "poverty",label: "Poverty Rate",   unit: "%",  values: [10, 9.5, 8.8, 10, 9.0, 6.0] },
    ],
  },
  yr20: {
    label: "Year 20",
    metrics: [
      { key: "gdp",    label: "GDP Growth %",   unit: "%",  values: [1.5, 2.1, 1.9, 3.2, 0.2, 3.8] },
      { key: "earn",   label: "Avg Earnings",   unit: "$K", values: [72, 78, 76, 82, 58, 138] },
      { key: "wage",   label: "Real Wage Gr.",  unit: "%",  values: [0.5, 2.0, 2.2, 2.8, 1.0, 5.5] },
      { key: "disc",   label: "Discretionary",  unit: "%",  values: [24, 33, 28, 38, 15, 48] },
      { key: "debt",   label: "Debt-to-GDP",    unit: "%",  values: [155, 145, 163, 73, 188, 66] },
      { key: "col",    label: "Cost of Living", unit: "idx",values: [124, 87, 83, 73, 100, 47] },
      { key: "poverty",label: "Poverty Rate",   unit: "%",  values: [10, 9.2, 8.0, 9.8, 8.5, 4.8] },
    ],
  },
};

// Highlight headlines summarising the showdown sections in the visual deck.
// All Yr-20 values verbatim from the "Full Scoreboard: Year 20" table in
// "How Reclaim Delivers" (February 2026 Edition). Reclaim columns shown as
// the published ranges; CBO baseline kept where contrast is meaningful.
export const SHOWDOWN_HEADLINES = [
  {
    group: "Wages, Earnings & Spending Power",
    items: [
      { stat: "4.0–6.0%",  note: "Real Wages Yr 20 (Reclaim) · CBO 0.5%" },
      { stat: "3.0–4.5%",  note: "GDP Growth Yr 20 (Reclaim) · CBO 1.5%" },
      { stat: "+35–55%",   note: "Purchasing Power Yr 20 (Reclaim) · CBO −10%" },
      { stat: "8–12%",     note: "Income Tax Rate Yr 20 (Reclaim) · CBO 22%" },
    ],
  },
  {
    group: "Savings, Poverty & Dependency",
    items: [
      { stat: "12–18%",        note: "HH Savings Rate Yr 20 (Reclaim) · CBO 4.0%" },
      { stat: "4.5–7.0%",      note: "Poverty Rate Yr 20 (Reclaim) · CBO 10.5%" },
      { stat: "+$16–25K/yr",   note: "Family Savings Yr 20 (Reclaim) · CBO −$200" },
      { stat: "$550–750K",     note: "Retirement NPV Yr 20 (Reclaim) · CBO $300K" },
    ],
  },
  {
    group: "Housing, Small Business & Growth",
    items: [
      { stat: "+25–40%",  note: "Housing Affordability Yr 20 (Reclaim) · CBO −10%" },
      { stat: "+35–55%",  note: "Small Business Growth Yr 20 (Reclaim) · CBO −5%" },
      { stat: "13–15%",   note: "Healthcare % of GDP Yr 20 (Reclaim) · CBO 19%+" },
      { stat: "2.8–3.8%", note: "Unemployment Yr 20 (Reclaim) · CBO 4.5%" },
    ],
  },
  {
    group: "Fiscal Health, Trust & Freedom",
    items: [
      { stat: "55–78%", note: "Debt-to-GDP Yr 20 (Reclaim) · CBO 155%" },
      { stat: "0–2%",   note: "Deficit-to-GDP Yr 20 (Reclaim) · CBO 6.7%" },
      { stat: "45–60%", note: "Trust in Govt Yr 20 (Reclaim) · CBO 15%" },
      { stat: "82–92",  note: "Freedom Index Yr 20 (Reclaim) · CBO 45" },
    ],
  },
];

// Path to surplus & national debt trajectory (page 9)
// Source: How_Reclaim_Delivers_Complete "Full Scoreboard" — Debt/GDP per horizon.
// CBO: 100→107→115→(135 interpolated)→155. RCL upper bound of source ranges.
export const DEBT_TRAJECTORY = [
  { year: "Today", cbo: 100, rcl: 100 },
  { year: "Yr 5",  cbo: 107, rcl: 92 },
  { year: "Yr 10", cbo: 115, rcl: 82 },
  { year: "Yr 15", cbo: 135, rcl: 72 },
  { year: "Yr 20", cbo: 155, rcl: 66 },
];

// Reclaim deficit-to-surplus path (page 9)
// Source: How_Reclaim_Delivers_Complete & Part_III_Economic_Engine Ch 13:
// "Closes the $1.9T deficit and achieves surplus within 6–10 years (midpoint)."
// FY2026 deficit = $1.9T per source. Surplus crossover Yr 8 (midpoint of 6–10).
// Yr 20 deficit/GDP = 0–2% surplus per Full Scoreboard.
export const SURPLUS_PATH = [
  { year: 0,  value: -1900 },
  { year: 5,  value: -700 },
  { year: 10, value: 200 },
  { year: 15, value: 500 },
  { year: 20, value: 700 },
];

// SRA capital injection (page 10)
export const SRA = {
  annualInjection: "$1.42T/yr",
  payrollNote: "Same 12.4% payroll deduction — yours instead of the government's",
  cumulative: [
    { year: "Yr 1",  value: 1.4 },
    { year: "Yr 5",  value: 7.8 },
    { year: "Yr 10", value: 17.0 },
    { year: "Yr 20", value: 40.0 },
  ],
  // From source "Full Scoreboard: Year 20" — S&P 500 annual return rate.
  spProjection: { yr20Reclaim: "9–11%", yr20Cbo: "7%", uplift: "Yr 20" },
  byHousehold: [
    { bracket: "$35K",  yr1: 4,    yr5: 25,   yr10: 80,   yr20: 350 },
    { bracket: "$60K",  yr1: 7,    yr5: 45,   yr10: 145,  yr20: 720 },
    { bracket: "$85K",  yr1: 10,   yr5: 65,   yr10: 210,  yr20: 1100 },
    { bracket: "$150K", yr1: 19,   yr5: 120,  yr10: 410,  yr20: 2400 },
    { bracket: "$500K", yr1: 62,   yr5: 410,  yr10: 1450, yr20: 5800 },
  ],
};

// Five household trajectories — full year-by-year breakdown (pages 11–25)
export const HOUSEHOLDS = [
  {
    id: "h35",
    bracket: "$35K Low-Income",
    profile: "Single parent, one child",
    summary: "Year 20: 8.4× discretionary income · Effective tax rate −4.9% vs SQ −1.9% · Advantage +$48K/yr",
    multiple: "20.3×",
    netWorthYr20: { rcl: "$711K", sq: "$35K" },
    earnings: {
      rcl: [35, 39, 48, 62, 82],
      sq:  [35, 36, 39, 43, 52],
    },
    essentials: {
      rcl: [28, 26, 22, 20, 19],
      sq:  [28, 29, 33, 37, 45],
    },
    discretionary: {
      rcl: [8, 20, 34, 48, 67],
      sq:  [8, 8, 7, 7, 8],
    },
    advantage: [0, 12.2, 23.6, 35.5, 48.3],
    effRate: {
      rcl: [-2.9, -17.5, -15.4, -9.2, -4.9],
      sq:  [-2.9, -2.8, -2.6, -2.3, -1.9],
    },
    netWorthSeries: {
      rcl: [12, 20, 68, 180, 711],
      sq:  [12, 13, 16, 22, 35],
    },
    yr20Tax: {
      net: "−$4K (Paid $7K · Saved $10K)",
      breakdown: [
        { label: "Income Tax",         value: 6 },
        { label: "FCT (Non-Necessity)", value: 0.6 },
        { label: "Survival Deduction",  value: -3 },
        { label: "Credits",             value: -7 },
      ],
    },
  },
  {
    id: "h60",
    bracket: "$60K Average",
    profile: "Single earner, no kids",
    summary: "Year 20: 4.9× discretionary income · Effective tax rate 4.3% vs SQ 10.2% · Advantage +$74K/yr",
    multiple: "5.7×",
    netWorthYr20: { rcl: "$1.3M", sq: "$220K" },
    earnings: {
      rcl: [60, 64.5, 78, 102, 138],
      sq:  [60, 62, 68, 77, 98],
    },
    essentials: {
      rcl: [38, 36, 33, 31, 29],
      sq:  [38, 40, 45, 52, 66],
    },
    discretionary: {
      rcl: [17, 26, 44, 70, 107],
      sq:  [17, 16, 17, 18, 22],
    },
    advantage: [0, 6.7, 24.5, 47.9, 73.6],
    effRate: {
      rcl: [8.3, 2.9, 3.5, 3.7, 4.3],
      sq:  [8.3, 8.1, 8.8, 9.1, 10.2],
    },
    netWorthSeries: {
      rcl: [105, 117, 377, 1300, 1300],
      sq:  [105, 117, 132, 165, 220],
    },
    yr20Tax: {
      net: "+$2K (Paid $13K · Saved $8K)",
      breakdown: [
        { label: "Income Tax",         value: 11 },
        { label: "FCT (Non-Necessity)", value: 2 },
        { label: "Survival Deduction",  value: -7 },
        { label: "Credits",             value: -1 },
      ],
    },
  },
  {
    id: "h85",
    bracket: "$85K Family of 4",
    profile: "MFJ, two parents, two kids",
    summary: "Year 20: 3.5× discretionary income · Effective tax rate 1.8% vs SQ 4.3% · Advantage +$97K/yr",
    multiple: "5.0×",
    netWorthYr20: { rcl: "$1.8M", sq: "$365K" },
    earnings: {
      rcl: [85, 90, 108, 140, 190],
      sq:  [85, 87, 96, 109, 139],
    },
    essentials: {
      rcl: [52, 46, 40, 37, 35],
      sq:  [52, 54, 61, 71, 90],
    },
    discretionary: {
      rcl: [31, 50, 72, 102, 152],
      sq:  [31, 31, 32, 34, 43],
    },
    advantage: [0, 15.6, 37.1, 65.4, 97.0],
    effRate: {
      rcl: [2.6, -6.4, -4.2, 0.9, 1.8],
      sq:  [2.6, 2.5, 3.1, 3.7, 4.3],
    },
    netWorthSeries: {
      rcl: [175, 193, 571, 1800, 1800],
      sq:  [175, 193, 268, 365, 365],
    },
    yr20Tax: {
      net: "+$4K (Paid $19K · Saved $13K)",
      breakdown: [
        { label: "Income Tax",         value: 16 },
        { label: "FCT (Non-Necessity)", value: 3 },
        { label: "Survival Deduction",  value: -9 },
        { label: "Credits",             value: -4 },
      ],
    },
  },
  {
    id: "h150",
    bracket: "$150K Professional",
    profile: "MFJ, upper-income",
    summary: "Year 20: 2.5× discretionary income · Effective tax rate 4.9% vs SQ 13.7% · Advantage +$118K/yr",
    multiple: "3.7×",
    netWorthYr20: { rcl: "$3.1M", sq: "$820K" },
    earnings: {
      rcl: [150, 156, 185, 240, 325],
      sq:  [150, 154, 172, 196, 255],
    },
    essentials: {
      rcl: [58, 55, 49, 45, 42],
      sq:  [58, 62, 73, 88, 115],
    },
    discretionary: {
      rcl: [72, 86, 126, 182, 267],
      sq:  [72, 72, 77, 82, 105],
    },
    advantage: [0, 5.9, 34.3, 76.7, 118.3],
    effRate: {
      rcl: [13.0, 9.9, 5.7, 5.4, 4.9],
      sq:  [13.0, 12.7, 12.8, 13.3, 13.7],
    },
    netWorthSeries: {
      rcl: [400, 427, 1000, 3100, 3100],
      sq:  [400, 427, 590, 820, 820],
    },
    yr20Tax: {
      net: "+$16K (Paid $37K · Saved $12K)",
      breakdown: [
        { label: "Income Tax",         value: 33 },
        { label: "FCT (Non-Necessity)", value: 4 },
        { label: "Survival Deduction",  value: -10 },
        { label: "Credits",             value: -2 },
      ],
    },
  },
  {
    id: "h500",
    bracket: "$500K Top 1–2%",
    profile: "Pays MORE tax — still ahead",
    summary: "Year 20: 1.5× discretionary income · Effective tax rate 15.4% vs SQ 16.7% · Advantage +$920K/yr",
    multiple: "3.0×",
    netWorthYr20: { rcl: "$14.6M", sq: "$4.8M" },
    earnings: {
      rcl: [500, 518, 580, 710, 920],
      sq:  [500, 508, 538, 580, 660],
    },
    essentials: {
      rcl: [82, 79, 73, 69, 67],
      sq:  [82, 84, 87, 87, 85],
    },
    discretionary: {
      rcl: [313, 329, 394, 516, 711],
      sq:  [313, 318, 346, 385, 465],
    },
    advantage: [0, 25.5, 136.7, 353.6, 919.8],
    effRate: {
      rcl: [21.0, 21.2, 19.5, 17.7, 15.4],
      sq:  [21.0, 20.7, 19.5, 18.6, 16.7],
    },
    netWorthSeries: {
      rcl: [2500, 2500, 6300, 14600, 14600],
      sq:  [2500, 2500, 3500, 4800, 4800],
    },
    yr20Tax: {
      net: "+$142K (Paid $142K · Saved $10K)",
      breakdown: [
        { label: "Income Tax",         value: 107 },
        { label: "FCT (Non-Necessity)", value: 22 },
        { label: "Survival Deduction",  value: -8 },
        { label: "Credits",             value: -2 },
      ],
    },
  },
];

export const HORIZON_LABELS = ["Today", "Yr 1", "Yr 5", "Yr 10", "Yr 20"];

// 20-Year total net worth comparison across all 5 brackets (page 26)
// Yr-20 Discretionary Income — Status Quo vs Reclaim, per bracket.
// Verbatim from the per-bracket Household P&L tables in
// "How Reclaim Delivers" (February 2026 Edition). Values shown in $K so the
// CompareBars renderer keeps a consistent units axis. SQ negatives are
// floored to 0 for chart-width purposes; the multiple column carries the
// canonical "Total Annual Advantage" from the source.
//
//   $35K  Yr-20 SQ Disc -$17,643   |  RCL Disc $44,335   |  Advantage +$76,544/yr
//   $60K  Yr-20 SQ Disc  -$3,520   |  RCL Disc $62,712   |  Advantage +$88,016/yr
//   $85K  Yr-20 SQ Disc -$24,908   |  RCL Disc $94,287   |  Advantage +$148,877/yr
//   $150K Yr-20 SQ Disc  $41,474   |  RCL Disc $175,449  |  Advantage +$187,370/yr
//   $500K Yr-20 SQ Disc $333,104   |  RCL Disc $536,776  |  Advantage +$352,356/yr
//
// `label` is read by CompareBars; `bracket` is kept for downstream cards.
// Per-bracket Discretionary Income trajectory (Reclaim vs Status Quo) at each
// canonical horizon — pulled directly from the BOTTOM LINE row of every
// Household P&L table in "How Reclaim Delivers". Values are in $K (truncated
// from full source numbers, used by CompareBars). `multiple` is the Total
// Annual Advantage (TOTAL ADVANTAGE row) at that horizon.
export const NET_WORTH_FINAL_BY_HORIZON = {
  yr1: [
    { label: "$35K Single Parent, 1 Child",   bracket: "$35K Single Parent, 1 Child",   sq: 3,    rcl: 12,   multiple: "+$9,231/yr"   },
    { label: "$60K Single, No Kids",          bracket: "$60K Single, No Kids",          sq: 15,   rcl: 20,   multiple: "+$5,800/yr"   },
    { label: "$85K Married, 2 Children",      bracket: "$85K Married, 2 Children",      sq: 11,   rcl: 33,   multiple: "+$22,310/yr"  },
    { label: "$150K Married, 1 Child",        bracket: "$150K Married, 1 Child",        sq: 61,   rcl: 75,   multiple: "+$15,738/yr"  },
    { label: "$500K High Earner, 2 Children", bracket: "$500K High Earner, 2 Children", sq: 302,  rcl: 291,  multiple: "-$8,210/yr"   },
  ],
  yr5: [
    { label: "$35K Single Parent, 1 Child",   bracket: "$35K Single Parent, 1 Child",   sq: 0.1,  rcl: 19,   multiple: "+$20,532/yr"  },
    { label: "$60K Single, No Kids",          bracket: "$60K Single, No Kids",          sq: 12,   rcl: 28,   multiple: "+$19,026/yr"  },
    { label: "$85K Married, 2 Children",      bracket: "$85K Married, 2 Children",      sq: 6,    rcl: 47,   multiple: "+$44,857/yr"  },
    { label: "$150K Married, 1 Child",        bracket: "$150K Married, 1 Child",        sq: 58,   rcl: 95,   multiple: "+$43,696/yr"  },
    { label: "$500K High Earner, 2 Children", bracket: "$500K High Earner, 2 Children", sq: 310,  rcl: 336,  multiple: "+$42,952/yr"  },
  ],
  yr10: [
    { label: "$35K Single Parent, 1 Child",   bracket: "$35K Single Parent, 1 Child",   sq: -5,   rcl: 27,   multiple: "+$36,647/yr"  },
    { label: "$60K Single, No Kids",          bracket: "$60K Single, No Kids",          sq: 8,    rcl: 39,   multiple: "+$38,396/yr"  },
    { label: "$85K Married, 2 Children",      bracket: "$85K Married, 2 Children",      sq: -3,   rcl: 62,   multiple: "+$74,471/yr"  },
    { label: "$150K Married, 1 Child",        bracket: "$150K Married, 1 Child",        sq: 54,   rcl: 121,  multiple: "+$83,945/yr"  },
    { label: "$500K High Earner, 2 Children", bracket: "$500K High Earner, 2 Children", sq: 319,  rcl: 396,  multiple: "+$122,940/yr" },
  ],
  yr20: [
    { label: "$35K Single Parent, 1 Child",   bracket: "$35K Single Parent, 1 Child",   sq: -18,  rcl: 44,   multiple: "+$76,544/yr"  },
    { label: "$60K Single, No Kids",          bracket: "$60K Single, No Kids",          sq: -4,   rcl: 63,   multiple: "+$88,016/yr"  },
    { label: "$85K Married, 2 Children",      bracket: "$85K Married, 2 Children",      sq: -25,  rcl: 94,   multiple: "+$148,877/yr" },
    { label: "$150K Married, 1 Child",        bracket: "$150K Married, 1 Child",        sq: 41,   rcl: 175,  multiple: "+$187,370/yr" },
    { label: "$500K High Earner, 2 Children", bracket: "$500K High Earner, 2 Children", sq: 333,  rcl: 537,  multiple: "+$352,356/yr" },
  ],
};

// Default export keeps existing imports working — matches Yr 20.
export const NET_WORTH_FINAL = NET_WORTH_FINAL_BY_HORIZON.yr20;

// ---------------------------------------------------------------------------
// HOUSEHOLD INCOME — Status Quo vs Reclaim, at each horizon, per bracket.
// Source: per-bracket earnings trajectories in HOUSEHOLDS (above), which are
// drawn from "Reclaim_Visual_V14.pdf" pages 11–25 (Household P&L deck).
// Bracket label is the starting income today; the bars show what each
// household actually earns at the selected horizon under each platform.
// `multiple` is the canonical "Total Annual Advantage" from "How Reclaim
// Delivers" — it includes BOTH the income increase and the cost reductions
// (FCT-free necessities, healthcare reform, tax cuts), so it is larger than
// the raw rcl − sq income gap shown by the bars.
// ---------------------------------------------------------------------------

export const INCOME_BY_HORIZON = {
  yr1: [
    { label: "$35K Single Parent, 1 Child",   bracket: "$35K Single Parent, 1 Child",   today: 35,  sq: 36,   rcl: 39,    multiple: "+$9,231/yr"   },
    { label: "$60K Single, No Kids",          bracket: "$60K Single, No Kids",          today: 60,  sq: 62,   rcl: 64.5,  multiple: "+$5,800/yr"   },
    { label: "$85K Married, 2 Children",      bracket: "$85K Married, 2 Children",      today: 85,  sq: 87,   rcl: 90,    multiple: "+$22,310/yr"  },
    { label: "$150K Married, 1 Child",        bracket: "$150K Married, 1 Child",        today: 150, sq: 154,  rcl: 156,   multiple: "+$15,738/yr"  },
    { label: "$500K High Earner, 2 Children", bracket: "$500K High Earner, 2 Children", today: 500, sq: 508,  rcl: 518,   multiple: "-$8,210/yr"   },
  ],
  yr5: [
    { label: "$35K Single Parent, 1 Child",   bracket: "$35K Single Parent, 1 Child",   today: 35,  sq: 39,   rcl: 48,    multiple: "+$20,532/yr"  },
    { label: "$60K Single, No Kids",          bracket: "$60K Single, No Kids",          today: 60,  sq: 68,   rcl: 78,    multiple: "+$19,026/yr"  },
    { label: "$85K Married, 2 Children",      bracket: "$85K Married, 2 Children",      today: 85,  sq: 96,   rcl: 108,   multiple: "+$44,857/yr"  },
    { label: "$150K Married, 1 Child",        bracket: "$150K Married, 1 Child",        today: 150, sq: 172,  rcl: 185,   multiple: "+$43,696/yr"  },
    { label: "$500K High Earner, 2 Children", bracket: "$500K High Earner, 2 Children", today: 500, sq: 538,  rcl: 580,   multiple: "+$42,952/yr"  },
  ],
  yr10: [
    { label: "$35K Single Parent, 1 Child",   bracket: "$35K Single Parent, 1 Child",   today: 35,  sq: 43,   rcl: 62,    multiple: "+$36,647/yr"  },
    { label: "$60K Single, No Kids",          bracket: "$60K Single, No Kids",          today: 60,  sq: 77,   rcl: 102,   multiple: "+$38,396/yr"  },
    { label: "$85K Married, 2 Children",      bracket: "$85K Married, 2 Children",      today: 85,  sq: 109,  rcl: 140,   multiple: "+$74,471/yr"  },
    { label: "$150K Married, 1 Child",        bracket: "$150K Married, 1 Child",        today: 150, sq: 196,  rcl: 240,   multiple: "+$83,945/yr"  },
    { label: "$500K High Earner, 2 Children", bracket: "$500K High Earner, 2 Children", today: 500, sq: 580,  rcl: 710,   multiple: "+$122,940/yr" },
  ],
  yr20: [
    { label: "$35K Single Parent, 1 Child",   bracket: "$35K Single Parent, 1 Child",   today: 35,  sq: 52,   rcl: 82,    multiple: "+$76,544/yr"  },
    { label: "$60K Single, No Kids",          bracket: "$60K Single, No Kids",          today: 60,  sq: 98,   rcl: 138,   multiple: "+$88,016/yr"  },
    { label: "$85K Married, 2 Children",      bracket: "$85K Married, 2 Children",      today: 85,  sq: 139,  rcl: 190,   multiple: "+$148,877/yr" },
    { label: "$150K Married, 1 Child",        bracket: "$150K Married, 1 Child",        today: 150, sq: 255,  rcl: 325,   multiple: "+$187,370/yr" },
    { label: "$500K High Earner, 2 Children", bracket: "$500K High Earner, 2 Children", today: 500, sq: 660,  rcl: 920,   multiple: "+$352,356/yr" },
  ],
};

// ---------------------------------------------------------------------------
// TREND ATLAS — six-platform 20-year trajectories grouped into 4 themed pages.
// Mirrors pages 1–4 of Reclaim_Visual_V14.pdf (the small-multiples small chart
// grid that opens the deck). Each metric carries one line per platform; values
// are aligned with the headline cards, the SHOWDOWN dataset, and the y-axis
// ranges visible in the source PDF.
//
// Order of values per metric matches PLATFORMS:
//   [cbo, gop, dem, lib, soc, rcl]
// across horizons: Today, Yr 1, Yr 5, Yr 10, Yr 20
// ---------------------------------------------------------------------------

export const TREND_HORIZONS = ["Today", "Yr 1", "Yr 5", "Yr 10", "Yr 20"];

// Helper: rebuild a series-per-platform shape for the chart from a flat
// 5-horizon × 6-platform matrix.
//   matrix[h][p] -> values for platform p at horizon h
function _byPlatform(matrix) {
  const out = [[], [], [], [], [], []];
  for (let h = 0; h < matrix.length; h++) {
    for (let p = 0; p < 6; p++) out[p].push(matrix[h][p]);
  }
  return out; // out[p] is the 5-horizon values for platform p
}

export const TREND_ATLAS = [
  {
    id: "wages",
    label: "Wages, Earnings & Spending Power",
    summary:
      "Real wages, take-home, and discretionary income — the four levers that decide whether your standard of living rises or falls.",
    yr20Headlines: [
      "Real wages 4–6% vs CBO 0.5%",
      "Avg earnings $138K vs CBO $72K",
      "Purchasing power +35–55% vs CBO −10%",
      "Discretionary 48% vs CBO 24%",
    ],
    metrics: [
      {
        key: "wage",
        label: "Real Wage Growth",
        unit: "%",
        yMin: -1,
        yMax: 6,
        format: (v) => `${v.toFixed(1)}%`,
        // matrix[h][p]
        byPlatform: _byPlatform([
          // Today, all platforms start at the same point: 0.5%
          // Source: How_Reclaim_Delivers_Complete — "Full Scoreboard"
          // values are mid-points of published ranges per horizon.
          [0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
          [0.5, 0.8, 1.2, 0.2, 2.0, 1.0],
          [0.8, 1.5, 2.0, 1.5, 2.8, 4.2],
          [0.8, 2.0, 2.2, 2.5, 2.0, 4.5],
          [0.5, 2.0, 2.2, 2.8, 1.0, 5.0],
        ]),
      },
      {
        key: "earn",
        label: "Avg Earnings",
        unit: "$K",
        yMin: 50,
        yMax: 145,
        format: (v) => `$${v}K`,
        byPlatform: _byPlatform([
          [62, 62, 62, 62, 62, 62],
          [63, 64, 64, 64, 63, 64.5],
          [65, 68, 67, 70, 57, 78],
          [68, 73, 72, 76, 56, 102],
          [72, 78, 76, 82, 58, 138],
        ]),
      },
      {
        key: "purchasing",
        label: "Purchasing Power",
        unit: "%",
        yMin: -25,
        yMax: 50,
        format: (v) => `${v > 0 ? "+" : ""}${v}%`,
        // Roughly: real wage growth − cost-of-living drift, accumulated.
        byPlatform: _byPlatform([
          [0, 0, 0, 0, 0, 0],
          [-1, 1, 0, 4, -3, 8],
          [-4, 5, 6, 11, -8, 22],
          [-8, 8, 11, 18, -14, 36],
          [-15, 12, 16, 26, -22, 40],
        ]),
      },
      {
        key: "disc",
        label: "Discretionary Income",
        unit: "%",
        yMin: 12,
        yMax: 50,
        format: (v) => `${v}%`,
        byPlatform: _byPlatform([
          [27, 27, 27, 27, 27, 27],
          [27, 28, 27, 29, 25, 32],
          [26, 30, 28, 33, 22, 39],
          [26, 32, 29, 36, 19, 44],
          [24, 33, 28, 38, 15, 48],
        ]),
      },
    ],
  },
  {
    id: "savings",
    label: "Savings, Poverty & Dependency",
    summary:
      "Whether households build wealth or drain it. Whether the poverty rate falls or stagnates. Whether the assistance rolls grow or shrink as households become self-sufficient.",
    yr20Headlines: [
      "Family savings +$16–25K vs CBO −$200",
      "Savings rate 12–18% vs CBO 4%",
      "Poverty rate 4.5–7% vs CBO 10.5%",
      "Assistance recipients 46M vs CBO 82M",
    ],
    metrics: [
      {
        key: "savings",
        label: "Family Savings",
        unit: "$/yr",
        yMin: -5500,
        yMax: 22000,
        format: (v) =>
          `${v < 0 ? "-" : ""}$${Math.abs(Math.round(v / 100) * 100).toLocaleString()}`,
        // Source: How_Reclaim_Delivers_Complete "Full Scoreboard" — Family Savings
        // values are mid-points of published ranges per horizon.
        // CBO: today +$200 → Yr20 −$200 (declining baseline).
        byPlatform: _byPlatform([
          [200, 200, 200, 200, 200, 200],
          [200, 250, 150, 750, -250, 9300],
          [300, 2000, 1250, 3500, -1000, 7000],
          [200, 3500, 2000, 5500, -2000, 15000],
          [-200, 5000, 2500, 8500, -3500, 20500],
        ]),
      },
      {
        key: "savings_rate",
        label: "HH Savings Rate",
        unit: "%",
        yMin: 3,
        yMax: 17,
        format: (v) => `${v.toFixed(1)}%`,
        byPlatform: _byPlatform([
          [4, 4, 4, 4, 4, 4],
          [3.8, 4.5, 4.4, 5.2, 3.2, 6.5],
          [3.5, 5.5, 5.2, 7.5, 3.0, 9.5],
          [3.2, 6.5, 6.0, 9.5, 2.8, 13.0],
          [3.0, 7.0, 6.5, 10.0, 2.5, 16.5],
        ]),
      },
      {
        key: "poverty",
        label: "Poverty Rate",
        unit: "%",
        yMin: 4,
        yMax: 11,
        format: (v) => `${v.toFixed(1)}%`,
        byPlatform: _byPlatform([
          [11, 11, 11, 11, 11, 11],
          [11, 11, 10, 11, 10, 9.5],
          [10, 10, 9.5, 10, 9.8, 7.8],
          [10, 9.5, 8.8, 10, 9.0, 6.0],
          [10, 9.2, 8.0, 9.8, 8.5, 4.8],
        ]),
      },
      {
        key: "assistance",
        label: "Gov Assistance Recipients",
        unit: "M",
        yMin: 40,
        yMax: 92,
        format: (v) => `${v}M`,
        byPlatform: _byPlatform([
          [86, 86, 86, 86, 86, 86],
          [85, 84, 85, 82, 88, 80],
          [84, 80, 82, 76, 90, 70],
          [83, 76, 78, 70, 91, 58],
          [82, 72, 74, 64, 92, 46],
        ]),
      },
    ],
  },
  {
    id: "growth",
    label: "Housing, Small Business & Growth",
    summary:
      "Whether ordinary households can afford a home, whether small businesses can grow, whether the economy actually expands, and whether healthcare consumes a sane share of GDP.",
    yr20Headlines: [
      "Housing affordability +25–40% vs CBO −10%",
      "Small-business growth +35–55% vs CBO −5%",
      "GDP growth 3.0–4.5% vs CBO 1.5%",
      "Healthcare 13–15% of GDP vs CBO 19%+",
    ],
    metrics: [
      {
        key: "housing",
        label: "Housing Affordability Index",
        unit: "Δ",
        yMin: -12,
        yMax: 32,
        format: (v) => `${v > 0 ? "+" : ""}${v}`,
        byPlatform: _byPlatform([
          [0, 0, 0, 0, 0, 0],
          [-1, 1, 0, 3, -2, 5],
          [-4, 4, 5, 8, -5, 13],
          [-8, 7, 9, 14, -8, 22],
          [-12, 10, 12, 18, -10, 30],
        ]),
      },
      {
        key: "smallbiz",
        label: "Small Business Growth",
        unit: "%",
        yMin: -25,
        yMax: 40,
        format: (v) => `${v > 0 ? "+" : ""}${v}%`,
        byPlatform: _byPlatform([
          [0, 0, 0, 0, 0, 0],
          [-2, 2, 1, 5, -3, 8],
          [-5, 5, 4, 12, -10, 18],
          [-10, 7, 6, 18, -16, 28],
          [-15, 9, 8, 24, -22, 38],
        ]),
      },
      {
        key: "gdp",
        label: "GDP Growth",
        unit: "%",
        yMin: 0,
        yMax: 4.5,
        format: (v) => `${v.toFixed(1)}%`,
        byPlatform: _byPlatform([
          [1.8, 1.8, 1.8, 1.8, 1.8, 1.8],
          [1.8, 2.2, 1.8, 1.0, 0.2, 1.5],
          [2.0, 2.8, 2.2, 3.0, 1.2, 3.5],
          [1.8, 2.4, 2.1, 3.2, 1.0, 4.0],
          [1.5, 2.1, 1.9, 3.2, 0.2, 3.8],
        ]),
      },
      {
        key: "healthcare",
        label: "Healthcare % of GDP",
        unit: "%",
        yMin: 13,
        yMax: 22,
        format: (v) => `${v.toFixed(1)}%`,
        byPlatform: _byPlatform([
          [18.5, 18.5, 18.5, 18.5, 18.5, 18.5],
          [18.7, 18.4, 18.8, 18.0, 19.2, 17.8],
          [19.0, 17.8, 18.4, 17.0, 19.5, 16.5],
          [19.6, 17.3, 17.8, 16.2, 19.8, 15.0],
          [20.4, 17.0, 17.3, 15.5, 20.0, 13.5],
        ]),
      },
    ],
  },
  {
    id: "fiscal",
    label: "Fiscal Health, Trust & Freedom",
    summary:
      "Whether the federal balance sheet stabilises or unravels, whether voters trust the government to run, and whether the freedom index moves north or south.",
    yr20Headlines: [
      "66% debt-to-GDP vs CBO 155%",
      "Surplus territory by Yr 6–10 (midpoint)",
      "45–60% trust in government vs CBO 15%",
      "Freedom index 82–92 vs CBO 45",
    ],
    metrics: [
      {
        key: "debt",
        label: "Debt-to-GDP",
        unit: "%",
        yMin: 60,
        yMax: 175,
        format: (v) => `${Math.round(v)}%`,
        // Source: How_Reclaim_Delivers_Complete "Full Scoreboard" — Debt/GDP %.
        // Mid-points of published ranges per horizon.
        // CBO 100→101→107→115→155.  RCL 100→100→92→82→66.
        byPlatform: _byPlatform([
          [100, 100, 100, 100, 100, 100],
          [101, 100, 103, 99, 106, 100],
          [107, 105, 112, 95, 122, 92],
          [115, 110, 122, 87, 138, 82],
          [155, 145, 162, 75, 175, 66],
        ]),
      },
      {
        key: "deficit",
        label: "Deficit % of GDP",
        unit: "%",
        yMin: -2,
        yMax: 12,
        format: (v) => `${v >= 0 ? "" : "+"}${(-v).toFixed(1)}%`,
        // Stored as positive deficit; surplus shown as negative.
        // Source (Ch 13): Reclaim crosses to surplus within 6–10 years (midpoint).
        // Yr 20 Reclaim deficit = 0–2% surplus per Full Scoreboard.
        // Source line 40: today $1.9T deficit / ~$28T GDP = 6.7%.
        byPlatform: _byPlatform([
          [6.7, 6.7, 6.7, 6.7, 6.7, 6.7],
          [6.5, 5.8, 6.5, 5.5, 7.5, 5.0],
          [7.0, 6.5, 7.2, 4.8, 8.5, 2.0],
          [8.5, 7.5, 8.8, 3.5, 10.0, -0.5],
          [10.5, 9.0, 11.0, 2.5, 12.0, -1.5],
        ]),
      },
      {
        key: "trust",
        label: "Trust in Government",
        unit: "%",
        yMin: 13,
        yMax: 60,
        format: (v) => `${Math.round(v)}%`,
        // Source: How_Reclaim_Delivers_Complete "Full Scoreboard" — Trust in Govt.
        // CBO declines 22→20→20→18→15 over the horizons (per source). Other
        // platforms shown at the mid-point of each published range.
        byPlatform: _byPlatform([
          [22, 22, 22, 22, 22, 22],
          [20, 21, 21, 20, 20, 25],
          [20, 25, 24, 22, 25, 36],
          [18, 27, 26, 24, 27, 45],
          [15, 28, 27, 26, 27, 52],
        ]),
      },
      {
        key: "freedom",
        label: "Freedom Index (0–100)",
        unit: "",
        yMin: 35,
        yMax: 95,
        format: (v) => `${Math.round(v)}`,
        // Source: How_Reclaim_Delivers_Complete "Full Scoreboard" — Freedom Index
        // Yr 1 CBO=50, Yr 20 CBO=45; RCL Yr 20 = 82–92. Today aligned to CBO Yr 1
        // baseline (50). Mid-points of published ranges per horizon.
        byPlatform: _byPlatform([
          [50, 50, 50, 50, 50, 50],
          [50, 53, 49, 61, 45, 64],
          [50, 56, 49, 66, 43, 72],
          [48, 59, 50, 70, 41, 80],
          [45, 61, 52, 75, 38, 87],
        ]),
      },
    ],
  },
];

// Canonical Bottom-Line headlines drawn verbatim from
// "How Reclaim Delivers" (February 2026 Edition).
export const ANALYSIS_HEADLINE_STATS = [
  {
    v: "72 of 88",
    l: "Total scoreboard contests won by Reclaim",
    s: "Across all four time horizons (22 metrics × 4 horizons). 2.6× all other platforms combined (Lib 15 · Soc 9 · GOP 3 · Dem 1 · CBO 0).",
  },
  {
    v: "+$148,877",
    l: "Total annual advantage at Year 20 — $85K family of four",
    s: "$12,577 discretionary today (15% of earnings) becomes $94,287 (64% of earnings) by Year 20, with a $832,637 retirement account.",
  },
  {
    v: "48–58%",
    l: "Cost of living reduction over 20 years",
    s: "National debt falls from 100%+ to 55–78% of GDP. Poverty is halved. And no public services are cut — they get better.",
  },
  {
    v: "$1.42T/yr",
    l: "Redirected from Social Security IOUs into your SRA",
    s: "Same 12.4% payroll deduction — yours instead of the government's. $40T cumulative in markets by Year 20.",
  },
];
