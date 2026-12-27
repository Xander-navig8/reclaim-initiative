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
      yr10: { v: "+$4,200/yr (+$1,800 to +$7,400)", s: "2026 dollars vs CBO, typical (middle-fifth) family, final Dec 4 2026 run (results_final.json), middle case with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design (cautious $1,836, as-designed $7,394). Counts federal taxes (FCT and Legacy-and-Floor Charge, after the Survival Deduction, the caregiver credit and the wage exemption), after-tax wages, the health premium and out-of-pocket health costs. A parent at home with children under five adds the Ch 29 caregiver credit ($16,500). Separately, about $2,400 a year goes into the family's own SRA: owned savings, not counted as income [estimate]." },
      yr20: { v: "+$8,200/yr (+$6,100 to +$12,600)", s: "2026 dollars vs CBO, typical (middle-fifth) family, final Dec 4 2026 run (results_final.json), middle case with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design (cautious $6,054, as-designed $12,571). By Year 20 about 94% of payroll has switched, so the middle-fifth tax rate falls to about 11.8% (vs 14.5% today); most of the gain is higher after-tax pay and lower premiums. Separately, about $5,500 a year goes into the family's own SRA; the middle fifth's balance is about $78,000, or about $9,000 after subtracting the Social Security benefits given up [estimate]." },
    },
  },
  {
    v: "$0.9T/yr by Yr 10",
    l: "Redirected from Social Security IOUs into your Sovereign Retirement Account",
    s: "As workers switch (youngest first, from Year 5), the same 12.4% Social Security tax goes into accounts they own: about $0.9T a year by Year 10 and $2.9T by Year 20 (nominal). Assumed 4% real return (2–6% range). Portable. Inheritable. Capped at the Social Security wage base [estimate].",
  },
  {
    l: "Debt-to-GDP — Reclaim trajectory",
    byHorizon: {
      yr1:  { v: "101.7%", s: "vs CBO 102.1% baseline. Final Dec 4 2026 run (results_final.json), middle case [estimate]." },
      yr5:  { v: "109% (106–112%)",  s: "vs CBO 109.6% baseline. Final Dec 4 2026 run, middle case, cautious–as-designed 105.8–112.0% [estimate]." },
      yr10: { v: "109% (98–118%)",  s: "vs CBO 120.2% baseline (Feb 2026). Final Dec 4 2026 run (results_final.json), middle case 108.6% with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design; cautious 117.7%, as-designed 98.2% [estimate]." },
      yr20: { v: "117% (87–144%)",  s: "vs CBO 144.5% baseline. Middle case 116.9% (cautious 143.9%, as-designed 86.6%); deficit 4.3% of GDP (1.2–7.1%). Final Dec 4 2026 run with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design. SWF paying about $21B/yr (estimate)." },
    },
  },
  {
    l: "Cost-of-living burden (CBO path = 100)",
    byHorizon: {
      yr1:  { v: "Model pending", s: "No cost-of-living model yet; CBO publishes no such index. Architecture beginning. Survival Deduction + CDCTC hit immediately." },
      yr5:  { v: "Model pending", s: "No cost-of-living model yet; CBO publishes no such index. Healthcare admin reforms cutting costs. Energy / housing trajectories compounding." },
      yr10: { v: "96.9 (94.4–99.1)", s: "vs CBO path = 100 (essential costs over after-tax income, middle fifth), PAAT-42 final run, middle case. Health spending 19.7% (19.2–20.1%) of GDP vs 21.1% on the CMS path [estimate]." },
      yr20: { v: "92.6 (88.9–94.3)", s: "vs CBO path = 100, PAAT-42 final run, middle case. Health spending 7.0% (4.6–9.4%) below the CMS path; mortgage payment share 28.7% (28.7–30.4%) vs 33.0% [estimate]." },
    },
  },
  {
    v: "$65–160B/yr",
    l: "Waste and improper payments recovered [estimate]",
    s: "Waste and improper-payment savings the fiscal model credits (0.2–0.5% of GDP). Federal outlays fall from 23.4% of GDP today to about 21.2% (19.3–23.1%) by Year 20, not 15% [estimate].",
  },
  {
    l: "Poverty rate — Reclaim trajectory (Supplemental Poverty Measure)",
    byHorizon: {
      yr1:  { v: "Model pending", s: "Year 1 is not modeled; the integrated audit covers Years 10 and 20. Graduated 30% taper exit ramp begins. Survival Deduction in effect [model pending]." },
      yr5:  { v: "Model pending", s: "Year 5 is not modeled; the integrated audit covers Years 10 and 20. Childcare equalizer + WES raise credits + zero tax on survival compounding [model pending]." },
      yr10: { v: "11.4% (10.4–12.5%)",  s: "Supplemental Poverty Measure vs 13.1% today (Census, 2025); final Dec 4 2026 run (results_final.json), middle case with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design. Official measure 9.1% (8.4–9.5%) vs 10.2%. Mostly the caregiver credit, more housing, the disability floor and job training; cash lump sums and coaching show little effect in studies [estimate]." },
      yr20: { v: "11.2% (10.1–12.4%)",  s: "Supplemental Poverty Measure vs 13.1% today; final Dec 4 2026 run, middle case. Official measure 8.9% (7.9–9.4%) vs 10.2%. Lower, not halved [estimate]." },
    },
  },
  {
    l: "Freedom Index — Reclaim trajectory",
    byHorizon: {
      yr1:  { v: "60–68", s: "vs CBO 50. Trust in Govt (Pew measure): 17–21% (17% today). Anti-corruption + transparency landing." },
      yr5:  { v: "68–76", s: "vs CBO 50. Trust in Govt (Pew measure): 17–24% vs 17–18% status quo. Privacy, licensing, and structural reforms compounding." },
      yr10: { v: "Not scored", s: "No measurable freedom index. Trust in government 31% (22–43%) vs 18% status quo. Population Branch + VoNC + jury reforms operative [estimate]." },
      yr20: { v: "Not scored", s: "Trust in government 29% (23–39%) vs 18%. Prime-age employment 83.6% (83.0–84.2%) vs 83.0% CBO. Real wages +29.2% (24.5–40.9%) cumulative vs +14.6% CBO [estimate]." },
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
  "Term limits: 12-year cap in House and Senate. 18-year SCOTUS terms on a fixed nine-seat Court. No new federal term at 70 or older.",
  "Free universal background checks. Zero weapon bans. Armed security at every school.",
  "Personal data is your property. Mandatory compensation when it generates commercial value.",
  "Your Sovereign Retirement Account: 12.4% payroll tax — invested in markets, owned by you",
  "Pentagon audit compliance — with consequences. 17/day veteran suicide rate cut by half.",
  "$65–160 billion a year in waste and improper-payment savings, as scored (0.2–0.5% of GDP) [estimate]",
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
const MARKET_RETURN = 0.04; // real; integrated audit middle case (2% stress, 6% optimistic, Ch 32)
const SWITCH_YEAR = 6;     // Ch 32: cohorts switch from Year 5–6, youngest first
const PRICE_PATH = 0.01;   // Ch 19 1%-a-year price path: report balances in 2026 dollars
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
  // matureSupp set to 0 (integrated audit E58): no chapter sources a redistribution supplement amount.
  { key: "$35K",  salary: 35000,  wageGrowth: 0.035, matureSupp: 0, voluntaryRate: 0.00, matchRate: 0.02 },
  { key: "$60K",  salary: 60000,  wageGrowth: 0.030, matureSupp: 0, voluntaryRate: 0.02, matchRate: 0.03 },
  { key: "$85K",  salary: 85000,  wageGrowth: 0.028, matureSupp: 0, voluntaryRate: 0.04, matchRate: 0.05 },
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
    if (yr < SWITCH_YEAR) {
      salary *= 1 + bracket.wageGrowth - PRICE_PATH;
      wageCap *= 1 + SS_WAGE_BASE_GROWTH - PRICE_PATH;
      continue;
    }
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

    salary *= 1 + bracket.wageGrowth - PRICE_PATH;
    wageCap *= 1 + SS_WAGE_BASE_GROWTH - PRICE_PATH;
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
      yr10: { earn: "$49,400",  adv: "+$2,630/yr", sqDisc: "-$4,809", rclDisc: "$34,647", sra: fmtSRATotal(0,"yr10"), discRcl: "$51K",  discSq: "$7K",   effRateRcl: "9.6%", effRateSq: "9.8%" },
      yr20: { earn: "$69,600",  adv: "+$4,800/yr", sqDisc: "-$17,643",rclDisc: "$61,485", sra: fmtSRATotal(0,"yr20"), discRcl: "$80K",  discSq: "$8K",   effRateRcl: "6.0%",  effRateSq: "9.8%" },
    },
  },
  {
    bracket: "$60K — Single Earner, No Kids",
    desc: "Mid-career single professional. Moderate necessity burden.",
    todaySqDisc: "$15,338",
    byHorizon: {
      yr1:  { earn: "$61,800",  adv: "+$5,800/yr",  sqDisc: "$14,769", rclDisc: "$20,133", sra: fmtSRATotal(1,"yr1"),  discRcl: "$26K",  discSq: "$16K",  effRateRcl: "2.9%",   effRateSq: "8.1%" },
      yr5:  { earn: "$69,600",  adv: "+$19,026/yr", sqDisc: "$12,282", rclDisc: "$28,463", sra: fmtSRATotal(1,"yr5"),  discRcl: "$44K",  discSq: "$17K",  effRateRcl: "3.5%",   effRateSq: "8.8%" },
      yr10: { earn: "$80,600",  adv: "+$2,630/yr", sqDisc: "$8,029",  rclDisc: "$39,291", sra: fmtSRATotal(1,"yr10"), discRcl: "$70K",  discSq: "$18K",  effRateRcl: "9.6%",   effRateSq: "9.8%" },
      yr20: { earn: "$108,400", adv: "+$4,800/yr", sqDisc: "-$3,520", rclDisc: "$62,112", sra: fmtSRATotal(1,"yr20"), discRcl: "$107K", discSq: "$22K",  effRateRcl: "6.0%",   effRateSq: "9.8%" },
    },
  },
  {
    bracket: "$85K — Married, 2 Children",
    desc: "Dual-income or single high-earner family. Classic middle class.",
    todaySqDisc: "$12,577",
    byHorizon: {
      yr1:  { earn: "$87,400",  adv: "+$22,310/yr",  sqDisc: "$11,312", rclDisc: "$33,005", sra: fmtSRATotal(2,"yr1"),  discRcl: "$50K",  discSq: "$31K",  effRateRcl: "-6.4%",  effRateSq: "2.5%" },
      yr5:  { earn: "$97,600",  adv: "+$44,857/yr",  sqDisc: "$5,765",  rclDisc: "$46,632", sra: fmtSRATotal(2,"yr5"),  discRcl: "$72K",  discSq: "$32K",  effRateRcl: "-4.2%",  effRateSq: "3.1%" },
      yr10: { earn: "$112,000", adv: "+$4,220/yr",  sqDisc: "-$2,509", rclDisc: "$61,785", sra: fmtSRATotal(2,"yr10"), discRcl: "$101K", discSq: "$34K",  effRateRcl: "15.2%",   effRateSq: "14.5%" },
      yr20: { earn: "$147,700", adv: "+$8,210/yr", sqDisc: "-$24,908",rclDisc: "$92,487", sra: fmtSRATotal(2,"yr20"), discRcl: "$150K", discSq: "$43K",  effRateRcl: "11.8%",   effRateSq: "14.5%" },
    },
  },
  {
    bracket: "$150K — Married, 1 Child",
    desc: "Professional household. Upper-middle. Higher discretionary share.",
    todaySqDisc: "$61,372",
    byHorizon: {
      yr1:  { earn: "$154,400", adv: "+$15,738/yr",  sqDisc: "$60,838", rclDisc: "$75,486",  sra: fmtSRATotal(3,"yr1"),  discRcl: "$86K",  discSq: "$72K",  effRateRcl: "9.9%",   effRateSq: "12.7%" },
      yr5:  { earn: "$173,000", adv: "+$43,696/yr",  sqDisc: "$58,474", rclDisc: "$95,099",  sra: fmtSRATotal(3,"yr5"),  discRcl: "$126K", discSq: "$77K",  effRateRcl: "5.7%",   effRateSq: "12.8%" },
      yr10: { earn: "$199,600", adv: "+$5,740/yr",  sqDisc: "$54,376", rclDisc: "$119,606", sra: fmtSRATotal(3,"yr10"), discRcl: "$180K", discSq: "$82K",  effRateRcl: "18.4%",   effRateSq: "17.7%" },
      yr20: { earn: "$265,700", adv: "+$12,460/yr", sqDisc: "$41,474", rclDisc: "$169,849", sra: fmtSRATotal(3,"yr20"), discRcl: "$261K", discSq: "$105K", effRateRcl: "15.1%",   effRateSq: "17.7%" },
    },
  },
  {
    bracket: "$500K — High Earner, 2 Children",
    desc: "Top 1%. FCT + speculation tax are primary new burdens.",
    todaySqDisc: "$300,074",
    byHorizon: {
      yr1:  { earn: "$512,500", adv: "-$8,210/yr",   sqDisc: "$302,174", rclDisc: "$291,408", sra: fmtSRATotal(4,"yr1"),  discRcl: "$329K", discSq: "$318K", effRateRcl: "21.2%",  effRateSq: "20.7%" },
      yr5:  { earn: "$565,700", adv: "+$41,752/yr",  sqDisc: "$310,168", rclDisc: "$334,680", sra: fmtSRATotal(4,"yr5"),  discRcl: "$393K", discSq: "$346K", effRateRcl: "19.6%",  effRateSq: "19.5%" },
      yr10: { earn: "$640,000", adv: "+$4,330/yr", sqDisc: "$318,809", rclDisc: "$386,063", sra: fmtSRATotal(4,"yr10"), discRcl: "$506K", discSq: "$385K", effRateRcl: "27.1%",  effRateSq: "25.3%" },
      yr20: { earn: "$819,300", adv: "+$15,780/yr", sqDisc: "$333,104", rclDisc: "$472,226", sra: fmtSRATotal(4,"yr20"), discRcl: "$646K", discSq: "$465K", effRateRcl: "25.4%",  effRateSq: "25.3%" },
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
