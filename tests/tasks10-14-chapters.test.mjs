// Tasks 10 (Ch 49), 11 (Ch 50), 12 (Ch 22 / Ch 20), 13 (spending cap), 14 (Ch 6).
import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAPTERS } from "../src/data/chapter-content.js";
import { read, sourceFiles } from "./helpers.mjs";

const byCh = Object.fromEntries(CHAPTERS.map((c) => [c.ch, c]));
const text = (n) => JSON.stringify(byCh[n]);
const siteText = () =>
  sourceFiles()
    .filter((f) => !/congress-scores\.js$/.test(f))
    .map((f) => [f, read(f)]);

test("Task 10: Ch 49 floor is the first trimester; no '12-week' rule, 'Every European democracy', 1–2 million / 135,000 / $3–5 billion claims; brainstem only 'consistent with'", () => {
  const c = text(49);
  assert.match(c, /Elective access is protected through 13 weeks 6 days from the last menstrual period \(the first trimester\)\./);
  assert.match(c, /92\.8% at ≤13 completed weeks \(CDC 2022/);
  assert.match(c, /Most European countries set on-request limits at 10–14 weeks/i);
  assert.match(c, /consistent with, not determinative of, the line|consistent with but not determinative of the line/);
  assert.match(c, /\$17,280 for 2025/);
  assert.match(c, /risk of death or of substantial impairment of a major bodily function/);
  assert.match(c, /likely to cause death before birth or within 28 days/);
  assert.match(c, /69%/);
  for (const [f, src] of siteText()) {
    for (const bad of [/12-week/, /Every European democracy/, /1–2 million (American )?families/, /135,000 domestic adoptions/, /Agency fees capped/, /\$3–5 billion in annual disruption from/]) {
      const m = src.match(bad);
      if (m) {
        const ctx = src.slice(Math.max(0, m.index - 80), m.index + 80);
        assert.ok(/removed|was removed|\[TO FILL/.test(ctx), `${f}: ${bad} still present: …${ctx.replace(/\s+/g, " ")}…`);
      }
    }
  }
  assert.doesNotMatch(text(51), /12-week/);
});

test("Task 11: Ch 50 — QI barred by statute incl. federal officers; no reimbursing/backfilling; 30–50% stated as a target", () => {
  const c = text(50);
  assert.match(c, /42 U\.S\.C\. §1983 is amended to bar qualified immunity as a defense and to cover persons acting under federal authority/);
  assert.match(c, /no reimbursing or backfilling is allowed/);
  assert.match(c, /mid-year top-ups and settlement bonds are barred/);
  assert.match(c, /30–50% reduction in settlement volume within a decade is the target/);
  assert.match(c, /After Egbert \(2022\)/);
  assert.match(c, /covers 25 departments, not the nation/);
  assert.doesNotMatch(c, /no major jurisdiction currently requires departmental budget payment/);
  for (const [f, src] of siteText()) {
    assert.ok(!/qualified immunity (stays|remains|is retained|is kept)/i.test(src), `${f} says QI stays`);
    assert.ok(!/reimbursed from (the )?general fund|backfilled from (the )?general fund/i.test(src), `${f} allows general-fund reimbursement`);
  }
});

test("Task 12: no '$242 billion', '$16.1 trillion'/'$16.1T', '96% of free cash flow', '$700B to banks' remains; S274/S278 sentences present", () => {
  for (const [f, src] of siteText()) {
    for (const bad of [/\$242 billion/, /16\.1 trillion/, /16\.1T/, /96% of free cash flow/, /\$700B to banks/]) {
      assert.ok(!bad.test(src), `${f}: ${bad} still present`);
    }
  }
  const c22 = text(22);
  assert.match(c22, /TARP disbursed \$443\.5B; its bank program made taxpayers a \$16\.3B profit/);
  assert.match(c22, /SBA's IG estimates \$64B of PPP was potentially fraudulent/);
  assert.match(c22, /Airlines got \$54B in payroll support \(about \$140k per claimed job\)/);
  assert.match(c22, /\$165M in retention bonuses/);
  const c20 = text(20);
  assert.match(c20, /\$6\.73T/);
  assert.match(c20, /\$229\.9B deferred asset \(H\.4\.1, Nov 25 2026\)/);
  assert.match(c20, /BTFP|Bank Term Funding Program lent up to \$168B/);
  assert.match(c20, /\$9\.0B in fees and interest/);
  assert.match(c20, /about \$1\.2T outstanding/);
});

test("Task 13: the three spending-cap step figures are identical on every page; the only 15% target left is the conditional one", () => {
  const stepRe = /at most 20% of GDP by Year 10/;
  for (const n of [1, 2, 3, 11, 55, 56]) assert.match(text(n), stepRe, `Ch ${n} carries the staged ceiling`);
  for (const n of [11, 15]) assert.match(text(n), /18%/, `Ch ${n} names the 18% target`);
  for (const [f, src] of siteText()) {
    const re = /15%( of)? (GDP|of GDP)|toward 15%|target of 15%|24% (to|→) 15%|15–17% of (much larger )?GDP|15–18% (GDP|of GDP)/g;
    let m;
    while ((m = re.exec(src)) !== null) {
      const ctx = src.slice(Math.max(0, m.index - 140), m.index + 140).replace(/\s+/g, " ");
      assert.ok(/legacy Social Security|Healthcare|healthcare|former 15%|was 15|the 15% end-state/.test(ctx), `${f}: unconditional 15% target: …${ctx}…`);
    }
  }
  assert.doesNotMatch(text(11), /long-term target of 15%, phased over 20 years/);
  assert.match(text(11), /Overruns are cut automatically, in the order of a published Shrink List/);
  assert.match(text(15), /reports spending reduction and revenue separately/);
  assert.match(read("src/data/implementation.js"), /"24% → 20% \/ 18%"/);
});

test("Task 14: no page gives 65% + 55% turnout as the live rule; approval quorum and 90-day constructive transition present", () => {
  for (const [f, src] of siteText()) {
    assert.ok(!/65% supermajority|55% turnout|65% of voting citizens|65% or greater for/.test(src), `${f}: old 65%/55% rule still present`);
    assert.ok(!/Transition Authority Commission activated/.test(src), `${f}: Transition Authority Commission still active`);
  }
  const c6 = text(6);
  assert.match(c6, /at least 60% of votes cast and at least 33% of registered voters/);
  assert.match(c6, /winning presidential candidate's last vote total/);
  assert.match(c6, /10% of registered voters/);
  assert.match(c6, /fixed national date with mail voting/);
  assert.match(c6, /caretakers until successors are sworn in/);
  assert.match(c6, /one national general election for all dissolved offices/);
  assert.match(c6, /Winners serve the unexpired terms/);
  assert.match(c6, /No unelected Transition Authority Commission/);
  assert.doesNotMatch(c6, /virtually impossible to abuse/);
  assert.match(c6, /National Vote of No Confidence 48% 42% 50% 55% Tier 3/, "favorability table unchanged");
});
