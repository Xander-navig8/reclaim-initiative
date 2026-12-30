// Corruption Score / Money Map / ZIP lookup — pure-function and data checks.
// Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ROOT, read } from "./helpers.mjs";
import { computeScore, isDefaultSet, initials, cellStatus } from "../src/data/accountability/score.js";
import { md5Hex, bucketFor } from "../src/data/accountability/md5.js";
import { parseZip, resolveZip, parseGeoid, candidatesFromShardValue } from "../src/data/accountability/zipLookup.js";
import { filingUrl, curatedDrawable, decodeEdge, edgeUsd, leanKey } from "../src/data/accountability/moneymap.js";
import * as CONFIG from "../src/data/accountability/config.js";
import { filterMembers, sortMembers, rankMap, defaultSortDir, isFiltered, DEFAULT_FILTERS } from "../src/data/accountability/table.js";

const DATA = path.join(ROOT, "public", "data", "accountability");
const fixture = JSON.parse(read("src/data/accountability/fixture.json"));
const haveSnapshot = fs.existsSync(path.join(DATA, "members.json"));
const rj = (p) => JSON.parse(fs.readFileSync(path.join(DATA, p), "utf8"));

test("config: Dec 4 decisions are encoded", () => {
  assert.equal(CONFIG.SCORE_NAME, "Corruption Score");
  assert.equal(CONFIG.SHOW_PROPOSED_METHOD, false);
  assert.deepEqual(CONFIG.DEFAULT_COMPONENTS, ["O", "F", "H", "Fam", "S", "C"]);
  assert.equal(CONFIG.SHOW_UNVERIFIED_LEADS_DEFAULT, false);
  assert.equal(CONFIG.DEFAULT_SCOPE, "current");
  assert.equal(CONFIG.DONOR_SIZE_BY, "dollars");
  assert.equal(CONFIG.CORRECTIONS_CONTACT, "xander@navig8capital.com");
  assert.doesNotMatch(JSON.stringify(CONFIG), /TO FILL/);
});

test("score: default set shows score_default; toggles recompute as a sum", () => {
  const row = { score_default: 26.5, components: { O: 0, F: 9.3, Fam: 0.5, S: 15, C: 1.4, V: 10, L: 9, W: 4.9 } };
  assert.equal(isDefaultSet(["C", "S", "Fam", "H", "F", "O"]), true);
  assert.equal(computeScore(row, CONFIG.DEFAULT_COMPONENTS), 26.5);
  assert.equal(computeScore(row, [...CONFIG.DEFAULT_COMPONENTS, "V"]), 36.5); // published 26.5 + V 10
  assert.equal(computeScore(row, ["O"]), 0);
  assert.equal(computeScore(row, ["S", "F"]), 24.3); // a default part is off → plain sum
  assert.equal(initials("Henry Cuellar"), "HC");
  assert.equal(initials('Henry C. "Hank" Johnson, Jr.'), "HJ");
});

test("cells: not checked is a dash, partial checks are marked, checked zeros are plain", () => {
  const row = {
    components: { O: 0, F: 0, H: null, Fam: 0, S: 0, C: 1.2 },
    not_checked: { H: "overlap pipeline scoped to current members", S: "committee-conflict half not checked" },
    partial: ["O"],
  };
  assert.deepEqual(cellStatus(row, "H"), { status: "unchecked", value: null, text: "—", mark: "", tip: "overlap pipeline scoped to current members" });
  assert.equal(cellStatus({ components: { H: null } }, "H").tip, CONFIG.NOT_CHECKED_TIP);
  // Partial official-record sweep: the 0 is shown, but marked and explained.
  assert.equal(cellStatus(row, "O").status, "partial");
  assert.equal(cellStatus(row, "O").text + cellStatus(row, "O").mark, "0.0*");
  assert.equal(cellStatus(row, "O").tip, CONFIG.PARTIAL_TIP);
  // Stock with only the late-report half checked: marked, member reason kept.
  assert.equal(cellStatus(row, "S").status, "partial");
  assert.match(cellStatus(row, "S").tip, /late-report half was checked/);
  assert.match(cellStatus(row, "S").tip, /committee-conflict half not checked/);
  // Stock scored from incomplete filings (partial[] carries "S"): marked with the stock-specific tip.
  const sp = { components: { S: 6.0 }, not_checked: {}, partial: ["S"] };
  assert.equal(cellStatus(sp, "S").status, "partial");
  assert.equal(cellStatus(sp, "S").text + cellStatus(sp, "S").mark, "6.0*");
  assert.equal(cellStatus(sp, "S").tip, CONFIG.S_PARTIAL_TIP);
  assert.equal(cellStatus({ components: { S: 6.0 }, coverage_cells: { S_conflict: { status: "partial" } } }, "S").status, "partial");
  // Fully checked zeros and values are plain.
  assert.deepEqual(cellStatus(row, "F"), { status: "checked", value: 0, text: "0.0", mark: "", tip: undefined });
  assert.deepEqual(cellStatus(row, "C"), { status: "checked", value: 1.2, text: "1.2", mark: "", tip: undefined });
  // Profiles carry the same facts in coverage_cells instead of partial[] / not_checked.S.
  const profile = {
    components: { O: 0, S: 3.1, C: null },
    not_checked: {},
    coverage_cells: { O: { status: "partial" }, S_conflict: { status: "not_run", source: "no readable annual disclosure" }, C: { status: "not_run", source: "no roster snapshot" } },
  };
  assert.equal(cellStatus(profile, "O").mark, "*");
  assert.equal(cellStatus(profile, "S").status, "partial");
  assert.equal(cellStatus(profile, "S").text, "3.1");
  assert.equal(cellStatus(profile, "C").text, "—");
  assert.equal(cellStatus(profile, "C").tip, "no roster snapshot");
});

test("table: search, filters, sort and rank (pure helpers)", () => {
  const scored = fixture.members.map((m) => ({ ...m, _score: computeScore(m, CONFIG.DEFAULT_COMPONENTS) }));
  // Search by name substring (case-insensitive), by state code, by bioguide.
  const byName = filterMembers(scored, { search: "menendez" });
  assert.deepEqual(byName.map((m) => m.bioguide).sort(), ["M000639", "M001226"]);
  assert.deepEqual(filterMembers(scored, { search: " NJ " }).map((m) => m.state), ["NJ", "NJ", "NJ"]);
  assert.deepEqual(filterMembers(scored, { search: "s001228" }).map((m) => m.name), ["Derek Schmidt"]);
  assert.equal(filterMembers(scored, { search: "zzz-nobody" }).length, 0);
  // Selects, and "I" means not R/D.
  assert.ok(filterMembers(scored, { party: "R" }).every((m) => m.party === "R"));
  assert.ok(filterMembers(scored, { party: "I" }).every((m) => !["R", "D"].includes(m.party)));
  assert.ok(filterMembers(scored, { chamber: "Senate" }).every((m) => m.chamber === "Senate"));
  assert.ok(filterMembers(scored, { committee: "HSWM" }).every((m) => m.committees_current.includes("HSWM")));
  assert.equal(filterMembers(scored, { party: "R", state: "NJ" }).length, 0);
  // Combined filters narrow, never widen; defaults are a no-op.
  assert.equal(filterMembers(scored, DEFAULT_FILTERS).length, scored.length);
  assert.ok(filterMembers(scored, { party: "D", chamber: "House" }).length <= filterMembers(scored, { party: "D" }).length);
  assert.equal(isFiltered(DEFAULT_FILTERS), false);
  assert.equal(isFiltered({ ...DEFAULT_FILTERS, search: "a" }), true);
  // Sort: score desc by default, name asc, component columns, ties stable by score then name.
  const byScore = sortMembers(scored, "score", "desc");
  assert.equal(byScore[0].name, "Duncan Hunter");
  assert.equal(byScore[0]._score, 53.0);
  const byNameAsc = sortMembers(scored, "name", "asc");
  assert.deepEqual(byNameAsc.map((m) => m.name), [...scored.map((m) => m.name)].sort((a, b) => a.localeCompare(b)));
  const byS = sortMembers(scored, "S", "desc", ["O", "F", "Fam", "S", "C"]);
  assert.ok(byS.every((m, i) => i === 0 || Number(byS[i - 1].components.S) >= Number(m.components.S)));
  assert.equal(defaultSortDir("name"), "asc");
  assert.equal(defaultSortDir("score"), "desc");
  assert.equal(defaultSortDir("O"), "desc");
  // Rank: ties share a rank, independent of filters.
  const ranks = rankMap(scored);
  assert.equal(ranks.get("H001048"), 1); // Duncan Hunter 53.0
  assert.equal(ranks.get("M000639"), 1); // Sen. Menendez 53.0 (tie)
  assert.equal(ranks.get("C001092"), 3); // Chris Collins 49.0
});

test("md5: RFC 1321 vectors and the bucket rule", () => {
  assert.equal(md5Hex(""), "d41d8cd98f00b204e9800998ecf8427e");
  assert.equal(md5Hex("abc"), "900150983cd24fb0d6963f7d28e17f72");
  assert.equal(
    md5Hex("The quick brown fox jumps over the lazy dog"),
    "9e107d9d372bb6826bd81d3542a419d6",
  );
  // From the snapshot's b_00.json: both endpoints of its first edges hash to 0 or to each other's bucket.
  assert.equal(bucketFor("CO:NOVOLEX HOLDINGS, LLC"), 0);
  assert.equal(bucketFor("C:C00039321"), 0);
  assert.equal(bucketFor("CO:PEPSICO, INC."), 11);
});

test("zip: pure functions resolve every test ZIP in brief §4A", () => {
  const zs = fixture.zip_lookup_sample;
  const seats = { districts: zs.districts, states: zs.states };
  for (const [name, { zip, expect }] of Object.entries(zs.test_zips)) {
    const r = resolveZip(zip, zs.zips, seats);
    if (expect === null) {
      assert.equal(r.status, "not_found", name);
      continue;
    }
    assert.equal(r.status, "ok", name);
    const want = candidatesFromShardValue(expect).map((c) => c.key);
    assert.deepEqual(r.districts.map((d) => d.key), want, name);
  }
  assert.equal(parseZip("78701"), "78701");
  assert.equal(parseZip("1234"), null);
  assert.equal(parseZip("12345-6789"), null);
  assert.equal(resolveZip("abc", {}, seats).status, "invalid");
  // Multi-state ZIP lists both states' senators.
  const nd = resolveZip("57648", zs.zips, seats);
  assert.equal(nd.multiState, true);
  assert.deepEqual(nd.states.map((s) => s.code), ["ND", "SD"]);
  // Delegate + no senators.
  const dc = resolveZip("20001", zs.zips, seats);
  assert.equal(dc.districts[0].kind, "delegate");
  assert.equal(dc.states[0].seat.senators.length, 0);
  // Geocoder GEOIDs.
  assert.equal(parseGeoid("4837", zs.states.TX.districts).key, "TX-37");
  assert.equal(parseGeoid("5600", zs.states.WY.districts).key, "WY-AL");
  assert.equal(parseGeoid("1198", zs.states.DC.districts).key, "DC-DEL");
});

test("moneymap: filing links, fairness rules", () => {
  const schema = fixture.moneymap.schema;
  const e = decodeEdge([1, 2, 3, 100, 0, 0, 1, 0, "img:12345"], schema.kinds);
  assert.equal(e.kind, "ie_against");
  assert.equal(filingUrl(e, null, null, schema.fec_query_templates), "https://docquery.fec.gov/cgi-bin/fecimg/?12345");
  const e2 = decodeEdge([1, 2, 0, 5000, 5000, 0, 2, 0, null], schema.kinds);
  const src = { fecId: "C00142711", id: "C:C00142711" };
  assert.equal(filingUrl(e2, src, { id: "M:X" }, schema.fec_query_templates), "https://www.fec.gov/data/disbursements/?committee_id=C00142711");
  assert.equal(edgeUsd(e2, "both"), 10000);
  assert.equal(edgeUsd(e2, "2024"), 5000);
  assert.equal(curatedDrawable({ display: "fact" }, false), true);
  assert.equal(curatedDrawable({ display: "unverified_lead" }, false), false);
  assert.equal(curatedDrawable({ display: "unverified_lead" }, true), true);
  assert.equal(curatedDrawable({ display: "association_only" }, true), false);
  assert.equal(curatedDrawable({ display: "context_not_money" }, true), false);
  assert.equal(leanKey({ column: 1, pct_to_D: 0.993, pct_to_R: 0 }), "blue");
  assert.equal(leanKey({ column: 1, pct_to_D: 0.54, pct_to_R: 0.46 }), "purple");
  assert.equal(leanKey({ column: 1, pct_to_D: null, pct_to_R: null }), "grey");
});

test("data: acceptance values in the fixture", () => {
  const byId = Object.fromEntries(fixture.members.map((m) => [m.bioguide, m]));
  assert.equal(byId.M001226.score_default, 3.0);
  assert.equal(byId.M001226.score_nov27_published, 11.0);
  assert.equal(fixture.profiles.M001226.family_label, null);
  assert.equal(byId.S001228.score_default, 3.0);
  assert.equal(byId.S001228.score_nov27_published, 9.0);
  assert.equal(fixture.profiles.S001228.official_rows.filter((r) => r.year === 2011).length, 0);
  assert.equal(byId.C001124.score_default, 40.0);
  assert.match(fixture.profiles.C001124.official_rows[0].text, /Pleaded guilty/);
  assert.match(fixture.profiles.C001124.official_rows[0].source_url, /govinfo\.gov/);
  assert.deepEqual(fixture.methodology.default_on, ["O", "F", "Fam", "S", "C"]);
  for (const c of fixture.methodology.components) {
    assert.equal(c.default, ["O", "F", "Fam", "S", "C"].includes(c.key), c.key);
  }
  const pc = fixture.party_compare;
  assert.equal(pc.all_978.revised_default.D.mean, 8.63);
  assert.equal(pc.all_978.revised_default.R.mean, 9.06);
  assert.equal(pc.current_only.revised_default.D.mean, 8.82);
  assert.equal(pc.current_only.revised_default.R.mean, 9.86);
  assert.deepEqual(pc.all_978.revised_default.top20, { R: 9, D: 11 });
  assert.deepEqual(pc.current_only.revised_default.top20, { R: 11, D: 9 });
});

test("data: snapshot acceptance values (skipped when the snapshot is absent)", { skip: !haveSnapshot }, () => {
  const members = rj("members.json");
  assert.equal(members.length, 978);
  assert.equal(members.filter((m) => m.status === "current").length, 539);
  const byId = Object.fromEntries(members.map((m) => [m.bioguide, m]));
  assert.equal(byId.C001124.score_default, 40.2);
  // Former members carry part H since the Dec 30, 2026 coverage fill (Fortenberry 20.9 + H 4.1, Schock 16.2 + H 0.7).
  assert.equal(members.find((m) => m.name === "Jeff Fortenberry").score_default, 25.0);
  const schock = members.find((m) => m.name === "Aaron Schock");
  assert.equal(schock.score_default, 16.9);
  const fort = rj(`members/${members.find((m) => m.name === "Jeff Fortenberry").bioguide}.json`);
  assert.ok(fort.official_rows.some((r) => /reversed/i.test(r.text) && r.source_url));
  const sch = rj(`members/${schock.bioguide}.json`);
  assert.ok(sch.official_rows.some((r) => /deferred prosecution/i.test(r.text) && r.source_url));
  // Default components sum to the published total within rounding (0.1).
  // The Stock column is the recency-weighted amount that counts in the total.
  for (const m of members) {
    const s = ["O", "F", "H", "Fam", "S", "C"].reduce((a, k) => a + (m.components[k] || 0), 0);
    assert.ok(Math.abs(Math.max(0, Math.round(s * 10) / 10) - m.score_default) <= 0.1, `${m.bioguide} ${s} vs ${m.score_default}`);
  }
  // A check that was not run is null (a dash), never 0.
  for (const m of members) {
    for (const k of Object.keys(m.not_checked || {})) if (k !== "S") assert.equal(m.components[k], null, `${m.bioguide} ${k}`);
  }
  // Dec 30, 2026 coverage fill: every default part is checked except the stock
  // committee half for 22 former members with no disclosure online; O is no
  // longer partial for anyone; coverage_pct follows not_checked.
  for (const m of members) {
    assert.deepEqual(Object.keys(m.not_checked).filter((k) => k !== "S"), [], `${m.bioguide} ${JSON.stringify(m.not_checked)}`);
    assert.equal(m.coverage_pct, 100, m.bioguide);
    assert.notEqual(m.components.H, null, `${m.bioguide} H`);
    assert.notEqual(m.components.C, null, `${m.bioguide} C`);
    if (m.not_checked.S) assert.equal(m.components.S_parts.committee_conflicts, null, `${m.bioguide} S_parts`);
    else assert.notEqual(m.components.S_parts.committee_conflicts, null, `${m.bioguide} S_parts`);
  }
  assert.equal(members.filter((m) => m.status === "current" && m.not_checked.S).length, 0);
  assert.equal(members.filter((m) => m.status === "former" && m.not_checked.S).length, 22);
  for (const m of members) if (m.not_checked.S) assert.match(m.not_checked.S, /^not checked/, m.bioguide);
  assert.equal(members.filter((m) => (m.partial || []).includes("O")).length, 0);
  assert.deepEqual(members.filter((m) => (m.partial || []).includes("S")).map((m) => m.bioguide).sort(), ["F000459", "V000132"]);
  assert.equal(members.filter((m) => m.status === "former" && m.components.H === 0).length, 64);
  assert.deepEqual(byId.P000197.components.C, 0.0); // Pelosi: no committee seat
  assert.deepEqual(byId.W000832.components.C, 0.0); // Wahab: no committee seat
  assert.equal(byId.M000934.components.S, 13.3); // Moran: conflict half filled from Senate eFD
  assert.equal(byId.K000389.components.S, 11.3); // Khanna: conflict half read from paper filings
  assert.equal(byId.M001180.components.O, 5.0); // McKinley: 2016 letter of reproval
  assert.equal(byId.M001180.score_default, 33.3);
  assert.equal(byId.C001104.components.O, 8.0); // Cawthorn: 2022 Ethics report
  assert.equal(byId.C001104.score_default, 18.3);
  assert.ok(members.every((m) => m.components.V <= 10));
  // S_parts agree with the Stock column wherever the conflict half was checked.
  for (const m of members) {
    const sp = m.components.S_parts;
    if (sp.committee_conflicts == null) continue;
    assert.ok(Math.abs(Math.min(20, sp.late_weighted + sp.conflict_weighted) - m.components.S) <= 0.11, `${m.bioguide} S_parts ${JSON.stringify(sp)} vs ${m.components.S}`);
  }
  const methodology = rj("methodology.json");
  assert.deepEqual(methodology.default_on, ["O", "F", "H", "Fam", "S", "C"]);
  assert.equal(methodology.components.find((c) => c.key === "V").default, false);
  // Profiles agree with the table rows.
  for (const m of members) {
    const p = rj(`members/${m.bioguide}.json`);
    assert.equal(p.score_default, m.score_default, m.bioguide);
    assert.deepEqual(p.components, m.components, m.bioguide);
    if (m.status === "former") assert.notEqual(p.coverage_cells.H.status, "not_run", m.bioguide);
    assert.equal(p.coverage_cells.S_conflict.status === "not_run", Boolean(m.not_checked.S), m.bioguide);
    assert.notEqual(p.coverage_cells.O.status, "partial", m.bioguide);
    assert.equal(p.coverage_cells.S_conflict.status === "partial", (m.partial || []).includes("S"), m.bioguide);
    if (m.status === "former" && m.components.H > 0) assert.ok(p.drivers.some((d) => d.component === "H" && d.points === m.components.H), m.bioguide);
    if (["M001180", "C001104"].includes(m.bioguide)) {
      assert.ok(p.official_rows.some((r) => /Ethics/.test(r.text) && /govinfo\.gov/.test(r.source_url)), m.bioguide);
      assert.ok(p.drivers.some((d) => d.component === "O" && d.points === m.components.O), m.bioguide);
    }
  }
  const nodes = rj("moneymap/nodes.json");
  const fi = Object.fromEntries(nodes.fields.map((f, i) => [f, i]));
  for (const r of nodes.rows) {
    if (r[fi.type] !== "member") continue;
    assert.equal(r[fi.score_default], byId[r[fi.id].slice(2)].score_default, r[fi.id]);
  }
  // No surname-only family driver counts in the default score.
  for (const m of members) {
    if (m.components.Fam <= 0) continue;
    const p = rj(`members/${m.bioguide}.json`);
    for (const d of p.drivers) {
      if (d.component === "Fam" && d.counts_in_default) assert.doesNotMatch(d.text, /relationship not verified/i, m.bioguide);
    }
  }
  const curated = rj("moneymap/curated_graded.json");
  for (const c of curated) {
    if (c.grade_letter === "C" || c.status !== "confirmed") assert.equal(c.show_by_default, false);
    assert.equal(c.show_by_default, c.display === "fact");
  }
});
