// Tie-aware scoreboard winners and every count sentence derived from them.
// A contest is one metric at one horizon with at least two numeric values.
// The best value wins outright when it is unique; when two or more platforms
// share the best value the contest is SHARED and credited to no one outright
// (audit P01–P03: the old findWinnerIdx gave ties to the first column).
import {
  PLATFORM_KEYS,
  SHOWDOWN_HORIZONS,
  SHOWDOWN_METRICS,
  cellValue,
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

// Tally over the 22 showdown metrics × 4 horizons.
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

export const PLATFORM_SHORT = { cbo: "CBO", gop: "GOP", dem: "Dem", lib: "Lib", soc: "Soc", rcl: "Reclaim" };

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

// All the count sentences used on /analysis and /impact.
export function winCountText(t = tallyWins()) {
  const r = t.outright.rcl;
  const N = t.contests;
  const hero = `Reclaim wins ${r} of ${N} scoreboard contests outright across all time horizons — ${ratioText(t)}${sharedClause(t.sharedContests)}.`;
  const headline = {
    v: `${r} of ${N}`,
    l: "Scoreboard contests won outright by Reclaim",
    s: `Across all four time horizons (${SHOWDOWN_METRICS.length} metrics × ${SHOWDOWN_HORIZONS.length} horizons). ${ratioText(t)} (${othersList(t.outright)})${sharedClause(t.sharedContests)}. Ties are shown as shared, not given to the first column.`,
  };
  const perYear = (h, label) => {
    const b = t.byHorizon[h];
    return `${label}: Reclaim ${b.outright.rcl} | ${othersList(b.outright, " | ")}${b.sharedContests ? ` | ${b.sharedContests} shared` : ""}`;
  };
  const showdownIntro = `GREEN = WINNER for that metric at that time horizon; a tie highlights every platform that shares the best value and counts for no one. ${perYear("yr1", "Year 1")}. ${perYear("yr20", "Year 20")}. Cumulative ${r} of ${N} contests won outright by Reclaim${sharedClause(t.sharedContests)}.`;
  const methodology = `Reclaim wins ${r} of ${N} scoreboard contests outright — ${ratioText(t)}${sharedClause(t.sharedContests)}.`;
  const impactByHorizon = Object.fromEntries(
    SHOWDOWN_HORIZONS.map((h) => {
      const b = t.byHorizon[h];
      return [h, { v: `${b.outright.rcl} of ${b.contests}`, vs: `vs ${othersList(b.outright)}${b.sharedContests ? ` · ${b.sharedContests} shared` : ""}` }];
    }),
  );
  const impactYr20 = `Cumulative ${r} of ${N} contests won outright across all four horizons — ${ratioText(t)}${sharedClause(t.sharedContests)}.`;
  return { hero, headline, showdownIntro, methodology, impactByHorizon, impactYr20, tally: t };
}

export const WIN_COUNTS = winCountText();
