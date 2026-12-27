// Source citations and shared constants for the Visual Analysis projections.
// Every baseline value in scoreboard.js cites one of these keys; every chart
// prints the matching sentence in its "Sources" note.
//
// Horizon map (CBO data files): Today = FY2026, Yr 1 = 2027, Yr 5 = 2031,
// Yr 10 = 2036, Yr 15 = 2041, Yr 20 = 2046.

export const SOURCES = {
  cbo:
    "CBO, Budget and Economic Outlook 2026–2036 (Feb 2026), data files annual_fy_2026-02.csv and calendar_2026-02.csv (github.com/US-CBO/cbo-data). Today = FY2026, Yr 1 = 2027, Yr 5 = 2031, Yr 10 = 2036, Yr 15 = 2041, Yr 20 = 2046.",
  cms:
    "CMS OACT, National Health Expenditure Projections 2025–34 (Fiore et al., Health Affairs 2026, doi 10.1377/hlthaff.2026.00642).",
  kff: "KFF, 2026 Employer Health Benefits Survey.",
  census: "Census, Poverty in the United States: 2024 (P60-287).",
  pew: "Pew Research Center, Public Trust in Government 1958–2025 (Dec 4, 2025).",
  jchs: "Harvard JCHS, State of the Nation's Housing 2026, Key Facts.",
  bea: "BEA, personal saving rate, Oct 2026 (4.1%).",
  households:
    "Household P&L tables on this page (hand-typed from \"How Reclaim Delivers\", Feb 2026; unscored).",
  tpc:
    "Tax Policy Center, effective federal tax rates by income quintile, 2026 current law; Reclaim path from the household rollup (impact/household/model.py, Dec 2026) [estimate].",
  rollup:
    "Reclaim household rollup, Dec 2026 (impact/household/model_out.json: SSA 2023 wage statistics, 2026 OASDI base $184,500, TPC FCT incidence) [estimate].",
  integrated:
    "Reclaim integrated audit, Dec 2026 (impact/integrated/results.json: bottom-up, 622 policies, 94 groups, 11,676 policy-metric channels); middle case, with the cautious–as-designed range [estimate].",
  levers:
    "Reclaim Impact deep-dive lever models, Dec 2026 (impact/<topic>/model_out.json: healthcare, housing, wages, government trust, economy, AI and jobs, fiscal) [estimate].",
  deck:
    "Reclaim columns without a Dec 2026 model: Reclaim projection, unscored — hand-typed from \"How Reclaim Delivers\" (Feb 2026) / Reclaim_Visual_V14.pdf. The deck's hand-typed party trajectories are not used anywhere.",
  parties:
    "Party trajectories: auditor party-platform model, Dec 2026, same chains and three cases as the Reclaim integrated model (impact/parties/party_raw.json); Reclaim: PAAT-42 final run (survival-deduction/results_final.json). Middle case shown, cautious–as-designed range as the band; Yr 1 / Yr 5 not modeled for non-fiscal party metrics [estimate].",
};

// CBO nominal GDP ($T) at each page horizon [CBO]. Used to turn deficit-% paths
// into dollar bars (SurplusBars) — never hand-type a dollar deficit.
export const CBO_GDP_T = {
  today: 31.9,
  yr1: 33.31,
  yr5: 38.81,
  yr10: 46.71,
  yr15: 56.22,
  yr20: 67.46,
};

// Visible markers. The page has no draft switch, so these render as-is.
export const MARK = {
  toFill: (what) => `[TO FILL — ${what}]`,
  estimate: "[estimate]",
  draft: "[DRAFT FOR XANDER'S REVIEW]",
  unscored: "Reclaim projection, unscored",
  illustration: "[estimate — illustration, not a forecast]",
};

export const UNSCORED_SUBTITLE =
  "Reclaim series: labelled [estimate] where a Dec 2026 model exists, otherwise Reclaim projection, unscored. Party columns: auditor party-platform model, middle case [estimate], blank where that model gives no number.";
