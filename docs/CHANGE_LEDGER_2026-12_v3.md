# Change ledger — December 2026 v3 build (review branch only)

Branch: `cursor/reclaim-v3-build-ba61`. Nothing on this branch is deployed; Xander reviews first.
Spec: BUILD PROMPT v3 (Dec 1 2026). The repository had no existing evidence/change ledger, so this
file was created to hold one (rule 7). Every `[TO FILL]`, `[DRAFT FOR XANDER'S REVIEW]` and
`[design choice]` created by the build is listed at the end of each task section.

Repository note: the spec assumes the chapter data lives in a built `app.js`. In this repo the
site is a React/Vite app; the chapter bodies live in `src/data/chapter-content.js`, the Part
cards in `src/data/platform.js`, the favorability/nav/ranking data in `src/data/favorability.js`,
the Ch 55/56 constituency data in `src/data/implementation.js`, the Twelve Reclamations in
`src/data/reclamations.js`, charts in `src/data/analysis.js`, hub cards in `src/data/economy.js`
and `src/pages/*.jsx`. The spec's quoted strings were checked against these files.

---

## Task 0 — placement and renumbering (committed alone, first)

**Placement** `[design choice — Xander can move]`: new Ch 14 *Undivided Allegiance* = last chapter of
Part II; new Ch 43 *Weather Modification* = last chapter of Part V. Nov-2026 live Ch 14–41 → +1,
Ch 42–54 → +2. 41 chapters renumbered, 13 unchanged, 2 new, total 56.

### Files changed
- `src/data/chapter-content.js` — `ch` set to the new number on 41 chapter objects (`oldCh`, the
  V4.0 source number, untouched); stubs inserted at array positions 14 and 43 (replaced by Tasks 2
  and 1); 213 in-text chapter references rewritten; Part II summary block moved from the end of
  Ch 13 to the end of Ch 14, "ten chapters" → "eleven", row `14 Undivided Allegiance | Rare |
  Pending poll | - | …` added, "Part II overall: 67.2%" NOT recomputed; Part III summary table rows
  13–26 → 15–28 (28 cells; percentages untouched); Part V footer "Chapters 37–40" → "Chapters
  39–43"; counts "54 chapters" → 56 (Ch 1 ×4, Ch 2 ×4, Ch 3 ×2, Ch 15 ×1, Ch 55 ×2, Ch 56 ×1);
  Ch 55 matrix header → "56 Chapters (54 scored, 2 pending poll)", "Average Across All 54 Scored
  Chapters (2 pending poll)"; Ch 55 Part II / Part V matrix paragraphs gained "Pending poll" rows
  for Ch 14 and Ch 43; "Chapters 1–52" → "Chapters 1–54"; the two stale counts set to
  `[TO FILL — Xander: correct count]` (Ch 1 "53 detailed policy chapters", Ch 3 "remaining 50
  chapters"). Header comment updated: the file is now hand-maintained.
- `src/data/favorability.js` — 62 `ch` fields remapped (`oldN` untouched); nav entries added for
  Ch 14 and Ch 43 with `total/gop/dem/ind = null`, `tier: "TBD"`, `pendingPoll: true`; 30
  STRATEGIC_SEQUENCING references rewritten; Part III table copy (Ch 28 crossPartisan) rows →
  15–28; `FAVORABILITY_SUMMARY` gained `totalChapters: 56, scoredChapters: 54,
  pendingPollChapters: 2` (averages and tier counts NOT recomputed).
- `src/data/platform.js` — 41 Part-card `ch` fields remapped; Part II range "Chapters 4–14", Part V
  "Chapters 39–43"; cards added for Ch 14 and Ch 43 (`tag: "Pending poll • Tier TBD"`).
- `src/data/reclamations.js` — all 12 `chapters` strings remapped; Reclamation 01 → "Ch 4–9, 11–14,
  27" and Reclamation 06 → "Ch 32, 40–43" `[design choice — Xander can move]`.
- `src/data/implementation.js` — 19 `chapters: [...]` lists and 84 in-text references remapped;
  header comments rewritten to describe the current numbering; "17 of 54" label now reads
  "(54 scored chapters; 2 pending poll)".
- `src/data/analysis.js` (8 chart `chapter:` fields, 35 text refs), `src/data/economy.js` (6 hub
  cards, 5 text refs), `src/data/impact.js` (10 text refs), `src/pages/{Healthcare,Housing,Wages,
  Employment,GovernmentTrust,Taxation,Fiscal,Inflation,Economy}.jsx` (hub-card `ch` fields),
  `src/components/FivePillarTest.jsx` (30 `{n,label}` entries), `src/components/Impact.jsx`,
  `src/pages/Analysis.jsx`, `src/pages/Implementation.jsx` (eyebrows "Chapter 55 · …", "Chapter 56
  · A Government You Own"), `src/pages/Favorability.jsx`, `src/styles/theme.js` (comment).
- Count strings 54 → 56: `Nav.jsx`, `Footer.jsx` (×2), `Hero.jsx`, `Platform.jsx`, `Analysis.jsx`,
  `Implementation.jsx` (×3), `Candidates.jsx` (×4, incl. the placeholder "adopted: 56 / 56
  CHAPTERS"), `Favorability.jsx` (×6; the average/matrix lines read "54 scored chapters (2 pending
  poll)"), `impact.js`, `Chapter.jsx` (×2). Hero average line: "Average favorability across the 54
  scored chapters (2 pending poll)".
- **URL scheme R1** (default; 1b unticked → `[TO FILL — Xander to confirm]`): new
  `src/data/chapter-slugs.js` (slug table from step 0b, `legacyToNew()`, `chapterPath()`,
  `resolveChapterParam()`); `src/pages/Chapter.jsx` resolves `/chapter/<slug>`, redirects legacy
  `/chapter/N` (N = 1..54) with `<Navigate replace>` to the slug of the chapter that HAD that
  number, sends `/chapter/55` and `/chapter/56` to `/platform`; every chapter link site
  (`LinkifyChapters`, `Platform`, `Reclamations`, `FivePillarTest`, `DoctrineCallout`,
  `ImpactTopicPage`, `Novelty`, `Favorability`, `Implementation`, `Candidates`, `Economy`,
  `Fiscal`, prev/next) now builds links with `chapterPath()`. `vercel.json` gained 56 `redirects`
  (307, `permanent: false` so the choice stays reversible during review; Vercel is the live host
  per the commit history — `firebase.json` untouched, its deploy workflow is parked).
- Pending-poll rendering: `Favorability.jsx` `ScoreCell` shows "Pending poll" for null, matrix
  sorts null totals last, tier shows "Tier TBD"; `Chapter.jsx` shows a "Pending poll" badge.
- Tests: `tests/task0-renumbering.test.mjs` + `tests/helpers.mjs`, `npm test` added to
  `package.json`. The repo had no existing cross-reference or count tests; these are new.
- `README.md` — content-sourcing note updated (54 → 56).

### Report items from Task 0
- Re-sweep hits not in Appendix D1: D1 was drawn from the minified bundle, so exact line matching
  is not possible; by file the sweep rewrote 213 refs in chapter bodies and 203 outside them
  (favorability.js 30, implementation.js 84, analysis.js 35, impact.js 10, reclamations.js 12,
  economy.js 5, platform.js 7 range labels, Impact.jsx 7, Analysis.jsx 6, Implementation.jsx 4,
  Favorability.jsx 1, FivePillarTest.jsx 1 comment, theme.js 1 comment), plus 41 + 62 + 41 + 54 +
  19 + 8 + 30 structured fields. Notable hits not in D1: the two hand-authored Part IX Novelty
  self-references were already off by one ("Chapter 54 is not a policy proposal" in old Ch 53;
  "Chapter 55 is the platform's closing manifesto" in old Ch 54) — set to "Chapter 55" and
  "Chapter 56" (the chapters they describe), a deviation from D1 #376's mechanical 54 → 56;
  `implementation.js` header comments described the V4.0 → V4.1 shift and were rewritten rather
  than remapped; `Favorability.jsx` footnote "canonical 54-chapter matrix" kept as "54-chapter
  source matrix" with a sentence on the two pending-poll chapters.
- D2 #34 ("#54 Ch 6" in the Bottom-10 ranking) was kept as "#54": it is a rank among the 54
  scored chapters, not a chapter count.
- D2 #32 ("Complete Platform Favorability Matrix 54 Chapters", "• V4 Numbering"): header changed to
  "56 Chapters (54 scored, 2 pending poll)"; the "• V4 Numbering" line was left as is.
- Title-mismatch references found by test 0i.2 and NOT changed (pre-existing, rule 4): Ch 31 ¶
  "unified retirement architecture (Ch 33)" (SRA is Ch 32); Ch 32 ¶ "Workforce Excellence Score …
  Ch 32" (WES lives in Ch 31 / Ch 17); Ch 37 ¶ "Benefits Transition Bridge from Ch 31" (the Bridge
  is Ch 17). All three were already off by one before the renumbering. Also pre-existing:
  `economy.js` hub card `{ ch: 21, title: "Invisible Surcharge — Corporate Debt Discipline" }`
  (Ch 21 is Tariff-Backed Reinvestment; the Invisible Surcharge is Ch 23).
- `FAVORABILITY_SUMMARY.avgFavorability` is hard-coded 65.7 while the mean of the 54 scored
  entries is 65.96 (pre-existing; not recomputed per rule 5).
- Redirect method actually used: client-side `<Navigate replace>` in `Chapter.jsx` plus Vercel
  `redirects` (307). `[TO FILL — hosting config: confirm Vercel is the production host and whether
  the redirects should become permanent (308) once R1 is confirmed]`.
- `[TO FILL]` created: Ch 1 "detailed policy chapters" count; Ch 3 "remaining … chapters" count;
  URL scheme R1 confirmation; hosting redirect permanence.
- `scripts/extract-chapters.mjs`, `scripts/add-novelty-classifications.mjs`,
  `scripts/extract-favorability.mjs` still key their patches by the OLD numbers and must not be
  re-run (noted in file headers; the scripts themselves were not edited except for the rule-15
  country removal in Task 6).

---

## Task 1 — new Chapter 43, Weather Modification, Geoengineering & Atmospheric Accountability

- `src/data/chapter-content.js`: Ch 43 stub replaced with Appendix B1 text verbatim (markdown bold
  removed from the Intro stat line; sections split per Appendix A1 §1: Intro, Objective, Current
  Problem, Policy Design & Implementation, Timeline, Metrics & Accountability, Economic Impact,
  Strategic Analysis, Key Supporters, Expected Opposition, How to Sell It, Novelty Classification,
  Cross-References). `isNew: true`, no `oldCh`. All `[TO FILL]` and `[estimate]` tags kept.
- Reciprocal one-line cross-links to Ch 43 added: Ch 4, 8, 9, 39, 42, 54 (new "Cross-References"
  section — those chapters had none), Ch 46 and Ch 50 (appended to their existing cross-reference
  bullets). Target titles checked against the live chapter list before linking.
- `src/data/favorability.js`: Ch 43 nav entry completed with crossPartisan (from the draft's
  Strategic Analysis; party percentages `[TO FILL]`) and opposition (Key Supporters / Expected
  Opposition / How to Sell It). Scores stay null / "TBD" / "Pending poll".
- `src/data/implementation.js` + Ch 55 body: constituency card "Farmers, Water Districts & Anyone
  Under a Seeded Sky" (helps) and "Unreported Atmospheric Operators & Solar-Geoengineering
  Developers" (threatens), text stitched only from the draft's supporter/opposition lines;
  `Implementation.jsx` titles "Twelve constituencies" / "Thirteen institutions".
- Tests: `tests/tasks1-2-new-chapters.test.mjs`.
- Not done: the spot-checks in Appendix A1 §6 (GAO-26-108013, state statutes, House bills,
  Rasmussen, WMO, WWMPP, Senate 1974 hearing, HAARP FAQ) need the primary sources, which are not
  in the repo or the prompt — listed for Xander's reviewer.
- `[TO FILL]`: Metrics "Public trust … [TO FILL — commission a poll]"; Strategic Analysis party
  scores; nav crossPartisan percentages. `[design choice — Xander can move]`: placement (Part V,
  last). The nine Ch 43 design choices (1d) stay as drafted.

## Task 2 — new Chapter 14, Undivided Allegiance — Foreign Influence, Dual Loyalty & Public Office

- `src/data/chapter-content.js`: Ch 14 stub replaced with Appendix B2 text verbatim in the Part II
  section order (Objective … Cross-References); the Part II summary block moved in Task 0 stays as
  the last section. One marker paragraph added at the end of Policy Design that lists the nine
  `[design choice]` settings (1c) so the tags stay visible; it adds no policy. `isNew: true`.
- Reciprocal one-line cross-links to Ch 14 added: Ch 1, 7, 13 (new "Cross-References" section),
  Ch 4 and 9 (appended to the section created in Task 1), Ch 44, 46, 47 (existing bullets).
- `src/data/favorability.js`: nav entry completed with crossPartisan (percentages `[TO FILL]`)
  and opposition from the draft. Scores null / "TBD".
- `src/data/implementation.js` + Ch 55 body: cards "Voters, Veterans & Communities Targeted by
  Foreign Influence" (helps) and "Foreign Governments & the Former Officials They Pay" (threatens).
- Not done: primary-source spot-checks in Appendix A2 §6 (DOJ OIG 2016, FARA reports, Feb 5 2025
  AG memo, GAO-25-107145, statutes, Cuellar indictment, IRS-CI release, APH FlagPost, YouGov).
- `[TO FILL]`: Metrics "Public confidence … [TO FILL — commission a poll]"; Favorability
  Assessment table (all cells); Cross-Partisan Appeal percentages. `[design choice]`: the nine
  settings; placement.

---

## Draft-marker switch (used by Tasks 5–14)

The site had no draft-marker switch. `src/data/build-config.js` adds `BUILD_CONFIG.showDraftMarkers`
(true on this review branch) and the prefix `[DRAFT FOR XANDER'S REVIEW] `. Chapter paragraphs that
start with the prefix render a red "Draft for Xander's review" badge in `Chapter.jsx` while the
switch is on; the prefix stays in the data until each paragraph is approved. Card copy outside the
chapter bodies (Part cards, hub cards, Ch 55 cards) cannot carry the badge, so DRAFT wording there is
listed in this ledger instead.

## Task 5 — Ch 24: drop the 50% interest-to-principal cap; Danish-style match-funded fix

All eight snapshot strings matched the live file exactly.
- Policy Design: the single run-in paragraph was split into one paragraph per item; the
  "Interest-to-Principal Balance Rule …" item removed and replaced by the 5b DRAFT paragraph
  ("Match-Funded Mortgages and Honest Disclosure. The platform does not cap interest rates. …",
  `[DRAFT FOR XANDER'S REVIEW]`, with its `[TO FILL — Xander: which loans … standard product or a
  pilot]`).
- Objective: "and capping predatory interest accumulation" → "and replacing predatory loan terms
  with disclosure, exit rights, and bans on penalty traps" (DRAFT wording; the Objective is a
  plain paragraph so the badge is not shown there — listed here).
- Timeline Phase 1, Metrics, Novelty (with `[TO FILL — Xander: confirm the Novelty classification
  wording …]`) edited as 5a.3–5a.5. Favorability table on Ch 24 unchanged; no row is labeled for
  the cap.
- Cards: `platform.js` Ch 24 body and `Housing.jsx` hub card → "Danish-style mortgages you can buy
  back; no prepayment penalties; total-interest disclosure." (DRAFT). Ch 55 body and
  `implementation.js` Homeowners & Borrowers → "Mortgages you can buy back when rates rise, no
  prepayment penalties, and total-interest disclosure." (DRAFT).
- 5d: Ch 19 and Ch 23 searched for "interest-to-principal", "I:P", "50%": no hits.
- 5e verify (test `tasks5-7-housing`): zero hits for the banned phrases across src, scripts,
  index.html.
- Open: `[TO FILL — Xander to reconcile: standard product vs pilot]` (5c / 1h). Unticked 1h →
  both texts kept: the S28 standard-approach DRAFT paragraph and the S218 pilot line.

## Task 7 — Ch 24: portable and assumable mortgages package

All snapshot strings matched. Paste-ready draft Part 3 text used for 3.1 (with Task 5's wording,
not "capping predatory interest accumulation"), 3.2, 3.3, 3.4, 3.5, 3.7. Built as DRAFT from the
S-fix bullets only: S214 (value disclosure / appraisal guidance), S215 (fraud controls), S216
(added after the Federal Backstop paragraph), S218 (Danish payoff pilot, with the 5c `[TO FILL —
reconcile]`). Not built: 3.6 Costing (`[TO FILL — Xander: place it in an "Economic Impact"
paragraph or leave it in the study files]`), Part 4 holes, 3.8 philosophy notes, any package cost.
- Metrics: the lead "Labor mobility metrics pre/post portable mortgages" dropped for the draft's
  six metrics (incl. "moves within and across labor markets by rate gap").
- Favorability table: "Assumable Mortgages Pending poll … Tier TBD" row added; nothing recomputed.
- Cards: `platform.js` and `Housing.jsx` lost "~$30–50B/yr in unlocked GDP" and gained the
  assumable clause `[TO FILL — Xander: wording]`. Ch 55/56 keep "Portable mortgages that follow
  you when you move" (the "and can be taken over by the next buyer" addition is `[TO FILL]`, not
  added).
- Appendix D4: Part III summary table row 24 "Portable mortgages $30–50B GDP unlock" → "Portable +
  assumable mortgages [TO FILL — wording per Task 7] Foreclosure prevention; no GDP figure
  claimed" in both copies (Ch 28 body, favorability.js Ch 28 copy).
- 7c: Ch 23, Ch 25, Ch 56 contain no "portable"/"assumable" mention; Ch 55 has the two lines above.
- Remaining "$30–50B" on the site: one in Ch 44's Economic Impact table ("Fiscal Savings … $30–50B/yr"),
  unrelated to mortgages; untouched.
