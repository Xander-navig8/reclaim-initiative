// Issue-search data access (December 2026).
//
// issues.json is ~390 KB raw / ~85 KB gzipped, so it is never in the main
// chunk. It is loaded once with a dynamic import — on the first focus of any
// search box, or on mount of /search, /issues and /issues/:id — and the search
// engine is built once from it. Everything runs in the browser: no fetch to
// any external service, no API keys, no analytics calls.
import { useEffect, useState } from "react";
import { createSearchEngine } from "./searchEngine.js";
import { chapterPath, slugFor } from "../data/chapter-slugs.js";

let cache = null; // { data, engine }
let pending = null; // Promise<{ data, engine }>
const listeners = new Set();

function notify() {
  listeners.forEach((fn) => fn(cache));
}

export function loadIssues() {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = import("../data/issues.json")
      .then((mod) => {
        const data = mod.default || mod;
        // Defensive: a TO FILL issue must never reach results or type-ahead.
        const shipped = data.issues.filter((i) => i.status !== "TO FILL");
        const hidden = data.issues.filter((i) => i.status === "TO FILL");
        const searchable = { ...data, issues: shipped };
        cache = {
          data,
          searchable,
          hidden,
          engine: createSearchEngine(searchable),
        };
        notify();
        return cache;
      })
      .catch((err) => {
        pending = null;
        throw err;
      });
  }
  return pending;
}

export function getLoadedIssues() {
  return cache;
}

// React hook. `eager` loads on mount; otherwise call `preloadIssues()` (e.g.
// on first focus) and the hook updates when the data arrives.
export function useIssues(eager = true) {
  const [state, setState] = useState(() => ({
    store: cache,
    loading: !cache && eager,
    error: null,
  }));

  useEffect(() => {
    let alive = true;
    const onReady = (store) => alive && setState({ store, loading: false, error: null });
    listeners.add(onReady);
    if (eager && !cache) {
      setState((s) => ({ ...s, loading: true }));
      loadIssues().catch((error) => alive && setState({ store: null, loading: false, error }));
    } else if (cache) {
      setState({ store: cache, loading: false, error: null });
    }
    return () => {
      alive = false;
      listeners.delete(onReady);
    };
  }, [eager]);

  return state;
}

export function preloadIssues() {
  loadIssues().catch(() => {});
}

// ---------------------------------------------------------------------------
// Chapter links
// ---------------------------------------------------------------------------
// Chapter links are built from the v3 number-to-slug resolver in
// data/chapter-slugs.js, never from the slug/url fields baked into issues.json.
// (A build-time check in the PR confirmed the two agree for all 191 refs.)
//
// Chapters 14 and 43 are v3 study drafts that are not on the live site yet.
// Per the search brief they are shown as plain "draft" chips, not links, until
// they are published. Flip LINK_DRAFT_CHAPTERS to true to link them.
export const DRAFT_CHAPTERS = new Set([14, 43]);
export const LINK_DRAFT_CHAPTERS = false;

export function isDraftChapter(ch) {
  return DRAFT_CHAPTERS.has(parseInt(ch, 10));
}

export function chapterHref(ch) {
  const n = parseInt(ch, 10);
  if (!slugFor(n)) return null;
  if (isDraftChapter(n) && !LINK_DRAFT_CHAPTERS) return null;
  return chapterPath(n);
}

// ---------------------------------------------------------------------------
// Presentation helpers
// ---------------------------------------------------------------------------
export const POPULAR_ISSUES = [
  { id: "health-costs", label: "Health costs" },
  { id: "rent", label: "Rent" },
  { id: "groceries", label: "Groceries" },
  { id: "social-security", label: "Social Security" },
  { id: "immigration", label: "Immigration" },
  { id: "corruption", label: "Corruption" },
];

export const PLACEHOLDER_EXAMPLES = ["rent", "my insulin costs", "veterans", "corruption"];
export const PLACEHOLDER_STATIC = "Try: rent · my insulin costs · veterans · corruption";

export const SOURCE_TYPE_LABELS = {
  platform: "Platform",
  law: "Law",
  vote: "Vote",
  cbo: "CBO",
  crs: "CRS",
  "executive-action": "Executive action",
  court: "Court",
  news: "News",
  fec: "FEC",
};

export function sourceTypeLabel(type) {
  return SOURCE_TYPE_LABELS[type] || (type ? type[0].toUpperCase() + type.slice(1) : "Source");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-12-04" -> "Dec 4, 2026" (no Date() so there is no timezone drift).
export function formatDate(iso) {
  if (!iso) return "";
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${MONTHS[parseInt(m[2], 10) - 1]} ${parseInt(m[3], 10)}, ${m[1]}`;
}

export function clarityLabel(clarity) {
  if (clarity === "none") return "No clear position in the 2024 platform";
  if (clarity === "partial") return "Partial position";
  return null;
}

export const EMPTY_QUANTIFIED = "No independent estimate found";
export const NO_PROJECTION = "Reclaim has not published a projection for this issue.";

// ---------------------------------------------------------------------------
// Footnotes
// ---------------------------------------------------------------------------
// Builds one numbered source list per issue. Sources are de-duplicated by URL
// and numbered in reading order: Republican column, Democratic column, shared
// record. Returns { list, numberFor(url) }.
export function buildFootnotes(issue) {
  const list = [];
  const byUrl = new Map();
  const add = (src, owner) => {
    if (!src || !src.url) return;
    if (!byUrl.has(src.url)) {
      byUrl.set(src.url, list.length + 1);
      list.push({ n: list.length + 1, ...src, owners: new Set([owner]) });
    } else {
      list[byUrl.get(src.url) - 1].owners.add(owner);
    }
  };
  const walkParty = (party, owner) => {
    if (!party) return;
    (party.sources || []).forEach((s) => add(s, owner));
    (party.record || []).forEach((r) => (r.sources || []).forEach((s) => add(s, owner)));
    (party.quantified || []).forEach((r) => (r.sources || []).forEach((s) => add(s, owner)));
  };
  walkParty(issue.republican, "republican");
  walkParty(issue.democratic, "democratic");
  (issue.sharedRecord || []).forEach((r) => (r.sources || []).forEach((s) => add(s, "shared")));
  return {
    list,
    numberFor: (url) => byUrl.get(url) || null,
    numbersFor: (sources) => (sources || []).map((s) => byUrl.get(s.url)).filter(Boolean),
    ownedBy: (owner) => list.filter((s) => s.owners.has(owner)),
  };
}

// Group issues A–Z by category, A–Z by title inside each group.
export function groupByCategory(issues) {
  const groups = new Map();
  for (const it of issues) {
    if (!groups.has(it.category)) groups.set(it.category, []);
    groups.get(it.category).push(it);
  }
  return [...groups.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([category, items]) => ({
      category,
      items: items.slice().sort((a, b) => a.title.localeCompare(b.title)),
    }));
}
