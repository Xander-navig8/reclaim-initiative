// Text-and-numbers gate (brief §6.1 / §6.2).
//
//   node diff.mjs --base /tmp/ui-verify/base.json --head /tmp/ui-verify/head.json [--copy-option] [--report out.md]
//
// For every route:
//   1. The base token sequence must be a subsequence of the head token
//      sequence (nothing removed, nothing reordered).
//   2. Tokens present in head but not in base must be covered by the allowed
//      additions for that route (§5 strings + data-derived strings, see allow.mjs).
//   3. Digit sequences: same rule — every extra digit in head must come from an
//      allowed addition; no digit may disappear.
//   4. Marker counts (TO FILL / estimate / design choice / Pending poll /
//      New Chapter / Re-Anchored) must be identical in DOM text and innerText.
// With --copy-option, the Phase-6 replacements are applied to the base text
// first and the Phase-6 additions are allowed.
import fs from "node:fs";
import { readJSON, digitsOf, multiset, arg } from "./lib.mjs";
import { buildAllowances } from "./allow.mjs";

const basePath = arg("base");
const headPath = arg("head");
const copyOption = !!arg("copy-option", false);
const reportPath = arg("report");
if (!basePath || !headPath) {
  console.error("usage: node diff.mjs --base base.json --head head.json [--copy-option] [--report out.md]");
  process.exit(2);
}

const base = readJSON(basePath);
const head = readJSON(headPath);
const allow = await buildAllowances({ copyOption });

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[\u2019\u2018]/g, "'")
    .replace(/[^a-z0-9%$]+/g, " ")
    .trim();
const tokens = (s) => (norm(s) ? norm(s).split(" ") : []);

function isSubsequence(small, big) {
  let j = 0;
  for (let i = 0; i < big.length && j < small.length; i++) if (big[i] === small[j]) j++;
  return j === small.length ? -1 : j; // -1 ok, else index of first missing token
}

function bagMinus(a, b) {
  const out = new Map(a);
  for (const [k, v] of b) {
    const d = (out.get(k) || 0) - v;
    if (d <= 0) out.delete(k);
    else out.set(k, d);
  }
  return out;
}

// Remove allowed additions from an "extra" bag; returns what is left over.
function coverExtras(extraBag, allowed, tokenize) {
  // Each allowance entry covers at most one rendered copy (strings that
  // legitimately render twice are listed twice in allow.mjs). Allowed strings
  // compete for shared tokens ("3 chapters" vs "Tier 3"), so a bounded
  // depth-first search looks for the assignment with the fewest leftovers.
  const needs = allowed
    .map((s) => multiset(tokenize(s)))
    .filter((m) => m.size)
    .filter((m) => [...m].every(([k]) => extraBag.has(k)))
    .sort((a, b) => [...b.values()].reduce((x, y) => x + y, 0) - [...a.values()].reduce((x, y) => x + y, 0));
  const size = (bag) => [...bag.values()].reduce((x, y) => x + y, 0);
  let best = new Map(extraBag);
  let bestSize = size(best);
  let nodes = 0;
  const canCover = (bag, need) => [...need].every(([k, v]) => (bag.get(k) || 0) >= v);
  const apply = (bag, need) => {
    const next = new Map(bag);
    for (const [k, v] of need) {
      const d = next.get(k) - v;
      if (d <= 0) next.delete(k); else next.set(k, d);
    }
    return next;
  };
  const dfs = (i, bag) => {
    if (bestSize === 0 || nodes > 200000) return;
    nodes++;
    if (i === needs.length || bag.size === 0) {
      const s = size(bag);
      if (s < bestSize) { best = bag; bestSize = s; }
      return;
    }
    if (canCover(bag, needs[i])) dfs(i + 1, apply(bag, needs[i]));
    dfs(i + 1, bag);
  };
  dfs(0, new Map(extraBag));
  return best;
}

const routes = Object.keys(base.pages);
const lines = [];
let failures = 0;
let warnings = 0;
const md = [];
md.push(`# ui-verify text/number diff${copyOption ? " (Phase 6 copy option run)" : ""}`);
md.push(`base: ${basePath}\nhead: ${headPath}\n`);
md.push("| route | tokens base→head | extra tokens left | digits base→head | extra digits left | markers | result |");
md.push("|---|---|---|---|---|---|---|");

for (const route of routes) {
  const b = base.pages[route];
  const h = head.pages[route];
  if (!h) { failures++; lines.push(`FAIL ${route}: missing in head`); continue; }

  let baseText = b.text;
  if (copyOption) {
    for (const [from, to] of allow.replacements) {
      if (route === "/" && !baseText.includes(from)) lines.push(`WARN ${route}: copy-option replacement source not found: "${from.slice(0, 50)}"`);
      baseText = baseText.split(from).join(to);
    }
  }
  const allowed = [
    ...allow.GLOBAL,
    ...(allow.perRoute[route] || []),
    ...(copyOption ? allow.copyAdditions : []),
  ];

  const bt = tokens(baseText);
  const ht = tokens(h.text);
  const problems = [];

  // 1. nothing removed / reordered
  const miss = isSubsequence(bt, ht);
  if (miss !== -1) {
    problems.push(`removed/reordered text near token #${miss}: "...${bt.slice(Math.max(0, miss - 6), miss + 8).join(" ")}..."`);
  }

  // 2. extra tokens covered by allowances
  const extra = bagMinus(multiset(ht), multiset(bt));
  const left = coverExtras(extra, allowed, tokens);
  if (left.size) {
    problems.push(`unexplained new text tokens: ${[...left.entries()].slice(0, 25).map(([k, v]) => `${k}×${v}`).join(", ")}`);
  }

  // 3. digits
  const bd = digitsOf(baseText);
  const hd = digitsOf(h.text);
  const extraD = bagMinus(multiset(hd), multiset(bd));
  const missingD = bagMinus(multiset(bd), multiset(hd));
  const leftD = coverExtras(extraD, allowed, (s) => digitsOf(s));
  if (missingD.size) problems.push(`digits missing: ${[...missingD.entries()].map(([k, v]) => `${k}×${v}`).join(", ")}`);
  if (leftD.size) problems.push(`unexplained new digits: ${[...leftD.entries()].map(([k, v]) => `${k}×${v}`).join(", ")}`);

  // 4. markers (DOM text) + rendered innerText
  const markerProblems = [];
  for (const k of Object.keys(b.markers)) {
    if (k === "[COPY OPTION") continue;
    if (b.markers[k] !== h.markers[k]) markerProblems.push(`${k}: ${b.markers[k]}→${h.markers[k]}`);
  }
  const innerCount = (t, m) => t.split(m).length - 1;
  for (const m of ["[TO FILL", "[estimate]", "[design choice]", "Pending poll", "New Chapter", "Re-Anchored"]) {
    const bi = innerCount(b.innerText, m);
    const hi = innerCount(h.innerText, m);
    if (hi < bi) markerProblems.push(`${m} rendered ${bi}→${hi}`);
  }
  if (markerProblems.length) problems.push(`marker counts changed: ${markerProblems.join("; ")}`);

  const status = problems.length ? "FAIL" : "ok";
  if (problems.length) failures++;
  const mk = Object.entries(h.markers).filter(([, v]) => v).map(([k, v]) => `${k.replace("[", "")}:${v}`).join(" ") || "—";
  md.push(`| ${route} | ${bt.length}→${ht.length} | ${left.size} | ${bd.length}→${hd.length} | ${leftD.size} | ${mk} | ${status} |`);
  if (problems.length) lines.push(`FAIL ${route}\n  - ${problems.join("\n  - ")}`);
}

for (const l of lines) console.log(l);
console.log(`\n${routes.length} routes, ${failures} failing, ${warnings} warnings`);
md.push("", `**${routes.length} routes, ${failures} failing.**`);
if (lines.length) md.push("", "```", ...lines, "```");
if (reportPath) fs.writeFileSync(reportPath, md.join("\n") + "\n");
process.exit(failures ? 1 : 0);
