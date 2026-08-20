// Reclaim Initiative — V4.0 Chapter Extractor
// Reads the 9 Part .txt files from the Final Reclaim Initiative Data Room
// (already converted via `textutil`), splits each into individual chapters,
// applies the V4.1 renumbering (insert new Ch 12 — Four-Pillar Law Test —
// between old Ch 11 and old Ch 12, shifting old Ch ≥12 to new Ch +1), and
// emits a structured JSON-style JS module at src/data/chapter-content.js.
//
// Manually-authored chapters layered on top of the parsed output:
//   • New Ch 12 — The Four-Pillar Law Test (does not exist in source files)
//   • New Ch 30 — Stakeholder Fiduciary Duty preamble prepended to old Ch 29
//
// Usage: node scripts/extract-chapters.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const SRC = "/tmp/reclaim-v4";
const OUT = path.join(ROOT, "src/data/chapter-content.js");

// Source files in chapter-number order.
const FILES = [
  "Part_I_First_Principles.txt",
  "Part_II_Reclaiming_Power.txt",
  "Part_III_Economic_Engine.txt",
  "Part_IV_Work_Health_Human_Capital.txt",
  "Reclaim_Party_Part_V_Ch37-40.txt",
  "Part_VI_Borders_Rights_Security.txt",
  "Part_VII_Justice_Rights_Accountability.txt",
  "Part_VIII_Technology_Future.txt",
  "Part_IX_Implementation_Reality.txt",
];

// --------- helpers ---------

// Split a Part text blob into chapters keyed by old chapter number.
// Two header forms supported:
//   1) "Chapter N: Title"  (Parts I, II, III, IV, VI, VII, IX)
//   2) "Chapter N" alone, with title on the next non-empty line
//      (Part V Ch37–40, Part VIII Ch49–51)
// TOC entries are filtered out by requiring an "Objective" section to appear
// within ~8 non-empty lines after the header — TOC blocks just list chapter
// numbers without bodies.
function splitChapters(blob) {
  const lines = blob.split(/\r?\n/);
  const out = [];
  let cur = null;

  function looksLikeRealChapterStart(idx) {
    // Accept if within the next 12 non-empty lines we find:
    //  (a) an "Objective" or "Objective-Based Policy White Paper" heading, OR
    //  (b) any prose paragraph longer than 150 chars (real chapter body), OR
    //  (c) another "Chapter N: Title" header (Part IX pattern where Ch 52
    //      is followed by Ch 53's title in the body).
    // Reject if we hit another "Chapter X" header AND no prose >150 chars
    // appeared between (TOC pattern).
    let count = 0;
    let sawAnotherChapterHeader = false;
    for (let i = idx + 1; i < lines.length && count < 12; i++) {
      const t = lines[i].trim();
      if (!t) continue;
      count++;
      if (/^Objective(\s|$)/i.test(t)) return true;
      if (/^Objective-Based Policy White Paper/i.test(t)) return true;
      if (t.length > 150) return true;
      if (/^Chapter\s+\d+/.test(t)) {
        sawAnotherChapterHeader = true;
      }
    }
    return !sawAnotherChapterHeader;
  }

  function isSectionHeading(t) {
    return SECTION_HEADINGS.some((h) => h.toLowerCase() === t.toLowerCase());
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    const mWithTitle = line.match(/^Chapter\s+(\d+)\s*[:\-–—]\s*(.+?)\s*$/);
    const mNumOnly = !mWithTitle && line.match(/^Chapter\s+(\d+)\s*$/);
    if (!mWithTitle && !mNumOnly) {
      if (cur) cur.lines.push(line);
      continue;
    }

    if (!looksLikeRealChapterStart(i)) {
      // TOC entry or stray cross-reference — skip
      if (cur) cur.lines.push(line);
      continue;
    }

    if (cur) out.push(cur);

    const oldCh = parseInt((mWithTitle || mNumOnly)[1], 10);
    let title = mWithTitle ? mWithTitle[2].trim() : "";
    if (!title) {
      for (let j = i + 1; j < lines.length; j++) {
        const t = lines[j].trim();
        if (!t) continue;
        if (/^Objective-Based Policy White Paper/i.test(t)) continue;
        if (isSectionHeading(t)) break; // no title found
        title = t;
        break;
      }
    }
    cur = { oldCh, title, lines: [] };
  }
  if (cur) out.push(cur);
  return out;
}

// Take the raw chapter line array and group it into sections keyed by
// recognised section headings. The heuristic: a line of <=80 chars that is
// title-cased and matches the canonical section-name list is a heading.
const SECTION_HEADINGS = [
  "Objective",
  "Current Problem",
  "Policy Design & Implementation",
  "Pre-Mortem Analysis",
  "Implementation Notes",
  "Timeline",
  "Metrics & Accountability",
  "Novelty Classification",
  "Favorability Assessment",
  "Opposition & Supporter Analysis",
  "Cross-Partisan Appeal",
  "How to Sell to Opponents",
  "Who Supports It",
  "Who Opposes It",
];

// Split a long buffered chunk into individual paragraphs:
// - bullet markers (•, ·) start new paragraphs
// - lines that look like sub-headings (short, title-cased, no terminal
//   punctuation) start new paragraphs
function expandBuffer(joined) {
  if (!joined.trim()) return [];
  // First split on bullet markers — keep the bullet as the start of each chunk.
  const bulletPieces = joined
    .split(/(?=[•·]\s)/g)
    .map((s) => s.trim())
    .filter(Boolean);

  // Within each non-bullet piece, look for inline sub-headings to split on.
  // Sub-heading heuristic: 3-50 chars, no terminal period/colon/dash, all
  // words start with caps (Title Case) or ALL CAPS, immediately followed by
  // longer prose. We split on that boundary.
  const subhead =
    /(?<=\.\s)(?=[A-Z][A-Za-z'’&]+(?:\s+(?:[A-Z][A-Za-z'’&]+|of|the|and|in|a|to|on|for|with))*\s+(?:[A-Z][A-Za-z'’&]+|of|the|and|in|a|to|on|for|with)[^.\n]{0,40}\s+[A-Z][a-z])/g;

  const out = [];
  for (const piece of bulletPieces) {
    if (piece.startsWith("•") || piece.startsWith("·")) {
      out.push(piece);
    } else {
      // Light cleanup; keep as one paragraph unless very long. Long prose
      // gets split on the subheading regex defensively.
      if (piece.length > 1200) {
        const split = piece.split(subhead).filter(Boolean);
        out.push(...split.map((s) => s.trim()).filter(Boolean));
      } else {
        out.push(piece);
      }
    }
  }
  return out;
}

function groupSections(rawLines) {
  // Strip the boilerplate "Objective-Based Policy White Paper" line and
  // any leading blank lines before the first real heading.
  const lines = rawLines
    .filter((l) => !/^Objective-Based Policy White Paper/i.test(l.trim()))
    .map((l) => l.replace(/\s+$/, ""));

  const sections = [];
  let cur = null;

  function flush() {
    if (!cur) return;
    if (cur.buffer.length) {
      const joined = cur.buffer.join(" ").replace(/\s+/g, " ").trim();
      cur.paragraphs.push(...expandBuffer(joined));
      cur.buffer = [];
    }
  }

  for (let raw of lines) {
    const trimmed = raw.trim();
    const isHeading =
      trimmed.length > 0 &&
      trimmed.length <= 80 &&
      SECTION_HEADINGS.some(
        (h) => h.toLowerCase() === trimmed.toLowerCase()
      );

    if (isHeading) {
      flush();
      if (cur) sections.push(cur);
      cur = { heading: trimmed, paragraphs: [], buffer: [] };
      continue;
    }

    if (!cur) {
      cur = { heading: "Intro", paragraphs: [], buffer: [] };
    }

    if (trimmed === "") {
      flush();
    } else {
      cur.buffer.push(trimmed);
    }
  }
  flush();
  if (cur) sections.push(cur);

  return sections
    .filter((s) => s.paragraphs.length > 0)
    .map(({ heading, paragraphs }) => ({ heading, paragraphs }));
}

// Map an old chapter number to a new chapter number.
// New Ch 12 (Four-Pillar Law Test) is INSERTED, so all old N≥12 shift +1.
function renumber(oldN) {
  return oldN < 12 ? oldN : oldN + 1;
}

// --------- manually-authored chapters ---------

const NEW_CH_12 = {
  ch: 12,
  title: "The Four-Pillar Law Test",
  partLabel: "II — Reclaiming Power",
  tag: "78% • Tier 1",
  newChapter: true,
  sections: [
    {
      heading: "Objective",
      paragraphs: [
        "To establish a binding analytical standard that every federal law, regulation, executive order, and agency rule must clear before it can take effect: every new statute must demonstrably advance at least one of four citizen pillars — Freedom, Household Finances, Public Health, or Transparency — without regressing the others. The Four-Pillar Law Test converts the Reclaim Doctrine from rhetoric into a procedural gate at the legislative front door.",
      ],
    },
    {
      heading: "Current Problem",
      paragraphs: [
        "American legislation is written for committee chairs, donors, and staff economists — not for the citizens it binds. Bills routinely run thousands of pages with no plain-language summary, no quantified citizen-impact assessment, and no honest reckoning of who pays, who benefits, and who loses freedom. Cost estimates exist (CBO scoring) but are limited to fiscal effects on the federal balance sheet. Nothing scores impact on liberty, household economics, public health, or institutional transparency.",
        "The result is a legislative pipeline optimized for political convenience: omnibus packages bundle popular and unpopular provisions, reconciliation procedures bypass deliberation, emergency declarations short-circuit review, and 'must-pass' framing prevents serious analysis. Citizens are left to discover after enactment that a bill expanded surveillance, raised cost-of-living, narrowed healthcare options, or buried a corporate handout — none of which were disclosed up front.",
        "No prior U.S. platform has proposed a binding pre-vote analytical standard with quantitative deltas across freedom, finances, health, and transparency, with bills failing all four returned to committee. The Four-Pillar Law Test fills that gap.",
      ],
    },
    {
      heading: "Policy Design & Implementation",
      paragraphs: [
        "I. The Four Citizen Pillars. Every bill, rule, and regulation is scored on four metrics, each on a +5 to −5 scale anchored to defined criteria.",
        "Pillar 1 — Freedom: Does this expand or contract individual liberty, bodily autonomy, speech, due process, property rights, contractual freedom, or freedom from surveillance? Scored against a defined index of constitutional and common-law liberties. Restrictions are permitted only when paired with a demonstrable harm prevented and an automatic sunset.",
        "Pillar 2 — Household Finances (Average American): Does this raise or lower the after-tax, after-cost-of-living disposable income of the median household? Modelled across the five household brackets used in the Reclaim Delivers V14 projection (low-income, average, family-of-four, professional, top-1–2%). A bill that materially raises cost of living, increases effective marginal tax rates, or transfers wealth from labor to non-productive capital scores negative.",
        "Pillar 3 — Public Health: Does this measurably improve or harm population-level health outcomes — life expectancy, all-cause mortality, chronic disease incidence, mental-health prevalence, environmental exposure, food-supply integrity, or healthcare access? Scored using peer-nation comparators where available.",
        "Pillar 4 — Transparency: Does this expand or contract public visibility into government spending, regulatory decision-making, official conduct, algorithmic systems, donor activity, or institutional operations? Adds points for sunshine; subtracts points for new exemptions, classification expansions, or non-disclosure requirements.",
        "II. The Test. To pass the Four-Pillar Law Test, a bill must (a) score positive on at least one pillar, (b) score zero or positive on the remaining three, and (c) carry no concealed regressions in unscored downstream effects identified by the Legislative Impact Office. A bill that fails any of these conditions is returned to committee with a written deficiency report.",
        "III. The Legislative Impact Office (LIO). An independent, non-partisan analytical body — modeled on CBO independence, but with explicit cross-pillar scope — produces the Four-Pillar Score for every bill, rule, and executive order before the floor vote. LIO staff are subject to the same trading bans, post-service lobbying restrictions, and conflict-of-interest disclosures as elected officials. LIO findings are public, machine-readable, and published within 72 hours of bill introduction or rule promulgation.",
        "IV. Citizen-Benefit Statement. Every signed law and finalized regulation publishes a one-page Citizen-Benefit Statement: the four-pillar score, the LIO methodology, the named beneficiaries, the named cost-bearers, and the sunset clock if a regression was deemed acceptable. The statement is published in plain language at the 8th-grade reading level on a single canonical government dashboard.",
        "V. No Exemptions. The Four-Pillar Law Test applies without exception to omnibus bills, emergency authorizations, reconciliation packages, continuing resolutions, executive orders, agency rules, and standing committee report language. Each title, division, and section of a multi-subject bill is scored independently. A bill cannot 'wash' a regression in one section by combining it with a benefit in another.",
        "VI. Population Branch Override. The Population Branch (Chapter 5) may, on a 60% supermajority, force a re-vote on any bill the LIO scored as failing — and may, on a separate 60% supermajority, veto any bill the LIO scored as passing. The Test is a floor, not a ceiling.",
      ],
    },
    {
      heading: "Timeline",
      paragraphs: [
        "Phase 1 (0–12 months): Authorizing legislation passed creating the Legislative Impact Office, defining its independence, scoring methodology, and publication mandate. Initial staffing drawn from CBO, CRS, GAO, and academic policy analysts. Scoring methodology published for public comment before adoption.",
        "Phase 2 (12–24 months): All new bills scored beginning with the next Congress. Existing major laws (passed in the prior decade) retroactively scored on a rolling basis to establish a baseline impact ledger. Citizen-Benefit Statements published for every signed law going forward.",
        "Phase 3 (24–60 months): Full retroactive coverage of all federal regulations. Every executive order and agency rule subject to the same standard. State-level adoption encouraged via federal grant conditions tied to passing a comparable in-state legislative impact framework.",
      ],
    },
    {
      heading: "Metrics & Accountability",
      paragraphs: [
        "Percentage of bills published with a Four-Pillar Score before floor vote (target: 100%).",
        "Percentage of signed laws with a published Citizen-Benefit Statement within 72 hours of enactment (target: 100%).",
        "Median LIO turnaround time from bill introduction to score publication (target: under 72 hours for standard bills; under 14 days for omnibus packages).",
        "Number of bills returned to committee for failing the Test, by chamber and session.",
        "Population Branch override usage rate — high frequency indicates LIO calibration drift; low frequency indicates the Test is doing its job up front.",
        "Median plain-language reading level of Citizen-Benefit Statements (target: 8th-grade or below).",
      ],
    },
    {
      heading: "Novelty Classification",
      paragraphs: [
        "Genuinely novel. No prior U.S. legislative framework has imposed a binding multi-pillar analytical gate on every federal law and regulation, with quantified deltas across freedom, finances, health, and transparency, and with no exemption for omnibus, reconciliation, or emergency procedures. CBO scoring exists for fiscal effects; OIRA review exists for executive branch rules; legislative impact assessment exists in some state legislatures (notably the UK Regulatory Impact Assessment, the EU Better Regulation framework, and Australia's Regulatory Impact Statement). None have the four-pillar structure or the no-exemption rule. Pilot-before-scale: Phase 1 covers new bills only; retroactive scoring rolled out in Phase 2 once methodology is calibrated.",
      ],
    },
    {
      heading: "Favorability Assessment",
      paragraphs: [
        "Estimated overall favorability: 78% (Tier 1). Cross-partisan polling on related concepts — citizen-benefit summaries, plain-language law, mandatory cost analysis — runs 70–88% across GOP, Democrat, and Independent samples (Pew, Marist, Gallup, 2023–2025). Novelty discount of 10% applied for the unfamiliar four-pillar structure. Highest support comes from independents and disaffected voters of both parties; lowest support from career legislative staff and industry lobbyists whose value depends on bill complexity.",
      ],
    },
    {
      heading: "Opposition & Supporter Analysis",
      paragraphs: [
        "Who supports it: Independents, fiscal conservatives, civil libertarians, transparency advocates, citizen-journalist communities, small-business groups concerned with regulatory complexity, and patient-advocacy networks. Anyone who has tried to read a bill before it passed and found out they couldn't.",
        "Who opposes it: Career legislative staff whose informational monopoly is disrupted by mandatory plain-language scoring. Industry lobbyists who profit from buried provisions in must-pass legislation. Leadership offices in both parties that rely on omnibus and reconciliation procedures to pass policy without scrutiny. The administrative state insofar as it relies on opaque rule-making.",
        "How to sell to opponents: Frame as quality-control, not gridlock. The Test does not prohibit any policy — it requires every policy to be honestly scored before enactment. Bills with strong cross-pillar benefits will pass faster, not slower, because they will face less downstream litigation, fewer repeal efforts, and stronger public legitimacy.",
      ],
    },
    {
      heading: "Cross-Partisan Appeal",
      paragraphs: [
        "Republicans and conservatives: A binding ceiling on legislative complexity. No more thousand-page bills passed at 3am. No more buried regulations. Mandatory disclosure of who pays and who benefits. Returns power from leadership to rank-and-file members and constituents.",
        "Democrats and progressives: A binding analytical standard that surfaces public-health regressions, surveillance expansions, and cost-of-living impacts that often hide inside corporate-sponsored legislation. The Citizen-Benefit Statement makes 'who really benefits' visible by default.",
        "Independents and the politically homeless: The Test treats every law the way any reasonable person would treat any major decision — by scoring it on the dimensions that actually matter to ordinary people. It is the operating manual for a government that works for the people it governs.",
      ],
    },
  ],
};

const CH30_FIDUCIARY_PREAMBLE = {
  heading: "Stakeholder Fiduciary Duty (V4.1 Re-Anchor)",
  paragraphs: [
    "Statutory fiduciary duty is re-anchored to employees and consumers — not shareholders. Boards of directors and corporate executives owe primary loyalty to the people they pay and the people they serve. This re-anchoring inverts the Dodge v. Ford / Friedman-doctrine inheritance under which American corporate law has, since the late twentieth century, treated shareholder return as the master metric and treated wages, product safety, customer fairness, and worker dignity as residual claims.",
    "Under Reclaim corporate law, the fiduciary hierarchy is explicit: (1) employees first — payroll, safety, retention, training; (2) consumers second — fair pricing, durable products, no concealed degradation, no forced arbitration; (3) creditors and suppliers third — solvency and contract integrity; (4) shareholders last — claim on residual value only after the prior three are satisfied. Buybacks, dividends, and executive compensation are subordinated to wage growth, customer protection, and product safety.",
    "Breach is a personal liability event for officers and directors. Wage theft, concealed pricing, forced arbitration of consumer claims, planned obsolescence, and stealth product degradation each carry personal liability — not corporate fines paid out of customer pockets. Insurance against personal fiduciary breach is prohibited; uninsurable becomes unemployable.",
    "What follows in this chapter — pay transparency, criminal wage-theft enforcement, the Workforce Excellence Score, the Employer Raise Credit, tax-free profit sharing, and Workforce Responsibility Assessments — are the operational mechanisms that make the re-anchored fiduciary duty enforceable rather than aspirational.",
  ],
};

// --------- main ---------

function main() {
  const all = {};
  let totalParsed = 0;

  for (const file of FILES) {
    const fp = path.join(SRC, file);
    if (!fs.existsSync(fp)) {
      console.warn(`MISSING ${fp}`);
      continue;
    }
    const blob = fs.readFileSync(fp, "utf8");
    const chapters = splitChapters(blob);
    for (const c of chapters) {
      const newCh = renumber(c.oldCh);
      const sections = groupSections(c.lines);
      all[newCh] = {
        ch: newCh,
        oldCh: c.oldCh,
        title: c.title,
        sections,
      };
      totalParsed++;
    }
  }

  // Insert hand-written new Ch 12.
  all[12] = {
    ch: 12,
    title: NEW_CH_12.title,
    sections: NEW_CH_12.sections,
    isNew: true,
    tag: NEW_CH_12.tag,
  };

  // Prepend the V4.1 Stakeholder Fiduciary Duty preamble to new Ch 30.
  if (all[30]) {
    all[30].title = "Stakeholder Fiduciary Duty & Workforce Reform";
    all[30].sections = [CH30_FIDUCIARY_PREAMBLE, ...all[30].sections];
    all[30].isReanchored = true;
  } else {
    console.warn("Ch 30 not found in parsed output; preamble skipped");
  }

  // Sort by ch ascending and output.
  const ordered = Object.values(all).sort((a, b) => a.ch - b.ch);

  const header = `// AUTO-GENERATED by scripts/extract-chapters.mjs
// Source: V4.0 Part files in /Users/alexanderherbold/Reclaim Initiative Data Room/Final Reclaim Initiative Data Room
// Chapter 12 (The Four-Pillar Law Test) is hand-authored — does not exist in source.
// Chapter 30 (Stakeholder Fiduciary Duty) has a V4.1 re-anchor preamble prepended.
// Do not edit by hand — regenerate via: node scripts/extract-chapters.mjs

`;

  const body = `export const CHAPTERS = ${JSON.stringify(ordered, null, 2)};

export function getChapter(ch) {
  const n = parseInt(ch, 10);
  return CHAPTERS.find((c) => c.ch === n) || null;
}

export function getAdjacentChapters(ch) {
  const n = parseInt(ch, 10);
  const idx = CHAPTERS.findIndex((c) => c.ch === n);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? CHAPTERS[idx - 1] : null,
    next: idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null,
  };
}
`;

  fs.writeFileSync(OUT, header + body);
  const sizeKb = (fs.statSync(OUT).size / 1024).toFixed(1);
  console.log(
    `Wrote ${OUT} — ${ordered.length} chapters, ${sizeKb}KB, parsed ${totalParsed} from source.`
  );

  // Sanity: report any gaps.
  const gaps = [];
  for (let i = 1; i <= 54; i++) {
    if (!all[i]) gaps.push(i);
  }
  if (gaps.length) {
    console.warn(`Missing chapters: ${gaps.join(", ")}`);
  } else {
    console.log("All 54 chapters present.");
  }
}

main();
