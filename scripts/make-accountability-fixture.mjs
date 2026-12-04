#!/usr/bin/env node
// Regenerates src/data/accountability/fixture.json from the committed snapshot in
// public/data/accountability/. The fixture is the offline fallback the loader
// uses when a data file is missing (it shows a "sample data" banner).
//
// Shape (same as brief Appendix A): meta, methodology, party_compare,
// flags_for_xander, committees, members[] (top 10 R + top 10 D over all 978 by
// revised score, plus M001226 and S001228), profiles{}, moneymap{schema,
// node_fields, nodes{idx:row}, member_edges{bioguide:rows}, overview_rows[],
// curated[]}, zip_lookup_sample{test_zips, zips, districts, states, source}.
//
// Usage: node scripts/make-accountability-fixture.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const DATA = path.join(root, "public", "data", "accountability");
const OUT = path.join(root, "src", "data", "accountability", "fixture.json");

const rj = (p) => JSON.parse(fs.readFileSync(path.join(DATA, p), "utf8"));

const meta = rj("meta.json");
const methodology = rj("methodology.json");
const party_compare = rj("party_compare.json");
const flags_for_xander = rj("flags_for_xander.json");
const committees = rj("committees.json");
const members = rj("members.json");
const seats = rj("seats.json");
const schema = rj("moneymap/schema.json");
const nodes = rj("moneymap/nodes.json");
const overview = rj("moneymap/overview.json");
const curated = rj("moneymap/curated_graded.json");
const changes = rj("changes_since_nov27.json");

const byScore = (a, b) => b.score_default - a.score_default || a.name.localeCompare(b.name);
const topR = members.filter((m) => m.party === "R").sort(byScore).slice(0, 10);
const topD = members.filter((m) => m.party === "D").sort(byScore).slice(0, 10);
const extra = ["M001226", "S001228"].map((b) => members.find((m) => m.bioguide === b)).filter(Boolean);
const pick = [...new Map([...topR, ...topD, ...extra].map((m) => [m.bioguide, m])).values()].sort(
  (a, b) => a.id - b.id,
);

const profiles = {};
const member_edges = {};
const nodeIdx = new Set();
const edgeUsd = (r) => (r[3] || 0) + (r[4] || 0) + (r[5] || 0);

for (const m of pick) {
  profiles[m.bioguide] = rj(`members/${m.bioguide}.json`);
  const f = path.join(DATA, "moneymap", "edges", `m_${m.bioguide}.json`);
  const rows = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : [];
  const top = [...rows].sort((a, b) => edgeUsd(b) - edgeUsd(a)).slice(0, 8);
  member_edges[m.bioguide] = top;
  top.forEach((r) => {
    nodeIdx.add(r[0]);
    nodeIdx.add(r[1]);
  });
  const mi = nodes.rows.findIndex((r) => r[0] === `M:${m.bioguide}`);
  if (mi >= 0) nodeIdx.add(mi);
}

// A slice of the overview: edges among the picked members and the nodes we already have.
const memberIdx = new Set(
  pick.map((m) => nodes.rows.findIndex((r) => r[0] === `M:${m.bioguide}`)).filter((i) => i >= 0),
);
const overview_rows = overview.rows.filter((r) => memberIdx.has(r[1]) && !nodeIdx.has(r[0])).slice(0, 20);
overview_rows.forEach((r) => {
  nodeIdx.add(r[0]);
  nodeIdx.add(r[1]);
});
// One pass-through edge between two committees already in the set, if any.
const pt = overview.rows.find((r) => r[2] === 5 && nodeIdx.has(r[0]) && nodeIdx.has(r[1]));
if (pt) overview_rows.push(pt);

const nodeMap = {};
[...nodeIdx].sort((a, b) => a - b).forEach((i) => (nodeMap[i] = nodes.rows[i]));

// 40 curated links: AIPAC/UDP/Fairshake networks first (facts), then a few more facts.
const prefKeys = new Set(["AIPAC_PAC", "AIPAC_INC", "UDP", "KOUM", "FAIRSHAKE", "PROTECT_PROGRESS"]);
const facts = curated.filter((c) => c.display === "fact");
const curatedPick = [
  ...facts.filter((c) => prefKeys.has(c.src)),
  ...curated.filter((c) => c.display === "context_not_money" && prefKeys.has(c.src)).slice(0, 2),
  ...facts.filter((c) => !prefKeys.has(c.src)),
].slice(0, 40);

// ZIP sample: the 15 test ZIPs and the seats they touch.
const TEST_ZIPS = {
  single_district_austin: "78701",
  split_zip_3plus_districts: "01731",
  split_zip_2_districts: "01027",
  at_large_WY: "82001",
  at_large_AK: "99501",
  at_large_VT: "05401",
  at_large_DE: "19901",
  dc: "20001",
  puerto_rico: "00901",
  guam: "96910",
  multi_state_zip: "57648",
  vacancy: "33068",
  mid_term_house_change: "30012",
  mid_term_senate_change: "73001",
  not_a_zcta_expect_not_found: "00000",
};
const zips = {};
const test_zips = {};
const districts = {};
const states = {};
for (const [name, zip] of Object.entries(TEST_ZIPS)) {
  const shard = rj(`zip/z_${zip.slice(0, 2)}.json`);
  const v = shard[zip] ?? null;
  zips[zip] = v;
  test_zips[name] = { zip, expect: v };
  const keys = v == null ? [] : typeof v === "string" ? [v] : v.map((x) => x[0]);
  for (const k of keys) {
    if (seats.districts[k]) districts[k] = seats.districts[k];
    const st = k.split("-")[0];
    if (seats.states[st]) states[st] = seats.states[st];
  }
}

const fixture = {
  meta,
  methodology,
  party_compare,
  flags_for_xander,
  committees,
  changes_since_nov27: {
    revised_on: changes.revised_on,
    summary: changes.summary,
    decisions: changes.decisions,
    added_cases: changes.added_cases,
    members: (changes.members || []).filter((c) => pick.some((m) => m.bioguide === c.bioguide)),
    _sample: true,
  },
  members: pick,
  profiles,
  moneymap: {
    schema,
    node_fields: nodes.fields,
    nodes: nodeMap,
    member_edges,
    overview_rows,
    curated: curatedPick,
  },
  zip_lookup_sample: {
    note:
      "Test zips -> district(s) (same shape as data/zip/z_NN.json values) plus the seats.json entries they need. Member cards additionally fetch members/<bioguide>.json from the full snapshot.",
    test_zips,
    zips,
    districts,
    states,
    source: meta.zip_lookup.source,
  },
};

fs.writeFileSync(OUT, JSON.stringify(fixture));
const kb = Math.round(fs.statSync(OUT).size / 1024);
console.log(
  `wrote ${path.relative(root, OUT)} (${kb} KB): ${pick.length} members, ${Object.keys(nodeMap).length} nodes, ${curatedPick.length} curated links, ${Object.keys(zips).length} zips`,
);
