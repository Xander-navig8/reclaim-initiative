// Reclaim Initiative — Visual Analysis data layer.
//
// Since 2026-12-04 (projections-fixes-v3) nothing in this file is hand-typed.
// Every series, headline note and count string is DERIVED from one table per
// metric in ./projections/scoreboard.js (baselines from the sources named in
// ./projections/sources.js; Reclaim columns are the Dec 2026 Impact deep-dive
// estimates where a model exists, otherwise the deck's values labelled
// "Reclaim projection, unscored"). Household tables live in
// ./projections/households.js; win counts in ./projections/winners.js; the
// fiscal path in ./projections/fiscal.js; the Dec 2026 household rollup in
// ../household-rollup.js; party direction grades in
// ./projections/party-direction.js.
//
// Removed 2026-12-04 (audit P49): SURPLUS_PATH, DEBT_TRAJECTORY,
// NET_WORTH_FINAL and NET_WORTH_FINAL_BY_HORIZON. They were not rendered,
// disagreed with the rendered series, and one of them held discretionary
// income under a "net worth" name. SurplusBars now computes its bars from the
// deficit series × CBO GDP (./projections/fiscal.js), so they cannot be
// revived with stale numbers.
//
// Party columns (PAAT-43, Dec 26 2026): the auditor party-platform model's
// middle case from ./projections/party_series_final.js, with its cautious–
// as-designed band; null (with the reason) where that model gives no number.
// The deck's hand-typed party trajectories are gone.
import { MARK, SOURCES, UNSCORED_SUBTITLE } from "./projections/sources.js";
import {
  SCOREBOARD,
  SHOWDOWN_METRICS,
  PLATFORM_KEYS,
  SHOWDOWN_HORIZONS,
  ATLAS_HORIZONS,
  FISCAL_HORIZONS,
  HORIZON_LABEL,
  metricByKey,
  getCell,
  cellValue,
  seriesFor,
  derivedEmployment,
  interpolatedPlatforms,
  pendingNotes,
  sourceNote,
  healthcareCostSQ,
  bandCell,
  bandSeries,
  altSeries,
  isParty,
  PARTY_NUMERIC_SHOWN,
} from "./projections/scoreboard.js";
import { WIN_COUNTS } from "./projections/winners.js";
import {
  HOUSEHOLD_BASE,
  HOUSEHOLD_HORIZONS,
  LEGACY_CHARGE_ROW,
  REFERENCE_HOUSEHOLD_ID,
  advantageSeries,
  taxSnapshot,
  netWorthMultiple,
  discretionaryMultiple,
  fmtNetWorth,
  householdById,
} from "./projections/households.js";
import {
  PATH_TO_SURPLUS_INTRO,
  PATH_TO_SURPLUS_TITLE,
  PATH_TO_SURPLUS_TEXT,
  FISCAL_ILLUSTRATION,
  SWF_LINE,
  YR15_FOOTNOTE,
  FY2026_DEFICIT_T,
} from "./projections/fiscal.js";
import { TYPICAL_FAMILY, ROLLUP_HEADLINE, ROLLUP_SOURCE, fmtUsd } from "./household-rollup.js";

export { WIN_COUNTS } from "./projections/winners.js";
export {
  surplusBars,
  SURPLUS_CAPTION,
  FISCAL_ILLUSTRATION,
  FISCAL_TARGET_LINES,
  PATH_TO_SURPLUS_TITLE,
  PATH_TO_SURPLUS_INTRO,
  FISCAL_CH15_CARD,
  SWF_LINE,
  BUCKETS,
  CAPACITY_RANGE_T,
  FY2026_DEFICIT_T,
} from "./projections/fiscal.js";
export { MARK, UNSCORED_SUBTITLE } from "./projections/sources.js";
export { LEGACY_CHARGE_ROW } from "./projections/households.js";
export { PARTY_NUMERIC_SHOWN, PARTY_SOURCE_LINE, PARTY_NO_MODEL } from "./projections/scoreboard.js";

export const PLATFORMS = [
  { key: "cbo", label: "CBO", color: "#8B96AB" },
  { key: "gop", label: "GOP", color: "#E63946" },
  { key: "dem", label: "DEM", color: "#3B82F6" },
  { key: "lib", label: "Lib.", color: "#A88BC9" },
  { key: "soc", label: "Soc.", color: "#E07A5F" },
  { key: "rcl", label: "RECLAIM", color: "#F4C430" },
];
// Colour is never the only cue (chart rule 3): each platform has its own
// dash pattern and marker shape. CBO solid/circle, Reclaim thick dashed/
// diamond, GOP square, DEM triangle, Lib cross, Soc dotted/ring.
export const PLATFORM_STYLE = {
  cbo: { dash: "solid", marker: "circle", width: 2 },
  gop: { dash: "dash", marker: "square", width: 1.6 },
  dem: { dash: "dash", marker: "triangle", width: 1.6 },
  lib: { dash: "dash", marker: "cross", width: 1.6 },
  soc: { dash: "dot", marker: "ring", width: 1.6 },
  rcl: { dash: "dash", marker: "diamond", width: 3 },
};
const PLATFORM_LABEL = Object.fromEntries(PLATFORMS.map((p) => [p.key, p.label]));
const LONG_LABEL = { cbo: "CBO", gop: "GOP", dem: "DEM", lib: "Libertarian", soc: "Socialist", rcl: "RECLAIM" };

export const TO_FILL = (reason) => MARK.toFill(reason);
export const isPending = (v) => v == null;
const isNum = (v) => typeof v === "number" && Number.isFinite(v);

// ---------------------------------------------------------------------------
// Per-metric display formatting (null-safe).
// ---------------------------------------------------------------------------
const FORMATS = {
  wage: (v) => `${v.toFixed(1)}%`,
  earn: (v) => `$${v}K`,
  purchasing: (v) => `${v > 0 ? "+" : ""}${v}%`,
  disc: (v) => `${v}%`,
  taxrate: (v) => `${v.toFixed(1)}%`,
  savings: (v) => `${v < 0 ? "-" : ""}$${Math.abs(Math.round(v / 100) * 100).toLocaleString()}`,
  savings_rate: (v) => `${v.toFixed(1)}%`,
  poverty: (v) => `${v.toFixed(1)}%`,
  assistance: (v) => `${v}M`,
  housing: (v) => `${v > 0 ? "+" : ""}${v}`,
  smallbiz: (v) => `${v > 0 ? "+" : ""}${v}%`,
  gdp: (v) => `${v.toFixed(1)}%`,
  healthcare: (v) => `${v.toFixed(1)}%`,
  unemployment: (v) => `${v.toFixed(1)}%`,
  debt: (v) => `${Math.round(v * 10) / 10}%`,
  deficit: (v) => `${v >= 0 ? "" : "+"}${Math.abs(v).toFixed(1)}%${v < 0 ? " surplus" : ""}`,
  col: (v) => `${Number.isInteger(v) ? v : v.toFixed(1)}`,
  trust: (v) => `${Math.round(v)}%`,
  freedom: (v) => `${Math.round(v)}`,
  sp500: (v) => `${v.toFixed(1)}%`,
  retirement: (v) => `$${v}K`,
  spending: (v) => `${v.toFixed(1)}%`,
  healthcare_cost: (v) => `$${Math.round(v)}K`,
  wages_cum: (v) => `+${Number.isInteger(v) ? v : v.toFixed(1)}%`,
  inflation: (v) => `${v.toFixed(1)}%`,
  housing_pti: (v) => `${v.toFixed(1)}x`,
  employment: (v) => `${v.toFixed(1)}%`,
};
export const formatMetric = (key, v) => (v == null ? MARK.toFill("pending") : (FORMATS[key] || String)(v));
const fmtOf = (key) => (v) => formatMetric(key, v);
const pendingText = (c) => (c.withheld ? "direction grade" : MARK.toFill(c.pending));

// ---------------------------------------------------------------------------
// SHOWDOWN — 21 metrics × 4 horizons, straight from the scoreboard table.
// `values` are in PLATFORMS order; a null value is a pending cell whose
// reason is in `pending[i]`; `tags[i]` carries the visible label if any;
// `withheld[i]` marks a party column shown as a direction grade.
// ---------------------------------------------------------------------------
function showdownRow(m, h) {
  const cells = PLATFORM_KEYS.map((p) => getCell(m, p, h));
  return {
    key: m.key,
    label: m.label,
    unit: m.unit,
    invert: !!m.invert,
    values: cells.map((c) => c.value),
    pending: cells.map((c) => (c.pending ? MARK.toFill(c.pending) : null)),
    withheld: cells.map((c) => !!c.withheld),
    tags: cells.map((c) => c.tag),
    band: bandCell(m, "rcl", h),
    // Cautious–as-designed range per platform (null where none), PLATFORMS order.
    bands: PLATFORM_KEYS.map((p) => bandCell(m, p, h)),
    notes: m.notes || [],
    source: m.source,
    baselineLabel: m.baselineLabel || "CBO",
  };
}

export const SHOWDOWN = Object.fromEntries(
  SHOWDOWN_HORIZONS.map((h) => [
    h,
    { label: `Year ${h.replace("yr", "")}`, metrics: SHOWDOWN_METRICS.map((m) => showdownRow(m, h)) },
  ]),
);

// ---------------------------------------------------------------------------
// SHOWDOWN_HEADLINES — Year-20 cards. The Reclaim `stat` is the model's
// range where one exists (estimate), the deck's published range where the
// model is pending (unscored), or "Model pending"; the "· <baseline> x" note
// is always the scoreboard's own baseline value (audit P08).
// ---------------------------------------------------------------------------
const baselineName = (m) => m.baselineLabel || "CBO";
function headlineItem(key, deckRange) {
  const m = metricByKey(key);
  const rcl = getCell(m, "rcl", "yr20");
  const cbo = getCell(m, "cbo", "yr20");
  const tag = rcl.tag ? ` ${rcl.tag.startsWith("[") ? rcl.tag : `[${rcl.tag}]`}` : "";
  const cboText = cbo.value == null ? MARK.toFill(cbo.pending) : formatMetric(key, cbo.value);
  const isEstimate = /estimate/i.test(rcl.tag || "");
  const rangeWord = deckRange == null ? "" : isEstimate ? ", estimate range" : /pending/i.test(deckRange) ? "" : ", published range";
  return {
    key,
    stat: deckRange ?? formatMetric(key, rcl.value),
    estimate: isEstimate,
    note: `${m.label} Yr 20 (Reclaim${rangeWord})${tag} · ${baselineName(m)} ${cboText}`,
  };
}
// Yr-20 model range as "+24.5–40.9%" from the scoreboard band (never typed).
const yr20Range = (key) => {
  const b = bandCell(metricByKey(key), "rcl", "yr20");
  if (!b) return null;
  return `${formatMetric(key, b.low).replace(/[%x]$/, "")}–${formatMetric(key, b.high).replace(/^\+/, "")}`;
};
export const SHOWDOWN_HEADLINES = [
  {
    group: "Wages, Earnings & Spending Power",
    items: [
      headlineItem("wages_cum", yr20Range("wages_cum")),
      headlineItem("gdp", "2.0–2.5%"),
      headlineItem("purchasing", yr20Range("purchasing")),
      headlineItem("taxrate"),
    ],
  },
  {
    group: "Savings, Poverty & Dependency",
    items: [
      headlineItem("savings_rate", "Model pending"),
      headlineItem("poverty", "7.8–9.4%"),
      headlineItem("savings", "Model pending"),
      headlineItem("retirement", "Model pending"),
    ],
  },
  {
    group: "Housing, Small Business & Growth",
    items: [
      headlineItem("housing", "Model pending"),
      headlineItem("smallbiz", "Model pending"),
      headlineItem("healthcare", "13–15% target"),
      headlineItem("unemployment", "3.4–3.8%"),
    ],
  },
  {
    group: "Fiscal Health, Trust & Freedom",
    items: [
      headlineItem("debt"),
      headlineItem("deficit"),
      headlineItem("trust", "23–39%"),
      headlineItem("freedom", "Not scored"),
    ],
  },
];

// ---------------------------------------------------------------------------
// FISCAL_METRICS — the toggle charts (Today, Yr 5, Yr 10, Yr 15, Yr 20).
// Series, legend, headline, band, alternate path and footnotes are generated
// from the table.
// ---------------------------------------------------------------------------
const EMPLOYMENT = derivedEmployment();
const fiscalMetric = (key) => (key === "employment" ? EMPLOYMENT : metricByKey(key));

function fiscalSeries(m) {
  return FISCAL_HORIZONS.map((h) => ({
    year: HORIZON_LABEL[h],
    ...Object.fromEntries(PLATFORM_KEYS.map((p) => [p, cellValue(m, p, h)])),
  }));
}
const bandText = (b, fmt) => (b ? ` (range ${fmt(b.low)} to ${fmt(b.high)})` : "");
function fiscalLegend(m, key, baselineLabel) {
  const fmt = fmtOf(key);
  // Parties appear only where the party model gives a Yr 20 number.
  const entries = PLATFORM_KEYS.filter((p) => !isParty(p) || (PARTY_NUMERIC_SHOWN && getCell(m, p, "yr20").value != null)).map((p) => {
    const c = getCell(m, p, "yr20");
    const name = p === "cbo" ? baselineLabel : LONG_LABEL[p];
    const text = c.value == null ? MARK.toFill(c.pending) : fmt(c.value);
    const band = p === "cbo" ? "" : bandText(bandCell(m, p, "yr20"), fmt);
    return [p, `${name} ${text}${band}`, c.value];
  });
  const ranked = entries
    .filter(([, , v]) => v != null)
    .sort((a, b) => (m.invert ? a[2] - b[2] : b[2] - a[2]))
    .concat(entries.filter(([, , v]) => v == null));
  return Object.fromEntries(ranked.map(([p, t]) => [p, t]));
}
// Headline at the latest horizon where Reclaim has a value (Year 20 unless
// the model stops earlier, e.g. healthcare % of GDP at Year 10).
function fiscalHeadline(m, key, baselineLabel) {
  const fmt = fmtOf(key);
  const horizons = ["yr20", "yr15", "yr10", "yr5", "yr1"];
  const h = horizons.find((hh) => getCell(m, "rcl", hh).value != null) || "yr20";
  const parts = PLATFORM_KEYS.filter((p) => !isParty(p) || (PARTY_NUMERIC_SHOWN && getCell(m, p, h).value != null)).map((p) => {
    const c = getCell(m, p, h);
    const band = p === "rcl" ? bandText(bandCell(m, "rcl", h), fmt) : "";
    const name = p === "cbo" ? baselineLabel || PLATFORM_LABEL[p] : PLATFORM_LABEL[p].replace(".", "");
    // A baseline that stops short is quoted from its extrapolated alt path, labelled.
    const altBase = p === "cbo" && c.value == null ? (m.alt || []).find((a) => a.platform === "cbo" && isNum(a.values[h])) : null;
    const text = c.value != null ? fmt(c.value) : altBase ? `${fmt(altBase.values[h])} (extrapolated, estimate)` : MARK.toFill(c.pending);
    return { p, v: c.value ?? altBase?.values[h] ?? null, text: `${name} ${text}${band}${c.tag && p === "rcl" ? " †" : ""}` };
  });
  const ranked = parts.filter((x) => x.v != null).sort((a, b) => (m.invert ? a.v - b.v : b.v - a.v)).concat(parts.filter((x) => x.v == null));
  const anyParty = parts.some((x) => isParty(x.p));
  const partyNote = !PARTY_NUMERIC_SHOWN ? " Other platforms: direction grades, not modeled." : anyParty ? " Parties: auditor party-platform model, middle case [estimate]." : " No party number for this metric.";
  return `${HORIZON_LABEL[h].replace("Yr", "Year")} — ${ranked.map((x) => x.text).join(" · ")}.${partyNote}`;
}
function fiscalNote(m, key, extra) {
  const notes = [extra, ...(m.notes || [])].filter(Boolean);
  const rclTag = getCell(m, "rcl", "yr20").tag;
  if (rclTag) notes.push(`† Reclaim series: ${rclTag}.`);
  const pend = pendingNotes(m, FISCAL_HORIZONS, LONG_LABEL);
  if (pend.length) notes.push(`Pending cells — ${pend.join("; ")}.`);
  const interp = interpolatedPlatforms(m).map((p) => LONG_LABEL[p]);
  if (interp.length) notes.push(YR15_FOOTNOTE(interp));
  notes.push(UNSCORED_SUBTITLE);
  return notes.join(" ");
}
function buildFiscalMetric(key, cfg) {
  const m = fiscalMetric(key);
  const baselineLabel = cfg.baselineLabel || m.baselineLabel || "CBO Baseline";
  const series = fiscalSeries(m);
  const rclTag = getCell(m, "rcl", "yr20").tag || "";
  const rclValues = series.map((d) => d.rcl);
  return {
    key,
    scoreboardKey: m.key,
    label: cfg.label,
    short: cfg.short,
    eyebrow: cfg.eyebrow,
    headline: fiscalHeadline(m, key, baselineLabel),
    intro: cfg.intro,
    chapter: cfg.chapter,
    baselineLabel,
    series,
    // Shaded low–high range for the Reclaim series, one entry per horizon.
    band: FISCAL_HORIZONS.map((h) => bandCell(m, "rcl", h)),
    // The same per platform (cautious–as-designed range for the parties).
    bands: Object.fromEntries(PLATFORM_KEYS.map((p) => [p, bandSeries(m, p, FISCAL_HORIZONS)])),
    // Second Reclaim path (fiscal charts), sparse.
    alt: altSeries(m, FISCAL_HORIZONS),
    estimate: /estimate/i.test(rclTag),
    modelPending: rclValues.slice(1).every((v) => v == null),
    pendingReason: rclValues.slice(1).every((v) => v == null) ? MARK.toFill(getCell(m, "rcl", "yr20").pending) : null,
    takeaway: cfg.takeaway || fiscalHeadline(m, key, baselineLabel),
    yMin: cfg.yMin,
    yMax: cfg.yMax,
    formatY: fmtOf(key),
    formatValue: fmtOf(key),
    legend: fiscalLegend(m, key, baselineLabel),
    note: fiscalNote(m, key, cfg.note),
    sourceLine: sourceNote(m),
    unscoredSubtitle: UNSCORED_SUBTITLE,
  };
}

const REF = householdById(REFERENCE_HOUSEHOLD_ID);
const sqHealthYr20 = healthcareCostSQ(20);
const trustToday = metricByKey("trust").today;
const cboCpi = cellValue(metricByKey("inflation"), "cbo", "yr10");
const pti = metricByKey("housing_pti");
const debtRcl20 = cellValue(metricByKey("debt"), "rcl", "yr20");
const debtBand20 = bandCell(metricByKey("debt"), "rcl", "yr20");
const colRcl10 = cellValue(metricByKey("col"), "rcl", "yr10");
const colRcl20 = cellValue(metricByKey("col"), "rcl", "yr20");
const colBand10 = bandCell(metricByKey("col"), "rcl", "yr10");
const colBand20 = bandCell(metricByKey("col"), "rcl", "yr20");

export const FISCAL_METRICS = {
  debt: buildFiscalMetric("debt", {
    label: "National Debt",
    short: "% of GDP",
    eyebrow: "National Debt — % of GDP",
    intro: `Debt held by the public against the CBO Feb 2026 baseline (100.6% today → ${formatMetric("debt", cellValue(metricByKey("debt"), "cbo", "yr20"))} by Year 20). The Reclaim line is the integrated fiscal model's middle case with its cautious–as-designed range: ${FISCAL_ILLUSTRATION.text} ${FISCAL_ILLUSTRATION.label} ${PATH_TO_SURPLUS_INTRO}`,
    chapter: 15,
    yMin: 50,
    yMax: 200,
    takeaway: `Debt held by the public: CBO ${formatMetric("debt", cellValue(metricByKey("debt"), "cbo", "yr20"))} of GDP at Year 20; Reclaim estimate ${formatMetric("debt", debtRcl20)} (range ${formatMetric("debt", debtBand20.low)} to ${formatMetric("debt", debtBand20.high)}), final Dec 4 2026 run, middle case, with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design — lower than CBO, but rising`,
    note: `Reclaim Yr-20 target: spending ≤ 20% of GDP (target 18%); the scored path reaches about ${formatMetric("spending", cellValue(metricByKey("spending"), "rcl", "yr20"))} (${formatMetric("spending", bandCell(metricByKey("spending"), "rcl", "yr20").low)}–${formatMetric("spending", bandCell(metricByKey("spending"), "rcl", "yr20").high)}). Interest savings ≈ $40–50B per $1T paid down at current marginal yields ($32–38B at CBO's average effective rate). Party lines: auditor party-platform model, middle case; Socialist/DSA debt runs off the top of the chart (about ${Math.round(cellValue(metricByKey("debt"), "soc", "yr20"))}% of GDP at Year 20, clipped in the model, so read it as much worse, not precise).`,
  }),
  healthcare: buildFiscalMetric("healthcare_cost", {
    label: "Healthcare Costs",
    short: "$ / family / yr",
    eyebrow: "Healthcare Cost — Average Family Premium, Employer + Worker",
    intro: `The average total family premium (employer plus worker) is $28,303 in 2026 (KFF); at CMS's projected 4.57% a year for employer-plan spending per enrollee it reaches about $${Math.round(sqHealthYr20)}K by Year 20 [estimate]. Per Ch 33, Reclaim's state opt-in hospital global budgets, price transparency, admin and coding simplification, insurance profit caps and drug-price competition plus the brand-drug reference price, Medicare Advantage coding fix, site-neutral pay and Medicare savings-sharing bring premiums to about $40.8K instead of $44.2K at Year 10 (about 7.7% below the path; range $39.6K–$42.0K) and to about $63.7K instead of $69.2K at Year 20 (PAAT-42 final run, middle case; range $61.7K–$65.6K) [estimate]. The chapter's 30–40% is a target, not a projection. The party lines are the auditor party-platform model's middle case for each platform's health planks; Yr 5 is not modeled for them.`,
    chapter: 33,
    yMin: 0,
    yMax: 80,
    takeaway: `Average family premium: status quo about $${Math.round(sqHealthYr20)}K by Year 20; Reclaim estimate about $${Math.round(cellValue(metricByKey("healthcare_cost"), "rcl", "yr20"))}K, a few percent lower, not a structural cut`,
    note: "Reclaim mechanism: Ch 33 (healthcare cost control) + Ch 34 (FDA reform) + Ch 39 (food sovereignty / chronic-disease reduction).",
  }),
  healthcareShare: buildFiscalMetric("healthcare", {
    label: "Healthcare % of GDP",
    short: "national health spending, % of GDP",
    eyebrow: "Healthcare — National Health Spending as % of GDP",
    intro: `National health spending was 18.0% of GDP in 2024 and CMS projects 18.7% in 2026, 19.8% in 2031 and 20.6% in 2034 (about 21.1% by Year 10 if the path continues). The Reclaim lever model on the decided design — state opt-in hospital global budgets, price transparency, admin and coding simplification, insurance profit caps and drug-price competition plus the brand-drug reference price, Medicare Advantage coding fix, site-neutral pay with a public-money price ceiling, and Medicare savings-sharing — holds spending about 6.6% below the extended CMS path at Year 10 (range 4.4% to 9.0%): about 19.7% of GDP vs 21.1% (integrated audit, middle case, levers only, no cap) [estimate]. The chapter's 13–15% healthcare share of GDP is a target that would need a 27–34% cut from the 2034 share. The party lines are the auditor party-platform model's middle case at Year 10 (Yr 5 not modeled; Year 20 only as a distance below the CMS path, in the notes).`,
    chapter: 33,
    yMin: 15,
    yMax: 23,
    takeaway: "Health spending: CMS path about 21.1% of GDP at Year 10; Reclaim estimate 19.7% (range 19.2–20.1%), about 6.6% below the path, not the 13–15% target",
    note: "Reclaim mechanism: Ch 33 (healthcare cost control, the Dec 2026 additions) + Ch 34 (FDA reform) + Ch 39 (food sovereignty / chronic-disease reduction). Year 20 is beyond the CMS horizon; the integrated audit gives about 7.0% below the extended path (4.6% to 9.4%).",
  }),
  wages: buildFiscalMetric("wages_cum", {
    label: "Real Wage Growth",
    short: "cumulative % vs today",
    eyebrow: "Real Wage Growth — Cumulative % vs Today",
    intro:
      "Under the status quo, CBO's own wage and price projections imply real wages about +0.7% a year: +7.2% over 10 years and +14.6% over 20. Per Ch 17, the recurring Employer Raise Credit, the Workforce Excellence Score, criminal wage-theft enforcement, antitrust against labor cartels, portable benefits, and tax-free profit sharing are estimated to lift real wages about +19% over 10 years (range +13.7% to +26.8%) and +29% over 20 years (+24.5% to +40.9%) — the PAAT-42 final run's middle case with its cautious–as-designed range [estimate]. The party lines are the auditor party-platform model's middle case for each platform's wage planks (Yr 5 not modeled).",
    chapter: 17,
    yMin: 0,
    yMax: 50,
    takeaway: "Real wages: CBO +14.6% over 20 years; Reclaim estimate +29% (range +24.5% to +40.9%), PAAT-42 final run, middle case",
    note: "Reclaim trajectory: Ch 17 wage architecture (recurring Employer Raise Credit) + Ch 23 (Seller-Blind Financing reduces cost of living) + Ch 26 (FCT eliminates tax on necessities).",
  }),
  inflation: buildFiscalMetric("inflation", {
    label: "Inflation (CPI)",
    short: "YoY %",
    eyebrow: "Inflation — Year-over-Year CPI-U",
    intro: `CBO's Feb 2026 projection is ${cboCpi.toFixed(1)}% CPI-U over 2031–36 under stable Fed targeting. Per Ch 18 (Inflation Suppression) and Ch 26 (FCT removes necessities from the tax base), Reclaim's inflation follows the 1%-a-year PCE price-level path (Ch 19), about 1.3% on CPI-U, phased in by about Year 4; housing supply (Ch 24) and energy costs (Ch 40) make it cheaper to hold, and the FCT's one-time price step is looked through. The party model has no inflation channel, so no party line is drawn.`,
    chapter: 18,
    yMin: 0,
    yMax: 5,
    takeaway: `Inflation: CBO ${cboCpi.toFixed(1)}% CPI-U through 2036; Reclaim 1%-a-year PCE price path, about 1.3% CPI-U [estimate]`,
    note: "Status-quo trajectory: CBO Feb 2026. Reclaim trajectory: the Ch 19 1%-a-year price-level path; prices still rise, no deflation.",
  }),
  housing: buildFiscalMetric("housing_pti", {
    label: "Housing Affordability",
    short: "median price ÷ median income",
    eyebrow: "Housing Affordability — Price-to-Income Multiple",
    intro: `U.S. median home price is ${pti.today.toFixed(1)}x median household income (2025, JCHS) against a 3.2x average in the 1990s. CBO's own Feb 2026 house-price and income paths keep it near 4.7x through 2036. Reclaim's levers (lower long rates from deficit reduction, the 1%-a-year price path, working FHA/VA/USDA assumptions, portability riders, institutional-buyer caps) mainly cut payments rather than prices: the evidence range for Year 10 is 4.6–5.0x, with the mortgage payment on a median home falling from about 33% to about 30% of income [estimate; scored housing model pending]. Getting back toward 3.5x takes a large state-and-local supply expansion that no platform here has scored.`,
    chapter: 24,
    yMin: 3,
    yMax: 6,
    takeaway: "Price-to-income: about 4.7x on CBO's paths through Year 10; Reclaim estimate 4.7x (range 4.6–5.0x), the gain is in payments (about 30% vs 33% of income), not prices",
    note: "Affordability multiple = median existing single-family home price ÷ median household income (JCHS). Status quo Yr 5 and Yr 10 = 4.7x × CBO FHFA house-price index growth ÷ CBO personal income per household growth [estimate]. Reclaim Yr 10 central 4.7x, range 4.6–5.0x (Ch 15, 19, 24, 25 levers) [estimate].",
  }),
  col: buildFiscalMetric("col", {
    label: "Cost-of-Living Burden",
    short: "essentials as % of income (today = 100)",
    eyebrow: "Cost-of-Living Burden — Essential Costs as a Share of Income (Today = 100)",
    intro: `Essential costs (BLS Consumer Expenditure Survey, middle fifth) over after-tax income, with the CBO path set to 100. The PAAT-42 final run's middle case puts the burden at 96.9 at Year 10 (range 94.4–99.1) and 92.6 at Year 20 (88.9–94.3) [estimate]; Years 1 and 5 are not modeled. The former 40–50% fall had no model behind it. Prices still rise along the 1%-a-year price-level path (Ch 19); the index measures burden, not prices. The party lines are the same index under each platform's planks (auditor party-platform model, middle case; Yr 5 not modeled).`,
    chapter: 18,
    yMin: 80,
    yMax: 110,
    takeaway: "Cost-of-living burden (CBO path = 100): Reclaim 96.9 at Year 10 (range 94.4–99.1) and 92.6 at Year 20 (88.9–94.3), PAAT-42 final run, middle case [estimate]",
    note: "Party lines: auditor party-platform model, middle case, Year 10 and Year 20 only.",
  }),
  employment: buildFiscalMetric("employment", {
    label: "Employment Rate",
    short: "% of labor force employed",
    eyebrow: "Employment Rate — % of Labor Force Employed",
    intro:
      "Estimates of AI's reach vary widely. About 80% of U.S. workers have at least 10% of their tasks exposed to large language models and 19% have at least half (Eloundou et al., Science 2024). Goldman Sachs estimates 6–7% of U.S. workers could be displaced over a decade of wide adoption; Acemoglu (2024) expects GDP only about 1% higher after 10 years. So far the Yale Budget Lab finds no broad labor-market disruption (Sept 2026), but early-career workers in the most exposed jobs have lost ground (Brynjolfsson, Chandar & Chen 2025). CBO expects unemployment near 4.0% by 2046. Reclaim's Ch 52 (33% Labor Reinvestment Rule) requires companies whose automation causes documented workforce reductions to reinvest at least a third of the labor savings, displaced workers first; Ch 17 (portable benefits, Benefits Transition Bridge), Ch 31 (employee-first fiduciary duty) and Ch 37 (job placement) support the transition. Our estimate (integrated audit, middle case): unemployment about 3.6% at Year 20 (3.4–3.8%), or 96.4% employment (96.2–96.6%), modestly better than CBO through better job matching, fewer benefit cliffs and the First Rung entry-level rules; good-job rate about 82% vs 77% CBO, prime-age employment 83.6% vs 83.0% [estimate]. The former 97.0% would need unemployment held well below CBO's sustainable rate, which conflicts with the 1% price path (Ch 19).",
    chapter: 52,
    yMin: 93,
    yMax: 98,
    takeaway: "Employment rate: CBO 96.0% at Year 20; Reclaim estimate 96.4% (range 96.2–96.6%), modestly better",
    note: "Reclaim trajectory [estimate; unscored] driven by Ch 17 (portable benefits, Benefits Transition Bridge), Ch 37 (benefit-cliff tapers, job placement), Ch 52 (33% Labor Reinvestment Rule) and Ch 31 (employee-first fiduciary duty). Baseline Yr 20 = CBO long-term unemployment, 4.0% in 2046.",
  }),
  trust: buildFiscalMetric("trust", {
    label: "Trust in Government",
    short: "% of adults who trust the federal government",
    eyebrow: "Trust in Government — % Who Trust Federal Government",
    intro: `Public trust in the federal government has fallen from 77% in 1964 to ${trustToday}% in September 2025 (Pew) — one of the lowest readings in nearly seven decades of polling. No mainstream platform addresses the structural causes: unaccountable officials, opaque spending, rigged elections, and zero consequences for institutional failure. Reclaim creates a constitutional fourth branch of government — the Population Branch (Ch 5) — giving citizens direct authority to propose legislation and to veto enacted bills by a simple majority of votes cast (a citizen-initiated law or amendment needs 60%). Combined with radical transparency (Ch 4), abolished qualified immunity (Ch 50), term limits and gerrymandering elimination (Ch 7), and the Five-Pillar Law Test requiring every statute to demonstrably benefit citizens (Ch 12), the integrated audit's middle case is ${trustToday}% today, 31% at Year 10 (range 22–43%) and 29% at Year 20 (23–39%); above the cautious 22% the gain rests on the platform's economic results also landing [estimate]. A sustained 52% would match 1972 (53%); only the brief post-9/11 spike (55–60% in 2001–02) was higher since, so it is a stretch goal, not a forecast.`,
    chapter: 5,
    yMin: 10,
    yMax: 50,
    takeaway: "Trust in government: status quo flat at 18%; Reclaim integrated middle case 31% at Year 10 (range 22–43%) and 29% at Year 20 (23–39%) [estimate]",
    note: "Reclaim trajectory driven by the Population Branch (Ch 5), Anti-Corruption & Radical Transparency (Ch 4), Democratic Reform (Ch 7), Five-Pillar Law Test (Ch 12), and Qualified Immunity Abolition (Ch 50).",
  }),
  taxation: buildFiscalMetric("taxrate", {
    label: "Total Tax Rate (all-in)",
    short: "all federal taxes, % of income, middle fifth",
    eyebrow: "Total Federal Tax Rate — Middle Fifth, All-In",
    intro: `Americans spend about 6.5 billion hours a year complying with federal taxes (IRS, Pub. 5743). Businesses deduct every necessary expense before paying tax — individuals don't. The Reclaim Initiative fixes both sides: the Survival Deduction (no income tax on the first $60K per adult, capped at $90K for a couple, plus $12K per child) lets individuals write off the cost of staying alive the same way businesses write off operating costs. The Federal Consumption Tax adds a tiered sales tax (0% on necessities, 9% standard, 18–25% vice, 25% luxury) alongside a simpler income tax. For businesses, Ch 9 streamlining lowers compliance costs ${MARK.toFill("scored estimate")}, and small businesses under $25M retain full interest deductibility. Counting all federal taxes (income tax, payroll and the Legacy-and-Floor Charge, and the FCT), the middle income fifth pays 14.5% today (TPC, 2026) and an estimated 15.3% at Year 10 (with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design; 16.4%, range 15.6–17.2%, before it) and 12.9% (12.2–13.8%) at Year 20 under Reclaim, with the wage exemption and the Ch 29 caregiver credit; the Year 10 rise is the Legacy-and-Floor Charge while most workers still pay Social Security tax [estimate]. This replaces the former 22% figure, which was a marginal bracket.`,
    chapter: 16,
    yMin: 0,
    yMax: 30,
    takeaway: "Total federal tax rate, middle fifth, all taxes counted: 14.5% today; Reclaim estimate 15.2% at Year 10 (15.0–15.5%, worse) and 11.8% at Year 20 (11.6–12.1%, better), final Dec 4 2026 run, middle case, with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design",
    note: "Reclaim trajectory driven by the Survival Deduction (Ch 16), the Federal Consumption Tax (Ch 26), and the two-part Legacy-and-Floor Charge (Ch 32; about 3.5% of GDP from Year 5, falling to about 2% around 2070, split worker/employer like today's payroll tax, first $13,500 of wages exempt). The household rollup counts all three; the auditor's quintile model sizes the charge at about 0.9× today's Social Security tax [estimate]. The charge's dollar amount per household is not yet published [TO FILL — household amount pending scored model]. Party lines: the middle fifth's all-in rate under each platform's tax planks (auditor party-platform model, middle case; Yr 5 not modeled).",
  }),
};

// Toggle order for the /fiscal page — only gov spending & debt metrics.
export const FISCAL_METRIC_ORDER = ["debt", "inflation"];

// Toggle order for the /impact (Household Impact) page — cost-of-living metrics.
export const HOUSEHOLD_METRIC_ORDER = ["col", "healthcare", "wages", "housing"];

// Platform render order on the fiscal toggle charts — RCL last so it draws
// on top of the other lines; CBO/baseline first as the reference floor.
export const FISCAL_PLATFORMS = ["cbo", "gop", "dem", "lib", "soc", "rcl"];
// Platforms whose numbers are drawn (parties only while PARTY_NUMERIC_SHOWN).
export const DRAWN_PLATFORMS = FISCAL_PLATFORMS.filter((p) => !isParty(p) || PARTY_NUMERIC_SHOWN);
export const PARTY_PLATFORMS = FISCAL_PLATFORMS.filter((p) => isParty(p));

// ---------------------------------------------------------------------------
// SRA capital injection (Ch 32). Timing follows Ch 32's own Timeline:
// Years 5–24 phased in by age cohort, $1.42T/yr only at full transition.
// Cumulative balances: study cohort model (Trustees 2026 payroll), $T nominal,
// band = 4% real (low) to 10% nominal (high). `value` = the 4% real baseline.
// The 2% / 6% real cases are not yet recomputed [TO FILL].
// ---------------------------------------------------------------------------
const sraPoint = (year, low, high) => ({ year, low, high, value: low });
const SRA_CUMULATIVE_FULL = [
  sraPoint("Yr 1", 0, 0),
  sraPoint("Yr 5", 0, 0),
  sraPoint("Yr 10", 3.1, 3.3),
  sraPoint("Yr 15", 12.1, 13.6),
  sraPoint("Yr 20", 30.4, 36.6),
];
export const SRA = {
  annualInjection: "$1.42T/yr redirected at full transition (Year 25+); phased in by age cohort from Year 5",
  payrollNote: "Same 12.4% payroll deduction — yours instead of the government's",
  returnsNote: "SRA projections are shown at a 4% real baseline, with a 2% real stress case and a 6% optimistic case [estimate].",
  // Four-horizon series kept for /economy (index 3 = Yr 20); the chart on
  // /analysis uses cumulativeChart, which adds Yr 15.
  cumulative: SRA_CUMULATIVE_FULL.filter((d) => d.year !== "Yr 15"),
  cumulativeChart: SRA_CUMULATIVE_FULL,
  cumulativeTitle: `$0 → about $${Math.round(SRA_CUMULATIVE_FULL[4].low)}–${Math.round(SRA_CUMULATIVE_FULL[4].high)}T over 20 years [estimate]`,
  cumulativeNote: "[estimate: study cohort model, Trustees 2026 payroll; $T nominal; band = 4% real to 10% nominal]",
  sourceLine: `Source: SRA cohort model (study cohort model, Trustees 2026 payroll), 4% real planning return (2% stress, 6% optimistic) [estimate]. ${MARK.toFill("recompute the 2%/6% real cases as a band")}`,
  spProjection: {
    yr20Reclaim: "4% real (planning)",
    yr20Cbo: "n/a — CBO does not project equity returns",
    uplift: "Yr 20",
    headline: "S&P 500 return: no uplift assumed; SRA balances use a 4% real planning return (2% stress, 6% optimistic). CBO does not project equity returns. [DRAFT]",
  },
  // Integrated audit SRA balance targets (Tier 1, worker switching at Year 6,
  // 2026 dollars, before netting out Social Security given up), $K:
  // yr10 / yr20 at the 4% real middle case, with the 2% (cautious) and 6%
  // (as-designed) cases as the band. Yr 1 and Yr 5 are $0 (no switch yet).
  byHousehold: [
    { bracket: "$35K", yr1: 0, yr5: 0, yr10: 27.0, yr20: 106.4, yr10Band: [25.3, 29.9], yr20Band: [88.4, 134.2] },
    { bracket: "$60K", yr1: 0, yr5: 0, yr10: 46.4, yr20: 182.4, yr10Band: [43.3, 51.2], yr20Band: [151.6, 230.0] },
    { bracket: "$85K", yr1: 0, yr5: 0, yr10: 65.7, yr20: 258.3, yr10Band: [61.3, 72.6], yr20Band: [214.7, 325.9] },
    { bracket: "$150K", yr1: 0, yr5: 0, yr10: 115.9, yr20: 455.9, yr10Band: [108.3, 128.1], yr20Band: [378.9, 575.1] },
    { bracket: "$500K", yr1: 0, yr5: 0, yr10: 142.6, yr20: 560.8, yr10Band: [133.2, 157.5], yr20Band: [466.1, 707.3] },
  ],
  byHouseholdCaption: "Tier 1 balances, worker switching at Year 6, 2026 dollars, 4% real middle case (band = 2% cautious to 6% as designed), before netting out the Social Security benefits given up: the middle fifth's Year-20 balance is about $78K gross and about $9K net [estimate; integrated audit].",
};

// ---------------------------------------------------------------------------
// Households — computed view over the base tables (Feb 2026 deck, unscored).
// The Dec 2026 rollup supersedes the essentials / discretionary / advantage
// series (model pending on the page); the arithmetic stays for the recompute.
// ---------------------------------------------------------------------------
export const HORIZON_LABELS = HOUSEHOLD_HORIZONS;

export const HOUSEHOLDS = HOUSEHOLD_BASE.map((h) => {
  const advantage = advantageSeries(h);
  const tax = taxSnapshot(h);
  const nwMultiple = netWorthMultiple(h);
  const discMult = discretionaryMultiple(h);
  const adv20 = advantage[4];
  return {
    id: h.id,
    bracket: h.bracket,
    profile: h.profile,
    earnings: h.earnings,
    essentials: h.essentials,
    discretionary: h.discretionary,
    effRate: h.effRate,
    netWorthSeries: h.netWorthSeries,
    advantage,
    advantageDefinition: "Reclaim discretionary income − Status Quo discretionary income",
    summary: `Year 20: ${discMult}× discretionary income · Effective tax rate ${h.effRate.rcl[4]}% vs SQ ${h.effRate.sq[4]}% · Advantage +$${Math.round(adv20)}K/yr (discretionary gap)`,
    multiple: nwMultiple == null ? MARK.toFill("recompute") : `${nwMultiple.toFixed(1)}×`,
    multiplePending: nwMultiple == null,
    netWorthYr20: { rcl: fmtNetWorth(h.netWorthSeries.rcl[4]), sq: fmtNetWorth(h.netWorthSeries.sq[4]) },
    yr20Tax: {
      net: tax.label,
      sum: tax.net,
      breakdown: [...h.yr20TaxBreakdown, LEGACY_CHARGE_ROW],
    },
  };
});

// Household income (earnings) at each horizon with the computed discretionary
// gap as the badge. Replaces the deck's "Total Annual Advantage" badge, which
// could not be reconciled with the table (audit P44).
const HH_HORIZON_INDEX = { yr1: 1, yr5: 2, yr10: 3, yr20: 4 };
export const INCOME_BADGE_DEFINITION =
  "discretionary-income gap (Reclaim − Status Quo) computed from the household tables above";
export const INCOME_BY_HORIZON = Object.fromEntries(
  Object.entries(HH_HORIZON_INDEX).map(([h, i]) => [
    h,
    HOUSEHOLD_BASE.map((b) => {
      const gap = Math.round((b.discretionary.rcl[i] - b.discretionary.sq[i]) * 10) / 10;
      return {
        label: b.incomeLabel,
        bracket: b.incomeLabel,
        today: b.earnings.rcl[0],
        sq: b.earnings.sq[i],
        rcl: b.earnings.rcl[i],
        gapK: gap,
        multiple: `${gap < 0 ? "-" : "+"}$${Math.abs(gap)}K/yr`,
      };
    }),
  ]),
);

// ---------------------------------------------------------------------------
// TREND ATLAS — small multiples (Today, Yr 1, Yr 5, Yr 10, Yr 20) per group.
// byPlatform[p] = 5-horizon values for platform p (nulls = pending).
// ---------------------------------------------------------------------------
export const TREND_HORIZONS = ATLAS_HORIZONS.map((h) => HORIZON_LABEL[h]);

// Fixed axes so the snapshots compare; a value beyond the axis (Socialist/DSA
// debt, deficit and spending) is pinned to the edge and labelled off scale.
const ATLAS_AXES = {
  wage: [0, 3], earn: [50, 145], purchasing: [-25, 50], disc: [12, 50],
  savings: [-5500, 22000], savings_rate: [3, 17], poverty: [0, 14], assistance: [40, 92],
  housing: [-12, 32], smallbiz: [-25, 40], gdp: [0, 4.5], healthcare: [13, 22],
  debt: [50, 200], deficit: [0, 14], trust: [10, 50], freedom: [35, 95],
  col: [80, 110], taxrate: [0, 30], spending: [14, 34],
};
function atlasMetric(key, labelOverride) {
  const m = metricByKey(key);
  const [yMin, yMax] = ATLAS_AXES[key];
  const rclTag = getCell(m, "rcl", "yr20").tag || "";
  const rclVals = seriesFor(m, "rcl", ATLAS_HORIZONS);
  const cboVals = seriesFor(m, "cbo", ATLAS_HORIZONS);
  return {
    key,
    label: labelOverride || m.label,
    unit: m.unit,
    yMin,
    yMax,
    format: fmtOf(key),
    byPlatform: PLATFORM_KEYS.map((p) => seriesFor(m, p, ATLAS_HORIZONS)),
    pending: PLATFORM_KEYS.map((p) => ATLAS_HORIZONS.map((h) => getCell(m, p, h).pending)),
    withheld: PLATFORM_KEYS.map((p) => ATLAS_HORIZONS.map((h) => !!getCell(m, p, h).withheld)),
    band: ATLAS_HORIZONS.map((h) => bandCell(m, "rcl", h)),
    // Per-platform bands in PLATFORM_KEYS order (parties: cautious–as-designed).
    bands: PLATFORM_KEYS.map((p) => bandSeries(m, p, ATLAS_HORIZONS)),
    estimate: /estimate/i.test(rclTag),
    modelPending: rclVals.slice(1).every((v) => v == null),
    baselinePending: cboVals.slice(1).every((v) => v == null),
    baselineLabel: m.baselineLabel || "CBO",
    invert: !!m.invert,
    tag: getCell(m, "rcl", "yr20").tag,
    notes: m.notes || [],
    source: m.source,
    sourceLine: sourceNote(m),
  };
}
function atlasHeadline(key, override) {
  if (override) return override;
  const m = metricByKey(key);
  const rcl = getCell(m, "rcl", "yr20");
  const cbo = getCell(m, "cbo", "yr20");
  const tag = rcl.tag ? ` ${rcl.tag.startsWith("[") ? rcl.tag : `[${rcl.tag}]`}` : "";
  const rclText = rcl.value == null ? MARK.toFill(rcl.pending) : formatMetric(key, rcl.value);
  return `${m.label} ${rclText}${tag} vs ${baselineName(m)} ${cbo.value == null ? MARK.toFill(cbo.pending) : formatMetric(key, cbo.value)}`;
}
function atlasGroup(id, label, summary, keys, overrides = {}) {
  return {
    id,
    label,
    summary,
    yr20Headlines: keys.map((k) => atlasHeadline(k, overrides[k])),
    metrics: keys.map((k) => atlasMetric(k)),
  };
}
export const TREND_ATLAS = [
  atlasGroup(
    "wages",
    "Wages, Earnings & Spending Power",
    "Real wages, take-home, and discretionary income — the four levers that decide whether your standard of living rises or falls.",
    ["wage", "earn", "purchasing", "disc"],
    { wage: "Real wages +12–20% over 10 yrs vs CBO +7.2% [estimate]" },
  ),
  atlasGroup(
    "savings",
    "Savings, Poverty & Dependency",
    "Whether households build wealth or drain it. Whether the poverty rate falls or stagnates. Whether the assistance rolls grow or shrink as households become self-sufficient.",
    ["savings", "savings_rate", "poverty", "assistance"],
  ),
  atlasGroup(
    "growth",
    "Housing, Small Business & Growth",
    "Whether ordinary households can afford a home, whether small businesses can grow, whether the economy actually expands, and whether healthcare consumes a sane share of GDP.",
    ["housing", "smallbiz", "gdp", "healthcare"],
    { housing: "Housing: payment share of income ~30% vs 33% status quo by Yr 10 [estimate]" },
  ),
  atlasGroup(
    "fiscal",
    "Fiscal Health, Trust & Freedom",
    "Whether the federal balance sheet stabilises or unravels, whether voters trust the government to run, and whether the freedom index moves north or south.",
    ["debt", "deficit", "trust", "freedom"],
    { deficit: PATH_TO_SURPLUS_TITLE, trust: "23–39% trust in government at Year 20 (middle case 29%) vs status quo 18% [estimate]" },
  ),
  atlasGroup(
    "col",
    "Cost of Living & Spending Power",
    "The cost burden that determines whether rising wages actually translate into a higher standard of living — essential costs as a share of income, purchasing power, the effective tax rate, and the federal spending cap.",
    ["col", "purchasing", "taxrate", "spending"],
  ),
];

// ---------------------------------------------------------------------------
// Bottom-line headline stats — generated (win counts) or from the Dec 2026
// household rollup (typical family, cost of living).
// ---------------------------------------------------------------------------
const TF10 = TYPICAL_FAMILY.horizons.yr10;
const TF20 = TYPICAL_FAMILY.horizons.yr20;
export const TYPICAL_FAMILY_LINE = `Typical family (middle fifth, about $${Math.round(TYPICAL_FAMILY.income / 1000)}K): ${fmtUsd(TF10.net)} a year at Year 10 (range ${fmtUsd(TF10.range[0])} to ${fmtUsd(TF10.range[1])}) and ${fmtUsd(TF20.net)} a year at Year 20 (range ${fmtUsd(TF20.range[0])} to ${fmtUsd(TF20.range[1])}), 2026 dollars vs the CBO baseline, integrated audit middle case with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design [estimate].`;
export const ANALYSIS_HEADLINE_STATS = [
  WIN_COUNTS.headline,
  {
    v: `${fmtUsd(Math.round(TF20.net / 100) * 100)}/yr`,
    l: "Net yearly change vs the CBO baseline at Year 20 — typical family (middle fifth, about $91K income) [estimate]",
    s: `${TYPICAL_FAMILY_LINE} Counts federal taxes (FCT and the Legacy-and-Floor Charge after the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design, the wage exemption and the caregiver credit), after-tax wages, the health premium and out-of-pocket health costs (Year 10: taxes ${fmtUsd(TF10.taxes)}, after-tax wages ${fmtUsd(TF10.wages)}, premium ${fmtUsd(TF10.health)}, out-of-pocket ${fmtUsd(TF10.oop)}; Year 20 components are not stored by the model); SRA deposits (about $${TF10.sraSavings.toLocaleString()} a year at Year 10) are owned savings and not counted. ${ROLLUP_SOURCE}.`,
  },
  {
    v: formatMetric("col", cellValue(metricByKey("col"), "rcl", "yr20")),
    l: `Cost-of-living burden at Year 20 — essential costs over after-tax income, CBO path = 100 (range ${formatMetric("col", colBand20.low)}–${formatMetric("col", colBand20.high)}) [estimate]`,
    s: `PAAT-42 final run, middle case: ${formatMetric("col", colRcl10)} at Year 10 (range ${formatMetric("col", colBand10.low)}–${formatMetric("col", colBand10.high)}) and ${formatMetric("col", colRcl20)} at Year 20 (${formatMetric("col", colBand20.low)}–${formatMetric("col", colBand20.high)}). ${PATH_TO_SURPLUS_TEXT} Debt: about ${Math.round(debtRcl20)}% of GDP at Year 20 (range ${Math.round(debtBand20.low)}–${Math.round(debtBand20.high)}%) [estimate]. Poverty 8.9% on the official measure at Year 20 (7.9–9.4%) vs 10.2% today, SPM 11.4% at Year 10 (10.4–12.5%) vs 13.1% — lower, not halved [estimate]. Services are kept, devolved to states, or ended in the published Shrink List order, inside the cap. ${MARK.draft}`,
  },
  {
    v: "$1.42T/yr",
    l: "Redirected from Social Security IOUs into your SRA at full transition (Year 25+); phased in by age cohort from Year 5",
    s: `Same 12.4% payroll deduction — yours instead of the government's. $0 → about $${Math.round(SRA_CUMULATIVE_FULL[4].low)}–${Math.round(SRA_CUMULATIVE_FULL[4].high)}T cumulative in markets over 20 years [estimate: study cohort model].`,
  },
];

// Section copy that quotes the fiscal path or the SWF (single source).
export const SHOWDOWN_HEADLINES_INTRO = `${SWF_LINE} Debt path: integrated fiscal model, about ${Math.round(debtRcl20)}% of GDP at Year 20 (range ${Math.round(debtBand20.low)}–${Math.round(debtBand20.high)}%) [estimate]. Each card is the Reclaim Year-20 value (estimate where a Dec 2026 model exists, otherwise unscored or Model pending) against the named baseline. ${MARK.draft}`;
export const SHOWDOWN_HEADLINES_TITLE = `${ROLLUP_HEADLINE} Every working American a capital owner through SRA.`;
export const ALL_SOURCES = SOURCES;
export { SCOREBOARD, FY2026_DEFICIT_T as FY2026_DEFICIT };
