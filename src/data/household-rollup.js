// Household Impact rollup (Dec 2026) — projections side.
//
// Source: /workspace/reclaim-audit/impact/household/model_out.json (model.py:
// SSA 2023 wage statistics; 2026 OASDI base $184,500; TPC FCT incidence),
// as printed in the combined site brief §4 (PAAT-35, 4 Dec 2026). The test
// fixture tests/fixtures/household-model_out.json pins these values; replace
// it with the model file itself when it is checked in.
//
// All dollars are 2026 dollars, per year, relative to the CBO baseline.
// Positive = the family is better off. Year 1 and Year 5 are null: the FCT,
// Survival Deduction and per-child deduction start in Year 2 and the
// Legacy-and-Floor Charge in Year 5, and the model covers Years 10 and 20.
//
// Revenue-neutral wage exemption (decision 1, 4 Dec 2026): the first $13,500
// of each worker's wages is exempt from the Legacy-and-Floor Charge and the
// rate on wages above it is about 14.5% (instead of about 11.58% on all
// covered wages), so the charge still raises about 3.5% of GDP [estimate].

export const ROLLUP_SOURCE =
  "Reclaim household rollup, Dec 2026 (impact/household/model.py: SSA 2023 wage statistics, 2026 OASDI base $184,500, TPC FCT incidence) [estimate]";

export const WAGE_EXEMPTION = {
  amount: 13500,
  rateAbove: 14.5,
  rateFlat: 11.58,
  gdpShare: 3.5,
  note: "Revenue-neutral: first $13,500 of wages exempt (2026 $, indexed to average wages); about 14.5% on wages above it [estimate]",
};

export const TYPICAL_FAMILY = {
  label: "Typical family",
  description: "Middle fifth, about $91K income, 2026 dollars",
  income: 91000,
  horizons: {
    yr1: null,
    yr5: null,
    yr10: {
      taxes: -3458,
      wages: 3207,
      health: 315,
      net: 64,
      range: [-2695, 3273],
      homebuyer: { housing: 3310, net: 3375, range: [-2029, 6877] },
    },
    yr20: {
      taxes: -273,
      wages: 4763,
      health: 420,
      net: 4910,
      range: [599, 10217],
      homebuyer: null,
    },
  },
  pendingReason: {
    yr1: "The FCT, Survival Deduction and per-child deduction start in Year 2 and the Legacy-and-Floor Charge in Year 5; Year 1 is not modeled yet",
    yr5: "Year 5 is when the Legacy-and-Floor Charge starts; the household model covers Years 10 and 20",
  },
};

export const QUINTILE_LABELS = ["Lowest fifth", "Second fifth", "Middle fifth", "Fourth fifth", "Top fifth"];
export const QUINTILE_SHORT = ["Lowest", "Second", "Middle", "Fourth", "Top"];

// Effective federal tax rate (all federal taxes, TPC method), % of income:
// today (TPC, 2026 current law) and Reclaim with the revenue-neutral exemption.
export const QUINTILE_TAX = {
  today: [4.62, 9.82, 14.5, 17.7, 25.26],
  yr10: [5.9, 12.5, 18.3, 21.7, 28.6],
  yr20: [3.2, 9.0, 14.8, 18.3, 26.9],
};

// Net change per household (tax + wages, excluding health and housing), 2026 $.
export const QUINTILE_NET = {
  yr10: [350, 526, -251, -1202, -7056],
  yr20: [1124, 3093, 4490, 7044, 7533],
};

export const MIDDLE_FIFTH_INDEX = 2;

export const ROLLUP_HEADLINE =
  "Counting every new tax, the typical family comes out about even at Year 10 and about $4,900 a year ahead by Year 20 (2026 dollars) [estimate].";

export const ROLLUP_HONEST =
  "The middle and upper fifths pay more federal tax at Year 10; the typical family is about even at Year 10 and ahead by Year 20 [estimate].";

const r1 = (v) => Math.round(v * 10) / 10;
export const quintileTaxDelta = (h) => QUINTILE_TAX[h].map((v, i) => r1(v - QUINTILE_TAX.today[i]));

export const fmtUsd = (v, { sign = true } = {}) => {
  if (v == null) return "Model pending";
  const abs = Math.abs(Math.round(v)).toLocaleString("en-US");
  const s = v < 0 ? "−" : sign && v > 0 ? "+" : "";
  return `${s}$${abs}`;
};
