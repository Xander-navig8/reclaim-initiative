#!/usr/bin/env node
// Checks the pure ZIP-lookup functions against the test ZIPs in brief §4A,
// using the committed snapshot (public/data/accountability) when present and
// the fixture otherwise. No dependencies.
//
// Usage: node scripts/check-zip.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseZip, resolveZip, parseGeoid } from "../src/data/accountability/zipLookup.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const DATA = path.join(root, "public", "data", "accountability");
const fixture = JSON.parse(
  fs.readFileSync(path.join(root, "src", "data", "accountability", "fixture.json"), "utf8"),
);

const haveSnapshot = fs.existsSync(path.join(DATA, "seats.json"));
const seats = haveSnapshot
  ? JSON.parse(fs.readFileSync(path.join(DATA, "seats.json"), "utf8"))
  : { districts: fixture.zip_lookup_sample.districts, states: fixture.zip_lookup_sample.states };

function shardFor(zip) {
  if (haveSnapshot) {
    const f = path.join(DATA, "zip", `z_${zip.slice(0, 2)}.json`);
    return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
  }
  return fixture.zip_lookup_sample.zips;
}

const EXPECT = {
  78701: "TX-37",
  "01731": [["MA-06", 0.51], ["MA-05", 0.37], ["MA-03", 0.121]],
  "01027": [["MA-02", 0.672], ["MA-01", 0.328]],
  82001: "WY-AL",
  99501: "AK-AL",
  "05401": "VT-AL",
  19901: "DE-AL",
  20001: "DC-DEL",
  "00901": "PR-DEL",
  96910: "GU-DEL",
  57648: [["ND-AL", 0.511], ["SD-AL", 0.489]],
  33068: [["FL-20", 0.924], ["FL-23", 0.076]],
  30012: [["GA-13", 0.966], ["GA-10", 0.028], ["GA-04", 0.006]],
  73001: "OK-03",
  "00000": null,
};

let fail = 0;
const ok = (cond, msg) => {
  if (cond) console.log(`  ok   ${msg}`);
  else {
    fail++;
    console.log(`  FAIL ${msg}`);
  }
};

console.log(`ZIP lookup check (${haveSnapshot ? "snapshot" : "fixture"} data)`);
for (const [zip, expect] of Object.entries(EXPECT)) {
  const r = resolveZip(zip, shardFor(zip), seats);
  if (expect === null) {
    ok(r.status === "not_found", `${zip} → not found (state picker)`);
    continue;
  }
  const got = r.districts.map((d) => [d.key, d.share]);
  const want = typeof expect === "string" ? [[expect, 1]] : expect;
  const same =
    r.status === "ok" &&
    got.length === want.length &&
    got.every((g, i) => g[0] === want[i][0] && Math.abs(g[1] - want[i][1]) < 1e-9);
  ok(same, `${zip} → ${JSON.stringify(got)}`);
  // Every district must exist in seats, with a holder or a vacancy note.
  for (const d of r.districts) {
    ok(!!d.seat, `${zip}: ${d.key} exists in seats.json`);
    if (d.seat) ok(d.seat.holders.length > 0 || d.seat.vacant === true, `${zip}: ${d.key} has a holder or is vacant`);
  }
  for (const s of r.states) {
    const n = s.seat?.senators?.length ?? -1;
    const isTerritory = ["DC", "PR", "GU", "VI", "AS", "MP"].includes(s.code);
    ok(isTerritory ? n === 0 : n === 2, `${zip}: ${s.code} has ${isTerritory ? "no" : "2"} senators (${n})`);
  }
}

// Specific expectations from the brief.
const tx = resolveZip("78701", shardFor("78701"), seats);
ok(tx.states[0]?.seat?.senators?.length === 2, "78701 → TX has 2 senators");
const dc = resolveZip("20001", shardFor("20001"), seats);
ok(dc.districts[0]?.kind === "delegate" && dc.states[0]?.seat?.senators?.length === 0, "20001 → delegate + DC has no senators");
const fl = resolveZip("33068", shardFor("33068"), seats);
ok(fl.districts[0]?.seat?.vacant === true && fl.districts[0]?.seat?.previous?.[0]?.name === "Sheila Cherfilus-McCormick", "33068 → FL-20 vacant, last held by Cherfilus-McCormick");
const ga = resolveZip("30012", shardFor("30012"), seats);
ok(/2026-09-01/.test(ga.districts[0]?.seat?.note || "") && ga.districts[0]?.seat?.previous?.[0]?.name === "David Scott", "30012 → GA-13 note (took office 2026-09-01), predecessor David Scott");
const okla = resolveZip("73001", shardFor("73001"), seats);
ok(/Mullin served until 2026-03-23/.test(okla.states[0]?.seat?.senate_note || "") && okla.states[0]?.seat?.senators?.some((s) => s.name === "Alan Armstrong"), "73001 → OK senate note: Mullin until 2026-03-23, Alan Armstrong holds the seat");

// parseZip / parseGeoid
ok(parseZip(" 78701 ") === "78701" && parseZip("7870") === null && parseZip("78701a") === null, "parseZip accepts exactly 5 digits");
ok(parseGeoid("4837", seats.states.TX?.districts)?.key === "TX-37", "parseGeoid 4837 → TX-37");
ok(parseGeoid("5600", seats.states.WY?.districts)?.key === "WY-AL", "parseGeoid 5600 → WY-AL");
ok(parseGeoid("1198", seats.states.DC?.districts)?.key === "DC-DEL", "parseGeoid 1198 → DC-DEL");
ok(parseGeoid("7298", seats.states.PR?.districts)?.key === "PR-DEL", "parseGeoid 7298 → PR-DEL");
ok(parseGeoid("abcd") === null && parseGeoid("9901") === null, "parseGeoid rejects bad input");

if (haveSnapshot) {
  // Whole-shard sanity: every ZIP maps to districts that exist and shares sum to ~1.
  let zipCount = 0;
  let bad = 0;
  for (const f of fs.readdirSync(path.join(DATA, "zip"))) {
    const shard = JSON.parse(fs.readFileSync(path.join(DATA, "zip", f), "utf8"));
    for (const [z, v] of Object.entries(shard)) {
      zipCount++;
      const keys = typeof v === "string" ? [v] : v.map((x) => x[0]);
      const sum = typeof v === "string" ? 1 : v.reduce((s, x) => s + x[1], 0);
      if (!keys.every((k) => seats.districts[k]) || Math.abs(sum - 1) > 0.02) bad++;
    }
  }
  ok(bad === 0, `${zipCount} ZIPs mapped; ${bad} with an unknown district or shares not summing to 1`);
  const senatorsOk = Object.entries(seats.states).every(([st, s]) =>
    ["DC", "PR", "GU", "VI", "AS", "MP"].includes(st) ? s.senators.length === 0 : s.senators.length === 2,
  );
  ok(senatorsOk, "every state has 2 senators; territories have none");
}

console.log(fail === 0 ? "\nAll ZIP checks passed." : `\n${fail} check(s) FAILED.`);
process.exit(fail === 0 ? 0 : 1);
