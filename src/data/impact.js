// All values verbatim from "How Reclaim Delivers" (February 2026 Edition).
// Source: /Final Reclaim Initiative Data Room/How_Reclaim_Delivers_Complete.docx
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
//   Yr 10 — "Healthcare 18% → 13–15% of GDP. Rate reductions accelerating."
//   Yr 20 — "SWF at about $685B (2026 $) paying about $21B/yr (estimate). Income tax
//           rates at 8–12%. Every working American a capital owner through SRA."
import { WIN_COUNTS } from "./projections/winners.js";

// Win counts are computed (tie-aware) from the scoreboard table in
// ./projections — never typed here (audit P01–P03).
const WINS = WIN_COUNTS.impactByHorizon;

export const IMPACT_STATS = [
  {
    l: "Scoreboard contests won outright by Reclaim this horizon",
    byHorizon: {
      yr1:  { v: WINS.yr1.v,  s: `${WINS.yr1.vs}. Reclaim starts strong despite transition friction.` },
      yr5:  { v: WINS.yr5.v,  s: `${WINS.yr5.vs}. Architecture separating from single-lever approaches.` },
      yr10: { v: WINS.yr10.v, s: `${WINS.yr10.vs}. Compounding architecture kicks in.` },
      yr20: { v: WINS.yr20.v, s: WIN_COUNTS.impactYr20 },
    },
  },
  {
    l: "Net yearly change vs the CBO baseline — typical family (middle fifth, about $91K income) [estimate]",
    byHorizon: {
      yr1:  { v: "Model pending", s: "The FCT, Survival Deduction and per-child deduction start in Year 2 and the Legacy-and-Floor Charge in Year 5; Year 1 is not modeled yet [model pending]." },
      yr5:  { v: "Model pending", s: "Year 5 is when the Legacy-and-Floor Charge starts; the household model covers Years 10 and 20 [model pending]." },
      yr10: { v: "+$1,100/yr (−$1,800 to +$4,300)", s: "2026 dollars vs CBO: federal taxes up $2,500 (FCT and Legacy-and-Floor Charge, after the Survival Deduction, the caregiver credit and the wage exemption), after-tax wages +$3,200, worker health premium +$300. By family type ($84,000 wages): no children +$900; two children, two earners +$3,800; two children with a parent at home +$18,400, mostly the Ch 29 caregiver credit, priced at $16,500 because the chapter sets no amount. A family buying the median home that year also pays about $3,300 less a year on the mortgage. Separately, about $2,400 a year goes into the family's own SRA account: owned savings, not counted as income [estimate]." },
      yr20: { v: "+$5,900/yr (+$1,600 to +$11,300)", s: "2026 dollars vs CBO: federal taxes down $600, after-tax wages +$4,800, worker health premium +$400. By family type ($84,000 wages): no children +$9,100; two children, two earners +$12,000; two children with a parent at home +$26,600, mostly the Ch 29 caregiver credit, priced at $16,500 because the chapter sets no amount. Housing at Year 20 is not modeled yet. Separately, about $5,500 a year goes into the family's own SRA account: owned savings, not counted as income [estimate]." },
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
      yr1:  { v: "101–102%", s: "vs CBO 102% baseline. Per Ch 15, surplus timing is set by the scored model [PENDING: scored fiscal model]." },
      yr5:  { v: "100–112%",  s: "vs CBO 110% baseline. The Legacy-and-Floor Charge (Ch 32) starts this year and does most of the early work [estimate]." },
      yr10: { v: "93–103%",  s: "vs CBO 120% baseline; full range 83–119% [estimate]." },
      yr20: { v: "76–110%",  s: "vs CBO 145% baseline. Deficit about 0–2% of GDP if the cap is enforced, about 4% on identified savings alone [estimate]. SWF paying about $21B/yr (estimate)." },
    },
  },
  {
    l: "Cost-of-living index (today = 100)",
    byHorizon: {
      yr1:  { v: "Model pending", s: "No cost-of-living model yet; CBO publishes no such index. Architecture beginning. Survival Deduction + CDCTC hit immediately." },
      yr5:  { v: "Model pending", s: "No cost-of-living model yet; CBO publishes no such index. Healthcare admin reforms cutting costs. Energy / housing trajectories compounding." },
      yr10: { v: "Model pending", s: "No cost-of-living model yet; CBO publishes no such index. Healthcare about 20.3% of GDP vs 21.1% on the CMS path [estimate]. Status quo families going underwater on necessities." },
      yr20: { v: "Model pending", s: "No cost-of-living model yet; CBO publishes no such index. Healthcare 13–15% of GDP is a target (needs a 27–34% cut). Energy −35–45%. Childcare −35–50%. Housing: mortgage payment on a median home about 30% of income by Year 10 vs 33% status quo [estimate]." },
    },
  },
  {
    v: "$60–160B",
    l: "Realistically recoverable federal waste a year [estimate]",
    s: "GAO counts $186B in improper payments (FY2025). Spending capped at 20% of GDP by Year 10, 18% target by Year 20 — the cap, not waste recovery, does most of the work.",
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
      yr1:  { v: "60–68", s: "vs CBO 50. Trust in Govt (Pew measure): 17–21% (17% today). Anti-corruption + transparency landing." },
      yr5:  { v: "68–76", s: "vs CBO 50. Trust in Govt (Pew measure): 17–24% vs 17–18% status quo. Privacy, licensing, and structural reforms compounding." },
      yr10: { v: "75–85", s: "vs CBO 48. Trust in Govt (Pew measure): 17–29%, up to 39% with a strong economy. Population Branch + VoNC + jury reforms operative." },
      yr20: { v: "82–92", s: "vs CBO 45. Trust in Govt (Pew measure): 17–29%, up to 35% with a strong economy. LFPR: 64.5–66%. Real wages: about +28% over 20 years vs CBO +14.6% [estimate]." },
    },
  },
];

export const TICKER_FACTS = [
  "56 chapters, 9 parts, 12 Reclamations, 1 governing logic",
  "85% favorability on Anti-Corruption — the platform's #1 chapter",
  "Every new law must clear the Five-Pillar Test: Freedom, Finances, Health, Transparency, or Smaller Government",
  "Corporate fiduciary duty re-anchored to employees and consumers — not shareholders",
  "82% on Democratic Reform • 82% on Veterans' Mental Health • 80% on Healthcare Cost Control",
  "Insurance reimburses you, not the provider — Seller-Blind Financing Doctrine",
  "Necessary expenses are write-offs — just like businesses. Zero tax on groceries, medicine, childcare, utilities.",
  "Term limits: 12-year cap in House and Senate. 18-year SCOTUS terms.",
  "Free universal background checks. Zero weapon bans. Armed security at every school.",
  "Personal data is your property. Mandatory compensation when it generates commercial value.",
  "Your Sovereign Retirement Account: 12.4% payroll tax — invested in markets, owned by you",
  "Pentagon audit compliance — with consequences. 17/day veteran suicide rate cut by half.",
  "GAO documents $186 billion in improper payments (FY2025); Reclaim counts $60–160 billion a year as realistically recoverable [estimate]",
  "Sovereign Wealth Fund seeded from royalties, spectrum, asset sales and audited surplus (about $23B/yr). By Year 20: about $685B (2026 $), paying about $21B/yr (estimate).",
  "Underground power in all new development. Self-healing roads. PFAS destruction at scale.",
  "Right to repair: you bought it, you own it, you fix it.",
  "Population Branch — citizen veto by simple majority of votes cast; 60% for citizen-initiated laws. The emergency brake politicians won't install themselves.",
];

// Top 10 Chapters by Total Favorability — verbatim from
// "Complete Platform Favorability Matrix" / "Top 10 Chapters by Total Favorability"
// in Part_IX_Implementation_Reality.docx. Chapter numbers are V4.1
// (renumbered: old Ch ≥12 → +1 to accommodate the new Ch 12 Five-Pillar Law
// Test).
export const TOP_CHAPTERS = [
  { rank: "#1",  ch: "Ch 4",  title: "Anti-Corruption & Radical Transparency",          score: "85%" },
  { rank: "#2",  ch: "Ch 7",  title: "Democratic Reform & Political Accountability",    score: "82%" },
  { rank: "#3",  ch: "Ch 53", title: "Veterans' Mental Health & Suicide Prevention",    score: "82%" },
  { rank: "#4",  ch: "Ch 33", title: "Healthcare Cost Control & Preventive Care",       score: "80%" },
  { rank: "#5",  ch: "Ch 27", title: "Fiscal Accountability & Results-Based Budgeting", score: "78%" },
  { rank: "#6",  ch: "Ch 10", title: "Digital Privacy & Data Sovereignty",              score: "76%" },
  { rank: "#7",  ch: "Ch 1",  title: "The Reclaim Doctrine",                            score: "72%" },
  { rank: "#8",  ch: "Ch 15", title: "Path to Surplus",                                 score: "72%" },
  { rank: "#9",  ch: "Ch 22", title: "Corporate Stabilization Without Bailouts",        score: "72%" },
  { rank: "#10", ch: "Ch 28", title: "National Debt & Fiscal Honesty",                  score: "72%" },
];

// ═══════════════════════════════════════════════════════════════
// SRA COMPOUND INTEREST CALCULATOR (Ch 32)
// ═══════════════════════════════════════════════════════════════
//
// Unified five-tier architecture — three modeled buckets:
//
//   TIER 1 — Mandatory Base. 12.4% on wages up to the SS wage base
//   ($168,600 yr 0, indexed 2.5%/yr AWI). Subject to graduated solidarity
//   threshold ($500K–$3M, 5%–60%).
//
//   TIER 2 — Voluntary Boost. Worker-elected contribution on top of Tier 1.
//   Absorbs 401(k) employee deferral + IRA contribution. Combined cap
//   $30,000/yr (indexed). 100% retained, no solidarity. Default scenario
//   models a realistic per-bracket participation rate, not the maximum.
//
//   TIER 3 — Employer Match. Voluntary employer match up to 6% of salary.
//   Absorbs 401(k) match function. WES-qualifying employers receive a
//   100% federal tax credit on the match for workers under $40K. 100%
//   retained by the worker, no solidarity, max 2-year vesting.
//
// Tier 4 (self-directed sleeve) and Tier 5 (SRA-SE for self-employed) are
// account configurations, not separate buckets — not modeled separately.
//
// Existing 401(k)/IRA balances are UNTOUCHED. Voluntary tax-free rollover
// is permitted. No new 401(k)/IRA accounts opened after Year 5.
//
// Redistribution supplements combine three revenue streams:
//   1. Solidarity threshold pool (Tier 1 redirections)
//   2. Sovereign Wealth Fund disbursements (Ch 16 SWF)
//   3. Federal "Survival SRA" supplement for bottom 40% (FCT/tariff funded)

const CONTRIBUTION_RATE = 0.124;
const MARKET_RETURN = 0.07;
const VOLUNTARY_ANNUAL_CAP = 30_000;
const SS_WAGE_BASE_INITIAL = 168_600;
const SS_WAGE_BASE_GROWTH = 0.025;
const SOLIDARITY_FLOOR = 500_000;
const SOLIDARITY_CEILING = 3_000_000;
const SOLIDARITY_MIN_RATE = 0.05;
const SOLIDARITY_MAX_RATE = 0.60;

function solidarityRate(balance) {
  if (balance < SOLIDARITY_FLOOR) return 0;
  if (balance >= SOLIDARITY_CEILING) return SOLIDARITY_MAX_RATE;
  return (
    SOLIDARITY_MIN_RATE +
    ((balance - SOLIDARITY_FLOOR) / (SOLIDARITY_CEILING - SOLIDARITY_FLOOR)) *
      (SOLIDARITY_MAX_RATE - SOLIDARITY_MIN_RATE)
  );
}

// Bracket configs:
//   matureSupp     — annual national-scale redistribution supplement (ramps 0→full by yr 15)
//   voluntaryRate  — Tier 2 default contribution rate (% of salary), capped by VOLUNTARY_ANNUAL_CAP
//   matchRate      — Tier 3 default employer match (% of salary), max 6%
//
// Rates reflect realistic typical behavior per bracket, not maximums.
// Progressive participation: lower earners receive larger redistribution
// supplements; high earners have heavier non-SRA allocations (brokerage,
// RE, PE) so modeled voluntary/match rates decline with income.
const SRA_BRACKETS = [
  { key: "$35K",  salary: 35000,  wageGrowth: 0.035, matureSupp: 22000, voluntaryRate: 0.00, matchRate: 0.02 },
  { key: "$60K",  salary: 60000,  wageGrowth: 0.030, matureSupp: 15000, voluntaryRate: 0.02, matchRate: 0.03 },
  { key: "$85K",  salary: 85000,  wageGrowth: 0.028, matureSupp: 8000,  voluntaryRate: 0.04, matchRate: 0.05 },
  { key: "$150K", salary: 150000, wageGrowth: 0.029, matureSupp: 0,     voluntaryRate: 0.03, matchRate: 0.03 },
  { key: "$500K", salary: 500000, wageGrowth: 0.025, matureSupp: 0,     voluntaryRate: 0.01, matchRate: 0.01 },
];

function computeSRA(bracket, years) {
  let mandatory = 0;
  let voluntary = 0;
  let match = 0;
  let salary = bracket.salary;
  let wageCap = SS_WAGE_BASE_INITIAL;

  for (let yr = 1; yr <= years; yr++) {
    const cappedWages = Math.min(salary, wageCap);
    const mandContrib = cappedWages * CONTRIBUTION_RATE;
    const rate = solidarityRate(mandatory);
    const keptMand = mandContrib * (1 - rate);

    const suppFraction = yr <= 2 ? 0 : Math.min((yr - 2) / 13, 1);
    const supplement = bracket.matureSupp * suppFraction;

    mandatory = (mandatory + keptMand + supplement) * (1 + MARKET_RETURN);

    const volRate = bracket.voluntaryRate || 0;
    if (volRate > 0) {
      const volContrib = Math.min(salary * volRate, VOLUNTARY_ANNUAL_CAP);
      voluntary = (voluntary + volContrib) * (1 + MARKET_RETURN);
    }

    const matchRate = Math.min(bracket.matchRate || 0, 0.06);
    if (matchRate > 0) {
      const matchContrib = salary * matchRate;
      match = (match + matchContrib) * (1 + MARKET_RETURN);
    }

    salary *= 1 + bracket.wageGrowth;
    wageCap *= 1 + SS_WAGE_BASE_GROWTH;
  }

  return {
    mandatory: Math.round(mandatory),
    voluntary: Math.round(voluntary),
    match: Math.round(match),
  };
}

function computeSRASnapshots() {
  return SRA_BRACKETS.map((bracket) => {
    const snap = {};
    for (const yr of [1, 5, 10, 20]) {
      const r = computeSRA(bracket, yr);
      snap[`yr${yr}`] = r.mandatory;
      snap[`yr${yr}Vol`] = r.voluntary;
      snap[`yr${yr}Match`] = r.match;
    }
    return snap;
  });
}

const SRA_COMPUTED = computeSRASnapshots();

function fmtSRA(bracketIdx, horizon) {
  return "$" + SRA_COMPUTED[bracketIdx][horizon].toLocaleString("en-US");
}

function fmtSRATotal(bracketIdx, horizon) {
  const s = SRA_COMPUTED[bracketIdx];
  const total = s[horizon] + (s[`${horizon}Vol`] || 0) + (s[`${horizon}Match`] || 0);
  return "$" + total.toLocaleString("en-US");
}

// All horizon values verbatim from the per-bracket Household P&L tables in
// "How Reclaim Delivers" (February 2026 Edition).
//
// Each bracket has byHorizon: { yr1, yr5, yr10, yr20 }
//   adv = TOTAL ANNUAL ADVANTAGE row (Reclaim vs Status Quo)
//   sqDisc / rclDisc = BOTTOM LINE row (Status Quo vs Reclaim disposable)
//   sra = SRA Balance (Ch 31) row at that horizon
//   earn = Reclaim Income at that horizon (EARNINGS row)
//   discRcl / discSq = Discretionary income ($K) from visual analysis deck
//   effRateRcl / effRateSq = Effective tax rate (%) from visual analysis deck
export const HOUSEHOLD_TRAJECTORY = [
  {
    bracket: "$35K — Single Parent, 1 Child",
    desc: "Entry-level or service worker. 80%+ of income on necessities.",
    todaySqDisc: "$4,220",
    byHorizon: {
      yr1:  { earn: "$36,200",  adv: "+$9,231/yr",  sqDisc: "$3,488",  rclDisc: "$12,412", sra: fmtSRATotal(0,"yr1"),  discRcl: "$20K",  discSq: "$8K",   effRateRcl: "-17.5%", effRateSq: "-2.8%" },
      yr5:  { earn: "$41,600",  adv: "+$21,326/yr", sqDisc: "$101",    rclDisc: "$19,457", sra: fmtSRATotal(0,"yr5"),  discRcl: "$34K",  discSq: "$7K",   effRateRcl: "-15.4%", effRateSq: "-2.6%" },
      yr10: { earn: "$49,400",  adv: "+$44,297/yr", sqDisc: "-$4,809", rclDisc: "$34,647", sra: fmtSRATotal(0,"yr10"), discRcl: "$51K",  discSq: "$7K",   effRateRcl: "-10.5%", effRateSq: "-2.3%" },
      yr20: { earn: "$69,600",  adv: "+$93,694/yr", sqDisc: "-$17,643",rclDisc: "$61,485", sra: fmtSRATotal(0,"yr20"), discRcl: "$80K",  discSq: "$8K",   effRateRcl: "-7.2%",  effRateSq: "-1.9%" },
    },
  },
  {
    bracket: "$60K — Single Earner, No Kids",
    desc: "Mid-career single professional. Moderate necessity burden.",
    todaySqDisc: "$15,338",
    byHorizon: {
      yr1:  { earn: "$61,800",  adv: "+$5,800/yr",  sqDisc: "$14,769", rclDisc: "$20,133", sra: fmtSRATotal(1,"yr1"),  discRcl: "$26K",  discSq: "$16K",  effRateRcl: "2.9%",   effRateSq: "8.1%" },
      yr5:  { earn: "$69,600",  adv: "+$19,026/yr", sqDisc: "$12,282", rclDisc: "$28,463", sra: fmtSRATotal(1,"yr5"),  discRcl: "$44K",  discSq: "$17K",  effRateRcl: "3.5%",   effRateSq: "8.8%" },
      yr10: { earn: "$80,600",  adv: "+$38,396/yr", sqDisc: "$8,029",  rclDisc: "$39,291", sra: fmtSRATotal(1,"yr10"), discRcl: "$70K",  discSq: "$18K",  effRateRcl: "3.7%",   effRateSq: "9.1%" },
      yr20: { earn: "$108,400", adv: "+$87,416/yr", sqDisc: "-$3,520", rclDisc: "$62,112", sra: fmtSRATotal(1,"yr20"), discRcl: "$107K", discSq: "$22K",  effRateRcl: "4.4%",   effRateSq: "10.2%" },
    },
  },
  {
    bracket: "$85K — Married, 2 Children",
    desc: "Dual-income or single high-earner family. Classic middle class.",
    todaySqDisc: "$12,577",
    byHorizon: {
      yr1:  { earn: "$87,400",  adv: "+$22,310/yr",  sqDisc: "$11,312", rclDisc: "$33,005", sra: fmtSRATotal(2,"yr1"),  discRcl: "$50K",  discSq: "$31K",  effRateRcl: "-6.4%",  effRateSq: "2.5%" },
      yr5:  { earn: "$97,600",  adv: "+$44,857/yr",  sqDisc: "$5,765",  rclDisc: "$46,632", sra: fmtSRATotal(2,"yr5"),  discRcl: "$72K",  discSq: "$32K",  effRateRcl: "-4.2%",  effRateSq: "3.1%" },
      yr10: { earn: "$112,000", adv: "+$74,207/yr",  sqDisc: "-$2,509", rclDisc: "$61,785", sra: fmtSRATotal(2,"yr10"), discRcl: "$101K", discSq: "$34K",  effRateRcl: "0.9%",   effRateSq: "3.7%" },
      yr20: { earn: "$147,700", adv: "+$147,077/yr", sqDisc: "-$24,908",rclDisc: "$92,487", sra: fmtSRATotal(2,"yr20"), discRcl: "$150K", discSq: "$43K",  effRateRcl: "1.9%",   effRateSq: "4.3%" },
    },
  },
  {
    bracket: "$150K — Married, 1 Child",
    desc: "Professional household. Upper-middle. Higher discretionary share.",
    todaySqDisc: "$61,372",
    byHorizon: {
      yr1:  { earn: "$154,400", adv: "+$15,738/yr",  sqDisc: "$60,838", rclDisc: "$75,486",  sra: fmtSRATotal(3,"yr1"),  discRcl: "$86K",  discSq: "$72K",  effRateRcl: "9.9%",   effRateSq: "12.7%" },
      yr5:  { earn: "$173,000", adv: "+$43,696/yr",  sqDisc: "$58,474", rclDisc: "$95,099",  sra: fmtSRATotal(3,"yr5"),  discRcl: "$126K", discSq: "$77K",  effRateRcl: "5.7%",   effRateSq: "12.8%" },
      yr10: { earn: "$199,600", adv: "+$82,895/yr",  sqDisc: "$54,376", rclDisc: "$119,606", sra: fmtSRATotal(3,"yr10"), discRcl: "$180K", discSq: "$82K",  effRateRcl: "5.5%",   effRateSq: "13.3%" },
      yr20: { earn: "$265,700", adv: "+$181,770/yr", sqDisc: "$41,474", rclDisc: "$169,849", sra: fmtSRATotal(3,"yr20"), discRcl: "$261K", discSq: "$105K", effRateRcl: "5.1%",   effRateSq: "13.7%" },
    },
  },
  {
    bracket: "$500K — High Earner, 2 Children",
    desc: "Top 1%. FCT + speculation tax are primary new burdens.",
    todaySqDisc: "$300,074",
    byHorizon: {
      yr1:  { earn: "$512,500", adv: "-$8,210/yr",   sqDisc: "$302,174", rclDisc: "$291,408", sra: fmtSRATotal(4,"yr1"),  discRcl: "$329K", discSq: "$318K", effRateRcl: "21.2%",  effRateSq: "20.7%" },
      yr5:  { earn: "$565,700", adv: "+$41,752/yr",  sqDisc: "$310,168", rclDisc: "$334,680", sra: fmtSRATotal(4,"yr5"),  discRcl: "$393K", discSq: "$346K", effRateRcl: "19.6%",  effRateSq: "19.5%" },
      yr10: { earn: "$640,000", adv: "+$112,940/yr", sqDisc: "$318,809", rclDisc: "$386,063", sra: fmtSRATotal(4,"yr10"), discRcl: "$506K", discSq: "$385K", effRateRcl: "18.0%",  effRateSq: "18.6%" },
      yr20: { earn: "$819,300", adv: "+$287,806/yr", sqDisc: "$333,104", rclDisc: "$472,226", sra: fmtSRATotal(4,"yr20"), discRcl: "$646K", discSq: "$465K", effRateRcl: "16.2%",  effRateSq: "16.7%" },
    },
  },
];

// Retirement wealth comparison: Reclaim SRA vs Social Security projected benefit
// and average American retirement savings by income bracket.
//
// SRA balances are COMPUTED using the unified three-bucket model:
//   sra      = Tier 1 mandatory bucket (12.4% on wages up to SS cap, subject to solidarity)
//   sraVol   = Tier 2 voluntary bucket (per-bracket default rate, $30K/yr cap, 100% retained)
//   sraMatch = Tier 3 employer match bucket (per-bracket default rate, max 6% salary, 100% retained)
//
// Existing 401(k)/IRA balances (`avg401k`) shown for legacy comparison only —
// they are UNTOUCHED under the unified architecture and grandfathered forever.
// No new 401(k)/IRA accounts opened after Year 5.
//
// Social Security present value uses SSA-projected monthly benefit × 240
// months (20yr payout), discounted at 4%. Avg legacy 401(k)/IRA from
// Vanguard "How America Saves 2024" and Federal Reserve SCF 2022.

function sraBucket(bracketIdx, suffix) {
  const s = SRA_COMPUTED[bracketIdx];
  return {
    yr1: s[`yr1${suffix}`] || 0,
    yr5: s[`yr5${suffix}`] || 0,
    yr10: s[`yr10${suffix}`] || 0,
    yr20: s[`yr20${suffix}`] || 0,
  };
}

export const RETIREMENT_COMPARISON = [
  {
    bracket: "$35K",
    label: "Single Parent, 1 Child",
    sra:       SRA_COMPUTED[0],
    sraVol:    sraBucket(0, "Vol"),
    sraMatch:  sraBucket(0, "Match"),
    ssLumpSum: { yr1: 8400, yr5: 42000, yr10: 84000,  yr20: 168000 },
    avg401k:   12000,
    medianNetWorth: 14000,
    color: "#E63946",
  },
  {
    bracket: "$60K",
    label: "Single Earner, No Kids",
    sra:       SRA_COMPUTED[1],
    sraVol:    sraBucket(1, "Vol"),
    sraMatch:  sraBucket(1, "Match"),
    ssLumpSum: { yr1: 13200, yr5: 66000, yr10: 132000, yr20: 264000 },
    avg401k:   35000,
    medianNetWorth: 76000,
    color: "#F4C430",
  },
  {
    bracket: "$85K",
    label: "Married, 2 Children",
    sra:       SRA_COMPUTED[2],
    sraVol:    sraBucket(2, "Vol"),
    sraMatch:  sraBucket(2, "Match"),
    ssLumpSum: { yr1: 18000, yr5: 90000, yr10: 180000, yr20: 360000 },
    avg401k:   63000,
    medianNetWorth: 155000,
    color: "#3B82F6",
  },
  {
    bracket: "$150K",
    label: "Professional, 1 Child",
    sra:       SRA_COMPUTED[3],
    sraVol:    sraBucket(3, "Vol"),
    sraMatch:  sraBucket(3, "Match"),
    ssLumpSum: { yr1: 22800, yr5: 114000, yr10: 228000, yr20: 456000 },
    avg401k:   175000,
    medianNetWorth: 388000,
    color: "#4FC18B",
  },
  {
    bracket: "$500K",
    label: "High Earner, 2 Children",
    sra:       SRA_COMPUTED[4],
    sraVol:    sraBucket(4, "Vol"),
    sraMatch:  sraBucket(4, "Match"),
    ssLumpSum: { yr1: 26400, yr5: 132000, yr10: 264000, yr20: 528000 },
    avg401k:   650000,
    medianNetWorth: 1200000,
    color: "#A78BFA",
  },
];
