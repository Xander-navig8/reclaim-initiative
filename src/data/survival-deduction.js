// Per-child Survival Deduction parameters (Task 3, December 2026 build).
//
// Owner decision (Xander, Nov 11 2026): the Survival Deduction scales with
// children; each child raises the household's non-taxable income by a defined
// amount. The per-child figure is the owner's STARTING figure and an editable
// parameter: it has not been benchmarked yet.
// [PENDING: benchmark PER_CHILD_DEDUCTION against the USDA "Expenditures on
// Children by Families" report (inflation-adjusted update) and the Census
// Supplemental Poverty Measure thresholds by family size, citing table and year;
// if the sources do not support $15,000 show the supported range for Xander.]
export const PER_CHILD_DEDUCTION = 15000; // $/child/year [design choice — Xander's starting figure]

// Base amount per adult. Not set in the study files; the household range
// ($28–57K) cannot be recomputed until it is.
// [PENDING: base adult amount, by region, set when the deduction is re-scored]
export const BASE_ADULT_DEDUCTION = null;

// Form of the per-child amount: "flat" (recommended: a flat formula per child,
// adjusted by region), "regional", or "actual-cost" (receipt-based; invites fraud
// and paperwork). Decided: flat formula per child, indexed by region (decision 10).
export const PER_CHILD_FORM = "flat";

// Fairness option for low-income families: "deduction" (as drafted), "refundable-credit"
// (per-child part as a refundable credit of equal value) or "convert-unused".
// Decided: "deduction" (decision 11); low-income families are helped through the refundable Ch 29 caregiver credit.
export const LOW_INCOME_OPTION = "deduction";

export function perChildTotal(children, perChild = PER_CHILD_DEDUCTION) {
  return Math.max(0, Math.floor(children)) * perChild;
}

// Value of a deduction to a household in a given marginal bracket (rate as a decimal).
export function deductionValue(amount, marginalRate) {
  return Math.round(amount * marginalRate);
}

// Household deduction = adults × base + children × per-child. Returns null until
// the base adult amount is set.
export function householdDeduction(adults, children, base = BASE_ADULT_DEDUCTION, perChild = PER_CHILD_DEDUCTION) {
  if (base == null) return null;
  return adults * base + perChildTotal(children, perChild);
}

// Stacking rule with Ch 29 / Ch 30 (DRAFT for Xander's review):
//  - childcare costs claimed under the Ch 30 Child and Dependent Care Tax Credit
//    ($6,000 per child, up to $18,000) or paid through a Dependent Care FSA cannot
//    also count toward the per-child Survival Deduction;
//  - the Ch 16 0% consumption-tax tier on childcare applies at the register regardless;
//  - the Ch 29 Primary Caregiver Tax Credit and the Ch 30 $2,500 Caregiver Tax Credit
//    are credits for at-home care and stack with the deduction.
export const CDCTC_PER_CHILD = 6000;
export const CDCTC_MAX = 18000;
export function childcareCountedTowardDeduction(childcarePaid, claimedUnderCDCTC) {
  // Only childcare NOT claimed under the Ch 30 credit may count toward the deduction's childcare component.
  return Math.max(0, childcarePaid - claimedUnderCDCTC);
}
