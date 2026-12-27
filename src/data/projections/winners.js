// Tie-aware scoreboard winners and every count sentence derived from them.
// A contest is one metric at one horizon with at least two numeric values.
// The best value wins outright when it is unique; when two or more platforms
// share the best value the contest is SHARED and credited to no one outright
// (audit P01–P03: the old findWinnerIdx gave ties to the first column).
//
// Since Dec 26 2026 (PAAT-43) the party columns carry the auditor
// party-platform model's middle case (scoreboard.js PARTY_NUMERIC_SHOWN), so
// a contest is Reclaim against the CBO baseline AND the four party platforms,
// with the S&P 500 row off the showdown: 21 metrics × 4 horizons = 84 cells.
// `cellOutcome` grades each cell Reclaim-vs-one-opponent (the baseline by
// default, or a party) for the win-count bar: win / tie / worse / no opponent
// value / untested. Nothing here is typed; every count is computed from the
// table.
import {
  PLATFORM_KEYS,
  SHOWDOWN_HORIZONS,
  SHOWDOWN_METRICS,
  cellValue,
  getCell,
} from "./scoreboard.js";

const isNum = (v) => typeof v === "number" && Number.isFinite(v);

// values: array in PLATFORM_KEYS order (nulls allowed).
// Returns { winners: [idx...], best } — winners.length > 1 means a tie,
// 0 means no contest.
export function findWinners(values, invert) {
  const nums = values.map((v, i) => [v, i]).filter(([v]) => isNum(v));
  if (nums.length < 2) return { winners: [], best: null, contest: false };
  const best = nums.reduce((b, [v]) => (invert ? Math.min(b, v) : Math.max(b, v)), invert ? Infinity : -Infinity);
  return { winners: nums.filter(([v]) => v === best).map(([, i]) => i), best, contest: true };
}

const zero = () => Object.fromEntries(PLATFORM_KEYS.map((p) => [p, 0]));

// Tally over the showdown metrics × 4 horizons.
export function tallyWins(metrics = SHOWDOWN_METRICS, horizons = SHOWDOWN_HORIZONS) {
  const byHorizon = {};
  const outright = zero();
  const shared = zero();
  let contests = 0;
  let sharedContests = 0;
  for (const h of horizons) {
    const o = zero();
    const s = zero();
    let c = 0;
    let sc = 0;
    const ties = [];
    for (const m of metrics) {
      const values = PLATFORM_KEYS.map((p) => cellValue(m, p, h));
      const w = findWinners(values, m.invert);
      if (!w.contest) continue;
      c++;
      if (w.winners.length === 1) {
        o[PLATFORM_KEYS[w.winners[0]]]++;
      } else {
        sc++;
        ties.push({ metric: m.key, platforms: w.winners.map((i) => PLATFORM_KEYS[i]) });
        for (const i of w.winners) s[PLATFORM_KEYS[i]]++;
      }
    }
    byHorizon[h] = { contests: c, sharedContests: sc, outright: o, shared: s, ties };
    contests += c;
    sharedContests += sc;
    for (const p of PLATFORM_KEYS) {
      outright[p] += o[p];
      shared[p] += s[p];
    }
  }
  return { contests, sharedContests, outright, shared, byHorizon };
}

// ---------------------------------------------------------------------------
// Per-cell outcome for the win-count bar: Reclaim vs one opponent column
// (the named baseline by default, or one party).
// ---------------------------------------------------------------------------
export const OUTCOMES = ["win", "tie", "worse", "no_baseline", "untested"];
export const OUTCOME_LABEL = {
  win: "Reclaim better than baseline",
  tie: "Tie",
  worse: "Reclaim worse than baseline",
  no_baseline: "No baseline position",
  untested: "Untested (model pending)",
};
export const OUTCOME_SHORT = { win: "better", tie: "tie", worse: "worse", no_baseline: "no baseline", untested: "untested" };

export function cellOutcome(metric, horizon, opponent = "cbo") {
  const r = getCell(metric, "rcl", horizon).value;
  const c = getCell(metric, opponent, horizon).value;
  if (!isNum(r)) return "untested";
  if (!isNum(c)) return "no_baseline";
  if (r === c) return "tie";
  const better = metric.invert ? r < c : r > c;
  return better ? "win" : "worse";
}

export function outcomeTally(metrics = SHOWDOWN_METRICS, horizons = SHOWDOWN_HORIZONS, opponent = "cbo") {
  const empty = () => Object.fromEntries(OUTCOMES.map((o) => [o, 0]));
  const total = empty();
  const byHorizon = {};
  const cells = [];
  for (const h of horizons) {
    const t = empty();
    for (const m of metrics) {
      const o = cellOutcome(m, h, opponent);
      t[o]++;
      total[o]++;
      cells.push({ metric: m.key, horizon: h, outcome: o });
    }
    byHorizon[h] = t;
  }
  return { opponent, cells: metrics.length * horizons.length, metrics: metrics.length, horizons: horizons.length, total, byHorizon, list: cells };
}

export const PLATFORM_SHORT = { cbo: "CBO", gop: "GOP", dem: "Dem", lib: "Lib", soc: "Soc", rcl: "Reclaim" };
export const OPPONENT_LONG = { cbo: "CBO Baseline", gop: "Republican", dem: "Democratic", lib: "Libertarian", soc: "Socialist/DSA" };
export const OPPONENTS = ["cbo", "gop", "dem", "lib", "soc"];

// Reclaim vs each opponent over the same 84 cells (party opponents count a
// cell only where the party model gives a number).
export function opponentTallies(metrics = SHOWDOWN_METRICS, horizons = SHOWDOWN_HORIZONS) {
  return Object.fromEntries(OPPONENTS.map((p) => [p, outcomeTally(metrics, horizons, p)]));
}

const othersOutright = (t) => PLATFORM_KEYS.filter((p) => p !== "rcl").reduce((s, p) => s + t.outright[p], 0);

export function ratioText(t) {
  const others = othersOutright(t);
  if (others === 0) return "no other platform wins a contest outright";
  const x = t.outright.rcl / others;
  return `${(Math.round(x * 10) / 10).toFixed(1)}× all other platforms' outright wins combined (${others})`;
}

// "Lib 5 · CBO 0 · GOP 1 · Soc 1 · Dem 0" — other platforms, outright, desc.
export function othersList(counts, sep = " · ") {
  return PLATFORM_KEYS.filter((p) => p !== "rcl")
    .map((p) => [p, counts[p]])
    .sort((a, b) => b[1] - a[1])
    .map(([p, n]) => `${PLATFORM_SHORT[p]} ${n}`)
    .join(sep);
}

function sharedClause(n) {
  return n === 0 ? "" : ` (${n} contest${n === 1 ? "" : "s"} shared, credited to no one)`;
}

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

// One honest sentence for the 84 cells: wins, ties, worse, no baseline, untested.
export function outcomeSentence(o = outcomeTally()) {
  const t = o.total;
  return `Of ${o.cells} scoreboard cells (${o.metrics} metrics × ${o.horizons} horizons), Reclaim is better than the baseline in ${t.win}, tied in ${t.tie}, worse in ${t.worse}; ${t.no_baseline} ${t.no_baseline === 1 ? "has" : "have"} no baseline position and ${t.untested} ${t.untested === 1 ? "is" : "are"} untested (model pending).`;
}

// "vs Democratic: better in 28, tied in 3, worse in 5 of the 36 cells with a party number"
export function opponentSentence(o) {
  const t = o.total;
  const scored = t.win + t.tie + t.worse;
  return `vs ${OPPONENT_LONG[o.opponent]}: Reclaim better in ${t.win}, tied in ${t.tie}, worse in ${t.worse} of the ${scored} cells where both have a number`;
}
export function partySentence(ot = opponentTallies()) {
  return `Against the party platforms (auditor party-platform model, middle case; only cells where the party model gives a number count): ${["gop", "dem", "lib", "soc"].map((p) => opponentSentence(ot[p]).replace(/^vs /, "")).join("; ")}.`;
}

// All the count sentences used on /analysis and /impact.
export function winCountText(t = tallyWins(), o = outcomeTally(), ot = opponentTallies()) {
  const r = t.outright.rcl;
  const N = t.contests;
  const hero = `Reclaim wins ${r} of ${N} scored contests outright against the CBO baseline and the four party platforms across all time horizons — ${othersList(t.outright)}${sharedClause(t.sharedContests)}; ${o.total.untested + o.total.no_baseline} of ${o.cells} cells are untested or have no baseline position.`;
  const headline = {
    v: `${r} of ${N}`,
    l: "Scored contests won outright by Reclaim against the CBO baseline and the four party platforms",
    s: `${outcomeSentence(o)} ${partySentence(ot)} Ties are shown as shared, not given to the first column.`,
  };
  const perYear = (h, label) => {
    const b = t.byHorizon[h];
    const ob = o.byHorizon[h];
    return `${label}: Reclaim ${b.outright.rcl} | ${othersList(b.outright, " | ")}${b.sharedContests ? ` | ${b.sharedContests} shared` : ""} | ${ob.untested + ob.no_baseline} untested or no baseline`;
  };
  const showdownIntro = `Winner cells are marked with a check and the word "best"; a tie highlights every platform that shares the best value and counts for no one. ${perYear("yr1", "Year 1")}. ${perYear("yr20", "Year 20")}. Cumulative ${r} of ${N} scored contests won outright by Reclaim${sharedClause(t.sharedContests)}.`;
  const methodology = `Reclaim wins ${r} of ${N} scored contests outright against the CBO baseline and the four party platforms${sharedClause(t.sharedContests)}; against the baseline alone it is better in ${o.total.win}, tied in ${o.total.tie} and worse in ${o.total.worse} of ${o.cells} cells, and ${o.total.untested + o.total.no_baseline} cells are untested or have no baseline position. ${partySentence(ot)}`;
  const impactByHorizon = Object.fromEntries(
    SHOWDOWN_HORIZONS.map((h) => {
      const b = t.byHorizon[h];
      const ob = o.byHorizon[h];
      return [h, { v: `${b.outright.rcl} of ${b.contests}`, vs: `vs ${othersList(b.outright)}${b.sharedContests ? ` · ${b.sharedContests} shared` : ""} · ${ob.untested + ob.no_baseline} untested or no baseline` }];
    }),
  );
  const impactYr20 = `Cumulative ${r} of ${N} scored contests won outright across all four horizons against the CBO baseline and the four party platforms${sharedClause(t.sharedContests)}; ${o.total.untested + o.total.no_baseline} of ${o.cells} cells untested or without a baseline position.`;
  return { hero, headline, showdownIntro, methodology, impactByHorizon, impactYr20, tally: t, outcomes: o, opponents: ot, outcomeSentence: outcomeSentence(o), partySentence: partySentence(ot) };
}

export const WIN_COUNTS = winCountText();
