// Survival Deduction parameters (Ch 16). Design D, decided by Xander on
// Dec 4 2026 (t197u/t198u/t199u, couple cap t203u): one national, standardized
// amount of $60,000 per adult, with a married or live-in couple sharing a home
// capped at $90,000 combined, plus $12,000 per child or other dependent on top
// of the cap, indexed to chained CPI-U, phasing down above $400,000 of
// household income at 20 cents per dollar but never below today's standard
// deduction. No regional adjustment. Static cost about $620 billion a year in
// 2026 (1.9% of GDP) [estimate; Tax-Calculator microsimulation, Dec 2026].
export const PER_CHILD_DEDUCTION = 12000; // $/child (or other dependent)/year — Xander, Dec 4 2026 (t197u)

// Per-adult amount. Each adult has $60,000; a married or unmarried couple
// sharing a home is capped at $90,000 combined (split as they choose), the same
// whether or not they marry. Roommates and non-partner relatives keep $60,000 each.
export const BASE_ADULT_DEDUCTION = 60000; // per adult — Xander t197u, t203u
export const COUPLE_HOUSEHOLD_AMOUNT = 90000; // combined cap for a married or live-in couple sharing a home — Xander t203u
export const PHASEOUT_START = 400000; // [DRAFT] household income where the deduction starts to phase down
export const PHASEOUT_RATE = 0.2;

// Form of the per-child amount: "flat" (a flat national figure, indexed to
// chained CPI-U), "regional", or "actual-cost" (receipt-based; invites fraud and
// paperwork). Decided: flat, national (Dec 4 2026).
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

// Household deduction = $60,000 for one adult, or the $90,000 couple cap for
// two partners, plus children × per-child. Returns null only if the base is unset.
export function householdDeduction(adults, children, base = BASE_ADULT_DEDUCTION, perChild = PER_CHILD_DEDUCTION) {
  if (base == null) return null;
  return (adults >= 2 ? COUPLE_HOUSEHOLD_AMOUNT : base) + perChildTotal(children, perChild);
}

// Stacking rule with Ch 29 / Ch 30 (DRAFT for Xander's review, Dec 4 2026):
//  - the $12,000 per child is a flat amount, not a claim for costs, so it stacks
//    with the Ch 30 childcare credit ($6,000 per child, up to $18,000), a
//    Dependent Care FSA and the Ch 29 Primary Caregiver Tax Credit ($16,500);
//  - the refundable child credits (Ch 29, Ch 30) share one Family Account capped
//    at $18,000 per family per year, indexed to inflation;
//  - the Ch 16 0% consumption-tax tier on childcare applies at the register regardless.
// childcareCountedTowardDeduction is kept for the former cost-tracing rule and is
// no longer used by the flat design.
export const FAMILY_ACCOUNT_CAP = 18000;
export const CDCTC_PER_CHILD = 6000;
export const CDCTC_MAX = 18000;
export function childcareCountedTowardDeduction(childcarePaid, claimedUnderCDCTC) {
  // Only childcare NOT claimed under the Ch 30 credit may count toward the deduction's childcare component.
  return Math.max(0, childcarePaid - claimedUnderCDCTC);
}
