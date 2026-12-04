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
    "CMS OACT, National Health Expenditure Projections 2024–33 (Keehan et al., Health Affairs 2025, doi 10.1377/hlthaff.2025.00545).",
  kff: "KFF, 2025 Employer Health Benefits Survey.",
  census: "Census, Poverty in the United States: 2024 (P60-287).",
  pew: "Pew Research Center, Public Trust in Government 1958–2025 (Dec 4, 2025).",
  jchs: "Harvard JCHS, State of the Nation's Housing 2026, Key Facts.",
  bea: "BEA, personal saving rate, Oct 2026 (4.1%).",
  households:
    "Household P&L tables on this page (hand-typed from \"How Reclaim Delivers\", Feb 2026; unscored).",
  deck:
    "Party and Reclaim columns: Reclaim projection, unscored — hand-typed from \"How Reclaim Delivers\" (Feb 2026) / Reclaim_Visual_V14.pdf. No scored model exists.",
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
  "Party and Reclaim series: Reclaim projection, unscored.";
