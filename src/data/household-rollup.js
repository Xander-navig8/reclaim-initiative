// Household Impact rollup (Dec 2026) — projections side.
//
// Two sources, in precedence order:
//   1. impact/integrated/results.json (DELTA_integrated.md, 4 Dec 2026): the
//      integrated audit's MIDDLE case with its cautious–as-designed range.
//      Typical-family nets, the middle-fifth all-in tax rate and the per-fifth
//      nets/rates for the second to top fifths come from here.
//   2. impact/household/model_out.json (DELTA_household.md): the household
//      model. Kept as the "cautious" column (HOUSEHOLD_MODEL) and used where
//      the integrated audit gives no figure (lowest fifth, SRA deposits).
// The test fixture tests/fixtures/household-model_out.json pins these values;
// replace it with the model files themselves when they are checked in.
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
  "Reclaim integrated audit, Dec 2026, middle case with the cautious–as-designed range (impact/integrated/results.json); household model (impact/household/model.py: SSA 2023 wage statistics, 2026 OASDI base $184,500, TPC FCT incidence) as the cautious column [estimate]";

export const WAGE_EXEMPTION = {
  amount: 13500,
  rateAbove: 14.5,
  rateFlat: 11.58,
  gdpShare: 3.5,
  note: "Revenue-neutral: first $13,500 of wages exempt (2026 $, indexed to average wages); about 14.5% on wages above it [estimate]",
};

// Household model (DELTA_household §2): the cautious column.
export const HOUSEHOLD_MODEL = {
  typicalFamily: {
    yr10: { taxes: -2457, wages: 3250, health: 315, net: 1108, range: [-1762, 4336], sraSavings: 2389, homebuyer: { housing: 3310, net: 4419, range: [-1096, 7940] } },
    yr20: { taxes: 637, wages: 4819, health: 420, net: 5876, range: [1622, 11316], sraSavings: 5544, homebuyer: null },
  },
  quintileTax: { yr10: [2.4, 10.9, 17.2, 20.9, 28.3], yr20: [-0.3, 7.4, 13.8, 17.6, 26.6] },
  quintileNet: { yr10: [1021, 1332, 793, 175, -5353], yr20: [1804, 3913, 5456, 8269, 9257] },
  middleFifthTaxRange: { yr10: [15.6, 18.5], yr20: [12.2, 15.0] },
};

// Integrated audit, middle case, re-run with the Survival Deduction (scored
// Dec 4 2026 as one shared $60K per home + $12K per dependent, 1.6% of GDP; the
// $60K-per-adult / $90K couple-cap rule decided later that day, about 1.9% of
// GDP, is not yet re-scored): typical family
// +$4,144 at Year 10 and +$8,137 at Year 20 (supersedes the integrated
// +$3,260 / +$7,317 of DELTA_integrated E31/E32). The option-A run gives nets
// only, so the component breakdown is not shown; the integrated ranges are
// kept where the new net sits inside them.
export const INTEGRATED_PRE_SD = { yr10: 3260, yr20: 7317 };
export const TYPICAL_FAMILY = {
  label: "Typical family",
  description: "Middle fifth, about $91K income, 2026 dollars",
  income: 91000,
  source: "integrated + Survival Deduction, Dec 4 score of the shared-$60K variant (per-adult / $90K-cap rule not yet re-scored)",
  horizons: {
    yr1: null,
    yr5: null,
    yr10: {
      taxes: null,
      wages: null,
      health: null,
      oop: null,
      net: 4144,
      range: [756, 7429],
      sraSavings: 2389,
      homebuyer: null,
    },
    yr20: {
      taxes: null,
      wages: null,
      health: null,
      oop: null,
      net: 8137,
      range: [5158, 12175],
      sraSavings: 5544,
      sraBalance: 78000,
      sraBalanceNetOfSS: 9000,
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

// Total federal tax rate (all federal taxes: income tax, payroll and the
// Legacy-and-Floor Charge, FCT; after the Survival Deduction, wage exemption
// and caregiver credit), % of income: today (TPC, 2026 current law) and
// Reclaim. Second to top fifths = integrated audit middle case (E48–E57);
// lowest fifth = household model (the audit gives no figure for it).
// Middle fifth Year 10 = 15.3% with the Survival Deduction (scored Dec 4 as one shared $60K per home, 1.6% of GDP; the $60K-per-adult / $90K couple-cap rule, about 1.9% of GDP, is not yet re-scored) (Dec 4
// 2026), superseding the integrated 16.4%; the other cells are unchanged.
export const QUINTILE_TAX = {
  today: [4.62, 9.82, 14.5, 17.7, 25.26],
  yr10: [2.4, 10.1, 15.3, 20.1, 27.5],
  yr20: [-0.3, 6.5, 12.9, 16.8, 25.8],
};
export const QUINTILE_TAX_SOURCE = ["household model", "integrated", "integrated", "integrated", "integrated"];
// Cautious–as-designed ranges by fifth (integrated audit; lowest fifth none).
export const QUINTILE_TAX_RANGE = {
  yr10: [null, [9.3, 10.9], null, [19.2, 20.9], [26.7, 28.3]],
  yr20: [null, [5.8, 7.4], [12.2, 13.8], [16.0, 17.6], [25.0, 26.6]],
};
// Middle-fifth range (cautious–as-designed) at each horizon.
export const MIDDLE_FIFTH_TAX_RANGE = { yr10: null, yr20: [12.2, 13.8] };

// Net yearly change per household vs the CBO baseline, 2026 $. Second to top
// fifths = integrated audit middle case (middle fifth = the typical family;
// other fifths = household-model fifth net plus the integrated middle-fifth
// gain scaled by wages); lowest fifth = household model (tax + wages only).
export const QUINTILE_NET = {
  yr10: [1021, 2472, 4144, 3960, 3376],
  yr20: [1804, 4677, 8137, 10805, 15105],
};
export const QUINTILE_NET_RANGE = {
  yr10: [null, [1146, 4683], [756, 7429], [-444, 11295], [-6780, 20294]],
  yr20: [null, [3532, 7252], [5158, 12175], [7005, 19350], [6343, 34814]],
};

// Own SRA deposits per household by fifth (2026 $ a year): owned savings,
// not income and not tax, shown as a separate line.
export const QUINTILE_SRA = {
  yr10: [380, 1267, 2389, 4203, 7177],
  yr20: [882, 2938, 5544, 9752, 16650],
};

export const MIDDLE_FIFTH_INDEX = 2;

export const ROLLUP_HEADLINE =
  "Counting every new tax, the typical family comes out about $4,100 a year ahead at Year 10 and about $8,100 a year ahead by Year 20 (2026 dollars, middle case with the Survival Deduction (scored Dec 4 as one shared $60K per home, 1.6% of GDP; the $60K-per-adult / $90K couple-cap rule, about 1.9% of GDP, is not yet re-scored)) [estimate].";

export const ROLLUP_HONEST =
  "The middle and upper fifths still pay more federal tax at Year 10 (15.3% vs 14.5% for the middle fifth); the typical family is ahead by about $4,100 a year at Year 10 and $8,100 at Year 20 in the middle case with the Survival Deduction (scored Dec 4 as one shared $60K per home, 1.6% of GDP; the $60K-per-adult / $90K couple-cap rule, about 1.9% of GDP, is not yet re-scored), and the Year-10 range runs from +$800 to +$7,400 [estimate].";

const r1 = (v) => Math.round(v * 10) / 10;
export const quintileTaxDelta = (h) => QUINTILE_TAX[h].map((v, i) => r1(v - QUINTILE_TAX.today[i]));

export const fmtUsd = (v, { sign = true } = {}) => {
  if (v == null) return "Model pending";
  const abs = Math.abs(Math.round(v)).toLocaleString("en-US");
  const s = v < 0 ? "−" : sign && v > 0 ? "+" : "";
  return `${s}$${abs}`;
};
