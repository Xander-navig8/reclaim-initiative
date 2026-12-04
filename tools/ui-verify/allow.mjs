// Allowed text additions per route (brief §5 + data-derived strings that the
// redesign surfaces from existing data files). Everything here is either a
// closed-list UI string or computed from src/data — never typed numbers.
import path from "node:path";
import { pathToFileURL } from "node:url";
import { REPO } from "./lib.mjs";

const load = (rel) => import(pathToFileURL(path.join(REPO, rel)).href);

export async function buildAllowances({ copyOption = false } = {}) {
  const [slugs, platform, fav, content, recl] = await Promise.all([
    load("src/data/chapter-slugs.js"),
    load("src/data/platform.js"),
    load("src/data/favorability.js"),
    load("src/data/chapter-content.js"),
    load("src/data/reclamations.js"),
  ]);

  const PARTS = platform.PLATFORM_PARTS;
  const total = content.CHAPTERS.length;
  const partStrings = PARTS.map((p) => `Part ${p.n} · ${p.label}`);

  // §5 closed list (global) + the desktop top-bar links, which repeat four
  // existing menu labels on every page.
  const GLOBAL = [
    "Complete Platform",
    "The Five-Pillar Law Test",
    "Visual Analysis",
    "For Candidates",
    "Skip to content",
    "In this chapter",
    "At a glance",
    "Search chapters",
    "All parts",
    "Filter",
    "Clear filters",
    "No chapters match.",
    "Reading mode",
    "Dark",
    "Paper",
    "Previous",
    "Next",
    ...partStrings,
  ];

  const perRoute = {};

  // Home: at-a-glance counts + part band.
  perRoute["/"] = [
    String(total),
    String(PARTS.length),
    String(recl.RECLAMATIONS.length),
    "Chapters",
    "Parts",
    "Reclamations",
    "Self-scored",
    ...PARTS.map((p) => `${p.chapters.length} chapters`),
    ...PARTS.map((p) => p.range),
  ];
  perRoute["/reclamations"] = [];

  // Platform: tier filter chips, reclamation chips, part counts/ranges.
  const tiers = new Set();
  for (const p of PARTS) for (const c of p.chapters) {
    const m = /Tier (\d|TBD)/.exec(c.tag || "");
    if (m) tiers.add(`Tier ${m[1]}`);
  }
  perRoute["/platform"] = [
    ...tiers,
    ...recl.RECLAMATIONS.map((r) => r.title),
    ...recl.RECLAMATIONS.map((r) => r.n),
    ...PARTS.map((p) => `${p.chapters.length} chapters`),
    ...PARTS.map((p) => p.range),
    ...PARTS.map((p) => p.n),
    ...PARTS.map((p) => p.label),
    "Part",
    "Tier",
    "Reclamation",
  ];

  // Chapter pages: TOC duplicates of the chapter's own headings, glance strip.
  for (const ch of content.CHAPTERS) {
    const route = slugs.chapterPath(ch.ch);
    const f = fav.getChapterFav(ch.ch);
    const part = PARTS.find((p) => p.chapters.some((c) => parseInt(c.ch, 10) === ch.ch));
    const list = [
      ...ch.sections.map((s) => s.heading),
      `Chapter ${ch.ch} of ${total}`,
      String(ch.ch),
      "Self-scored",
      "Favorability",
      "Novelty classification",
      "GOP",
      "DEM",
      "IND",
      ...(part ? [part.range] : []),
    ];
    if (f && f.total != null) {
      list.push(`${f.total}%`, `${f.gop}%`, `${f.dem}%`, `${f.ind}%`, `Tier ${f.tier}`);
    }
    const nov = ch.sections.find((s) => s.heading === "Novelty Classification");
    if (nov) {
      const m = /Classification:\s*([A-Za-z\- ]+?)\./.exec(nov.paragraphs.join(" "));
      if (m) list.push(m[1]);
    }
    perRoute[route] = list;
  }

  // Phase 6 — Option R. Replacements apply to the BASE text; additions to HEAD.
  let replacements = [];
  let copyAdditions = [];
  if (copyOption) {
    const copy = await load("src/copy/home.js");
    replacements = copy.COPY_OPTION_REPLACEMENTS;
    copyAdditions = copy.COPY_OPTION_ADDITIONS;
  }

  return { GLOBAL, perRoute, replacements, copyAdditions, total };
}
