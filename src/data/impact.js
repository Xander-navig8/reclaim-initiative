// All values verbatim from "How Reclaim Delivers" (February 2026 Edition).
// Source: /Final Reclaim Party Data Room/How_Reclaim_Delivers_Complete.docx
//
// IMPACT_STATS schema:
//   • Constant stats: { v, l, s }
//   • Horizon-varying stats: { l, byHorizon: { yr1, yr5, yr10, yr20 } }
//     Each horizon entry has its own { v, s } so the headline number AND
//     supporting copy update together.
//
// Reclaim values for the per-horizon stats are pulled from the four "Full
// Scoreboard" tables (Yr 1, Yr 5, Yr 10, Yr 20). The $85K family advantage
// values are pulled from the $85K Household P&L (TOTAL ANNUAL ADVANTAGE row).
//
// Horizon descriptions verbatim from each scoreboard's intro paragraph:
//   Yr 1  — "Survival Deduction and CDCTC credits hit immediately. Cost
//           reductions just beginning."
//   Yr 5  — "FCT fully online. Healthcare admin reforms cutting costs. WES
//           raise credits compounding. SRA balances building real wealth."
//   Yr 10 — "SWF generating $73–196B/yr. Healthcare 18% → 13–15% of GDP. Rate
//           reductions accelerating."
//   Yr 20 — "SWF at $2.8T generating $196B/yr. Income tax rates at 8–12%.
//           Every working American a capital owner through SRA."

export const IMPACT_STATS = [
  {
    l: "Scoreboard contests won by Reclaim this horizon",
    byHorizon: {
      yr1:  { v: "15 of 22", s: "vs Lib 6 · Soc 3 · GOP 2 · Dem 1 · CBO 0. Reclaim starts strong despite transition friction." },
      yr5:  { v: "18 of 22", s: "vs Lib 3 · Soc 2 · GOP 1 · Dem 0 · CBO 0. Architecture separating from single-lever approaches." },
      yr10: { v: "20 of 22", s: "vs Lib 3 · Soc 2 · GOP 0 · Dem 0 · CBO 0. Compounding architecture kicks in." },
      yr20: { v: "19 of 22", s: "Cumulative 72 of 88 contests across all four horizons — 2.6× all other platforms combined (28)." },
    },
  },
  {
    l: "Total annual advantage — $85K family of four",
    byHorizon: {
      yr1:  { v: "+$22,310",  s: "$12,577 discretionary today (15% of earnings) jumps to $33,005 in Year 1. SRA balance: $12,018." },
      yr5:  { v: "+$44,857",  s: "Reclaim discretionary $46,632 vs Status Quo $5,765. SRA balance: $77,159." },
      yr10: { v: "+$74,471",  s: "Reclaim discretionary $62,049 vs Status Quo −$2,509 (status quo families going underwater). SRA: $212,848." },
      yr20: { v: "+$148,877", s: "Reclaim discretionary $94,287 (64% of earnings) vs Status Quo −$24,908. SRA balance: $832,637." },
    },
  },
  {
    v: "$1.42T/yr",
    l: "Redirected from Social Security IOUs into your Sovereign Retirement Account",
    s: "Same 12.5% mandatory contribution. 10% blended returns. Portable. Inheritable. Capped at SS max.",
  },
  {
    l: "Debt-to-GDP — Reclaim trajectory",
    byHorizon: {
      yr1:  { v: "99–101%", s: "vs CBO 101% baseline. Per Ch 13, surplus reached within 6–10 years under midpoint assumptions." },
      yr5:  { v: "88–96%",  s: "vs CBO 107% baseline. Architecture pulls debt below 100% of GDP for the first time." },
      yr10: { v: "75–88%",  s: "vs CBO 115% baseline. SWF generating $73–196B/yr replacing borrowed dollars." },
      yr20: { v: "55–78%",  s: "vs CBO 155% baseline. Deficit closes to 0–2% of GDP. SWF generating $196B/yr." },
    },
  },
  {
    l: "Cost-of-living index (today = 100)",
    byHorizon: {
      yr1:  { v: "83–90", s: "vs CBO 100. Architecture beginning. Survival Deduction + CDCTC hit immediately." },
      yr5:  { v: "70–80", s: "vs CBO 105–110. Healthcare admin reforms cutting costs. Energy / housing trajectories compounding." },
      yr10: { v: "50–62", s: "vs CBO 110–118. Healthcare 18%→14.5–16% of GDP. Status quo families going underwater on necessities." },
      yr20: { v: "42–52", s: "vs CBO 118–130. Healthcare 13–15% of GDP. Energy −35–45%. Childcare −35–50%. Housing affordability +25–40%." },
    },
  },
  {
    v: "$400–700B",
    l: "Recoverable federal waste — already documented",
    s: "Federal spending phased from 24% of GDP to 15% long-term. Reallocation, not austerity.",
  },
  {
    l: "Poverty rate — Reclaim trajectory",
    byHorizon: {
      yr1:  { v: "9.5–10.5%", s: "vs CBO 10.6%. Graduated 30% taper exit ramp begins. Survival Deduction in effect." },
      yr5:  { v: "7.0–8.5%",  s: "vs CBO 10.5%. Childcare equalizer + WES raise credits + zero tax on survival compounding." },
      yr10: { v: "6.0–8.0%",  s: "vs CBO 10.5%. Wage-driven recovery taking hold." },
      yr20: { v: "4.5–7.0%",  s: "vs CBO 10.5%. Halved. Wage-driven recovery; SRA every worker a capital owner." },
    },
  },
  {
    l: "Freedom Index — Reclaim trajectory",
    byHorizon: {
      yr1:  { v: "60–68", s: "vs CBO 50. Trust in Govt: 22–28% (vs 20% CBO). Anti-corruption + transparency landing." },
      yr5:  { v: "68–76", s: "vs CBO 50. Trust in Govt: 30–42% (vs 20% CBO). Privacy, licensing, and structural reforms compounding." },
      yr10: { v: "75–85", s: "vs CBO 48. Trust in Govt: 38–52%. Population Branch + VoNC + jury reforms operative." },
      yr20: { v: "82–92", s: "vs CBO 45. Trust in Govt: 45–60%. LFPR: 64.5–66%. Real wages: +4.0–6.0% sustained." },
    },
  },
];

export const TICKER_FACTS = [
  "54 chapters, 9 parts, 12 Pillars of Reclamation, 1 governing logic",
  "85% favorability on Anti-Corruption — the platform's #1 chapter",
  "Every new law must clear the Four-Pillar Test: Freedom, Finances, Health, Transparency",
  "Corporate fiduciary duty re-anchored to employees and consumers — not shareholders",
  "82% on Democratic Reform • 82% on Veterans' Mental Health • 80% on Healthcare Cost Control",
  "Insurance reimburses you, not the provider — Seller-Blind Financing Doctrine",
  "Tax-free necessities: zero federal sales tax on groceries, medicine, childcare",
  "Term limits: 12-year cap in House and Senate. 18-year SCOTUS terms.",
  "Free universal background checks. Zero weapon bans. Armed security at every school.",
  "Personal data is your property. Mandatory compensation when it generates commercial value.",
  "Your Sovereign Retirement Account: 12.4% payroll tax — invested in markets, owned by you",
  "Pentagon audit compliance — with consequences. 17/day veteran suicide rate cut by half.",
  "$400–700 billion per year in recoverable federal waste — already documented by GAO",
  "Sovereign Wealth Fund seeded with surplus revenue. By Year 20: $2.8T generating $196B/yr.",
  "Underground power in all new development. Self-healing roads. PFAS destruction at scale.",
  "Right to repair: you bought it, you own it, you fix it.",
  "Population Branch — 60% supermajority required. The emergency brake politicians won't install themselves.",
];

// Top 10 Chapters by Total Favorability — verbatim from
// "Complete Platform Favorability Matrix" / "Top 10 Chapters by Total Favorability"
// in Part_IX_Implementation_Reality.docx. Chapter numbers are V4.1
// (renumbered: old Ch ≥12 → +1 to accommodate the new Ch 12 Four-Pillar Law
// Test).
export const TOP_CHAPTERS = [
  { rank: "#1",  ch: "Ch 4",  title: "Anti-Corruption & Radical Transparency",          score: "85%" },
  { rank: "#2",  ch: "Ch 7",  title: "Democratic Reform & Political Accountability",    score: "82%" },
  { rank: "#3",  ch: "Ch 51", title: "Veterans' Mental Health & Suicide Prevention",    score: "82%" },
  { rank: "#4",  ch: "Ch 32", title: "Healthcare Cost Control & Preventive Care",       score: "80%" },
  { rank: "#5",  ch: "Ch 26", title: "Fiscal Accountability & Results-Based Budgeting", score: "78%" },
  { rank: "#6",  ch: "Ch 10", title: "Digital Privacy & Data Sovereignty",              score: "76%" },
  { rank: "#7",  ch: "Ch 1",  title: "The Reclaim Doctrine",                            score: "72%" },
  { rank: "#8",  ch: "Ch 14", title: "Path to Surplus",                                 score: "72%" },
  { rank: "#9",  ch: "Ch 21", title: "Corporate Stabilization Without Bailouts",        score: "72%" },
  { rank: "#10", ch: "Ch 27", title: "National Debt & Fiscal Honesty",                  score: "72%" },
];

// All horizon values verbatim from the per-bracket Household P&L tables in
// "How Reclaim Delivers" (February 2026 Edition).
//
// Each bracket has byHorizon: { yr1, yr5, yr10, yr20 }
//   adv = TOTAL ANNUAL ADVANTAGE row (Reclaim vs Status Quo)
//   sqDisc / rclDisc = BOTTOM LINE row (Status Quo vs Reclaim discretionary)
//   sra = SRA Balance (Ch 30) row at that horizon
//   earn = Reclaim Income at that horizon (EARNINGS row)
export const HOUSEHOLD_TRAJECTORY = [
  {
    bracket: "$35K — Single Parent, 1 Child",
    desc: "Entry-level or service worker. 80%+ of income on necessities.",
    todaySqDisc: "$4,220",
    byHorizon: {
      yr1:  { earn: "$36,200",  adv: "+$9,231/yr",  sqDisc: "$3,488",  rclDisc: "$12,412", sra: "$4,978"   },
      yr5:  { earn: "$41,600",  adv: "+$20,532/yr", sqDisc: "$101",    rclDisc: "$18,663", sra: "$32,406"  },
      yr10: { earn: "$49,400",  adv: "+$36,647/yr", sqDisc: "-$4,809", rclDisc: "$26,997", sra: "$90,668"  },
      yr20: { earn: "$69,600",  adv: "+$76,544/yr", sqDisc: "-$17,643",rclDisc: "$44,335", sra: "$363,050" },
    },
  },
  {
    bracket: "$60K — Single Earner, No Kids",
    desc: "Mid-career single professional. Moderate necessity burden.",
    todaySqDisc: "$15,338",
    byHorizon: {
      yr1:  { earn: "$61,800",  adv: "+$5,800/yr",  sqDisc: "$14,769", rclDisc: "$20,133", sra: "$8,498"   },
      yr5:  { earn: "$69,600",  adv: "+$19,026/yr", sqDisc: "$12,282", rclDisc: "$28,463", sra: "$54,793"  },
      yr10: { earn: "$80,600",  adv: "+$38,396/yr", sqDisc: "$8,029",  rclDisc: "$39,291", sra: "$151,734" },
      yr20: { earn: "$108,400", adv: "+$88,016/yr", sqDisc: "-$3,520", rclDisc: "$62,712", sra: "$597,477" },
    },
  },
  {
    bracket: "$85K — Married, 2 Children",
    desc: "Dual-income or single high-earner family. Classic middle class.",
    todaySqDisc: "$12,577",
    byHorizon: {
      yr1:  { earn: "$87,400",  adv: "+$22,310/yr",  sqDisc: "$11,312", rclDisc: "$33,005", sra: "$12,018"  },
      yr5:  { earn: "$97,600",  adv: "+$44,857/yr",  sqDisc: "$5,765",  rclDisc: "$46,632", sra: "$77,159"  },
      yr10: { earn: "$112,000", adv: "+$74,471/yr",  sqDisc: "-$2,509", rclDisc: "$62,049", sra: "$212,848" },
      yr20: { earn: "$147,700", adv: "+$148,877/yr", sqDisc: "-$24,908",rclDisc: "$94,287", sra: "$832,637" },
    },
  },
  {
    bracket: "$150K — Married, 1 Child",
    desc: "Professional household. Upper-middle. Higher discretionary share.",
    todaySqDisc: "$61,372",
    byHorizon: {
      yr1:  { earn: "$154,400", adv: "+$15,738/yr",  sqDisc: "$60,838", rclDisc: "$75,486",  sra: "$21,230"   },
      yr5:  { earn: "$173,000", adv: "+$43,696/yr",  sqDisc: "$58,474", rclDisc: "$95,099",  sra: "$136,559"  },
      yr10: { earn: "$199,600", adv: "+$83,945/yr",  sqDisc: "$54,376", rclDisc: "$120,656", sra: "$377,460"  },
      yr20: { earn: "$265,700", adv: "+$187,370/yr", sqDisc: "$41,474", rclDisc: "$175,449", sra: "$1,481,409" },
    },
  },
  {
    bracket: "$500K — High Earner, 2 Children",
    desc: "Top 1%. FCT + speculation tax are primary new burdens.",
    todaySqDisc: "$300,074",
    byHorizon: {
      yr1:  { earn: "$512,500", adv: "-$8,210/yr",   sqDisc: "$302,174", rclDisc: "$291,408", sra: "$70,469"    },
      yr5:  { earn: "$565,700", adv: "+$42,952/yr",  sqDisc: "$310,168", rclDisc: "$335,880", sra: "$450,145"   },
      yr10: { earn: "$640,000", adv: "+$122,940/yr", sqDisc: "$318,809", rclDisc: "$396,063", sra: "$1,234,245" },
      yr20: { earn: "$819,300", adv: "+$352,356/yr", sqDisc: "$333,104", rclDisc: "$536,776", sra: "$4,781,285" },
    },
  },
];
