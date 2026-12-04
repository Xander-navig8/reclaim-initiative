// Household P&L base tables (five brackets) and the arithmetic derived from
// them. Only the base series are stored; every headline string, advantage
// bar, tax label and multiple is COMPUTED here so the page cannot disagree
// with its own tables (audit P44–P47).
//
// Base series are hand-typed from "How Reclaim Delivers" (Feb 2026),
// pages 11–25, and remain Reclaim projections, unscored. Cells the audit found
// internally inconsistent are `null` and render as [TO FILL — recompute].
//
// Horizons: Today, Yr 1, Yr 5, Yr 10, Yr 20 (index 0..4). All $ in $K.
import { MARK } from "./sources.js";

export const HOUSEHOLD_HORIZONS = ["Today", "Yr 1", "Yr 5", "Yr 10", "Yr 20"];
export const HOUSEHOLD_HORIZON_KEYS = ["today", "yr1", "yr5", "yr10", "yr20"];

// Row added by the v3 build (Task 6). Decision 6 (Dec 2026) set the charge:
// two-part, about 3.5% of GDP from Year 5 falling to about 2% around 2070,
// split worker/employer like today's payroll tax. The per-household dollar
// amount still waits on the scored model, so the cell stays pending.
export const LEGACY_CHARGE_ROW = {
  label: "Legacy-and-Floor Charge (Ch 32)",
  value: null,
  pending: MARK.toFill("household amount pending scored model; two-part charge, about 3.5% of GDP from Year 5 falling to about 2%, split worker/employer (decision 6)"),
};

export const HOUSEHOLD_BASE = [
  {
    id: "h35",
    bracket: "$35K Low-Income",
    incomeLabel: "$35K Single Parent, 1 Child",
    profile: "Single parent, one child",
    earnings: { rcl: [35, 39, 48, 62, 82], sq: [35, 36, 39, 43, 52] },
    essentials: { rcl: [28, 26, 22, 20, 19], sq: [28, 29, 33, 37, 45] },
    discretionary: { rcl: [8, 20, 34, 48, 67], sq: [8, 8, 7, 7, 8] },
    effRate: {
      rcl: [-2.9, -17.5, -15.4, -9.2, -4.9],
      sq: [-2.9, -2.8, -2.6, -2.3, -1.9],
    },
    netWorthSeries: { rcl: [12, 21, 80, 244, 945], sq: [12, 13, 16, 22, 35] },
    yr20TaxBreakdown: [
      { label: "Income Tax", value: 6 },
      { label: "FCT (Non-Necessity)", value: 0.6 },
      { label: "Survival Deduction", value: -3 },
      { label: "Credits", value: -7 },
    ],
  },
  {
    id: "h60",
    bracket: "$60K Average",
    incomeLabel: "$60K Single, No Kids",
    profile: "Single earner, no kids",
    earnings: { rcl: [60, 64.5, 78, 102, 138], sq: [60, 62, 68, 77, 98] },
    essentials: { rcl: [38, 36, 33, 31, 29], sq: [38, 40, 45, 52, 66] },
    discretionary: { rcl: [17, 26, 44, 70, 107], sq: [17, 16, 17, 18, 22] },
    effRate: {
      rcl: [8.3, 2.9, 3.5, 3.7, 4.3],
      sq: [8.3, 8.1, 8.8, 9.1, 10.2],
    },
    netWorthSeries: {
      rcl: [105, 120, 398, 1375, 1590],
      sq: [105, 117, 132, 165, 220],
    },
    yr20TaxBreakdown: [
      { label: "Income Tax", value: 11 },
      { label: "FCT (Non-Necessity)", value: 2 },
      { label: "Survival Deduction", value: -7 },
      { label: "Credits", value: -1 },
    ],
  },
  {
    id: "h85",
    bracket: "$85K Family of 4",
    incomeLabel: "$85K Married, 2 Children",
    profile: "MFJ, two parents, two kids",
    earnings: { rcl: [85, 90, 108, 140, 190], sq: [85, 87, 96, 109, 139] },
    essentials: { rcl: [52, 46, 40, 37, 35], sq: [52, 54, 61, 71, 90] },
    discretionary: { rcl: [31, 50, 72, 102, 152], sq: [31, 31, 32, 34, 43] },
    effRate: {
      rcl: [14.5, null, null, 15.2, 11.8],
      sq: [14.5, 14.5, 14.5, 14.5, 14.5],
    },
    // Yr 10 / Yr 20 cells were a column-copy error (RCL 2,097 → 2,131 while
    // the SRA alone grows 329 → 1,146; SQ identical at Yr 10 and Yr 20).
    netWorthSeries: { rcl: [175, 200, 616, null, null], sq: [175, 193, 268, null, null] },
    yr20TaxBreakdown: [
      { label: "Income Tax", value: 16 },
      { label: "FCT (Non-Necessity)", value: 3 },
      { label: "Survival Deduction", value: -9 },
      { label: "Credits", value: -4 },
    ],
  },
  {
    id: "h150",
    bracket: "$150K Professional",
    incomeLabel: "$150K Married, 1 Child",
    profile: "MFJ, upper-income",
    earnings: { rcl: [150, 156, 185, 240, 325], sq: [150, 154, 172, 196, 255] },
    essentials: { rcl: [58, 55, 49, 45, 42], sq: [58, 62, 73, 88, 115] },
    discretionary: { rcl: [72, 86, 126, 182, 267], sq: [72, 72, 77, 82, 105] },
    effRate: {
      rcl: [13.0, 9.9, 5.7, 5.4, 4.9],
      sq: [13.0, 12.7, 12.8, 13.3, 13.7],
    },
    netWorthSeries: { rcl: [400, 435, 1042, null, null], sq: [400, 427, 590, null, null] },
    yr20TaxBreakdown: [
      { label: "Income Tax", value: 33 },
      { label: "FCT (Non-Necessity)", value: 4 },
      { label: "Survival Deduction", value: -10 },
      { label: "Credits", value: -2 },
    ],
  },
  {
    id: "h500",
    bracket: "$500K Top 1–2%",
    incomeLabel: "$500K High Earner, 2 Children",
    profile: "Pays MORE tax — still ahead",
    earnings: { rcl: [500, 518, 580, 710, 920], sq: [500, 508, 538, 580, 660] },
    essentials: { rcl: [82, 79, 73, 69, 67], sq: [82, 84, 87, 87, 85] },
    discretionary: { rcl: [313, 329, 394, 516, 711], sq: [313, 318, 346, 385, 465] },
    effRate: {
      rcl: [21.0, 21.2, 19.5, 17.7, 15.4],
      sq: [21.0, 20.7, 19.5, 18.6, 16.7],
    },
    netWorthSeries: { rcl: [2500, 2510, 5719, null, null], sq: [2500, 2500, 3500, null, null] },
    yr20TaxBreakdown: [
      { label: "Income Tax", value: 107 },
      { label: "FCT (Non-Necessity)", value: 22 },
      { label: "Survival Deduction", value: -8 },
      { label: "Credits", value: -2 },
    ],
  },
];

// The $85K family of four is the page's reference household (headline stat 2).
// The share-of-income cost index and the effective-tax-rate series on the
// scoreboard are computed from it. [design choice: $85K reference household]
export const REFERENCE_HOUSEHOLD_ID = "h85";

export const householdById = (id) => HOUSEHOLD_BASE.find((h) => h.id === id);

const r1 = (v) => Math.round(v * 10) / 10;

// Annual Advantage = Reclaim discretionary − Status Quo discretionary ($K).
export function advantageSeries(h) {
  return h.discretionary.rcl.map((v, i) => r1(v - h.discretionary.sq[i]));
}

// Year-20 tax snapshot: net = sum of the breakdown bars; paid = positive
// bars; saved = negative bars. The pending Legacy-and-Floor Charge row carries
// no value and is excluded from the sum.
export function taxSnapshot(h) {
  const rows = h.yr20TaxBreakdown.filter((r) => typeof r.value === "number");
  const paid = rows.filter((r) => r.value > 0).reduce((s, r) => s + r.value, 0);
  const saved = rows.filter((r) => r.value < 0).reduce((s, r) => s - r.value, 0);
  const net = r1(paid - saved);
  const fmtK = (v) => `$${Math.round(Math.abs(v))}K`;
  return {
    net,
    paid: r1(paid),
    saved: r1(saved),
    label: `${net < 0 ? "−" : "+"}${fmtK(net)} (Paid ${fmtK(paid)} · Saved ${fmtK(saved)})`,
  };
}

// Net-worth multiple = Reclaim ÷ Status Quo at Yr 20, or null when either
// cell is pending recompute.
export function netWorthMultiple(h) {
  const r = h.netWorthSeries.rcl[4];
  const s = h.netWorthSeries.sq[4];
  if (r == null || s == null || s === 0) return null;
  return r1(r / s);
}

export function discretionaryMultiple(h) {
  const r = h.discretionary.rcl[4];
  const s = h.discretionary.sq[4];
  return s ? r1(r / s) : null;
}

export function fmtNetWorth(k) {
  if (k == null) return MARK.toFill("recompute");
  return k >= 1000 ? `$${(k / 1000).toFixed(2).replace(/\.?0+$/, "")}M` : `$${Math.round(k)}K`;
}

// Cost-of-living burden index: essential costs as a share of income,
// Today = 100, computed from the household table. Prices still rise along the
// 1%-a-year price-level path (Ch 19); the index measures burden, not prices.
export function burdenIndex(h) {
  const base = h.essentials.rcl[0] / h.earnings.rcl[0];
  const idx = (ess, earn) => ess.map((e, i) => r1((e / earn[i] / base) * 100));
  return {
    rcl: idx(h.essentials.rcl, h.earnings.rcl),
    sq: idx(h.essentials.sq, h.earnings.sq),
  };
}

// Share of income spent on essentials (%), for the headline sentence.
export function essentialsShare(h) {
  return {
    rcl: h.essentials.rcl.map((e, i) => Math.round((e / h.earnings.rcl[i]) * 100)),
    sq: h.essentials.sq.map((e, i) => Math.round((e / h.earnings.sq[i]) * 100)),
  };
}

export const TAX_NET_PENDING = LEGACY_CHARGE_ROW.pending;
