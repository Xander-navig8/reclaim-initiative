// Shared helpers for the site data tests (node --test).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

// Every source file that can carry visitor-facing text.
export function sourceFiles() {
  const out = [];
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(p);
      // src/data/issues.json is the issue-search dataset (party records + Reclaim
      // summaries, delivered verbatim with the search brief). It is not chapter
      // copy and is checked by its own suite (npm run test:search), so it is
      // excluded from the chapter-text sweeps.
      else if (ent.name === "issues.json" && path.relative(ROOT, p) === path.join("src", "data", "issues.json")) continue;
      else if (/\.(js|jsx|css|html|json|md)$/.test(ent.name)) out.push(path.relative(ROOT, p));
    }
  };
  walk(path.join(ROOT, "src"));
  for (const f of ["index.html", "README.md", "DEPLOY.md", "vercel.json", "firebase.json"]) {
    if (fs.existsSync(path.join(ROOT, f))) out.push(f);
  }
  return out;
}

// Flatten every string in a chapter object (title, headings, paragraphs).
export function chapterStrings(ch) {
  const out = [{ where: `Ch ${ch.ch} title`, text: ch.title }];
  for (const s of ch.sections) {
    out.push({ where: `Ch ${ch.ch} §${s.heading} (heading)`, text: s.heading });
    s.paragraphs.forEach((p, i) => out.push({ where: `Ch ${ch.ch} §${s.heading} ¶${i + 1}`, text: p }));
  }
  return out;
}

// Same reference grammar the site's auto-linker and the Task 0 sweep use,
// extended with "Ch." and "and/or/&/slash" lists.
export const REF_RE =
  /\b(Chapters|Chapter|CHAPTERS|CHAPTER|Ch\.|Ch)(\s+)(\d+(?:\s*(?:,|\/|–|-|and|or|&)\s*(?:Ch\s+)?\d+)*)\b(?![.,]\d|%)/g;

// Yield { number, index, whole } for every chapter number inside a reference.
export function* chapterRefs(text) {
  REF_RE.lastIndex = 0;
  let m;
  while ((m = REF_RE.exec(text)) !== null) {
    const nums = m[3];
    const numRe = /\d+/g;
    const list = /[,\/–-]|\band\b|\bor\b|&/.test(nums);
    let nm;
    while ((nm = numRe.exec(nums)) !== null) {
      yield { number: parseInt(nm[0], 10), index: m.index, whole: m[0], list };
    }
  }
}

const STOP = new Set([
  "the", "and", "of", "a", "an", "to", "in", "for", "with", "that", "not", "one",
  "you", "own", "who", "it", "is", "what", "why", "&", "—", "-", "reform", "our",
  "accountability", "policy", "federal", "national", "american", "americans",
  "this", "they", "reclaim", "initiative", "chapter", "ch", "tier", "total",
]);

export function titleTokens(title) {
  return new Set(
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .split(/[\s-]+/)
      .filter((w) => w.length > 2 && !STOP.has(w))
  );
}

// Hand aliases for chapters whose short labels on the site do not share a word
// with their long title.
export const TITLE_ALIASES = {
  5: ["population branch"],
  6: ["nvnc", "no confidence", "recall", "vote of no"],
  8: ["media", "licensing", "smith-mundt"],
  11: ["govt efficiency", "efficiency", "quarter-dollar"],
  12: ["five-pillar", "five pillar"],
  13: ["politician pay"],
  15: ["path to surplus", "surplus", "deficit"],
  16: ["sovereignty revenue", "survival deduction", "sovereign wealth", "swf", "fct"],
  17: ["wage", "wes", "benefits transition bridge", "portable benefits"],
  18: ["inflation suppression", "spending cap", "debt brake"],
  19: ["currency stability", "inflation reversal", "currency"],
  20: ["fed reform", "federal reserve", "monetary"],
  21: ["tariff"],
  22: ["corporate stabilization", "bailout", "corporate accountability", "corp stabilization"],
  23: ["invisible surcharge", "seller-blind", "seller blind"],
  24: ["housing", "credit", "mortgage"],
  25: ["anti-monopoly", "monopoly", "homeownership"],
  26: ["tax-free necessities", "necessities", "consumption tax", "fct"],
  27: ["fiscal accountability", "legislative impact", "mandatory spending offsets"],
  28: ["national debt", "debt"],
  29: ["family sovereignty", "single-income"],
  30: ["childcare"],
  31: ["fiduciary", "labor", "workforce", "employee", "employer"],
  32: ["sra", "retirement"],
  33: ["healthcare", "health care"],
  34: ["fda", "drug"],
  35: ["education", "school"],
  36: ["student loan", "higher ed", "universities", "degrees"],
  37: ["welfare"],
  38: ["disability", "disabled"],
  39: ["food", "farm", "agricultur"],
  40: ["energy", "nuclear"],
  41: ["infrastructure"],
  42: ["insurance", "disaster", "resilience"],
  43: ["weather", "geoengineering", "atmospheric"],
  44: ["immigration", "border"],
  45: ["gun"],
  46: ["military", "defense", "pentagon"],
  47: ["foreign aid"],
  48: ["criminal justice", "no-victim", "no cage", "prison"],
  49: ["reproductive", "bodily sovereignty", "abortion"],
  50: ["liability", "qualified immunity", "qi"],
  51: ["consumer protection", "right-to-repair"],
  52: ["ai", "automation", "labor reinvestment"],
  53: ["veteran"],
  54: ["decentralization", "agency", "relocation"],
  55: ["who this helps", "timelines", "threatens", "constituenc"],
  56: ["government you own", "manifesto"],
  1: ["doctrine", "reclaim doctrine"],
  2: ["core principles", "consistency"],
  3: ["what is new", "novelty", "proven"],
  4: ["anti-corruption", "transparency", "corruption"],
  7: ["democratic reform", "citizens united", "term limits"],
  9: ["deregulation", "enforcement", "regulatory", "prison"],
  10: ["digital privacy", "privacy", "data"],
  14: ["allegiance", "foreign influence", "dual loyalty"],
};
