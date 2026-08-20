// Reclaim Initiative — V4.0 Favorability Extractor
// Reads /Final Reclaim Initiative Data Room — Part_*_*.docx (already converted to
// .txt via `textutil`) and emits a structured favorability dataset.
//
// PRIMARY SOURCE — Canonical, all 53 chapters:
//   Part IX > "Complete Platform Favorability Matrix"
//
// SECONDARY SOURCE — Per-chapter prose:
//   Each chapter's "Cross-Partisan Appeal" block (Republicans / Democrats /
//   Independents talking points)
//   Each chapter's "Opposition & Supporter Analysis" block
//
// Renumbering: oldN < 12 ? oldN : oldN + 1   (insert new Ch 12 — Four-Pillar
// Law Test — between old Ch 11 and old Ch 12).
//
// Output: src/data/favorability.js

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const SRC = "/tmp/reclaim-v4";
const OUT = path.join(ROOT, "src/data/favorability.js");

const CHAPTER_FILES = [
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

const MATRIX_FILE = path.join(SRC, "Part_IX_Implementation_Reality.txt");

// --------- helpers ---------

function renumber(oldN) {
  return oldN < 12 ? oldN : oldN + 1;
}

const TIER_RE = /^Tier\s+([1-4])\s*$/i;
const PCT_RE = /^\d+%$/;

// --------- parse the Complete Platform Favorability Matrix (canonical) ---------

function parseMatrix() {
  const blob = fs.readFileSync(MATRIX_FILE, "utf8");
  const lines = blob.split(/\r?\n/);

  // Locate the matrix start.
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^Complete Platform Favorability Matrix/i.test(lines[i].trim())) {
      start = i;
      break;
    }
  }
  if (start < 0) throw new Error("Could not find Complete Platform Favorability Matrix");

  // Stop the matrix when we hit "Platform-Wide Favorability Summary".
  let stop = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^Platform-Wide Favorability Summary/i.test(lines[i].trim())) {
      stop = i;
      break;
    }
  }

  const block = lines.slice(start, stop);
  const chapters = [];
  const partAverages = [];
  let currentPart = null;

  for (let i = 0; i < block.length; i++) {
    const t = block[i].trim();
    // Part header: "Part III — The Economic Engine"
    const partM = t.match(/^Part\s+([IVX]+)\s*[—–-]\s*(.+)$/i);
    if (partM) {
      currentPart = { roman: partM[1], title: partM[2].trim() };
      continue;
    }
    // Part Average line
    const avgM = t.match(/^Part Average:\s*(.+)$/i);
    if (avgM && currentPart) {
      // Form: "65.1% Total | 68.3% R | 59.1% D | 68.1% I"
      const pct = (s) => {
        const m = s.match(/(\d+(?:\.\d+)?)\s*%/);
        return m ? parseFloat(m[1]) : null;
      };
      const parts = avgM[1].split("|").map((x) => x.trim());
      partAverages.push({
        roman: currentPart.roman,
        title: currentPart.title,
        total: pct(parts[0] || ""),
        gop: pct(parts[1] || ""),
        dem: pct(parts[2] || ""),
        ind: pct(parts[3] || ""),
      });
      continue;
    }
    // Chapter row: "Ch N: Title", followed by Tag, Total, GOP, DEM, IND, Tier
    const chM = t.match(/^Ch\s+(\d+)\s*:\s*(.+)$/i);
    if (chM && currentPart) {
      const oldN = parseInt(chM[1], 10);
      // Pull next 6 non-empty cells
      const cells = [];
      let j = i + 1;
      while (j < block.length && cells.length < 6) {
        const tt = block[j].trim();
        if (tt) cells.push(tt);
        j++;
      }
      if (cells.length < 6) continue;
      // Validate shape: cells[1..4] = percentages, cells[5] = "Tier N"
      const pctOk = [1, 2, 3, 4].every((k) => PCT_RE.test(cells[k]));
      const tierM = cells[5].match(TIER_RE);
      if (!pctOk || !tierM) continue;

      chapters.push({
        oldN,
        ch: renumber(oldN),
        title: chM[2].trim(),
        tag: cells[0],
        total: parseInt(cells[1], 10),
        gop: parseInt(cells[2], 10),
        dem: parseInt(cells[3], 10),
        ind: parseInt(cells[4], 10),
        tier: parseInt(tierM[1], 10),
        partRoman: currentPart.roman,
        partTitle: currentPart.title,
      });
      i = j - 1;
    }
  }
  return { chapters, partAverages };
}

// --------- parse each chapter's Cross-Partisan Appeal + Opposition prose ---------

function splitChaptersInFile(blob) {
  const lines = blob.split(/\r?\n/);
  const out = [];
  let cur = null;

  function looksLikeRealChapterStart(idx) {
    let count = 0;
    for (let j = idx + 1; j < lines.length && count < 12; j++) {
      const t = lines[j].trim();
      if (!t) continue;
      count++;
      if (/^Objective(\b|-Based)/i.test(t)) return true;
      if (t.length > 150) return true;
      if (/^Chapter\s+\d+/i.test(t)) return true;
    }
    return false;
  }

  for (let i = 0; i < lines.length; i++) {
    const m1 = lines[i].match(/^Chapter\s+(\d+)\s*[:—–-]\s*(.+)$/i);
    const m2 = !m1 && lines[i].match(/^Chapter\s+(\d+)\s*$/i);
    if (m1 || m2) {
      let n;
      if (m1) n = parseInt(m1[1], 10);
      else n = parseInt(m2[1], 10);
      if (!looksLikeRealChapterStart(i)) continue;
      if (cur) out.push(cur);
      cur = { oldN: n, body: [] };
      continue;
    }
    if (cur) cur.body.push(lines[i]);
  }
  if (cur) out.push(cur);
  return out;
}

function parseCrossPartisan(body) {
  const text = body.join("\n");
  const idx = text.search(/Cross-?Partisan Appeal/i);
  if (idx < 0) return null;
  const after = text.slice(idx);
  const stop = after.search(/\n\s*Chapter\s+\d+/i);
  const block = stop > 0 ? after.slice(0, stop) : after;

  function pull(label) {
    const re = new RegExp(
      `(?:^|\\n)\\s*${label}\\s*:\\s*([\\s\\S]*?)(?=\\n\\s*(?:Republicans?|Democrats?|Independents?)\\s*:|$)`,
      "i"
    );
    const m = block.match(re);
    if (!m) return null;
    return m[1].trim().replace(/\s+/g, " ");
  }
  const r = pull("Republicans");
  const d = pull("Democrats");
  const ind = pull("Independents");
  if (!r && !d && !ind) return null;
  return { republicans: r, democrats: d, independents: ind };
}

function parseOpposition(body) {
  const text = body.join("\n");
  const idx = text.search(/Opposition\s*&\s*Supporter Analysis/i);
  if (idx < 0) return null;
  const after = text.slice(idx);
  const stop = after.search(/\n\s*Cross-?Partisan Appeal/i);
  const block = stop > 0 ? after.slice(0, stop) : after;

  function bullets(label) {
    const re = new RegExp(
      `${label}\\s*\\n([\\s\\S]*?)(?=\\n\\s*(Who Opposes It|How to Sell to Opponents|Cross-?Partisan|Chapter\\s+\\d+|$))`,
      "i"
    );
    const m = block.match(re);
    if (!m) return [];
    return m[1]
      .split(/\n/)
      .map((line) =>
        line
          .replace(/^\s*[•·\u2022]\s*/, "")
          .replace(/^[\s\t]+/, "")
          .trim()
      )
      .filter((l) => l.length > 4);
  }
  const supports = bullets("Who Supports It");
  const opposes = bullets("Who Opposes It");

  let sell = null;
  const sellRe =
    /How to Sell to Opponents\s*\n([\s\S]*?)(?=\n\s*(Cross-?Partisan|Chapter\s+\d+|$))/i;
  const sm = block.match(sellRe);
  if (sm) sell = sm[1].trim().replace(/\s+/g, " ");

  if (!supports.length && !opposes.length && !sell) return null;
  return { supports, opposes, sell };
}

function gatherChapterProse() {
  const out = {}; // oldN -> { crossPartisan, opposition }
  for (const f of CHAPTER_FILES) {
    const p = path.join(SRC, f);
    if (!fs.existsSync(p)) continue;
    const blob = fs.readFileSync(p, "utf8");
    const chapters = splitChaptersInFile(blob);
    for (const ch of chapters) {
      const cross = parseCrossPartisan(ch.body);
      const opp = parseOpposition(ch.body);
      if (out[ch.oldN]) continue; // first occurrence wins (skip TOC repeats)
      out[ch.oldN] = {
        crossPartisan: cross,
        opposition: opp,
      };
    }
  }
  return out;
}

// --------- parse Top 10 / Bottom 10 / Partisan Gaps / Strategic Sequencing ---------

function parseTopBottom() {
  const blob = fs.readFileSync(MATRIX_FILE, "utf8");
  const lines = blob.split(/\r?\n/);

  function findBlock(headingRe, stopRe) {
    let start = -1;
    let stop = lines.length;
    for (let i = 0; i < lines.length; i++) {
      if (start < 0 && headingRe.test(lines[i].trim())) {
        start = i;
        continue;
      }
      if (start >= 0 && stopRe && stopRe.test(lines[i].trim())) {
        stop = i;
        break;
      }
    }
    return start < 0 ? [] : lines.slice(start, stop);
  }

  function parseRanked(blockLines) {
    // Format:
    //   #N
    //   Ch X: Title
    //   <total>%
    //   <gop>%
    //   <dem>%
    //   <ind>%
    //   Tier N
    const out = [];
    for (let i = 0; i < blockLines.length; i++) {
      const t = blockLines[i].trim();
      const rankM = t.match(/^#(\d+)$/);
      if (!rankM) continue;
      // Pull next 6 non-empty cells
      const cells = [];
      let j = i + 1;
      while (j < blockLines.length && cells.length < 6) {
        const tt = blockLines[j].trim();
        if (tt) cells.push(tt);
        j++;
      }
      if (cells.length < 6) continue;
      const chM = cells[0].match(/^Ch\s+(\d+)\s*:\s*(.+)$/i);
      if (!chM) continue;
      if (!PCT_RE.test(cells[1]) || !PCT_RE.test(cells[2])) continue;
      const tierM = cells[5].match(TIER_RE);
      if (!tierM) continue;
      out.push({
        rank: parseInt(rankM[1], 10),
        oldN: parseInt(chM[1], 10),
        ch: renumber(parseInt(chM[1], 10)),
        title: chM[2].trim(),
        total: parseInt(cells[1], 10),
        gop: parseInt(cells[2], 10),
        dem: parseInt(cells[3], 10),
        ind: parseInt(cells[4], 10),
        tier: parseInt(tierM[1], 10),
      });
      i = j - 1;
    }
    return out;
  }

  const topBlock = findBlock(
    /^Top 10 Chapters by Total Favorability$/i,
    /^Bottom 10 Chapters/i
  );
  const bottomBlock = findBlock(
    /^Bottom 10 Chapters by Total Favorability/i,
    /^Biggest Partisan Gaps/i
  );

  const top10 = parseRanked(topBlock);
  const bottom10 = parseRanked(bottomBlock);

  // Partisan gaps:
  //   Ch X: Title
  //   <gop>%
  //   <dem>%
  //   D+45pp / R+37pp
  //   Republican / Democrat
  //   <total>%
  const gapBlock = findBlock(
    /^Biggest Partisan Gaps/i,
    /^Strategic Messaging Sequencing/i
  );
  const gaps = [];
  for (let i = 0; i < gapBlock.length; i++) {
    const t = gapBlock[i].trim();
    const chM = t.match(/^Ch\s+(\d+)\s*:\s*(.+)$/i);
    if (!chM) continue;
    const cells = [];
    let j = i + 1;
    while (j < gapBlock.length && cells.length < 5) {
      const tt = gapBlock[j].trim();
      if (tt) cells.push(tt);
      j++;
    }
    if (cells.length < 5) continue;
    if (!PCT_RE.test(cells[0]) || !PCT_RE.test(cells[1])) continue;
    const gapM = cells[2].match(/^([RD])\+(\d+)pp$/i);
    if (!gapM) continue;
    if (!PCT_RE.test(cells[4])) continue;
    gaps.push({
      oldN: parseInt(chM[1], 10),
      ch: renumber(parseInt(chM[1], 10)),
      title: chM[2].trim(),
      gop: parseInt(cells[0], 10),
      dem: parseInt(cells[1], 10),
      gap: parseInt(gapM[2], 10),
      leans: gapM[1].toUpperCase() === "R" ? "Republican" : "Democrat",
      total: parseInt(cells[4], 10),
    });
    i = j - 1;
  }

  // Strategic Messaging Sequencing — pull the prose lines.
  const seqBlock = findBlock(/^Strategic Messaging Sequencing$/i, /^Chapter\s+53/i);
  const sequencing = {};
  const labels = [
    ["leadWith", /^Lead With These\s*\([^)]*\)\s*:\s*(.+)$/i],
    ["earnedTrust", /^Save for Earned Trust\s*\([^)]*\)\s*:\s*(.+)$/i],
    ["redMeat", /^Republican Red Meat\s*\([^)]*\)\s*:\s*(.+)$/i],
    ["blueMeat", /^Democrat Blue Meat\s*\([^)]*\)\s*:\s*(.+)$/i],
    ["independents", /^Independent Capture\s*\([^)]*\)\s*:\s*(.+)$/i],
  ];
  for (const line of seqBlock) {
    const t = line.trim();
    for (const [key, re] of labels) {
      const m = t.match(re);
      if (m) sequencing[key] = m[1].trim();
    }
  }

  return { top10, bottom10, gaps, sequencing };
}

// --------- Tier Distribution ---------

function parseTierDistribution() {
  // From source: "17 chapters (32%)" / "24 chapters (45%)" / "10 chapters (19%)" / "2 chapters (4%)"
  const blob = fs.readFileSync(MATRIX_FILE, "utf8");
  const lines = blob.split(/\r?\n/);
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^Tier Distribution$/i.test(lines[i].trim())) {
      start = i;
      break;
    }
  }
  if (start < 0) return null;
  const counts = [];
  for (let i = start + 1; i < Math.min(start + 20, lines.length); i++) {
    const m = lines[i].trim().match(/^(\d+)\s+chapters\s*\((\d+)%\)$/i);
    if (m) counts.push({ chapters: parseInt(m[1], 10), pct: parseInt(m[2], 10) });
  }
  if (counts.length < 4) return null;
  return {
    tier1: counts[0],
    tier2: counts[1],
    tier3: counts[2],
    tier4: counts[3],
  };
}

// --------- main ---------

function main() {
  const { chapters, partAverages } = parseMatrix();
  const prose = gatherChapterProse();
  const { top10, bottom10, gaps, sequencing } = parseTopBottom();
  const tierDistribution = parseTierDistribution();

  // Merge prose into chapter rows.
  const merged = chapters.map((c) => {
    const p = prose[c.oldN] || {};
    return {
      ...c,
      crossPartisan: p.crossPartisan || null,
      opposition: p.opposition || null,
    };
  });

  // Inject hand-authored Ch 12 — Four-Pillar Law Test.
  // The user explicitly added this chapter (does not exist in the source); the
  // numbers below are the project's own forecast.
  const ch12 = {
    oldN: null,
    ch: 12,
    title: "The Four-Pillar Law Test",
    tag: "Novel",
    total: 78,
    gop: 82,
    dem: 70,
    ind: 82,
    tier: 1,
    partRoman: "II",
    partTitle: "Reclaiming Power",
    crossPartisan: {
      republicans:
        "Statutory limits on every new federal law: must increase Freedom OR Finances OR Health OR Transparency. The smallest-government discipline ever attached to the legislative branch.",
      democrats:
        "Mandatory plain-language impact analysis on every bill — disclosed to the public before vote — covering health, financial, freedom, and transparency effects.",
      independents:
        "If a law can't show it improves at least one of Freedom, Finances, Health, or Transparency, it doesn't get passed. The simplest accountability test ever proposed.",
    },
    opposition: null,
    handAuthored: true,
  };

  // Insert in numeric order.
  const all = [...merged, ch12].sort((a, b) => a.ch - b.ch);

  // Compute Part-level summary from the merged set (excluding hand-authored to
  // preserve the source's published averages).
  const SUMMARY = {
    totalChapters: all.length,
    chaptersFromSourceMatrix: chapters.length,
    avgFavorability: Math.round(
      (chapters.reduce((s, c) => s + c.total, 0) / chapters.length) * 10
    ) / 10,
    avgGOP: Math.round(
      (chapters.reduce((s, c) => s + c.gop, 0) / chapters.length) * 10
    ) / 10,
    avgDEM: Math.round(
      (chapters.reduce((s, c) => s + c.dem, 0) / chapters.length) * 10
    ) / 10,
    avgIND: Math.round(
      (chapters.reduce((s, c) => s + c.ind, 0) / chapters.length) * 10
    ) / 10,
    tier1: chapters.filter((c) => c.tier === 1).length,
    tier2: chapters.filter((c) => c.tier === 2).length,
    tier3: chapters.filter((c) => c.tier === 3).length,
    tier4: chapters.filter((c) => c.tier === 4).length,
  };

  const header = `// Auto-generated by scripts/extract-favorability.mjs.
// PRIMARY SOURCE: Final Reclaim Initiative Data Room — Part_IX_Implementation_Reality.docx
//   • "Complete Platform Favorability Matrix" (canonical, all 53 chapters)
//   • "Top 10 Chapters by Total Favorability"
//   • "Bottom 10 Chapters by Total Favorability (Hardest Sells)"
//   • "Biggest Partisan Gaps (Republican vs. Democrat)"
//   • "Strategic Messaging Sequencing"
//   • "Tier Distribution"
//   • "Platform-Wide Favorability Summary" (Part Averages)
// SECONDARY SOURCE: Per-chapter Cross-Partisan Appeal + Opposition prose
//   pulled from each chapter's "Opposition & Supporter Analysis" and
//   "Cross-Partisan Appeal" sections in their respective Part_*_*.docx files.
// Renumbered for V4.1 — new Ch 12 (Four-Pillar Law Test) inserted; old Ch ≥12 → +1.
// Do NOT edit by hand. Re-run:
//   node scripts/extract-favorability.mjs
`;

  const out = `${header}
export const FAVORABILITY_SUMMARY = ${JSON.stringify(SUMMARY, null, 2)};

export const PART_AVERAGES = ${JSON.stringify(partAverages, null, 2)};

export const TIER_DISTRIBUTION = ${JSON.stringify(tierDistribution, null, 2)};

export const TOP_10 = ${JSON.stringify(top10, null, 2)};

export const BOTTOM_10 = ${JSON.stringify(bottom10, null, 2)};

export const PARTISAN_GAPS = ${JSON.stringify(gaps, null, 2)};

export const STRATEGIC_SEQUENCING = ${JSON.stringify(sequencing, null, 2)};

export const FAVORABILITY = ${JSON.stringify(all, null, 2)};

export function getChapterFav(ch) {
  return FAVORABILITY.find((c) => c.ch === ch) || null;
}

export const TIER_LABEL = {
  1: "HIGH (70%+)",
  2: "MEDIUM (60–69%)",
  3: "LOWER (50–59%)",
  4: "HARDEST (<50%)",
};

export const TIER_COLOR = {
  1: "tier1",
  2: "tier2",
  3: "tier3",
  4: "tier4",
};
`;

  fs.writeFileSync(OUT, out, "utf8");
  console.log(`✓ Wrote ${OUT}`);
  console.log(`  Chapters from source matrix: ${chapters.length}`);
  console.log(`  Plus hand-authored Ch 12: total = ${all.length}`);
  console.log(`  Cross-partisan prose attached: ${merged.filter((c) => c.crossPartisan).length}`);
  console.log(`  Opposition prose attached: ${merged.filter((c) => c.opposition).length}`);
  console.log(`  Top 10: ${top10.length}, Bottom 10: ${bottom10.length}, Partisan Gaps: ${gaps.length}`);
  console.log(`  Strategic sequencing keys: ${Object.keys(sequencing).join(", ")}`);
  console.log(`  Tier distribution: T1=${SUMMARY.tier1} T2=${SUMMARY.tier2} T3=${SUMMARY.tier3} T4=${SUMMARY.tier4}`);
  console.log(`  Platform avg: ${SUMMARY.avgFavorability}% (R ${SUMMARY.avgGOP}% / D ${SUMMARY.avgDEM}% / I ${SUMMARY.avgIND}%)`);
}

main();
