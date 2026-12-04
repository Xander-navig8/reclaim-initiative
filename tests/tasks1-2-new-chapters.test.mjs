// Tasks 1 and 2 — the two new chapters (Appendix A1 §6, A2 §6).
import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAPTERS } from "../src/data/chapter-content.js";
import { PLATFORM_PARTS } from "../src/data/platform.js";
import { FAVORABILITY, FAVORABILITY_SUMMARY } from "../src/data/favorability.js";
import { HELPS, THREATS } from "../src/data/implementation.js";
import { chapterStrings, chapterRefs } from "./helpers.mjs";

const byCh = Object.fromEntries(CHAPTERS.map((c) => [c.ch, c]));
const headings = (c) => c.sections.map((s) => s.heading);

test("Task 1: Chapter 43 exists with the Part V template sections and the draft's facts kept as written", () => {
  const c = byCh[43];
  assert.ok(c && !c.pending);
  assert.equal(c.title, "Weather Modification, Geoengineering & Atmospheric Accountability");
  assert.equal(c.oldCh, undefined);
  assert.deepEqual(headings(c), [
    "Intro", "Objective", "Current Problem", "Policy Design & Implementation", "Timeline",
    "Metrics & Accountability", "Economic Impact", "Strategic Analysis", "Key Supporters",
    "Expected Opposition", "How to Sell It", "Novelty Classification", "Cross-References",
  ]);
  const all = JSON.stringify(c);
  assert.match(all, /2,602 sorties and 47,409 seeding units/);
  assert.match(all, /No ban\. HAARP’s radio waves are not absorbed/);
  assert.match(all, /\[PENDING: commission a poll\]/); // decision 29
  assert.match(all, /\[estimate, no official score\]/);
  assert.match(all, /No operator may claim to stop a storm system/);
  // Part V, last chapter, directly after Ch 42
  const p5 = PLATFORM_PARTS.find((p) => p.n === "V");
  assert.equal(p5.chapters.at(-1).ch, "43");
  assert.equal(p5.chapters.at(-2).ch, "42");
  const nav = FAVORABILITY.find((f) => f.ch === 43);
  assert.equal(nav.partRoman, "V");
  assert.equal(FAVORABILITY.indexOf(nav), FAVORABILITY.findIndex((f) => f.ch === 42) + 1);
  assert.equal(FAVORABILITY[FAVORABILITY.indexOf(nav) + 1].ch, 44);
  // Reciprocal cross-links
  for (const n of [4, 8, 9, 39, 42, 46, 50, 54]) {
    const refs = chapterStrings(byCh[n]).flatMap(({ text }) => [...chapterRefs(text)].map((r) => r.number));
    assert.ok(refs.includes(43), `Ch ${n} links to Ch 43`);
  }
  assert.ok(HELPS.some((g) => g.chapters.includes(43)), "Ch 55 helps card for Ch 43");
  assert.ok(THREATS.some((g) => g.chapters.includes(43)), "Ch 55 threatens card for Ch 43");
});

test("Task 2: Chapter 14 exists with the Part II template sections, the Part II summary at its end, and the draft's lines kept as written", () => {
  const c = byCh[14];
  assert.ok(c && !c.pending);
  assert.equal(c.title, "Undivided Allegiance — Foreign Influence, Dual Loyalty & Public Office");
  assert.equal(c.oldCh, undefined);
  assert.deepEqual(headings(c), [
    "Objective", "Current Problem", "Policy Design & Implementation", "Timeline",
    "Metrics & Accountability", "Economic Impact", "Novelty Classification", "Favorability Assessment",
    "Who Supports It", "Who Opposes It", "How to Sell to Opponents", "Cross-Partisan Appeal",
    "Cross-References", "Part II Summary: Reclaiming Power at a Glance",
  ]);
  const all = JSON.stringify(c);
  assert.match(all, /Every one of these cases was about money and secret agency, not a passport\./);
  assert.match(all, /No test based on birthplace, ancestry, religion, or how you became a citizen\./);
  assert.match(all, /Five of the seven recent cases against officials and party figures we reviewed/);
  assert.match(all, /Only the Constitution can change who may sit in Congress/);
  assert.match(all, /December 2025 YouGov poll found 31%/);
  assert.match(all, /\$20–30 million a year \[estimate/);
  assert.doesNotMatch(all, /is banned from Congress/);
  // Part II, last chapter, directly after Ch 13 and before Ch 15
  const p2 = PLATFORM_PARTS.find((p) => p.n === "II");
  assert.equal(p2.chapters.at(-1).ch, "14");
  assert.equal(p2.chapters.at(-2).ch, "13");
  const nav = FAVORABILITY.find((f) => f.ch === 14);
  assert.equal(nav.partRoman, "II");
  assert.equal(FAVORABILITY.indexOf(nav), FAVORABILITY.findIndex((f) => f.ch === 13) + 1);
  assert.equal(FAVORABILITY[FAVORABILITY.indexOf(nav) + 1].ch, 15);
  for (const n of [1, 4, 7, 9, 13, 44, 46, 47]) {
    const refs = chapterStrings(byCh[n]).flatMap(({ text }) => [...chapterRefs(text)].map((r) => r.number));
    assert.ok(refs.includes(14), `Ch ${n} links to Ch 14`);
  }
  assert.ok(HELPS.some((g) => g.chapters.includes(14)), "Ch 55 helps card for Ch 14");
  assert.ok(THREATS.some((g) => g.chapters.includes(14)), "Ch 55 threatens card for Ch 14");
});

test("pending-poll values of Ch 14 and Ch 43 are excluded from averages (averages unchanged, computed over 54)", () => {
  const scored = FAVORABILITY.filter((f) => f.total != null);
  assert.equal(scored.length, 54);
  assert.ok(!scored.some((f) => f.ch === 14 || f.ch === 43));
  assert.equal(FAVORABILITY_SUMMARY.avgFavorability, 65.7);
});
