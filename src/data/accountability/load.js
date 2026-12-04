// Lazy loader for the accountability snapshot served from /data/accountability/.
// - fetches on demand, caches in memory (promises, so concurrent callers share)
// - falls back to the in-repo fixture when a file is missing (404 / non-JSON),
//   and flips a "sample data" flag that the UI shows as a banner
// - never bundles the full data into JS; the fixture itself is a lazy chunk
import { useEffect, useState } from "react";

export const DATA_BASE = "/data/accountability";

const cache = new Map();
let fixturePromise = null;
let usingSample = false;
const sampleListeners = new Set();

function notifySample() {
  if (usingSample) return;
  usingSample = true;
  sampleListeners.forEach((fn) => fn(true));
}

export function isUsingSampleData() {
  return usingSample;
}

/** React hook: true once any fetch has fallen back to the fixture. */
export function useSampleData() {
  const [v, setV] = useState(usingSample);
  useEffect(() => {
    sampleListeners.add(setV);
    return () => sampleListeners.delete(setV);
  }, []);
  return v;
}

async function loadFixture() {
  if (!fixturePromise) {
    fixturePromise = import("./fixture.json").then((m) => m.default || m);
  }
  return fixturePromise;
}

class NotFoundError extends Error {
  constructor(path) {
    super(`Not found: ${path}`);
    this.name = "NotFoundError";
    this.notFound = true;
  }
}

function fromFixture(fx, path) {
  const mm = fx.moneymap || {};
  const zs = fx.zip_lookup_sample || {};
  if (path === "meta.json") return fx.meta;
  if (path === "methodology.json") return fx.methodology;
  if (path === "members.json") return fx.members;
  if (path === "party_compare.json") return fx.party_compare;
  if (path === "committees.json") return fx.committees;
  if (path === "flags_for_xander.json") return fx.flags_for_xander;
  if (path === "changes_since_nov27.json") {
    return fx.changes_since_nov27 || {
      revised_on: "2026-12-04",
      summary: { members_changed: 240, members_unchanged: 738, by_code: {} },
      decisions: [],
      added_cases: {},
      members: [],
      _sample: true,
    };
  }
  if (path === "seats.json") return { districts: zs.districts || {}, states: zs.states || {} };
  let m;
  if ((m = path.match(/^members\/([A-Z]\d{6})\.json$/))) {
    const p = fx.profiles?.[m[1]];
    if (!p) throw new NotFoundError(path);
    return p;
  }
  if ((m = path.match(/^zip\/z_(\d\d)\.json$/))) {
    const out = {};
    Object.entries(zs.zips || {}).forEach(([z, v]) => {
      if (z.slice(0, 2) === m[1]) out[z] = v;
    });
    return out;
  }
  if (path === "moneymap/schema.json") return mm.schema;
  if (path === "moneymap/nodes.json") {
    const rows = [];
    Object.entries(mm.nodes || {}).forEach(([i, row]) => (rows[Number(i)] = row));
    return { fields: mm.node_fields || mm.schema?.node_fields, rows, _sparse: true };
  }
  if (path === "moneymap/overview.json") {
    return {
      fields: mm.schema?.edge_fields,
      kinds: mm.schema?.kinds,
      grades: mm.schema?.grades,
      rows: mm.overview_rows || [],
    };
  }
  if (path === "moneymap/curated_graded.json") return mm.curated || [];
  if ((m = path.match(/^moneymap\/edges\/m_([A-Z]\d{6})\.json$/))) {
    const rows = mm.member_edges?.[m[1]];
    if (!rows) throw new NotFoundError(path);
    return rows;
  }
  if (/^moneymap\/edges\/b_\d\d\.json$/.test(path)) return [];
  throw new NotFoundError(path);
}

async function fetchJson(path) {
  let res;
  try {
    res = await fetch(`${DATA_BASE}/${path}`, { headers: { Accept: "application/json" } });
  } catch (err) {
    throw new NotFoundError(path);
  }
  if (!res.ok) throw new NotFoundError(path);
  // Dev servers and SPA hosts answer missing files with index.html (200).
  const ct = res.headers.get("content-type") || "";
  if (!/json/i.test(ct)) {
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch (err) {
      throw new NotFoundError(path);
    }
  }
  return res.json();
}

/**
 * Load `path` (relative to /data/accountability). Falls back to the fixture
 * when the file is missing. Throws NotFoundError when neither has it.
 */
export function loadJson(path) {
  if (cache.has(path)) return cache.get(path);
  const p = (async () => {
    try {
      return await fetchJson(path);
    } catch (err) {
      if (!err?.notFound) throw err;
      const fx = await loadFixture();
      const v = fromFixture(fx, path);
      notifySample();
      return v;
    }
  })();
  p.catch(() => cache.delete(path));
  cache.set(path, p);
  return p;
}

export const loadMeta = () => loadJson("meta.json");
export const loadMethodology = () => loadJson("methodology.json");
export const loadMembers = () => loadJson("members.json");
export const loadPartyCompare = () => loadJson("party_compare.json");
export const loadCommittees = () => loadJson("committees.json");
export const loadFlags = () => loadJson("flags_for_xander.json");
export const loadChanges = () => loadJson("changes_since_nov27.json");
export const loadSeats = () => loadJson("seats.json");
export const loadProfile = (bioguide) => loadJson(`members/${bioguide}.json`);
export const loadZipShard = (zip) => loadJson(`zip/z_${String(zip).slice(0, 2)}.json`);
export const loadSchema = () => loadJson("moneymap/schema.json");
export const loadNodes = () => loadJson("moneymap/nodes.json");
export const loadOverview = () => loadJson("moneymap/overview.json");
export const loadCurated = () => loadJson("moneymap/curated_graded.json");
export const loadMemberEdges = (bioguide) => loadJson(`moneymap/edges/m_${bioguide}.json`);
export const loadBucket = (file) => loadJson(`moneymap/edges/${file}`);

/** Small hook: { data, error, loading } for a loader function + deps. */
export function useLoaded(fn, deps = []) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    Promise.resolve()
      .then(fn)
      .then((data) => alive && setState({ data, error: null, loading: false }))
      .catch((error) => alive && setState({ data: null, error, loading: false }));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}
