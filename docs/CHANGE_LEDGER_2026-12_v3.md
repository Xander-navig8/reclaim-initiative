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

---

## Task 6 — Ch 32: financing the transition to SRAs (Legacy-and-Floor Charge)

All snapshot strings matched. Rule 15 (no reference to any foreign country's pension system)
applied: the one existing country mention in Ch 32's Novelty Classification was removed (the
parenthesis now reads "(Singapore CPF, Australia Superannuation)"); the same paragraph in the
legacy generator `scripts/add-novelty-classifications.mjs` was edited so the source search is
clean. Test `rule 15` in `tasks6-8-9-fiscal.test.mjs` sweeps src, scripts, docs, index.html.
- 6a.1 Survival SRA sentence → FCT inside the cap + SWF payout, with the `[TO FILL — Xander:
  confirm the funding source …]` (S2 vs S160/S165; S2's floor not separately approved). "and
  tariff revenue" removed (Task 8 interaction).
- 6a.2 The "chapter-nav card" string `federal Survival SRA (FCT/tariff funded)` lives in
  `src/components/Impact.jsx` (methodology note) in this repo → "(FCT/SWF funded)".
- 6a.3 Transition & Timeline: DRAFT bullet after "Years 5–24 …" naming the recognition bond /
  Legacy Annuity `[TO FILL]` and the charge.
- 6a.4 Metrics: the section is a single paragraph; the two DRAFT bullets were appended after it.
- 6a.5 New section "Funding the Transition" placed directly before "Transition & Timeline"
  (builder's choice), two DRAFT paragraphs: the 6b text verbatim plus the permitted `[estimate]`
  figures ($573B Year-5 gap; 4.9% of GDP peak in 2049; $31.5T over 20 years; 40% of GDP bond
  peak ≈2071, retired by 2100 only if returns hold; "if returns are lower, the bonds are repaid
  later") and the 1i brief as `[TO FILL — Xander, decision 1i …]`. 1i unticked → page says "about
  3% of GDP", two-part version listed as the open choice, bond vs annuity `[TO FILL]`.
- 6a.6 No "temporary tax" wording anywhere; the permanence of the floor part is stated.
- 6c Ch 15 "• Social Security transition dual-system cost: $60–125B/yr for 24 years" → DRAFT
  Legacy-and-Floor Charge line; nothing added to any bucket total. Flag: the old $60–125B/yr and
  the S102 Year-5 figure of $573B differ by roughly a factor of five. Ch 55 Workers line (body and
  `implementation.js` card) gained "(transition funding in Ch 32)".
- Guardrails in 6d not published; no "Lessons from" box built.

## Task 8 — tariff revenue gets one job (deficit reduction, Ch 15 only)

Decision 1f unticked → deficit reduction built, flagged `[TO FILL — Xander: decision 1f]` on the
Ch 15 mechanism bullet. All snapshot strings matched.
- Ch 15: tariff line → "$38–120B/yr [estimate; declining …; counted for deficit reduction only]"
  (DRAFT). **Bucket 1 recomputed from its rows** (tariff 38–120, IRS 200–280, VMT 33, HTF 25–30,
  congestion 3–5, land value 5–15, off-balance-sheet infrastructure 20–40): low 38+200+33+25+3+5+20
  = 324, high 120+280+33+30+5+15+40 = 523 → "$324–523B/yr at maturity" (was 426–583; old sums
  verified: 140+200+33+25+3+5+20 = 426, 180+280+33+30+5+15+40 = 583). **Combined Deficit-Closing
  Capacity recomputed**: 324+480+250 = 1,054 → $1.05T; 523+930+700 = 2,153 → $2.15T (was
  $1.16T–$2.21T, which matched the old sums 1,156 / 2,213). **Conservative closure** = 1.05/1.9 ≈
  55% → "about 55%" in the Ch 15 Combined sentence and Objective (was "60–70%"; the old 1.156/1.9
  = 61%). Every place quoting these: Ch 15 Objective, Ch 15 Combined sentence; the "60–70% closure"
  also appears in `implementation.js` DELIVERS (Ch 56 page) — see Task 13 pass below for the final
  Ch 15/Ch 55/Ch 56 pass. Each recomputed figure carries "[recomputed … ; was …]" on the page.
- 8b mechanism (S160 register, S161 glide-down and 5-year sunsets, S166 statute + litigation
  reserve) added as one DRAFT bullet under Ch 15 Known Costs & Internal Tensions.
- 8c.2 Ch 16, 8c.3 Ch 18 (plus its Workforce Safeguards, Timeline and Novelty lines that named
  "reinvestment"/"recycling"), 8c.4 Ch 21 (Objective; the "Automatic Reinvestment" Policy Design
  item → "Capped Appropriation, Not a Revenue Pipe" with S163's ≤$25B/yr `[estimate; TO FILL]`,
  clawback and cost-per-job; Timeline, Metrics, Novelty `[TO FILL — confirm wording]`, How to
  Sell, Cross-Partisan) edited; DRAFT-marked where paragraph-level.
- 8c.7 site-wide "tariff" hit list and action: Ch 3 ("tariff reinvestment" → "tariff revenue
  (deficit reduction only)"), Ch 30 and Ch 31 ("tariff reinvestment [eligibility]" → the capped
  appropriation), Ch 55 Farmers line + `implementation.js` card, Ch 56 Executive Spine line +
  `implementation.js` SPINE + `reclamations.js` ("tariff-funded domestic investment" → "a capped
  appropriation for domestic production"), `platform.js` Ch 18 and Ch 21 cards, `Inflation.jsx`
  and `Fiscal.jsx` Ch 18 cards, `Analysis.jsx` Year-5 caption, `analysis.js` AI/employment note.
  Left as is (revenue mentions that name no use): Ch 16 Objective "strategic tariff revenue",
  `platform.js` Ch 16 card, `Fiscal.jsx` Ch 16 card, Ch 15 Phase 2 "tariff revenue … reaching
  scale", Ch 21 Current Problem (CBO $330B gross customs), Ch 21 Consumer Impact Mitigation. The
  chapter title "Tariff-Backed Domestic Reinvestment" and the short label "Tariff Reinvestment"
  in tables were not changed (titles are outside the task).
- 8a replacement funding: stated on Ch 21 (capped appropriation) and Ch 32 (FCT + SWF payout,
  `[TO FILL — which single use the SWF payout gets]`); the SWF seed line (royalties, spectrum,
  asset sales, audited surplus ≈$23B/yr; never tariffs or borrowing) was NOT added to Ch 16/Ch 32
  because no existing Ch 16 sentence names tariffs as the SWF seed — the Ch 32 "Government seeds
  $50–100B/year" sentence is unchanged and listed here for Xander.

## Task 9 — Ch 19 correction (S204)

All snapshot strings matched. Edits (DRAFT where stated): Objective (tariff clause and
"durable inflation reversal" claim removed; price-level path sentence); Current Problem figures
($6.73T, about 20% of GDP; about $11B a day, `[TO FILL — re-pull the figures on the build
date]`); Channel 4 → "Supply-Chain Resilience" with the Ch 26 household-ledger sentence; new
Policy Design items "Price-Level Path Mandate" and "Escape Clause"; Timeline Phase 1 ("Tariff
reinvestment launched" → "Price-level path mandate enacted", Task 8) and Phase 3; Metrics;
Novelty; How to Sell ($0.76; "without a recession" removed, escape clause named). No "five
channels" count needed changing (still five). Favorability table unchanged; a `[TO FILL — Xander:
which favorability figure is right …]` note added under it reporting 65% (table) vs 50% (matrix,
ranking, Ch 55, nav). Cards: `platform.js`, `Inflation.jsx`, `Fiscal.jsx` Ch 19 "tariff-driven
dollar demand" → "supply-chain resilience … 1%-a-year price-level path".
- Reported, not changed: the "$0.80" sentence ending Ch 18 `[TO FILL — Xander]`; "$8 billion per
  day" appears twice in Ch 28 (National Debt), outside S204's scope; the 2% price-level path of
  S279 / Idea 201 (Ch 20, not approved) differs from S204's 1% `[TO FILL — Xander]`.

---

## Task 10 — Ch 49 package (S258–S264)

All snapshot strings matched. Paste-ready S258/S259 sentences used verbatim. Built as DRAFT from the
fix bullets (`[DRAFT FOR XANDER'S REVIEW]` badges): Philosophical Grounding (brainstem "consistent
with, not determinative of"), Medical Necessity (Texas SB 31 standard), Fetal-Anomaly Ground (S260),
Enforcement of the Floor (S261(b)/(c), 90-day cure notice, no new criminal penalties), Telehealth
Choice of Law (S262), National Reporting (S263, $10–25M/yr `[estimate]`), Adoption Pathway (S264:
refundable $17,280 foster-adoption credit, fee/outcome reporting instead of caps, no new matching
system, ≤$0.58B/yr `[calculation]`). "$3–5 billion in annual disruption" removed and flagged `[TO FILL
— Xander: label as unsourced instead?]`; "1–2 million families" / "~135,000" replaced by NCFA/AFCARS
figures; "60–65%" → Gallup 69%; "Every European democracy" → S258(a) sentence. Every "12-week" /
"12 weeks" hit on the site: Ch 49 (Policy Design ×3, Timeline, Metrics, Novelty, Opponents, How to
Sell, State Authority ×2), Ch 51 Part VII summary ("12-week federal floor" → "first-trimester
federal floor"), `platform.js` Ch 49 card (this repo's equivalent of the "Ch 56 Federal floor"
string) — all changed; the only remaining "12 weeks" are the neuroscience "consistent with" clauses.
"brainstem" appears only in those clauses. Ch 55 and Ch 56 bodies and the favorability nav entry
carry no 12-week text. Gap rows N14/N28 untouched.

## Task 11 — Ch 50: end qualified immunity (incl. federal officers), no backfilling (S266/S267)

All snapshot strings matched. DRAFT bullets: "Same Standard as Everyone Else" (S266(a)/(b): §1983
amended, federal officers covered, entity jointly liable with officer indemnified except bad faith,
inflation-indexed cap on New Mexico's $2M base, capped bad-faith personal share decided by a neutral
board), new "Why the Money Lever Comes With It" (N162), "Your Budget, Your Problem" (S267: no
mid-year top-ups or settlement bonds; one catastrophic judgment above 2% amortized over 5 years from
the department's own budget; quarterly publication with officers named and repeat flags; Byrne-JAG/
COPS condition; states follow). "30–50%" restated as a target measured by the published data (N164).
Current Problem and Novelty corrected per N161 (25 departments, Chicago backfills, about half of
agencies contribute). Economic Impact notes federal payouts rise with no estimate. Cards:
`platform.js`, `GovernmentTrust.jsx`. `[TO FILL — Xander]`: the existing Professional Liability
Insurance and Union Co-Liability items vs S266's indemnification rule (N163 not in the pick).
Ideas 192/193 (S268/S269) not built.

## Task 12 — Ch 22 and Ch 20 fact corrections (S274, S278, S86(a))

All snapshot strings matched. Ch 22 Current Problem rewritten with the four S274 sentences; AIG
$165M kept. Ch 20 Current Problem rewritten with S278 ($6.73T; $229.9B deferred asset, H.4.1 Nov 25
2026; $150–190B/yr interest; BTFP $168B / $9.0B repaid; 1-year disclosure already law; "a GAO audit
and market-value collateral" without the S86(b) design) and the S86(a) add-on ("peak about $1.2T
outstanding; $16T cumulative") with `[TO FILL — Xander: S86(a) was not named in his pick; confirm]`,
`[TO FILL — re-check H.4.1 on the build date]`, `[TO FILL — confirm the ~20% of GDP]`. The same
"$16.1T" figure also lived in Ch 20's How to Sell and Emergency Lending Reform items, the Part III
summary table row (both copies), the Ch 55 Federal Reserve Officials line (body + `implementation.js`
card + its `extraction` label) and the `Fiscal.jsx` Ch 20 hub card — all changed to the S86(a)
wording. Verify: zero hits for "$242 billion", "$16.1 trillion", "$16.1T", "96% of free cash flow".

## Task 13 — spending cap, staged targets (S123 / S130 / S131; decision 1g unticked → option 1)

Steps built everywhere: at most 20% of GDP by Year 10; a ceiling of 20% and a target of 18% by Year
20; 15% only once legacy Social Security outlays fall below 1% of GDP. `[TO FILL — Xander to confirm
(decision 1g). Override: S123 as written, Year 20 at most 18%]` on the Ch 11 Spending Cap paragraph
and the Ch 56 DELIVERS card. Changed: Ch 11 (Spending Cap DRAFT sentence from the spec, Phase 3,
Phase 4, The Math, Novelty — the "15–18% of GDP from 1950–2000" claim replaced with S123's 1992–2000
precedent and flagged `[TO FILL]`), Ch 15 (Phase 4 "15–17%"; S123 reporting sentence added to
Metrics), Ch 1 (principle 8), Ch 2 (guardrail bullet), Ch 3 (Quarter-Dollar line; "15% GDP target is
binding"), Ch 55 Every Taxpayer (body + card), Ch 56 (What 56 Chapters Deliver; Novelty) and the
`implementation.js` DELIVERS card ("24% → 20% / 18%"), `Implementation.jsx` intro, `platform.js` and
`Fiscal.jsx` Ch 11 cards, the Year-20 code blocks in `Analysis.jsx` and `Fiscal.jsx`
("spending = 15–17% of GDP" → "≤ 20% of GDP (18% target)"), `analysis.js` debt note. Not changed and
reported: the Ch 56 "$2.2–2.5 trillion reallocated" figure (derived from the former 15% end-state;
flagged `[TO FILL]`, not recomputed — no table to recompute it from); Ch 15 Bucket 3 "toward 18–19%
of GDP" (consistent with the 18% target); Ch 18's Swiss debt-brake sentence (names no percentage; the
three steps were not added). Swiss compensation account (P18/P21) not built `[TO FILL — Xander]`.

## Task 14 — Ch 6: approval quorum and constructive no-confidence vote (S270 / S271)

All snapshot strings matched. DRAFT: Objective; Stage 2 rule (yes ≥ 60% of votes cast AND ≥ 33% of
registered voters, or the winning presidential candidate's last vote total, whichever is higher;
fixed national date, mail voting; 10%/120-day petition kept); "The Twelve-Month Phased Transition"
→ "The 90-Day Constructive Transition" with four S271 bullets (caretaker limits; day-45 primaries;
day-90 general election; unexpired terms; no Transition Authority Commission; $3.2B vs $8B
`[estimate; S271]`); both Safeguards bullets; How to Sell ("virtually impossible to abuse" removed);
Cross-Partisan "65% threshold" sentence; Novelty "twelve-month" phrase; Metrics. Sections changed:
Objective, Policy Design (Stage 2, transition heading, 6 timeline bullets → 4, 2 safeguards), Metrics,
Novelty, How to Sell, Cross-Partisan Appeal. Cards: `platform.js`, `GovernmentTrust.jsx`, the Ch 6
nav crossPartisan copies in `favorability.js`; Ch 3's summary line "via 65% national supermajority"
also updated. Favorability table unchanged. S272/S273/N169 not built; S47 superseded by S270.

---

## Task 3 — per-child Survival Deduction (Ch 16, 29, 30, 55)

No paste-ready text exists; everything here is DRAFT and uses only the figures in Appendix A3.
- New `src/data/survival-deduction.js`: `PER_CHILD_DEDUCTION = 15000` (editable parameter,
  `[design choice — Xander's starting figure]`), `BASE_ADULT_DEDUCTION = null` `[TO FILL]`,
  `PER_CHILD_FORM = "flat"` (recommended; `[TO FILL — Xander's call]`), `LOW_INCOME_OPTION = null`
  (options presented, none chosen), helper functions and the stacking rule.
- Ch 16 Survival Deduction: base-per-adult + per-child structure, $15,000 default with the USDA /
  Census SPM benchmark left as `[TO FILL]` (sources not in the prompt or repo), coverage and
  indexing stated, flat-formula recommendation with the owner's choice `[TO FILL]`; the "$28–57K"
  range kept and flagged `[TO FILL — recompute … once the base adult amount is set, and show the
  math]` (no base amount exists, so the math cannot be shown). New DRAFT paragraphs: "Low-income
  families" (the $1,800 / $5,550 bracket math; three options, not chosen) and "Stacking rule with
  Chapters 29 and 30" with the two-child worked example limited to the per-child part (2 × $15,000
  = $30,000) and `[TO FILL]` for the rest. Net Revenue Position ($5.56T / $6.32T) flagged `[TO FILL
  — update with the number of dependent children …; if the surplus claim no longer holds, say so]`
  — not recomputed (no data in the prompt).
- Ch 29: DRAFT "Per-Child Survival Deduction (Ch 16)" item framed as fairness, fertility effects
  uncertain; Metrics fertility line flagged `[TO FILL — … check Hungary's trend …]`. Ch 30: one
  sentence pointing to the stacking rule. Ch 55 Parents line (body + card) and the Parents
  `chapters` list / "Key Chapters" gained Ch 16.
- Tests: `tests/tasks3-4-drafting.test.mjs` (formula, bracket values, stacking, "range pending").

## Task 4 — Ch 38: lump-sum plus certified-advisor section (DRAFT)

- Ch 38: new section "Capital Where It Builds, Income Where It Protects (Lump-Sum and Advisor
  Option)" inserted after Policy Design, every paragraph `[DRAFT FOR XANDER'S REVIEW]`, written
  against the current Ch 38 text (Sovereign Disability Income, Recovery Protocol, three-panel
  verification). Rows that depend on the unapproved disability/survivor insurance design are marked
  `[Conditional — …]`; no S3/S111/S114/S117/S118 mechanism, name or number was added to the site.
  Guards 1–5 and the cost note ($0.1–2B/yr `[ROUGH ESTIMATE]` vs $11–75B/yr wholesale) are from S122
  / Idea 78 only.
- Ch 37: one "Cross-References" line to Ch 38; nothing else in Ch 37 changed.

---

## Final Ch 15 / Ch 55 / Ch 56 pass and verification

- `implementation.js` DELIVERS (Ch 56 page): "60–70% closure even under conservative projections" →
  "About 55% … [recomputed …; was 60–70%]" to match the Ch 15 recompute (Task 8).
- `npm test`: 25 tests pass (Task 0 0i.1–0i.7 + structured refs; Tasks 1–14). `npm run build` passes.
- Headless render check of the review build: Ch 24 (five DRAFT badges), Ch 43, Ch 14 via the legacy
  URL `/chapter/14` (redirects to Path to Surplus, i.e. the chapter that had that number), the
  favorability matrix (Pending poll rows). Screenshots attached to the PR.

## Live site vs `main` (not ported — for Xander to decide)

The live bundle (`https://www.thereclaiminitiative.org/assets/index-CP1Q_j1Z.js`, fetched Dec 4
2026) was compared string-by-string with a build of `main` (`c5897b9`). Live-only content exists
and `main` is behind the live site; this branch was built from `main` and does not touch or port
any of it. Full list in the PR description.
