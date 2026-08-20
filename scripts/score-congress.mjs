#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// Reclaim Initiative — Congressional Scorecard Pipeline
// ─────────────────────────────────────────────────────────────────────────────
//
// Fetches all sitting members of Congress, their voting records, classifies
// bills against the Five Pillars and Twelve Reclamations via AI, and outputs
// a scored data file consumed by the frontend at src/data/congress-scores.js.
//
// Data sources:
//   • unitedstates/congress-legislators (GitHub) — member bios + photos (YAML)
//   • GovTrack API — per-member vote records (no API key required)
//   • Congress.gov API — bill metadata + summaries (optional, requires API key)
//
// Usage:
//   1. Optionally set environment variables in .env:
//        CONGRESS_API_KEY=your-key-from-api.data.gov
//        OPENAI_API_KEY=sk-...  (or ANTHROPIC_API_KEY=sk-ant-...)
//   2. Run:  node scripts/score-congress.mjs
//
// The script caches intermediate results to scripts/.cache/ to avoid
// re-fetching/re-classifying on subsequent runs.
// ─────────────────────────────────────────────────────────────────────────────

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const CACHE_DIR = path.join(__dirname, ".cache");
const OUT_FILE = path.join(ROOT, "src/data/congress-scores.js");

// ─── Load .env if present ────────────────────────────────────────────────────

try {
  const envPath = path.join(ROOT, ".env");
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
      const t = line.trim();
      if (!t || t.startsWith("#")) continue;
      const eq = t.indexOf("=");
      if (eq === -1) continue;
      const key = t.slice(0, eq).trim();
      let val = t.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'")))
        val = val.slice(1, -1);
      if (!process.env[key]) process.env[key] = val;
    }
  }
} catch { /* no .env */ }

// ─── Config ──────────────────────────────────────────────────────────────────

const CONGRESS_NUMBER = 119;
const CONGRESS_API_KEY = process.env.CONGRESS_API_KEY || "";
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || "";
const AI_PROVIDER = ANTHROPIC_API_KEY ? "anthropic" : "openai";

const LEGISLATORS_URL =
  "https://raw.githubusercontent.com/unitedstates/congress-legislators/main/legislators-current.yaml";
const CONGRESS_API_BASE = "https://api.congress.gov/v3";
const GOVTRACK_API_BASE = "https://www.govtrack.us/api/v2";

// ─── Pillar & Reclamation Definitions (for AI prompt) ────────────────────────

const PILLAR_DEFINITIONS = `
The Five Pillars of the Reclaim Initiative:

1. FREEDOM: Does this expand or contract individual liberty? (personal autonomy, speech, religion, arms, privacy, due process, property rights). Expanding freedom = positive.
2. HOUSEHOLD FINANCES: Does this raise or lower after-tax disposable income for median households? (tax burden, inflation, cost of living, wages, housing, healthcare costs). Improving finances = positive.
3. PUBLIC HEALTH: Does this measurably improve population-level health outcomes? (healthcare access, food safety, environmental health, mental health, drug policy). Improving health = positive.
4. TRANSPARENCY: Does this expand or contract public visibility into government? (FOIA, audit requirements, disclosure rules, lobbying transparency). Expanding visibility = positive.
5. SMALLER GOVERNMENT: Does this increase or decrease federal spending as % of GDP, or the scope of federal authority? (spending levels, regulatory burden, agency scope, federalism). Shrinking government = positive.
`;

const RECLAMATION_DEFINITIONS = `
The Twelve Reclamations:
R-01 Reclaim Our Power: Restoring citizen control of government.
R-02 Reclaim Our Money: Reversing purchasing power destruction.
R-03 Reclaim The Dream: Restoring home ownership, upward mobility.
R-04 Reclaim Our Health: Fixing healthcare costs and food safety.
R-05 Reclaim Our Kids: Protecting children.
R-06 Reclaim Our Independence: Energy, manufacturing, supply chains.
R-07 Reclaim Our Borders: Rational immigration policy.
R-08 Reclaim Our Rights: 4th/2nd Amendment, due process, digital privacy.
R-09 Reclaim Results: Government measured by outcomes.
R-10 Reclaim Respect: Ending endless wars, Pentagon accountability.
R-11 Reclaim Self-Reliance: From dependency to capability.
R-12 Reclaim Parenthood: Parental rights.
`;

const PILLAR_KEYS = ["freedom", "finances", "health", "transparency", "government"];

// ─── Utility ─────────────────────────────────────────────────────────────────

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function cacheGet(key) {
  const file = path.join(CACHE_DIR, `${key}.json`);
  if (fs.existsSync(file)) {
    try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return null; }
  }
  return null;
}

function cacheSet(key, data) {
  ensureDir(CACHE_DIR);
  fs.writeFileSync(path.join(CACHE_DIR, `${key}.json`), JSON.stringify(data, null, 2));
}

async function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function fetchJSON(url, headers = {}) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

function log(msg) {
  console.log(`[${new Date().toISOString().slice(11, 19)}] ${msg}`);
}

// ─── Step 1: Fetch current legislators ───────────────────────────────────────

async function fetchLegislators() {
  const cached = cacheGet("legislators-current");
  if (cached) {
    log(`Using cached legislators (${cached.length} members)`);
    return cached;
  }

  log("Fetching current legislators from GitHub (YAML)...");
  const res = await fetch(LEGISLATORS_URL);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching legislators YAML`);
  const text = await res.text();
  const data = yaml.load(text);
  log(`Fetched ${data.length} legislators`);
  cacheSet("legislators-current", data);
  return data;
}

function parseLegislators(raw) {
  return raw.map((leg) => {
    const term = leg.terms[leg.terms.length - 1];
    return {
      bioguide: leg.id.bioguide,
      govtrackId: leg.id.govtrack,
      first: leg.name.first,
      last: leg.name.last,
      party: term.party === "Republican" ? "R" : term.party === "Democrat" ? "D" : "I",
      state: term.state,
      district: term.district ? String(term.district) : null,
      chamber: term.type === "sen" ? "senate" : "house",
    };
  });
}

// ─── Step 2: Fetch per-member votes from GovTrack ────────────────────────────
//
// Strategy: for each member, query GovTrack's vote_voter endpoint with their
// GovTrack person ID, filtered to the current congress. This gives us all
// their votes with the bill info embedded.

async function fetchMemberVotes(govtrackId, memberName) {
  const cacheKey = `member-votes-${govtrackId}-c${CONGRESS_NUMBER}`;
  const cached = cacheGet(cacheKey);
  if (cached) return cached;

  const allVoters = [];
  let offset = 0;
  const limit = 100;
  let hasMore = true;

  while (hasMore) {
    const url = `${GOVTRACK_API_BASE}/vote_voter/?person=${govtrackId}&limit=${limit}&offset=${offset}&order_by=-created`;
    try {
      const data = await fetchJSON(url);
      const voters = data.objects || [];

      // Filter to current congress
      const forCongress = voters.filter((v) => v.vote && v.vote.congress === CONGRESS_NUMBER);
      allVoters.push(...forCongress);

      // If we got votes from earlier congresses, stop paginating
      const hasOlderCongress = voters.some((v) => v.vote && v.vote.congress < CONGRESS_NUMBER);
      if (voters.length < limit || hasOlderCongress) hasMore = false;
      else offset += limit;

      await sleep(200);
    } catch (err) {
      log(`  ⚠ Error fetching votes for ${memberName} (${govtrackId}): ${err.message}`);
      hasMore = false;
    }
  }

  cacheSet(cacheKey, allVoters);
  return allVoters;
}

// ─── Step 3: AI Bill Classification ──────────────────────────────────────────

function billCacheKey(title) {
  return `classify-${Buffer.from(title || "unknown").toString("base64url").slice(0, 60)}`;
}

async function classifyBill(billTitle, billSummary, policyArea) {
  const key = billCacheKey(billTitle);
  const cached = cacheGet(key);
  if (cached) return cached;

  if (!OPENAI_API_KEY && !ANTHROPIC_API_KEY) {
    return neutralClassification();
  }

  const prompt = `You are a nonpartisan policy analyst. Classify this bill's impact on the Five Pillars and Twelve Reclamations.

${PILLAR_DEFINITIONS}
${RECLAMATION_DEFINITIONS}

BILL: ${billTitle || "Unknown"}
SUMMARY: ${(billSummary || "No summary available.").slice(0, 800)}
POLICY AREA: ${policyArea || "Not classified"}

Respond with ONLY valid JSON:
{
  "pillars": {
    "freedom": { "impact": 0, "yea_positive": true },
    "finances": { "impact": 0, "yea_positive": true },
    "health": { "impact": 0, "yea_positive": true },
    "transparency": { "impact": 0, "yea_positive": true },
    "government": { "impact": 0, "yea_positive": true }
  },
  "reclamations": ["01"],
  "significance": "low"
}

Rules:
- "impact": -5 to 5 (magnitude of effect on pillar, 0 = not relevant)
- "yea_positive": true if voting Yea advances this pillar
- "reclamations": which of 01-12 this bill is relevant to
- "significance": "high" | "medium" | "low"
- Ceremonial/naming bills: all zeros, significance "low"`;

  try {
    let text;
    if (AI_PROVIDER === "anthropic") {
      text = await callAnthropic(prompt);
    } else {
      text = await callOpenAI(prompt);
    }
    // Strip markdown code fences if present
    text = text.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
    const parsed = JSON.parse(text);
    cacheSet(key, parsed);
    await sleep(300);
    return parsed;
  } catch (err) {
    log(`  ⚠ AI classification error for "${(billTitle || "").slice(0, 50)}": ${err.message}`);
    return neutralClassification();
  }
}

function neutralClassification() {
  return {
    pillars: {
      freedom: { impact: 0, yea_positive: true },
      finances: { impact: 0, yea_positive: true },
      health: { impact: 0, yea_positive: true },
      transparency: { impact: 0, yea_positive: true },
      government: { impact: 0, yea_positive: true },
    },
    reclamations: [],
    significance: "low",
  };
}

async function callOpenAI(prompt) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${OPENAI_API_KEY}` },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1,
      max_tokens: 500,
    }),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return (await res.json()).choices[0].message.content.trim();
}

async function callAnthropic(prompt) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 500,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1,
    }),
  });
  if (!res.ok) throw new Error(`Anthropic ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return (await res.json()).content[0].text.trim();
}

// ─── Step 4: Fetch bill info from Congress.gov (optional) ────────────────────

async function fetchBillSummary(billType, billNumber) {
  if (!CONGRESS_API_KEY) return null;
  const cacheKey = `bill-summary-${billType}-${billNumber}`;
  const cached = cacheGet(cacheKey);
  if (cached) return cached;

  try {
    const url = `${CONGRESS_API_BASE}/bill/${CONGRESS_NUMBER}/${billType}/${billNumber}?api_key=${CONGRESS_API_KEY}`;
    const data = await fetchJSON(url);
    const info = { title: data.bill?.title, summary: data.bill?.summary?.text, policyArea: data.bill?.policyArea?.name };
    cacheSet(cacheKey, info);
    await sleep(350);
    return info;
  } catch {
    return null;
  }
}

// ─── Step 5: Score computation ───────────────────────────────────────────────

function computeScores(memberVotes, billClassifications) {
  const pillarAccum = {};
  const reclamationHits = {};
  const reclamationTotal = {};

  for (const pk of PILLAR_KEYS) pillarAccum[pk] = { sum: 0, count: 0 };
  for (let i = 1; i <= 12; i++) {
    const key = String(i).padStart(2, "0");
    reclamationHits[key] = 0;
    reclamationTotal[key] = 0;
  }

  let votesScored = 0;

  for (const { billKey, vote: voteStr } of memberVotes) {
    if (voteStr === "Not Voting" || voteStr === "Present") continue;
    const cls = billClassifications.get(billKey);
    if (!cls) continue;

    const isYea = voteStr === "Yea" || voteStr === "Aye";
    votesScored++;

    for (const pk of PILLAR_KEYS) {
      const pInfo = cls.pillars?.[pk];
      if (!pInfo || pInfo.impact === 0) continue;
      const w = cls.significance === "high" ? 1.5 : cls.significance === "medium" ? 1.0 : 0.5;
      const aligned = isYea === pInfo.yea_positive;
      pillarAccum[pk].sum += (aligned ? Math.abs(pInfo.impact) : -Math.abs(pInfo.impact)) * w;
      pillarAccum[pk].count++;
    }

    for (const rn of cls.reclamations || []) {
      const key = String(rn).padStart(2, "0");
      if (reclamationTotal[key] === undefined) continue;
      reclamationTotal[key]++;
      const isAligned = PILLAR_KEYS.some((pk) => {
        const p = cls.pillars?.[pk];
        return p && p.impact !== 0 && isYea === p.yea_positive;
      });
      if (isAligned) reclamationHits[key]++;
    }
  }

  const pillars = {};
  for (const pk of PILLAR_KEYS) {
    const { sum, count } = pillarAccum[pk];
    pillars[pk] = count > 0 ? Math.round(Math.max(-5, Math.min(5, sum / count)) * 10) / 10 : 0;
  }

  const overallScore = Math.round(
    (PILLAR_KEYS.reduce((s, pk) => s + pillars[pk], 0) / PILLAR_KEYS.length) * 10
  ) / 10;

  const reclamations = {};
  for (let i = 1; i <= 12; i++) {
    const key = String(i).padStart(2, "0");
    reclamations[key] = reclamationTotal[key] > 0
      ? Math.round((reclamationHits[key] / reclamationTotal[key]) * 100)
      : 0;
  }

  return { score: overallScore, pillars, reclamations, votesScored };
}

// ─── Step 6: Output ──────────────────────────────────────────────────────────

function writeOutput(members, billCount) {
  const today = new Date().toISOString().slice(0, 10);
  const totalVotes = members.reduce((s, m) => s + m.votesScored, 0);

  const lines = [
    `// Congressional Scorecard — auto-generated by scripts/score-congress.mjs`,
    `// Last run: ${today}`,
    `// Do not edit manually — rerun the pipeline to update.`,
    ``,
    `export const CONGRESS_META = {`,
    `  lastUpdated: "${today}",`,
    `  congress: ${CONGRESS_NUMBER},`,
    `  totalScored: ${members.length},`,
    `  billsMapped: ${billCount},`,
    `  votesAnalyzed: ${totalVotes},`,
    `};`,
    ``,
    `export const GRADE_SCALE = [`,
    `  { grade: "A+", min: 4.5, color: "#4FC18B" },`,
    `  { grade: "A",  min: 3.5, color: "#4FC18B" },`,
    `  { grade: "B+", min: 2.5, color: "#89C66B" },`,
    `  { grade: "B",  min: 1.5, color: "#B8D44E" },`,
    `  { grade: "C+", min: 0.5, color: "#F4C430" },`,
    `  { grade: "C",  min: -0.5, color: "#E8A825" },`,
    `  { grade: "D+", min: -1.5, color: "#E87D3E" },`,
    `  { grade: "D",  min: -2.5, color: "#E65A3E" },`,
    `  { grade: "F",  min: -5.0, color: "#E63946" },`,
    `];`,
    ``,
    `export function scoreToGrade(score) {`,
    `  for (const g of GRADE_SCALE) {`,
    `    if (score >= g.min) return g;`,
    `  }`,
    `  return GRADE_SCALE[GRADE_SCALE.length - 1];`,
    `}`,
    ``,
    `export const PILLAR_KEYS = ["freedom", "finances", "health", "transparency", "government"];`,
    `export const PILLAR_META = {`,
    `  freedom:      { label: "Freedom",            short: "FRE", color: "#E63946" },`,
    `  finances:     { label: "Household Finances",  short: "FIN", color: "#F4C430" },`,
    `  health:       { label: "Public Health",       short: "HLT", color: "#3B82F6" },`,
    `  transparency: { label: "Transparency",        short: "TRN", color: "#F4C430" },`,
    `  government:   { label: "Smaller Government",  short: "GOV", color: "#4FC18B" },`,
    `};`,
    ``,
    `export const MEMBERS = ${JSON.stringify(members, null, 2)};`,
  ];

  fs.writeFileSync(OUT_FILE, lines.join("\n") + "\n");
  log(`✓ Wrote ${OUT_FILE} (${members.length} members, ${billCount} bills)`);
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  console.log("");
  log("═══════════════════════════════════════════════════════════");
  log("  Reclaim Initiative — Congressional Scorecard Pipeline");
  log("═══════════════════════════════════════════════════════════");
  console.log("");

  if (!CONGRESS_API_KEY) {
    log("⚠ CONGRESS_API_KEY not set — bill summaries unavailable");
    log("  Get a free key at https://api.data.gov/signup/");
  }
  if (!OPENAI_API_KEY && !ANTHROPIC_API_KEY) {
    log("⚠ No AI API key — bills will receive neutral (zero) scores");
    log("  Set OPENAI_API_KEY or ANTHROPIC_API_KEY in .env");
  }
  log(`AI provider: ${AI_PROVIDER} | Congress: ${CONGRESS_NUMBER}th`);
  console.log("");

  // ── 1. Fetch legislators ──────────────────────────────────────
  log("── Step 1: Fetch legislators ──────────────────────────────");
  const rawLegislators = await fetchLegislators();
  const members = parseLegislators(rawLegislators);
  log(`Parsed ${members.length} current members`);

  const withGovTrack = members.filter((m) => m.govtrackId);
  log(`${withGovTrack.length} have GovTrack IDs`);
  console.log("");

  // ── 2. Fetch per-member votes ─────────────────────────────────
  log("── Step 2: Fetch per-member votes from GovTrack ───────────");
  const billClassifications = new Map();
  const billTitles = new Map(); // billKey -> title for dedup
  const scoredMembers = [];
  let memberIdx = 0;

  for (const member of withGovTrack) {
    memberIdx++;
    if (memberIdx % 25 === 0 || memberIdx === 1) {
      log(`  Processing member ${memberIdx}/${withGovTrack.length}: ${member.first} ${member.last}`);
    }

    const rawVoterRecords = await fetchMemberVotes(member.govtrackId, `${member.first} ${member.last}`);

    // Normalize into { billKey, vote, billTitle } tuples
    const memberVotes = [];

    for (const vr of rawVoterRecords) {
      const vote = vr.vote;
      if (!vote || !vote.related_bill) continue;

      const rb = vote.related_bill;
      const billKey = `${rb.bill_type || "unknown"}-${rb.number || 0}`;
      const billTitle = rb.title || vote.question || "";

      // Normalize vote option
      const optKey = vr.option?.key || vr.option?.value || "";
      let normalizedVote;
      if (optKey === "+" || optKey === "Yea" || optKey === "Aye") normalizedVote = "Yea";
      else if (optKey === "-" || optKey === "Nay" || optKey === "No") normalizedVote = "Nay";
      else normalizedVote = "Not Voting";

      memberVotes.push({ billKey, vote: normalizedVote });

      // Track bill title for later classification
      if (!billTitles.has(billKey)) {
        billTitles.set(billKey, billTitle);
      }
    }

    // ── 3. Classify any new bills ─────────────────────────────────
    for (const { billKey } of memberVotes) {
      if (billClassifications.has(billKey)) continue;
      const title = billTitles.get(billKey) || "";
      const cls = await classifyBill(title, "", "");
      billClassifications.set(billKey, cls);
    }

    // ── 4. Compute this member's scores ───────────────────────────
    const scores = computeScores(memberVotes, billClassifications);

    scoredMembers.push({
      bioguide: member.bioguide,
      first: member.first,
      last: member.last,
      party: member.party,
      state: member.state,
      district: member.district,
      chamber: member.chamber,
      ...scores,
    });
  }

  console.log("");

  // ── 5. Summary stats ──────────────────────────────────────────
  log("── Step 3: Summary ────────────────────────────────────────");
  const withVotes = scoredMembers.filter((m) => m.votesScored > 0);
  log(`${withVotes.length} members had scored votes out of ${scoredMembers.length} total`);
  log(`${billClassifications.size} unique bills classified`);

  if (withVotes.length > 0) {
    const avg = (withVotes.reduce((s, m) => s + m.score, 0) / withVotes.length).toFixed(2);
    log(`Average score: ${avg}`);
  }

  const gradeDist = {};
  scoredMembers.forEach((m) => {
    const g = scoreToGradeLocal(m.score);
    gradeDist[g] = (gradeDist[g] || 0) + 1;
  });
  log(`Grade distribution: ${JSON.stringify(gradeDist)}`);
  console.log("");

  // ── 6. Write output ───────────────────────────────────────────
  log("── Step 4: Write output ───────────────────────────────────");
  writeOutput(scoredMembers, billClassifications.size);

  console.log("");
  log("═══════════════════════════════════════════════════════════");
  log("  Pipeline complete!");
  log("═══════════════════════════════════════════════════════════");
}

function scoreToGradeLocal(score) {
  if (score >= 4.5) return "A+";
  if (score >= 3.5) return "A";
  if (score >= 2.5) return "B+";
  if (score >= 1.5) return "B";
  if (score >= 0.5) return "C+";
  if (score >= -0.5) return "C";
  if (score >= -1.5) return "D+";
  if (score >= -2.5) return "D";
  return "F";
}

main().catch((err) => {
  console.error("Pipeline failed:", err);
  process.exit(1);
});
