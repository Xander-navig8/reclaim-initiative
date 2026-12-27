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

// Final Dec 4 2026 run (impact/survival-deduction/results_final.json, site_cells):
// integrated audit, middle case, with the Survival Deduction design D ($60K per
// adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise
// Credit final design. Typical family +$4,220 at Year 10 (cautious–as-designed
// $1,836 to $7,394) and +$8,208 at Year 20 ($6,054 to $12,571); supersedes the
// integrated +$3,260 / +$7,317 (INTEGRATED_PRE_SD) and the option-A / design-D
// interim cells. Year 10 components come from the run's household_parts_yr10
// (PAAT-42 final, household_parts_final.json): taxes −673, after-tax wages
// +3,993, premium +718, out-of-pocket +182, CDCTC 0 (sums to the +4,220 net).
// The run stores no Year 20 components, so those stay null.
export const INTEGRATED_PRE_SD = { yr10: 3260, yr20: 7317 };
export const TYPICAL_FAMILY = {
  label: "Typical family",
  description: "Middle fifth, about $91K income, 2026 dollars",
  income: 91000,
  source: "integrated + Survival Deduction design D ($60K/adult, $90K couple cap, +$12K/dependent) + offsets + Raise Credit final design, Dec 4 2026",
  horizons: {
    yr1: null,
    yr5: null,
    yr10: {
      taxes: -673,
      wages: 3993,
      health: 718,
      oop: 182,
      net: 4220,
      range: [1836, 7394],
      sraSavings: 2389,
      homebuyer: null,
      // Cautious / as-designed components (household_parts_final.json), same order.
      partsByCase: {
        cautious: { taxes: -946, wages: 2198, health: 464, oop: 121, net: 1836 },
        design: { taxes: -446, wages: 6612, health: 981, oop: 247, net: 7394 },
      },
    },
    yr20: {
      taxes: null,
      wages: null,
      health: null,
      oop: null,
      net: 8208,
      range: [6054, 12571],
      sraSavings: 5544,
      sraBalance: 78000,
      sraBalanceNetOfSS: 9000,
      homebuyer: null,
      componentsPending: "Year 20 components (taxes, wages, health) are not stored by the model; only the net and its range are",
    },
  },
  pendingReason: {
    yr1: "The FCT, Survival Deduction and per-child deduction start in Year 2 and the Legacy-and-Floor Charge in Year 5; Year 1 is not modeled yet",
    yr5: "Year 5 is when the Legacy-and-Floor Charge starts; the household model covers Years 10 and 20",
  },
};

// Net worth added through the SRA by income fifth (net_worth_final.json, PAAT-42
// final run): gross balance, the present value of Social Security benefits
// given up, and the net, 2026 dollars, at Year 10 and Year 20, middle case with
// the cautious and as-designed cases. Plus the young $84K family and its
// balance at retirement (age 65). This is the modeled net-worth figure; the
// Feb 2026 deck's per-bracket "net worth multiples" have no modeled counterpart.
export const NET_WORTH_FINAL = {
  source: "net_worth_final.json (PAAT-42 final run): Tier 1 SRA balances by income fifth (QUINTILE_LABELS order), 2026 dollars, net of the Social Security benefits given up [estimate]",
  middle: {
    yr10: [
      { gross: 1619, givenUp: 1562, net: 57 },
      { gross: 5395, givenUp: 5204, net: 190 },
      { gross: 10178, givenUp: 9819, net: 359 },
      { gross: 17905, givenUp: 17273, net: 632 },
      { gross: 39274, givenUp: 37888, net: 1386 },
    ],
    yr20: [
      { gross: 12386, givenUp: 10955, net: 1431 },
      { gross: 41273, givenUp: 36505, net: 4768 },
      { gross: 77865, givenUp: 68870, net: 8995 },
      { gross: 136976, givenUp: 121152, net: 15824 },
      { gross: 300458, givenUp: 265748, net: 34710 },
    ],
    youngFamily84k: {
      yr10: { gross: 64845, givenUp: 61917, net: 2928 },
      yr20: { gross: 254958, givenUp: 215947, net: 39010 },
      retirementAge65: { gross: 1213236, givenUp: 762343, net: 450894 },
    },
  },
  // Net only for the other two cases (same fifths order).
  cautious: {
    yr10: [8, 27, 51, 89, 196],
    yr20: [189, 629, 1186, 2086, 4576],
    youngFamily84k: { yr10: 414, yr20: 5089, retirementAge65: 48560 },
  },
  design: {
    yr10: [113, 376, 709, 1248, 2737],
    yr20: [3061, 10201, 19245, 33855, 74260],
    youngFamily84k: { yr10: 5786, yr20: 84144, retirementAge65: 1214321 },
  },
};

export const QUINTILE_LABELS = ["Lowest fifth", "Second fifth", "Middle fifth", "Fourth fifth", "Top fifth"];
export const QUINTILE_SHORT = ["Lowest", "Second", "Middle", "Fourth", "Top"];

// Total federal tax rate (all federal taxes: income tax, payroll and the
// Legacy-and-Floor Charge, FCT; after the Survival Deduction, wage exemption
// and caregiver credit), % of income: today (TPC, 2026 current law) and
// Reclaim. All fifths from results_final.json (Dec 4 2026, final run with
// design D + offsets + Raise Credit): lowest fifth = household model plus the
// same two adjustments (no integrated figure); other fifths are estimates by
// the site method.
export const QUINTILE_TAX = {
  today: [4.62, 9.82, 14.5, 17.7, 25.26],
  yr10: [2.4, 9.6, 15.2, 18.4, 27.1],
  yr20: [-0.3, 6.0, 11.8, 15.1, 25.4],
};
export const QUINTILE_TAX_SOURCE = ["household model + adjustments", "site method", "integrated", "site method", "site method"];
// Cautious–as-designed range: results_final.json gives it for the middle
// fifth only; the other fifths carry none.
export const QUINTILE_TAX_RANGE = {
  yr10: [null, null, [15.0, 15.5], null, null],
  yr20: [null, null, [11.6, 12.1], null, null],
};
// Middle-fifth range (cautious–as-designed) at each horizon.
export const MIDDLE_FIFTH_TAX_RANGE = { yr10: [15.0, 15.5], yr20: [11.6, 12.1] };

// Net yearly change per household vs the CBO baseline, 2026 $, with the
// cautious–as-designed range (results_final.json QUINTILE_NET): middle fifth =
// the typical family; lowest fifth = household model plus the same two
// adjustments; other fifths are estimates by the site method.
export const QUINTILE_NET = {
  yr10: [1015, 2632, 4220, 5740, 4334],
  yr20: [1787, 4800, 8208, 12462, 15780],
};
export const QUINTILE_NET_RANGE = {
  yr10: [[936, 1015], [2369, 2632], [1836, 7394], [4869, 5740], [2326, 4334]],
  yr20: [[1708, 1788], [4538, 4803], [6054, 12571], [11592, 12472], [13774, 15803]],
};

// Own SRA deposits per household by fifth (2026 $ a year): owned savings,
// not income and not tax, shown as a separate line.
export const QUINTILE_SRA = {
  yr10: [380, 1267, 2389, 4203, 7177],
  yr20: [882, 2938, 5544, 9752, 16650],
};

export const MIDDLE_FIFTH_INDEX = 2;

export const ROLLUP_HEADLINE =
  "Counting every new tax, the typical family comes out about $4,200 a year ahead at Year 10 and about $8,200 a year ahead by Year 20 (2026 dollars, middle case with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design) [estimate].";

export const ROLLUP_HONEST =
  "The middle and upper fifths still pay more federal tax at Year 10 (15.2% vs 14.5% for the middle fifth); the typical family is ahead by about $4,200 a year at Year 10 and $8,200 at Year 20 in the middle case with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design, and the Year-10 range runs from +$1,800 to +$7,400 [estimate].";

const r1 = (v) => Math.round(v * 10) / 10;
export const quintileTaxDelta = (h) => QUINTILE_TAX[h].map((v, i) => r1(v - QUINTILE_TAX.today[i]));

export const fmtUsd = (v, { sign = true } = {}) => {
  if (v == null) return "Model pending";
  const abs = Math.abs(Math.round(v)).toLocaleString("en-US");
  const s = v < 0 ? "−" : sign && v > 0 ? "+" : "";
  return `${s}$${abs}`;
};
