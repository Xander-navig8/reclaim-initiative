// Party direction grades (decision 2, household rollup §5, 4 Dec 2026).
//
// The deck's numeric GOP / Dem / Lib / Soc trajectories are not party or CBO
// projections, so the pages show a DIRECTION GRADE taken from each party's
// official platform instead: better / same / worse than the baseline, or
// "none" (no position). The same standard applies to every party.
//
// Grading source: the scorecard page of the Dec 2026 household rollup. That
// page was not in the material delivered with the brief, so every grade below
// is `null` ("not yet graded") and renders as such — never as a guess. Fill
// GRADES from the source page; GRADE_SOURCE names it under every grid.
//
// Shape: GRADES[metricKey][party] = "better" | "same" | "worse" | "none" | null

export const PARTY_KEYS = ["gop", "dem", "lib", "soc"];
export const PARTY_LABEL = { gop: "GOP", dem: "DEM", lib: "Libertarian", soc: "Socialist" };

export const GRADE_SOURCE =
  "Party direction grades: each party's official platform, graded on the Dec 2026 rollup scorecard page [grading pending — source page not yet attached].";

export const GRADE_LABEL = {
  better: "Better than baseline",
  same: "About the same as baseline",
  worse: "Worse than baseline",
  none: "No position",
  pending: "Not yet graded",
};
export const GRADE_SHORT = { better: "better", same: "same", worse: "worse", none: "no position", pending: "not graded" };
// Text glyph per grade so the cue is never colour alone.
export const GRADE_GLYPH = { better: "▲", same: "●", worse: "▼", none: "—", pending: "·" };

export const GRADES = {};

export const gradeFor = (metricKey, party) => GRADES[metricKey]?.[party] ?? null;
export const gradeKey = (g) => (g == null ? "pending" : g);
export const gradeText = (metricKey, party) => GRADE_LABEL[gradeKey(gradeFor(metricKey, party))];

// How many grades are filled (for the PR list / tests).
export function gradeCoverage(metricKeys) {
  let filled = 0;
  let total = 0;
  for (const k of metricKeys) for (const p of PARTY_KEYS) {
    total++;
    if (gradeFor(k, p) != null) filled++;
  }
  return { filled, total };
}
