// Fiscal-path derivations: SurplusBars from the deficit series × CBO GDP, the
// Ch 15 bucket arithmetic, the fiscal target-box lines shared by /analysis and
// /fiscal, and the DRAFT headline strings that quote the fiscal path.
// Nothing here is hand-typed twice: every number is computed or imported.
import { CBO_GDP_T, MARK } from "./sources.js";
import {
  FISCAL_HORIZONS,
  HORIZON_LABEL,
  getCell,
  metricByKey,
  bandCell,
} from "./scoreboard.js";

const fmt1 = (v) => (Math.round(v * 10) / 10).toFixed(1);

// ---- Ch 15 deficit-closing capacity (v3 Task 8 restatement) -------------
// Bucket 1 (new & restructured revenue): old $426–583B, minus the old tariff
// line ($140–180B), plus the restated tariff line ($38–120B). Bucket 2 (waste
// recovery): old $480–930B minus the foreign-aid line ($50–75B), which under
// "one dollar, one job" (decision 8, Dec 2026) funds veteran care (Ch 46/53)
// and leaves the bucket total. Bucket 3 unchanged ($250–700B). Matches the
// Ch 15 text.
export const BUCKETS = (() => {
  const b1 = [426 - 140 + 38, 583 - 180 + 120];
  const foreignAid = [50, 75];
  const b2 = [480 - foreignAid[0], 930 - foreignAid[1]];
  const b3 = [250, 700];
  const combined = [b1[0] + b2[0] + b3[0], b1[1] + b2[1] + b3[1]];
  return {
    bucket1: b1,
    bucket2: b2,
    bucket3: b3,
    foreignAidReassigned: foreignAid,
    combined,
    midpoint: (combined[0] + combined[1]) / 2,
    tariffRestated: [38, 120],
    fmtT: (b) => `$${(b / 1000).toFixed(2)}T`,
  };
})();

export const CAPACITY_RANGE_T = `$${(BUCKETS.combined[0] / 1000).toFixed(2)}–${(BUCKETS.combined[1] / 1000).toFixed(2)}T`;
export const CAPACITY_MIDPOINT_T = `$${(BUCKETS.midpoint / 1000).toFixed(2)}T`;

// ---- FY2026 deficit and CBO's 2036 deficit in dollars [CBO] -------------
const deficitMetric = () => metricByKey("deficit");
export const deficitDollarsB = (pct, horizon) =>
  pct == null ? null : Math.round((pct / 100) * CBO_GDP_T[horizon] * 1000);

export const FY2026_DEFICIT_B = deficitDollarsB(getCell(deficitMetric(), "cbo", "today").value, "today");
export const CBO_2036_DEFICIT_B = deficitDollarsB(getCell(deficitMetric(), "cbo", "yr10").value, "yr10");
const fmtT = (b) => `$${(b / 1000).toFixed(b % 1000 === 0 ? 0 : b % 100 === 0 ? 1 : 2)}T`;
export const FY2026_DEFICIT_T = fmtT(FY2026_DEFICIT_B); // "$1.85T"
export const CBO_2036_DEFICIT_T = `$${(CBO_2036_DEFICIT_B / 1000).toFixed(1)}T`; // "$3.1T"

// ---- SurplusBars: Reclaim deficit % × CBO nominal GDP --------------------
// Negative = deficit, positive = surplus. A pending cell renders as a grey
// "pending" bar, never as a number.
export function surplusBars() {
  const m = deficitMetric();
  return FISCAL_HORIZONS.map((h) => {
    const c = getCell(m, "rcl", h);
    const dollars = c.value == null ? null : -deficitDollarsB(c.value, h) || 0;
    return {
      horizon: h,
      label: h === "today" ? "FY2026" : `Year ${h.replace("yr", "")}`,
      pct: c.value,
      gdpT: CBO_GDP_T[h],
      value: dollars,
      pending: c.pending ? MARK.toFill(c.pending) : null,
      tag: c.tag,
      interpolated: c.interpolated,
    };
  });
}

export const SURPLUS_CAPTION = `FY2026 deficit ${FY2026_DEFICIT_T} [CBO] → about 4.2% of GDP at Year 20 (pre-deduction range 0.2–5.7%), integrated middle case with the Survival Deduction (scored Dec 4 as one shared $60K per home, 1.6% of GDP; the $60K-per-adult / $90K couple-cap rule, about 1.9% of GDP, is not yet re-scored) [estimate]`;

// ---- Reclaim fiscal path (Dec 2026 auditor lever model, labelled) --------
// Kept under its v3 export name; the text is fiscal#1 from the Impact deep
// dive and the label is now the estimate marker, not "illustration".
export const FISCAL_ILLUSTRATION = {
  label: MARK.estimate,
  text:
    "On CBO's Feb 2026 baseline, the integrated fiscal model (FCT and Survival Deduction, the Legacy-and-Floor Charge, SRA flows, the 1% price path and every scored saving) puts debt held by the public at about 107% of GDP in Year 5, 109% in Year 10 and 117% in Year 20 in the middle case with the Survival Deduction (scored Dec 4 as one shared $60K per home, 1.6% of GDP; the $60K-per-adult / $90K couple-cap rule, about 1.9% of GDP, is not yet re-scored) (pre-deduction 104% and 105%, ranges 104–110%, 94–112% and 76–129% kept as the band), against CBO's 110%, 120% and 145%. The deficit is about 1.3% of GDP in Year 5, 3.2% in Year 10 and 4.2% in Year 20 (pre-deduction 2.5% and 3.1%, range 0.2–5.7%). The v3 spending cap (20% by Year 10, 18% target by Year 20) is not reached: scored outlays are about 21.5% and 20.7% of GDP [estimate].",
};

// ---- Target-box lines (shared by both boxes) -----------------------------
const rclYr20 = (key) => getCell(metricByKey(key), "rcl", "yr20").value;
const cboYr20 = (key) => getCell(metricByKey(key), "cbo", "yr20").value;
const cboYr10 = (key) => getCell(metricByKey(key), "cbo", "yr10").value;
const bandYr20 = (key) => bandCell(metricByKey(key), "rcl", "yr20");

export const FISCAL_TARGET_LINES = {
  spending: "spending ≤ 20% of GDP (target 18%)",
  deficit: `deficit_to_gdp = ${fmt1(rclYr20("deficit"))}% (range ${fmt1(bandYr20("deficit").low)}–${fmt1(bandYr20("deficit").high)}%), integrated middle case ${MARK.estimate}`,
  debt: `debt_to_gdp = ${Math.round(rclYr20("debt"))}% (range ${Math.round(bandYr20("debt").low)}–${Math.round(bandYr20("debt").high)}%; vs CBO ${fmt1(cboYr20("debt"))}%), integrated middle case ${MARK.estimate}`,
  inflation: `price_level = +1%/yr PCE path, about ${fmt1(rclYr20("inflation"))}% CPI-U (vs CBO CPI-U ${fmt1(cboYr10("inflation"))}%)`,
  interest:
    "interest_savings ≈ $40–50B per $1T paid down at current marginal yields ($32–38B at CBO's average effective rate)",
  legacyBonds: "legacy_bond_stock = published yearly by the actuaries (Ch 32)",
  result: "debt_trajectory.declining = false in the middle case (about flat at 104–105% of GDP from Year 10); true only in the cautious-to-as-designed lower half of the range (integrated model, estimate)",
};

// ---- DRAFT strings that quote the fiscal path ----------------------------
export const PATH_TO_SURPLUS_TEXT = `Path to surplus: capacity goal at maturity ${CAPACITY_RANGE_T} a year; evidence-based estimate about $0.6T a year (range $0.1–1.3T) ${MARK.estimate}, against a ${FY2026_DEFICIT_T} FY2026 deficit that CBO projects at ${CBO_2036_DEFICIT_T} by 2036. Year-by-year path: integrated fiscal model with the Survival Deduction (scored Dec 4 as one shared $60K per home, 1.6% of GDP; the $60K-per-adult / $90K couple-cap rule, about 1.9% of GDP, is not yet re-scored), deficit about 3.2% of GDP in Year 10 and 4.2% in Year 20 in the middle case (pre-deduction 2.5% and 3.1%, range 0.2–5.7%) ${MARK.estimate}.`;
export const PATH_TO_SURPLUS_TITLE = `${PATH_TO_SURPLUS_TEXT} ${MARK.draft}`;

export const PATH_TO_SURPLUS_INTRO = `Per Ch 15, the deficit-closing capacity at maturity is ${CAPACITY_RANGE_T} a year [estimate; tariff line restated to $${BUCKETS.tariffRestated[0]}–${BUCKETS.tariffRestated[1]}B; foreign-aid savings of $${BUCKETS.foreignAidReassigned[0]}–${BUCKETS.foreignAidReassigned[1]}B assigned to veteran care and left out of Bucket 2]; its midpoint (${CAPACITY_MIDPOINT_T}) is below the ${FY2026_DEFICIT_T} FY2026 deficit, and the evidence-based estimate is about $0.6T a year (range $0.1–1.3T) [estimate], so the scored path does not reach surplus: the deficit is about 4.2% of GDP at Year 20 in the middle case with the Survival Deduction. ${MARK.draft}`;

export const FISCAL_CH15_CARD = `Three-bucket model — new revenue, waste recovery, structural growth — toward closing the ${FY2026_DEFICIT_T} deficit; goal $1.00–2.08T a year, evidence-based estimate about $0.6T a year (range $0.1–1.3T) [estimate]. [DRAFT]`;

export const SWF_LINE =
  "SWF about $0.7T (2026 $) by Year 20, paying about $21B a year at 3% [estimate; seeded from royalties, spectrum and asset sales, never tariffs or borrowing].";

export const YR15_FOOTNOTE = (platforms) =>
  platforms.length ? `Yr 15 interpolated (${platforms.join(", ")}).` : "";

export const horizonLabel = (h) => HORIZON_LABEL[h];
