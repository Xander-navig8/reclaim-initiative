import { SRA } from "./analysis.js";
import { householdById, REFERENCE_HOUSEHOLD_ID, essentialsShare } from "./projections/households.js";
import { metricByKey, cellValue } from "./projections/scoreboard.js";

const REF_SHARE = essentialsShare(householdById(REFERENCE_HOUSEHOLD_ID));
const CBO_GDP_2036 = cellValue(metricByKey("gdp"), "cbo", "yr10");

// Economic Impact page data — policy stack, chapters, and section copy.
// Chart data (SHOWDOWN, SRA, PLATFORMS) imported from analysis.js at the page level.

export const ECONOMY_CHAPTERS = [
  { ch: 15, title: "Path to Surplus — Fiscal Trajectory", desc: "Three-bucket fiscal model aimed at the $1.85T deficit: new revenue, waste recovery, and structural GDP growth (each 1% of extra GDP cuts the deficit by about $60–80B a year by the mid-2030s, CBO rule of thumb)." },
  { ch: 16, title: "The Sovereignty Revenue Model", desc: "Survival Deduction, tiered FCT replacing income tax complexity, IRS gap recovery, citizen-directed allocation, and the Sovereign Wealth Fund." },
  { ch: 23, title: "Invisible Surcharge — Corporate Debt Discipline", desc: "Seller-blind pricing reform so prices reflect real costs, not financing structures. Small businesses under $25M keep full deductibility." },
  { ch: 22, title: "Corporate Stabilization Without Bailouts", desc: "Structured wind-down replaces taxpayer bailouts. Small businesses get equal access to emergency credit — not just Fortune 500." },
  { ch: 31, title: "Stakeholder Fiduciary Duty & Workforce Reform", desc: "Employees → consumers → creditors → shareholders. Buyback accountability, profit-sharing tax exemption, dual-fiduciary standard." },
  { ch: 32, title: "Sovereign Retirement Account", desc: "Payroll contributions redirected into personally owned, market-invested accounts, phased in by age cohort from Year 5 and reaching about $1.42T/yr at full transition (Year 25+). Funded by the Legacy-and-Floor Charge, it is new national saving." },
  { ch: 9,  title: "Regulatory Simplification — Fewer Rules + Prison", desc: "Targets a 30–40% cut in compliance costs (a NAM-commissioned study puts the total at $2.1T/yr). Sunset + consolidation + strict enforcement replaces volume-based regulation." },
  { ch: 54, title: "Federal Relocation & Regional Multiplier", desc: "Moving federal agencies into small and mid-sized towns brings jobs, housing demand and tax base to the places that receive them: Bonn gained about 0.9 private jobs for every public job it received. Nationally, jobs move rather than appear." },
];

export const POLICY_STACK = [
  {
    title: "SRA Market Injection",
    chapter: "Ch 32",
    icon: "📈",
    summary: "About $1.42T/yr of owned retirement saving at full transition (Year 25+), phased in from Year 5. Every covered worker (about 184 million in 2026) becomes a direct owner through a personally owned, market-invested Sovereign Retirement Account.",
  },
  {
    title: "Fair Consumption Tax",
    chapter: "Ch 16 / 26",
    icon: "💰",
    summary: "Tiered FCT replaces income tax complexity. Small businesses no longer need CPAs to navigate a 74,000-page tax code. Necessities are constitutionally tax-free.",
  },
  {
    title: "Regulatory Streamlining",
    chapter: "Ch 9",
    icon: "📋",
    summary: "Targets a 30–40% cut in compliance costs, which a NAM-commissioned study puts at $2.1 trillion a year; small firms pay about 29% more per employee than large ones by the same study. Sunset + consolidation + enforcement.",
  },
  {
    title: "Fiduciary Duty Reform",
    chapter: "Ch 31",
    icon: "🏢",
    summary: "Employees first, then consumers, then creditors, then shareholders. Stock buyback accountability, profit-sharing tax exemptions, and a dual-fiduciary standard.",
  },
  {
    title: "Corporate Debt Discipline",
    chapter: "Ch 23",
    icon: "🏷️",
    summary: "Nonfinancial businesses owe about $24T (Fed Financial Accounts, mid-2026), and part of that interest cost reaches consumers through prices. Seller-blind pricing reform with a small-business carve-out under $25M.",
  },
  {
    title: "Federal Relocation Multiplier",
    chapter: "Ch 54",
    icon: "🏘️",
    summary: "Moving federal agencies out of the Beltway into small and mid-sized towns brings new jobs, housing demand, and tax base to communities that need them most — Bonn gained about 0.9 private jobs for every public job it received.",
  },
];

export const SECTION_COPY = {
  hero: {
    eyebrow: "Economy · Markets · Business Growth",
    headline: "What Happens When 130 Million Americans Become Capital Owners?",
    body: "Payroll taxes that today fund government IOUs become owned retirement savings, phased in from Year 5 and reaching about $1.42 trillion a year at full transition. A simpler tax code. Regulatory streamlining that targets a 30–40% cut in compliance costs. Corporate accountability that puts employees and consumers ahead of stock buybacks. Our estimate: growth modestly above CBO's baseline, about 2.0% a year at Year 10 (range 1.9–2.2%) against CBO's 1.8%, with the biggest gain from new national saving [estimate; integrated audit, middle case].",
  },
  capitalInjection: {
    eyebrow: "Capital Injection · SRA Market Flow",
    headline: "The Largest Structural Capital Injection in American History",
    body: "Today, your 12.4% payroll deduction funds Social Security, whose main trust fund runs out of reserves in late 2032 (combined funds in 2034, 2026 Trustees Report); after that, benefits are cut automatically unless Congress acts. The Sovereign Retirement Account redirects that same deduction into personally owned, market-invested accounts, phased in by age cohort from Year 5. Balances are projected at a 4% real return, with a 2% stress case and a 6% optimistic case [estimate]. At full transition (Year 25+) that is about $1.42 trillion a year of new long-term saving. Because the Legacy-and-Floor Charge pays for current retirees instead of borrowing, that saving adds to the nation's capital stock, which raises output and wages over time. And it is locked in until retirement age, so it keeps buying during downturns.",
  },
  gdp: {
    eyebrow: "GDP Growth · CBO Baseline vs Reclaim Estimate",
    headline: "Structural Growth, Not Stimulus Checks",
    body: `Our estimate puts Reclaim's growth modestly above CBO's baseline: about 2.0% a year at Year 10 (range 1.9–2.2%; CBO: ${CBO_GDP_2036.toFixed(1)}% in 2036) and about 2.2% at Year 20 (2.0–2.5%; CBO: 1.6% in 2046), a GDP level about 2.4% above CBO at Year 10 and 4.1% at Year 20 [estimate; integrated audit, middle case]. The biggest lever is new national saving from the SRA transition, about $${Math.round(SRA.cumulative[3].low)}–${Math.round(SRA.cumulative[3].high)}T in accounts by Year 20 [estimate: study cohort model], because the Legacy-and-Floor Charge pays for current retirees instead of borrowing. Next come regulatory streamlining and lower federal borrowing; strategic tariffs are a small drag. The former 3.0–4.5% figure would need productivity growth faster than any decade since 1948, with a labor force growing far more slowly than it did then. Each 1% of extra GDP cuts the deficit by about $60–80 billion a year by the mid-2030s (CBO rule of thumb).`,
  },
  smallBiz: {
    eyebrow: "Small & Medium Business · Growth Engine",
    headline: "Small Business Wins When the Playing Field Is Level",
    body: "CBO does not project small-business growth, so there is no official baseline for this chart; both lines are Reclaim projections, unscored. What the evidence supports: small firms carry a heavier compliance load per employee than large ones, so Ch 9's targeted cuts in compliance costs, equal access to emergency credit (Ch 22) and a simpler tax code help them most. The size of the effect is not yet modeled [model pending].",
  },
  sp500: {
    eyebrow: "Stock Market · S&P 500 Trajectory",
    headline: "More Owners, Steadier Buyers — Not a Promise of Higher Returns",
    body: "CBO does not project stock returns. Since 1928 the S&P 500 has returned about 10.0% a year before inflation and 6.8% after (NYU Stern, Damodaran data, 1928–2025). SRA contributions add a steady buyer, and while that money flows in it can push prices up. But higher prices relative to earnings mean lower returns afterward, so Reclaim does not count on higher market returns: SRA balances are projected at a 4% real return, with a 2% stress case and a 6% optimistic case [estimate]. Because withdrawals are age-gated (59.5 tax-free, 55 hardship), contributions keep buying through downturns.",
  },
  stability: {
    eyebrow: "Market Stability · Structural Volatility Reduction",
    headline: "Sticky Capital: Steady Buyers in a Downturn",
    body: "Crashes in 2000, 2008 and 2020 were driven by falling earnings and credit, and prices fall whether or not small investors sell. What locked-in contributions change is who buys at the bottom. Brokerage accounts have no withdrawal restrictions, and even 401(k)s allow hardship distributions. The SRA is different: Tier 1 mandatory contributions cannot be withdrawn before age 59.5 (hardship at 55, loans only before that), so SRA holders keep buying through payroll contributions in every downturn. The Sovereign Wealth Fund (about $0.7T by Year 20, 2026 dollars [estimate]) can also buy when markets are distressed. Australia's Superannuation system (mandatory 11.5%) kept money flowing through 2008 and 2020; its market's total-return recovery after 2008 (September 2013) came a few months after the S&P 500's, so the record supports steadier buying, not faster recoveries.",
  },
};
