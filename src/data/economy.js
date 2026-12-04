import { SRA } from "./analysis.js";
import { householdById, REFERENCE_HOUSEHOLD_ID, essentialsShare } from "./projections/households.js";
import { metricByKey, cellValue } from "./projections/scoreboard.js";

const REF_SHARE = essentialsShare(householdById(REFERENCE_HOUSEHOLD_ID));
const CBO_GDP_2036 = cellValue(metricByKey("gdp"), "cbo", "yr10");

// Economic Impact page data — policy stack, chapters, and section copy.
// Chart data (SHOWDOWN, SRA, PLATFORMS) imported from analysis.js at the page level.

export const ECONOMY_CHAPTERS = [
  { ch: 15, title: "Path to Surplus — Fiscal Trajectory", desc: "Three-bucket fiscal model that closes the $1.9T deficit: new revenue, waste recovery, and structural GDP growth (+1% GDP = $150–200B in federal revenue)." },
  { ch: 16, title: "The Sovereignty Revenue Model", desc: "Survival Deduction, tiered FCT replacing income tax complexity, IRS gap recovery, citizen-directed allocation, and the Sovereign Wealth Fund." },
  { ch: 21, title: "Invisible Surcharge — Corporate Debt Discipline", desc: "Seller-blind pricing reform eliminating $1.08T/yr in corporate interest passed to consumers. Small businesses under $25M keep full deductibility." },
  { ch: 22, title: "Corporate Stabilization Without Bailouts", desc: "Structured wind-down replaces taxpayer bailouts. Small businesses get equal access to emergency credit — not just Fortune 500." },
  { ch: 31, title: "Stakeholder Fiduciary Duty & Workforce Reform", desc: "Employees → consumers → creditors → shareholders. Buyback accountability, profit-sharing tax exemption, dual-fiduciary standard." },
  { ch: 32, title: "Sovereign Retirement Account", desc: "$1.42T/yr redirected from government IOUs into personally owned, market-invested accounts — the largest structural capital injection in U.S. history." },
  { ch: 9,  title: "Regulatory Simplification — Fewer Rules + Prison", desc: "Current compliance cost: $2.1T/yr. Sunset + consolidation + strict enforcement replaces volume-based regulation." },
  { ch: 54, title: "Federal Relocation & Regional Multiplier", desc: "Decentralizing federal agencies into small and mid-sized towns creates 2–3× local economic multipliers per relocated position." },
];

export const POLICY_STACK = [
  {
    title: "SRA Market Injection",
    chapter: "Ch 32",
    icon: "📈",
    summary: "$1.42T/yr in new structural equity demand. 130 million Americans become direct market participants through personally owned, market-invested Sovereign Retirement Accounts.",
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
    summary: "Current compliance costs U.S. businesses $2.1 trillion per year — hitting small firms 30% harder per employee than large ones. Sunset + consolidation + enforcement.",
  },
  {
    title: "Fiduciary Duty Reform",
    chapter: "Ch 31",
    icon: "🏢",
    summary: "Employees first, then consumers, then creditors, then shareholders. Stock buyback accountability, profit-sharing tax exemptions, and a dual-fiduciary standard.",
  },
  {
    title: "Corporate Debt Discipline",
    chapter: "Ch 21",
    icon: "🏷️",
    summary: "$21.6T in corporate debt generates $1.08T/yr in interest costs passed directly to consumers. Seller-blind pricing reform with a small-business carve-out under $25M.",
  },
  {
    title: "Federal Relocation Multiplier",
    chapter: "Ch 54",
    icon: "🏘️",
    summary: "Moving federal agencies out of the Beltway into small and mid-sized towns produces 2–3× local economic multipliers — new jobs, housing demand, and tax base in communities that need it most.",
  },
];

export const SECTION_COPY = {
  hero: {
    eyebrow: "Economy · Markets · Business Growth",
    headline: "What Happens When 130 Million Americans Become Capital Owners?",
    body: "$1.42 trillion per year flowing from government IOUs into real equity markets. Business-friendly tax reform that eliminates a 74,000-page tax code. Regulatory streamlining that saves $2.1 trillion in annual compliance costs. Corporate accountability that puts employees and consumers ahead of stock buybacks. This is what a structurally pro-growth economy looks like.",
  },
  capitalInjection: {
    eyebrow: "Capital Injection · SRA Market Flow",
    headline: "The Largest Structural Capital Injection in American History",
    body: "Today, your 12.4% payroll deduction funds Social Security — a system that returns 1–2% and will be insolvent by 2033. The Sovereign Retirement Account redirects that same deduction into personally owned, market-invested accounts earning 7%+ blended returns. At scale, that is $1.42 trillion per year of new structural demand for U.S. equities — more than the combined annual inflows of all 401(k) plans, IRAs, and pension funds. And unlike brokerage capital, this money is structurally locked in until retirement age — it doesn't flee during downturns.",
  },
  gdp: {
    eyebrow: "GDP Growth · Six-Platform Comparison",
    headline: "Structural Growth, Not Stimulus Checks",
    body: `Reclaim projects 3.0–4.5% GDP growth by Year 20 against the CBO baseline (${CBO_GDP_2036.toFixed(1)}% in 2036 [CBO Feb 2026]; Year 20 [TO FILL — CBO long-term real growth]). This isn't wishful thinking: it is the projected result of about $${Math.round(SRA.cumulative[3].low)}–${Math.round(SRA.cumulative[3].high)}T in cumulative SRA market capital by Year 20 [estimate: study cohort model], essential costs falling from ${REF_SHARE.rcl[0]}% to ${REF_SHARE.rcl[4]}% of the $85K family's income [estimate; unscored], regulatory simplification, and 130 million new capital owners spending and investing more (Reclaim projection, unscored). Every +1% of GDP growth generates $150–200 billion in additional federal revenue.`,
  },
  smallBiz: {
    eyebrow: "Small & Medium Business · Growth Engine",
    headline: "Small Business Wins When the Playing Field Is Level",
    body: "Under the CBO baseline, small business growth is projected at −5% to −15% over 20 years — crushed by regulatory burden, tax complexity, and corporate consolidation. Reclaim reverses this trajectory: +35–55% growth by Year 20 through tax simplification, compliance cost reduction, equal access to emergency credit, and a customer base with dramatically more disposable income.",
  },
  sp500: {
    eyebrow: "Stock Market · S&P 500 Trajectory",
    headline: "More Buyers, More Capital, Higher Returns",
    body: "When $1.42 trillion per year of new structural demand enters equity markets — spread across 130 million accounts — it creates sustained upward pressure on asset prices that isn't dependent on Fed policy or corporate buybacks. Because SRA withdrawals are age-gated (59.5 tax-free, 55 hardship), this capital can't panic-sell during crashes — reducing volatility and shortening recovery windows. The S&P 500 projects 10.5% annual returns by Year 20 under Reclaim versus 7.0% under the CBO baseline.",
  },
  stability: {
    eyebrow: "Market Stability · Structural Volatility Reduction",
    headline: "Sticky Capital: The Market Crash Insurance Nobody Talks About",
    body: "In every market crash — 2000, 2008, 2020 — trillions evaporated because retail investors panic-sold. Brokerage accounts have no withdrawal restrictions. Even 401(k)s allow hardship distributions and penalty-based early access. The SRA is different: Tier 1 mandatory contributions cannot be withdrawn before age 59.5 (hardship at 55, loans only before that). That means $1.42 trillion per year of new equity demand is structurally locked in — it enters the market and stays there for decades. During the next downturn, 130 million SRA holders keep buying while everyone else is selling. Combined with a $2.8 trillion Sovereign Wealth Fund acting as a countercyclical institutional buyer, the platform creates two independent stabilization mechanisms that no other policy framework offers. Australia's Superannuation system ($3.5T, mandatory 11.5%) demonstrates this effect — Australian equity markets have historically recovered faster from global downturns than peer nations.",
  },
};
