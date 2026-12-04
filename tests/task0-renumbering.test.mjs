// Task 0 (December 2026 renumbering) tests — see BUILD PROMPT v3, step 0i.
// Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAPTERS } from "../src/data/chapter-content.js";
import { PLATFORM_PARTS } from "../src/data/platform.js";
import {
  FAVORABILITY,
  FAVORABILITY_SUMMARY,
  TOP_10,
  BOTTOM_10,
  PARTISAN_GAPS,
  TIER_DISTRIBUTION,
  PART_AVERAGES,
} from "../src/data/favorability.js";
import { RECLAMATIONS } from "../src/data/reclamations.js";
import { HELPS, THREATS as THREATENS, SEQUENCING } from "../src/data/implementation.js";
import {
  CHAPTER_SLUGS,
  TOTAL_CHAPTERS,
  legacyToNew,
  resolveChapterParam,
  chapterPath,
  chapterFromSlug,
} from "../src/data/chapter-slugs.js";
import {
  read,
  sourceFiles,
  chapterStrings,
  chapterRefs,
  titleTokens,
  TITLE_ALIASES,
} from "./helpers.mjs";

const byCh = Object.fromEntries(CHAPTERS.map((c) => [c.ch, c]));
const NEW_CHAPTERS = [14, 43];

// Part table (step 0c).
const PART_TABLE = [
  ["I", 1, 3],
  ["II", 4, 14],
  ["III", 15, 28],
  ["IV", 29, 38],
  ["V", 39, 43],
  ["VI", 44, 47],
  ["VII", 48, 51],
  ["VIII", 52, 54],
  ["IX", 55, 56],
];

// Nov-2026 live numbering -> title (used by the redirect test, 0i.5).
const LEGACY_TITLES = {
  1: "The Reclaim Doctrine",
  2: "Core Principles & Consistency Framework",
  3: "What Is New, What Is Proven, and Why It Matters",
  4: "Anti-Corruption & Radical Transparency",
  5: "The Population Branch — A Fourth Branch of Government",
  6: "National Vote of No Confidence — The People’s Reset",
  7: "Democratic Reform & Political Accountability",
  8: "Media Accountability & Information Integrity",
  9: "Deregulation With Enforcement",
  10: "Digital Privacy, Data Sovereignty & Government Surveillance",
  11: "Government Efficiency — The Obligation Doctrine",
  12: "The Five-Pillar Law Test",
  13: "Politician Pay & Financial Isolation Reform",
  14: "Path to Surplus — Fiscal Trajectory & Deficit Elimination",
  15: "The Sovereignty Revenue Model",
  16: "Structural Wage Growth & Worker Economic Security",
  17: "Inflation Suppression & Fiscal Discipline",
  18: "Currency Stability & the 1% Price Path",
  19: "Federal Reserve Reform & Monetary Accountability",
  20: "Tariff-Backed Domestic Reinvestment",
  21: "Corporate Stabilization Without Bailouts",
  22: "The Invisible Surcharge — Seller-Blind Financing & Corporate Debt Discipline",
  23: "Housing, Credit & Loan Market Stabilization",
  24: "Anti-Monopoly & Homeownership Protection",
  25: "Tax-Free Necessities & Federal Consumption Tax",
  26: "Fiscal Accountability, Legislative Impact Standards & Results-Based Budgeting",
  27: "National Debt & Fiscal Honesty",
  28: "Family Sovereignty & Single-Income Household Viability",
  29: "Childcare & Family Economic Policy",
  30: "Stakeholder Fiduciary Duty & Workforce Reform",
  31: "Unified Retirement Architecture: SRA Absorbs 401(k) and IRA",
  32: "Healthcare Cost Control & Preventive Care",
  33: "FDA Accountability & Drug Innovation Reform",
  34: "Education Reform & School Efficiency",
  35: "Student Loan & Higher Education Rationalization",
  36: "Welfare Exit & Economic Independence",
  37: "Disability Reform & Livable Benefits",
  38: "Food Sovereignty, Farming & Public Health Standards",
  39: "Energy Independence & Pro-Nuclear Infrastructure",
  40: "Infrastructure That Pays for Itself",
  41: "Insurance, Natural Disasters & Resilience",
  42: "Immigration & Border Rationalization",
  43: "Gun Rights With Responsibility",
  44: "Military Restraint & National Defense",
  45: "Foreign Aid Reform — Americans First, Aid When Earned",
  46: "Criminal Justice Reform",
  47: "Reproductive Rights & Bodily Sovereignty",
  48: "Government Liability, Qualified Immunity Abolition & Union Accountability",
  49: "Consumer Protection & Product Accountability",
  50: "AI, Automation & Innovation Accountability",
  51: "Veterans’ Mental Health & Suicide Prevention",
  52: "Federal Agency Decentralization",
  53: "Who This Helps, Who It Threatens — and Why",
  54: "A Government You Own — Not One That Owns You",
};

test("0i.1 chapter numbers are unique, contiguous 1..56, array order = number order", () => {
  assert.equal(CHAPTERS.length, TOTAL_CHAPTERS);
  CHAPTERS.forEach((c, i) => assert.equal(c.ch, i + 1, `index ${i} holds ch ${c.ch}`));
  assert.equal(new Set(CHAPTERS.map((c) => c.ch)).size, TOTAL_CHAPTERS);
  for (const n of NEW_CHAPTERS) {
    assert.ok(byCh[n], `Ch ${n} exists`);
    assert.equal(byCh[n].oldCh, undefined, `new Ch ${n} carries no oldCh (Ch 12 precedent)`);
  }
  assert.match(byCh[14].title, /Undivided Allegiance/);
  assert.match(byCh[43].title, /Weather Modification/);
  assert.match(byCh[54].title, /Federal Agency Decentralization/);
  assert.match(byCh[55].title, /Who This Helps/);
  assert.match(byCh[56].title, /A Government You Own/);
});

function windowMatchesChapter(windowText, n) {
  const w = windowText.toLowerCase();
  for (const a of TITLE_ALIASES[n] || []) if (w.includes(a)) return true;
  for (const tok of titleTokens(byCh[n].title)) if (new RegExp(`\\b${tok}`).test(w)) return true;
  return false;
}

// Text sources outside chapter bodies that carry "Ch N" references.
function shellStrings() {
  const out = [];
  const push = (where, text) => typeof text === "string" && out.push({ where, text });
  for (const f of FAVORABILITY) {
    if (f.crossPartisan) for (const [k, v] of Object.entries(f.crossPartisan)) push(`favorability Ch ${f.ch} crossPartisan.${k}`, v);
    if (f.opposition) {
      (f.opposition.supports || []).forEach((s, i) => push(`favorability Ch ${f.ch} supports[${i}]`, s));
      (f.opposition.opposes || []).forEach((s, i) => push(`favorability Ch ${f.ch} opposes[${i}]`, s));
      push(`favorability Ch ${f.ch} sell`, f.opposition.sell);
    }
  }
  HELPS.forEach((g) => push(`implementation HELPS ${g.group}`, g.body));
  THREATENS.forEach((g) => push(`implementation THREATENS ${g.group}`, g.body));
  SEQUENCING.forEach((b) => b.items.forEach(([ch, name]) => push(`implementation SEQUENCING ${b.label}`, `${name} ${ch}`)));
  return out;
}

// References whose surrounding text names a different chapter than the number
// points at. They were already wrong in the Nov-2026 live site (off by one
// from the V4.1 renumbering); Task 0 mapped them mechanically as the spec's
// Appendix D1 lists them and reports them instead of guessing (rules 4 and 0i.2).
const KNOWN_PREEXISTING_MISMATCH = {
  "Ch 31 §Policy Design & Implementation ¶5|Ch 33":
    "text says 'unified retirement architecture' (= Ch 32 SRA) but points at Ch 33 Healthcare (was 'Ch 32' pointing at Healthcare before renumbering)",
  "Ch 32 §Unified Five-Tier Architecture ¶3|Ch 32":
    "text says 'Workforce Excellence Score' (= Ch 31 / Ch 17) but points at Ch 32 SRA itself (was 'Ch 31' = SRA before renumbering)",
  "Ch 37 §Policy Design & Implementation ¶3|Ch 31":
    "text says 'Benefits Transition Bridge' (= Ch 17 Structural Wage Growth) but points at Ch 31 Stakeholder Fiduciary Duty (was 'Ch 30' before renumbering)",
};

test("0i.2 every in-text chapter reference points at a chapter whose title matches the surrounding text (colon / label forms); the rest are listed", () => {
  const strings = [...CHAPTERS.flatMap(chapterStrings), ...shellStrings()];
  const failures = [];
  const unconfirmed = [];
  let total = 0;
  for (const { where, text } of strings) {
    for (const ref of chapterRefs(text)) {
      total++;
      const n = ref.number;
      if (!byCh[n]) {
        failures.push(`${where}: "${ref.whole}" -> Ch ${n} does not exist`);
        continue;
      }
      const start = Math.max(0, ref.index - 90);
      const windowText = text.slice(start, ref.index + ref.whole.length + 90);
      // Strong forms: "Ch N: Label", "Label Ch N (xx%)", "Label (Ch N)", "• Ch N: Label".
      const after = text.slice(ref.index + ref.whole.length, ref.index + ref.whole.length + 70);
      const colon = after.match(/^:\s*([^%\d(]{3,60})/);
      if (colon) {
        if (!windowMatchesChapter(colon[1], n)) failures.push(`${where}: "${ref.whole}: ${colon[1].trim()}" does not match Ch ${n} "${byCh[n].title}"`);
        continue;
      }
      if (windowMatchesChapter(windowText, n)) continue;
      if (ref.list) continue; // multi-chapter lists carry no per-chapter label to confirm against
      const key = `${where}|${ref.whole}`;
      if (KNOWN_PREEXISTING_MISMATCH[key]) {
        console.log(`[0i.2] known pre-existing mismatch (reported, not changed — rule 4): ${key}: ${KNOWN_PREEXISTING_MISMATCH[key]}`);
        continue;
      }
      unconfirmed.push(`${where}: …${windowText.replace(/\s+/g, " ").slice(0, 160)}…`);
    }
  }
  if (unconfirmed.length) {
    console.log(`\n[0i.2] ${unconfirmed.length} of ${total} references could not be title-confirmed automatically (listed for manual review, not failures):`);
    unconfirmed.forEach((u) => console.log("   " + u));
  }
  assert.deepEqual(failures, [], failures.join("\n"));
});

test("0i.3 Part ranges match the Part table and chapters inside each Part are contiguous", () => {
  assert.equal(PLATFORM_PARTS.length, 9);
  PLATFORM_PARTS.forEach((p, i) => {
    const [roman, first, last] = PART_TABLE[i];
    assert.equal(p.n, roman);
    const nums = p.chapters.map((c) => parseInt(c.ch, 10));
    assert.equal(nums[0], first, `Part ${roman} first chapter`);
    assert.equal(nums[nums.length - 1], last, `Part ${roman} last chapter`);
    nums.forEach((n, j) => assert.equal(n, first + j, `Part ${roman} contiguous at ${n}`));
    assert.equal(p.range, `Chapters ${first}–${last}`, `Part ${roman} range label`);
    assert.equal(p.chapters.length, last - first + 1, `Part ${roman} count`);
    for (const c of p.chapters) {
      assert.ok(byCh[parseInt(c.ch, 10)], `Part card Ch ${c.ch} exists`);
    }
  });
  // favorability nav entries carry the right Part
  for (const f of FAVORABILITY) {
    const row = PART_TABLE.find(([, a, b]) => f.ch >= a && f.ch <= b);
    assert.equal(f.partRoman, row[0], `favorability Ch ${f.ch} partRoman`);
  }
  const partIX = PART_AVERAGES.find((p) => p.roman === "IX");
  assert.ok(partIX);
});

test("0i.4 count strings: no '54 chapters' outside the '54 scored' wording; Part II 'eleven'; 'Chapters 39–43' present; no 'Chapters 37–40' / '38–41'", () => {
  const offenders = [];
  for (const f of sourceFiles()) {
    if (/congress-scores\.js$/.test(f)) continue;
    const src = read(f);
    const re = /\b54[- ][Cc]hapters?\b/g;
    let m;
    while ((m = re.exec(src)) !== null) {
      const ctx = src.slice(Math.max(0, m.index - 80), m.index + 60).replace(/\s+/g, " ");
      if (/scored|source matrix|source document|Legacy|Nov-?2026|said "54 chapters"|1\.\.54/i.test(ctx)) continue;
      offenders.push(`${f}: …${ctx}…`);
    }
  }
  assert.deepEqual(offenders, [], offenders.join("\n"));
  const ch14 = JSON.stringify(byCh[14]);
  assert.match(ch14, /Part II contains eleven chapters/);
  assert.doesNotMatch(JSON.stringify(byCh[13]), /Part II Summary/);
  assert.match(ch14, /14 Undivided Allegiance Rare Pending poll/);
  const all = JSON.stringify(CHAPTERS);
  assert.match(all, /Chapters 39–43/);
  assert.doesNotMatch(all, /Chapters 37–40|Chapters 38–41/);
  assert.match(all, /Chapters 1–54\./, "old Ch 53 'Chapters 1–52' became 'Chapters 1–54'");
  assert.match(read("src/pages/Implementation.jsx"), /eyebrow="Chapter 56 · A Government You Own"/);
});

test("0i.5 legacy numeric URLs resolve to the chapter that had that number; 55/56 go to the index; every slug resolves", () => {
  for (let n = 1; n <= 54; n++) {
    const r = resolveChapterParam(String(n));
    assert.equal(r.kind, "redirect", `/chapter/${n}`);
    const target = chapterFromSlug(r.to.replace("/chapter/", ""));
    assert.equal(target, legacyToNew(n));
    assert.equal(byCh[target].title, LEGACY_TITLES[n], `/chapter/${n} -> ${r.to}`);
  }
  assert.equal(resolveChapterParam("55").kind, "index");
  assert.equal(resolveChapterParam("56").kind, "index");
  assert.equal(resolveChapterParam("57").kind, "notfound");
  assert.equal(resolveChapterParam("0").kind, "notfound");
  for (let n = 1; n <= 56; n++) {
    const slug = CHAPTER_SLUGS[n];
    assert.ok(slug, `slug for ${n}`);
    assert.deepEqual(resolveChapterParam(slug), { kind: "chapter", ch: n });
    assert.equal(chapterPath(n), `/chapter/${slug}`);
  }
  assert.equal(new Set(Object.values(CHAPTER_SLUGS)).size, 56);
  // hosting-level redirects mirror the client-side rule
  const vercel = JSON.parse(read("vercel.json"));
  for (let n = 1; n <= 54; n++) {
    const r = vercel.redirects.find((x) => x.source === `/chapter/${n}`);
    assert.ok(r, `vercel redirect for /chapter/${n}`);
    assert.equal(r.destination, chapterPath(legacyToNew(n)));
  }
  for (const n of [55, 56]) {
    assert.equal(vercel.redirects.find((x) => x.source === `/chapter/${n}`)?.destination, "/platform");
  }
});

test("0i.6 pending-poll chapters (14, 43) appear in nav and Part pages and are absent from every average, ranking and tier count", () => {
  for (const n of NEW_CHAPTERS) {
    const f = FAVORABILITY.find((x) => x.ch === n);
    assert.ok(f, `nav entry for Ch ${n}`);
    assert.equal(f.total, null);
    assert.equal(f.gop, null);
    assert.equal(f.dem, null);
    assert.equal(f.ind, null);
    assert.equal(f.tier, "TBD");
    assert.equal(f.pendingPoll, true);
    assert.ok(PLATFORM_PARTS.some((p) => p.chapters.some((c) => parseInt(c.ch, 10) === n)), `Part card for Ch ${n}`);
    assert.ok(!TOP_10.some((x) => x.ch === n));
    assert.ok(!BOTTOM_10.some((x) => x.ch === n));
    assert.ok(!PARTISAN_GAPS.some((x) => x.ch === n));
    for (const b of SEQUENCING) assert.ok(!b.items.some(([ch]) => parseInt(ch.replace(/\D/g, ""), 10) === n));
  }
  const scored = FAVORABILITY.filter((f) => f.total != null);
  assert.equal(scored.length, 54);
  assert.equal(FAVORABILITY.length, 56);
  assert.equal(FAVORABILITY_SUMMARY.scoredChapters, 54);
  assert.equal(FAVORABILITY_SUMMARY.pendingPollChapters, 2);
  assert.equal(FAVORABILITY_SUMMARY.totalChapters, 56);
  // Averages / tier counts were not recomputed (rule 5).
  assert.equal(FAVORABILITY_SUMMARY.avgFavorability, 65.7);
  assert.equal(FAVORABILITY_SUMMARY.avgGOP, 66.8);
  assert.equal(FAVORABILITY_SUMMARY.avgDEM, 62.3);
  assert.equal(FAVORABILITY_SUMMARY.avgIND, 69.0);
  const tierSum = Object.values(TIER_DISTRIBUTION).reduce((s, t) => s + t.chapters, 0);
  assert.equal(tierSum, 54);
  const tierCount = {};
  scored.forEach((f) => (tierCount[f.tier] = (tierCount[f.tier] || 0) + 1));
  assert.deepEqual(tierCount, { 1: 18, 2: 25, 3: 10, 4: 1 });
  assert.equal(PART_AVERAGES.find((p) => p.roman === "II").total, 67.2, "Part II average not recomputed");
});

test("0i.7 no stale labels: Part III summary table rows read 15..28; 'Ch 54' means Federal Agency Decentralization; A Government You Own is Ch 56", () => {
  const p3 = JSON.stringify(byCh[28]);
  assert.match(p3, / 15 Path to Surplus /);
  assert.match(p3, / 28 National Debt /);
  assert.doesNotMatch(p3, / 13 Path to Surplus | 26 National Debt /);
  const favCopy = FAVORABILITY.find((f) => f.ch === 28).crossPartisan.independents;
  assert.match(favCopy, / 15 Path to Surplus /);
  assert.doesNotMatch(favCopy, / 13 Path to Surplus /);
  for (const { where, text } of [...CHAPTERS.flatMap(chapterStrings), ...shellStrings()]) {
    for (const ref of chapterRefs(text)) {
      if (ref.list) continue; // ranges such as "Chapters 1–54" are not a reference to Ch 54
      if (ref.number !== 54 && ref.number !== 56) continue;
      const w = text.slice(Math.max(0, ref.index - 80), ref.index + ref.whole.length + 80).toLowerCase();
      if (ref.number === 54) assert.ok(/decentraliz|agency|relocat/.test(w), `${where}: Ch 54 ref not about Agency Decentralization: …${w}…`);
      if (ref.number === 56) assert.ok(/government you own|manifesto|closing|a government/.test(w), `${where}: Ch 56 ref not about A Government You Own: …${w}…`);
    }
  }
  // Twelve Reclamations strings
  const rec = Object.fromEntries(RECLAMATIONS.map((r) => [r.n, r.chapters]));
  assert.equal(rec["01"], "Ch 4–9, 11–14, 27");
  assert.equal(rec["02"], "Ch 15–28");
  assert.equal(rec["06"], "Ch 21, 40–43"); // decision 31
  assert.equal(rec["09"], "Ch 12, 27, 37, 55–56");
});

test("hub cards and chart series point at chapters whose titles match (structured refs, step 0d)", () => {
  // Hub card {ch, title} pairs in pages + economy.js. Known pre-existing mismatch
  // is listed (rule 4: report, do not fix).
  const KNOWN_PREEXISTING = new Set(["src/data/economy.js:21:Invisible Surcharge — Corporate Debt Discipline"]);
  const files = [
    "src/data/economy.js",
    "src/pages/Healthcare.jsx",
    "src/pages/Housing.jsx",
    "src/pages/Wages.jsx",
    "src/pages/Employment.jsx",
    "src/pages/GovernmentTrust.jsx",
    "src/pages/Taxation.jsx",
    "src/pages/Fiscal.jsx",
    "src/pages/Inflation.jsx",
  ];
  const bad = [];
  for (const f of files) {
    const src = read(f);
    const re = /\{ ch: (\d+),\s*title: "([^"]+)"/g;
    let m;
    while ((m = re.exec(src)) !== null) {
      const n = parseInt(m[1], 10);
      const key = `${f}:${n}:${m[2]}`;
      if (KNOWN_PREEXISTING.has(key)) continue;
      if (!byCh[n] || !windowMatchesChapter(m[2], n)) bad.push(`${key} vs "${byCh[n]?.title}"`);
    }
  }
  const fp = read("src/components/FivePillarTest.jsx");
  const re2 = /\{ n: (\d+), label: "([^"]+)" \}/g;
  let m2;
  while ((m2 = re2.exec(fp)) !== null) {
    const n = parseInt(m2[1], 10);
    if (!windowMatchesChapter(m2[2], n)) bad.push(`FivePillarTest ${n} "${m2[2]}" vs "${byCh[n]?.title}"`);
  }
  assert.deepEqual(bad, [], bad.join("\n"));
});
