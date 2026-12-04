// Pure filter/sort/rank helpers for the Corruption Score table (no React), so
// the search and filter behaviour can be unit-tested. Scores are never
// changed here; `_score` is attached by computeScore in the component.

export const DEFAULT_FILTERS = {
  search: "",
  party: "ALL",
  state: "ALL",
  chamber: "ALL",
  committee: "ALL",
};

export const STRING_SORT_KEYS = new Set(["name", "party", "state", "chamber"]);

export function isFiltered(filters) {
  return Object.keys(DEFAULT_FILTERS).some((k) => (filters[k] ?? DEFAULT_FILTERS[k]) !== DEFAULT_FILTERS[k]);
}

/** Apply search + select filters. Search matches name (substring), state (exact) or bioguide (exact). */
export function filterMembers(list, filters) {
  const f = { ...DEFAULT_FILTERS, ...filters };
  let out = list;
  const q = String(f.search || "").trim().toLowerCase();
  if (q) {
    out = out.filter(
      (m) =>
        String(m.name || "").toLowerCase().includes(q) ||
        String(m.state || "").toLowerCase() === q ||
        String(m.bioguide || "").toLowerCase() === q,
    );
  }
  if (f.party !== "ALL") {
    out = out.filter((m) => (f.party === "I" ? !["R", "D"].includes(m.party) : m.party === f.party));
  }
  if (f.state !== "ALL") out = out.filter((m) => m.state === f.state);
  if (f.chamber !== "ALL") out = out.filter((m) => m.chamber === f.chamber);
  if (f.committee !== "ALL") out = out.filter((m) => (m.committees_current || []).includes(f.committee));
  return out;
}

/** Sort by a column; ties fall back to displayed score desc, then name. */
export function sortMembers(list, sortKey, sortDir, compKeys = []) {
  const dir = sortDir === "asc" ? 1 : -1;
  const val = (m) => {
    if (sortKey === "score") return m._score ?? m.score_default ?? 0;
    if (sortKey === "name") return m.name || "";
    if (sortKey === "party") return m.party || "";
    if (sortKey === "state") return m.state || "";
    if (sortKey === "chamber") return m.chamber || "";
    if (sortKey === "evidence") return (m.evidence_counts?.A || 0) + (m.evidence_counts?.B || 0);
    if (compKeys.includes(sortKey)) return Number(m.components?.[sortKey] || 0);
    return m._score ?? m.score_default ?? 0;
  };
  return [...list].sort((a, b) => {
    const av = val(a);
    const bv = val(b);
    if (typeof av === "string") return av.localeCompare(bv) * dir || (b._score ?? 0) - (a._score ?? 0);
    if (av === bv) return (b._score ?? 0) - (a._score ?? 0) || String(a.name).localeCompare(String(b.name));
    return (av - bv) * dir;
  });
}

/** Rank by displayed score over the whole scoped list (ties share a rank). */
export function rankMap(scored) {
  const sorted = [...scored].sort((a, b) => (b._score ?? 0) - (a._score ?? 0));
  const map = new Map();
  let rank = 0;
  let prev = null;
  sorted.forEach((m, i) => {
    if (prev === null || m._score !== prev) rank = i + 1;
    prev = m._score;
    map.set(m.bioguide, rank);
  });
  return map;
}

/** Default sort direction when a header is first clicked. */
export function defaultSortDir(key) {
  return STRING_SORT_KEYS.has(key) ? "asc" : "desc";
}
