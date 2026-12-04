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
      taxes: -2457,
      wages: 3250,
      health: 315,
      net: 1108,
      range: [-1762, 4336],
      sraSavings: 2389,
      homebuyer: { housing: 3310, net: 4419, range: [-1096, 7940] },
    },
    yr20: {
      taxes: 637,
      wages: 4819,
      health: 420,
      net: 5876,
      range: [1622, 11316],
      sraSavings: 5544,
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
  yr10: [2.4, 10.9, 17.2, 20.9, 28.3],
  yr20: [-0.3, 7.4, 13.8, 17.6, 26.6],
};
// Middle-fifth range (cautious–as-designed) at each horizon.
export const MIDDLE_FIFTH_TAX_RANGE = { yr10: [15.6, 18.5], yr20: [12.2, 15.0] };

// Net change per household (tax + wages, excluding health and housing), 2026 $.
export const QUINTILE_NET = {
  yr10: [1021, 1332, 793, 175, -5353],
  yr20: [1804, 3913, 5456, 8269, 9257],
};

// Own SRA deposits per household by fifth (2026 $ a year): owned savings,
// not income and not tax, shown as a separate line.
export const QUINTILE_SRA = {
  yr10: [380, 1267, 2389, 4203, 7177],
  yr20: [882, 2938, 5544, 9752, 16650],
};

export const MIDDLE_FIFTH_INDEX = 2;

export const ROLLUP_HEADLINE =
  "Counting every new tax, the typical family comes out about $1,100 a year ahead at Year 10 and about $5,900 a year ahead by Year 20 (2026 dollars) [estimate].";

export const ROLLUP_HONEST =
  "The middle and upper fifths still pay more federal tax at Year 10; the typical family is modestly ahead at Year 10 (the range includes a loss) and ahead by Year 20; families with children do better [estimate].";

const r1 = (v) => Math.round(v * 10) / 10;
export const quintileTaxDelta = (h) => QUINTILE_TAX[h].map((v, i) => r1(v - QUINTILE_TAX.today[i]));

export const fmtUsd = (v, { sign = true } = {}) => {
  if (v == null) return "Model pending";
  const abs = Math.abs(Math.round(v)).toLocaleString("en-US");
  const s = v < 0 ? "−" : sign && v > 0 ? "+" : "";
  return `${s}$${abs}`;
};
