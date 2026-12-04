// Tasks 3 (per-child Survival Deduction) and 4 (Ch 38 lump-sum + advisor section).
import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAPTERS } from "../src/data/chapter-content.js";
import {
  PER_CHILD_DEDUCTION, BASE_ADULT_DEDUCTION, perChildTotal, deductionValue, householdDeduction,
  childcareCountedTowardDeduction, CDCTC_PER_CHILD, CDCTC_MAX,
} from "../src/data/survival-deduction.js";
import { HELPS } from "../src/data/implementation.js";

const byCh = Object.fromEntries(CHAPTERS.map((c) => [c.ch, c]));
const text = (n) => JSON.stringify(byCh[n]);

test("Task 3: per-child formula — editable parameter, bracket values, stacking rule", () => {
  assert.equal(PER_CHILD_DEDUCTION, 15000);
  assert.equal(perChildTotal(2), 30000);
  assert.equal(perChildTotal(0), 0);
  assert.equal(deductionValue(15000, 0.12), 1800);
  assert.equal(deductionValue(15000, 0.37), 5550);
  assert.equal(CDCTC_PER_CHILD, 6000);
  assert.equal(CDCTC_MAX, 18000);
  // childcare claimed under the Ch 30 credit cannot also count toward the deduction
  assert.equal(childcareCountedTowardDeduction(13000, 6000), 7000);
  assert.equal(childcareCountedTowardDeduction(5000, 6000), 0);
  // the chapter text quotes the same default
  assert.match(text(16), /default of \$15,000 per child per year \[design choice/);
  assert.match(text(16), /\$1,800 at a 12% bracket and about \$5,550 at 37%/);
  assert.match(text(16), /2 × \$15,000 = \$30,000/);
  assert.match(text(29), /Per-Child Survival Deduction \(Ch 16\)/);
  assert.match(text(30), /stack with the per-child Survival Deduction \(Ch 16\)/);
  assert.match(text(55), /per-child Survival Deduction that raises a household's non-taxable income for every child \(Ch 16\)/);
  assert.ok(HELPS.find((g) => g.group === "Parents").chapters.includes(16));
});

test("Task 3: household range cannot be recomputed until the base adult amount is set (reported, not guessed)", () => {
  assert.equal(BASE_ADULT_DEDUCTION, null);
  assert.equal(householdDeduction(2, 2), null);
  assert.match(text(16), /\$28–57K per household depending on geography and family size \[PENDING: recompute this range from the base-plus-per-child formula/); // decision 10
});

test("Task 4 (superseded by decision 20): the Ch 38 lump-sum + advisor section is held, not published; Ch 38 runs Policy Design straight into Timeline; Ch 37 cross-links; no S3 mechanism added", () => {
  const c38 = byCh[38];
  const heads = c38.sections.map((s) => s.heading);
  assert.ok(!heads.some((h) => h.startsWith("Capital Where It Builds")), "held section must not be published");
  assert.doesNotMatch(JSON.stringify(c38), /Lump-Sum and Advisor Option|child's part is never commuted|30-day cooling-off/);
  const i = heads.indexOf("Policy Design & Implementation");
  assert.ok(i >= 0 && heads[i + 1] === "Timeline", `Policy Design is followed by ${heads[i + 1]}`);
  assert.doesNotMatch(JSON.stringify(c38), /\bS3\b|S111|S114|S117|S118/);
  const x37 = byCh[37].sections.find((s) => s.heading === "Cross-References");
  assert.ok(x37 && x37.paragraphs.some((p) => p.startsWith("• Ch 38:")));
  assert.equal(x37.paragraphs.length, 1, "Ch 37 changed only by the cross-reference line");
});
