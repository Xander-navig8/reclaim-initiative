// Reclaim Initiative — Part IX · Implementation & Reality
// Source: Part_IX_Implementation_Reality.docx (Final Reclaim Initiative Data Room).
// All copy below is verbatim or near-verbatim from the source document.
//
// V4.1 chapter numbering: original Ch ≥ 12 in the source has been incremented
// by 1 to make room for the new Ch 12 (Five-Pillar Law Test). All chapter
// references in this file use the V4.1 (54-chapter) numbering used by the
// rest of the site.
//   • old Ch 12  → new Ch 13  (Politician Pay & Financial Isolation)
//   • old Ch 13  → new Ch 14  (Path to Surplus)
//   • old Ch 52  → new Ch 53  (Who This Helps, Who It Threatens — and Why)
//   • old Ch 53  → new Ch 54  (A Government You Own — Not One That Owns You)

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 53 — WHO THIS HELPS, WHO IT THREATENS — AND WHY
// ─────────────────────────────────────────────────────────────────────────────

export const HELPS = [
  {
    group: "Workers",
    body: "Stable employment through retention incentives (Ch 16, 30), rising wages through the Wage Elevation System and employer raise credits, individually owned retirement accounts replacing Social Security's 1–2% return with 7%+ market growth (Ch 31), protection during downturns through corporate stabilization without bailouts (Ch 21), portable benefits that follow you between jobs, and compensation transparency that ends pay secrecy.",
    chapters: [16, 21, 30, 31],
  },
  {
    group: "Small & Mid-Sized Businesses",
    body: "Level playing field against subsidized incumbents through anti-monopoly enforcement (Ch 24). Reduced regulatory burden through outcome-based deregulation (Ch 9). Retention incentives that make raises cheaper than turnover (Ch 16). Access to capital through housing and credit reform (Ch 23). Tax-free necessities — the individual version of business expense write-offs — reducing employee cost-of-living pressure (Ch 25). No more competing against corporations getting bailouts you'll never see (Ch 21).",
    chapters: [9, 16, 21, 23, 24, 25],
  },
  {
    group: "Homeowners & Borrowers",
    body: "Missed payment stabilization preventing foreclosure spirals. Portable mortgages that follow you when you move. Interest-to-principal caps ending the front-loaded interest scam. Anti-monopoly protections against institutional investors buying up neighborhoods (Ch 24). The Invisible Surcharge chapter (Ch 22) exposing how hidden debt costs every household $1,382/year before they buy anything.",
    chapters: [22, 23, 24],
  },
  {
    group: "Patients",
    body: "Transparent healthcare pricing — 94% of Americans support this (Ch 32). Administrative cost caps cutting the 30% overhead that doubles peer nations. International drug reciprocity ending the practice of paying 3× what Canadians pay for the same pill (Ch 33). Preventive care expansion. Insurance-as-reimbursement transition ending the insurance-industrial complex's toll-booth model.",
    chapters: [32, 33],
  },
  {
    group: "Farmers & Ranchers",
    body: "Protection from monopolistic processors who pay pennies on the retail dollar. Domestic production incentives through tariff-backed reinvestment (Ch 20). Reduced chemical dependency as 3,000+ additives legal here but banned in Europe get reviewed (Ch 38). Small farm carve-outs in every regulatory framework. Food sovereignty as national security.",
    chapters: [20, 38],
  },
  {
    group: "Veterans",
    body: "Expanded healthcare and mental health services including the first dedicated Veterans' Mental Health & Suicide Prevention chapter in any party platform (Ch 51). Housing support. Job placement. A military that no longer sends them to wars nobody voted for (Ch 44). Pentagon audit accountability so their sacrifice isn't funding contractor waste.",
    chapters: [44, 51],
  },
  {
    group: "Parents",
    body: "Safe food without banned chemicals (Ch 38). School meals made from scratch, not reheated industrial product (Ch 34). Digital privacy protections for children (Ch 10). Education spending directed to classrooms — not admin — 65 cents of every dollar never reaches a student (Ch 34). Childcare economic policy that doesn't punish families for having kids (Ch 29). Family Sovereignty doctrine protecting parental authority (Ch 28).",
    chapters: [10, 28, 29, 34, 38],
  },
  {
    group: "Students & Young Workers",
    body: "Student loan reform requiring schools to share the loss when degrees don't lead to jobs (Ch 35). Education that ties funding to outcomes, not enrollment (Ch 34). Retirement accounts that start compounding at 18 instead of being drained into a system returning 1–2% (Ch 31). Tax-free necessities — modeled on business write-offs — reducing cost of living while building careers (Ch 25).",
    chapters: [25, 31, 34, 35],
  },
  {
    group: "Disabled Americans",
    body: "Livable benefits — $62K Sovereign Disability Income calibrated to geographic cost of living, not a poverty-level national flat rate (Ch 37). Recovery pathways with nutritionists, financial coaches, and treatment plans. A system that doesn't punish you for trying to work by yanking benefits the moment you earn $1 over the cliff. Zero tolerance for fraud. Dignity as the baseline.",
    chapters: [37],
  },
  {
    group: "Every Taxpayer",
    body: "Government that delivers more for less. Spending cut from 24% to 15% of GDP — not by gutting services, but by eliminating the $400–700B in annual waste, fraud, and administrative bloat (Ch 11). Every dollar audited. Every program sunset-tested. Every politician financially locked down (Ch 13). Path to surplus within a two-term presidency (Ch 14). National debt paydown strategy that's honest about tradeoffs (Ch 27).",
    chapters: [11, 13, 14, 27],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// WHO THIS THREATENS
// ─────────────────────────────────────────────────────────────────────────────

export const THREATS = [
  {
    group: "Career Politicians",
    body: "Who have never held a real job, depend on donor networks to maintain power, and treat public office as a career path rather than public service. Term limits (Ch 7), donation bans, trading prohibitions (Ch 4), and the Population Branch's oversight authority (Ch 5) end the self-perpetuating political class. The National Vote of No Confidence (Ch 6) gives citizens two emergency brakes politicians will never install themselves — 60% district recall of individual representatives or 65% national supermajority dissolution.",
    chapters: [4, 5, 6, 7, 13],
  },
  {
    group: "Lobbyists & Super PAC Operators",
    body: "Whose entire industry — $4.1 billion annually in disclosed lobbying alone — is abolished under this platform. Citizens United overturned, 90-day campaign windows, mandatory cooling-off periods, and radical transparency make influence-peddling unprofitable. The platform doesn't just regulate lobbying — it structurally eliminates the business model.",
    chapters: [4, 7, 26],
    extraction: "$4.1B / yr",
  },
  {
    group: "Federal Reserve Officials",
    body: "Operating without public scrutiny, trading stocks while setting monetary policy, and distributing $16.1 trillion in secret lending during crises while American savers earn near-zero. Federal Reserve Reform (Ch 19) ends congressional stock trading, mandates public-facing audit transparency, and constrains the discretionary power that enables monetary policy to serve Wall Street over Main Street.",
    chapters: [18, 19],
    extraction: "$16.1T secret lending",
  },
  {
    group: "Corporate Executives & Too-Big-to-Fail Banks",
    body: "Accustomed to bailouts without consequences, planned obsolescence without liability, and regulatory capture as a business strategy. Corporate Stabilization (Ch 21) replaces blank-check bailouts with conditional frameworks. Consumer Protection (Ch 49) enforces right-to-repair and anti-planned-obsolescence. The Invisible Surcharge (Ch 22) exposes how corporate debt costs get passed to every household.",
    chapters: [21, 22, 24, 49],
    extraction: "$1,382 / household / yr",
  },
  {
    group: "Pharmaceutical Companies",
    body: "Profiting from FDA pay-to-play where the regulator is funded by the companies it regulates, blocking international competition so Americans pay 3× Canadian prices, and spending more on marketing than research. FDA reform (Ch 33) ends industry funding of regulators, enables international drug reciprocity, and creates competition that hasn't existed in the American pharmaceutical market.",
    chapters: [32, 33],
    extraction: "3× Canadian pricing",
  },
  {
    group: "Private Prison Operators",
    body: "Whose revenue model literally depends on putting Americans in cages. The No-Victim, No-Cage Doctrine (Ch 46) eliminates incarceration for victimless offenses, converts private facilities to treatment centers, and removes the financial incentive to lobby for harsher sentencing. An industry that profits from human captivity has no place in a free country.",
    chapters: [46],
  },
  {
    group: "Defense Contractors",
    body: "Dependent on $800+ billion in annual spending that can't pass an audit, and wars that serve shareholders rather than national security. Military Restraint (Ch 44) mandates Pentagon audit compliance, ends blank-check spending, and requires congressional war authorization for every conflict. Foreign Aid Reform (Ch 45) stops the money pipeline that funds geopolitical adventures nobody voted for.",
    chapters: [44, 45],
    extraction: "$800B+ / yr unaudited",
  },
  {
    group: "Media Conglomerates",
    body: "Operating without disclosure requirements, ownership transparency, or algorithmic accountability. Media Accountability (Ch 8) distinguishes news from commentary, requires ownership disclosure, and creates consequences for deliberate misinformation presented as journalism. Say whatever you want — but call it news, follow rules.",
    chapters: [8],
  },
  {
    group: "Big Tech & Data Brokers",
    body: "Your data built trillion-dollar companies. You got $0. Digital Privacy & Data Sovereignty (Ch 10) treats personal data as property, requires compensation for its use, and creates enforcement mechanisms that the EU has but America has never implemented. AI Accountability (Ch 50) adds algorithmic transparency and outcome liability.",
    chapters: [10, 50],
    extraction: "Trillions in data value",
  },
  {
    group: "Government Employee Unions",
    body: "Shielding misconduct from accountability, resisting performance-based evaluation, and operating as political entities under the protection of collective bargaining. Government Liability (Ch 48) abolishes qualified immunity, ties departmental budgets to misconduct costs, and reforms union accountability so protection serves the public interest — not institutional self-preservation.",
    chapters: [48],
  },
  {
    group: "Any Institution That Profits from Complexity, Opacity, or Dependency",
    body: "The insurance companies denying claims through administrative attrition (Ch 41). The universities charging $80K/year for degrees that don't lead to jobs (Ch 35). The welfare bureaucracy measuring success by enrollment instead of exits (Ch 36). The regulatory apparatus that exists to perpetuate itself rather than protect anyone (Ch 9, 11). If your business model depends on people not understanding the system, this platform is coming for you.",
    chapters: [9, 11, 35, 36, 41],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// WHY THEY'LL FIGHT — AND WHY THE MATH STILL FAVORS THE PEOPLE
// ─────────────────────────────────────────────────────────────────────────────

export const FIGHT_FACTS = [
  {
    v: "$15B+",
    l: "Annual lobbying budget of threatened groups",
    s: "Combined lobbying, campaign finance, and institutional advocacy spend of every interest group named above. They control media narratives, fund opposition research, and have structural advantages in every branch of government.",
  },
  {
    v: "$1–2T",
    l: "Estimated annual extraction by these institutions",
    s: "Through corruption, regulatory capture, opacity, and dependency-based business models. Their resistance to this platform is not a flaw in the design — it is evidence of structural accuracy.",
  },
  {
    v: "85% / 82% / 82%",
    l: "Top three favorability scores cross-partisan",
    s: "Anti-Corruption (Ch 4 · 85%), Democratic Reform (Ch 7 · 82%), Veterans' Mental Health (Ch 51 · 82%). Each commands supermajority support across every partisan segment.",
  },
  {
    v: "17 of 54",
    l: "Tier 1 chapters at 70%+ total favorability",
    s: "32% of the platform commands supermajority support before any campaigning. You don't need to convince people these are good ideas — you need to show them someone is finally willing to do it.",
  },
];

// Sequencing strategy — verbatim source
export const SEQUENCING = [
  {
    label: "Easiest to Pass",
    threshold: "70%+ Total Support",
    color: "green",
    why: "Supermajority support across every partisan segment. These are the chapters where voters from every party already agree — they're the easiest to pass and the most credible to start with.",
    items: [
      ["Ch 4", "Anti-Corruption", 85],
      ["Ch 7", "Democratic Reform", 82],
      ["Ch 51", "Veterans' Mental Health", 82],
      ["Ch 32", "Healthcare Cost Control", 80],
      ["Ch 26", "Fiscal Accountability", 78],
      ["Ch 10", "Digital Privacy", 76],
      ["Ch 14", "Path to Surplus", 72],
      ["Ch 40", "Infrastructure", 72],
      ["Ch 49", "Consumer Protection", 72],
      ["Ch 21", "Corporate Accountability", 72],
    ],
  },
  {
    label: "Hardest to Pass",
    threshold: "Below 55% Support",
    color: "red",
    why: "Structurally the most transformative — and politically the heaviest lift. These chapters reform institutions that have spent decades building public skepticism. They're not hidden, watered down, or held back: every one is in the platform, fully written, with implementation timelines and tradeoffs disclosed. They're harder to pass — that's all.",
    items: [
      ["Ch 6", "Vote of No Confidence", 48],
      ["Ch 8", "Media Accountability", 52],
      ["Ch 18", "Currency Stability", 50],
      ["Ch 17", "Inflation Suppression", 53],
      ["Ch 5", "Population Branch", 55],
      ["Ch 52", "Agency Decentralization", 55],
    ],
  },
  {
    label: "Republican Red Meat",
    threshold: "75%+ GOP Support",
    color: "red",
    why: "Where the platform meets Republican voters on their highest priorities — and exceeds them on accountability and fiscal discipline.",
    items: [
      ["Ch 7", "Democratic Reform", 86],
      ["Ch 51", "Veterans' Mental Health", 85],
      ["Ch 4", "Anti-Corruption", 82],
      ["Ch 11", "Govt Efficiency", 82],
      ["Ch 26", "Fiscal Accountability", 82],
      ["Ch 45", "Foreign Aid", 82],
      ["Ch 14", "Path to Surplus", 80],
      ["Ch 42", "Immigration", 78],
      ["Ch 9", "Deregulation", 78],
      ["Ch 27", "National Debt", 78],
    ],
  },
  {
    label: "Democrat Blue Meat",
    threshold: "75%+ DEM Support",
    color: "blue",
    why: "Where the platform meets Democratic voters on healthcare, justice, and consumer protection — without abandoning fiscal discipline.",
    items: [
      ["Ch 4", "Anti-Corruption", 86],
      ["Ch 32", "Healthcare", 82],
      ["Ch 46", "Criminal Justice", 80],
      ["Ch 47", "Reproductive Rights", 80],
      ["Ch 51", "Veterans", 80],
      ["Ch 10", "Digital Privacy", 78],
      ["Ch 38", "Food Safety", 78],
      ["Ch 49", "Consumer Protection", 78],
      ["Ch 29", "Childcare", 74],
      ["Ch 23", "Housing", 72],
    ],
  },
  {
    label: "Independent Capture",
    threshold: "75%+ IND Support",
    color: "yellow",
    why: "Where independents — the largest and fastest-growing voter bloc — break overwhelmingly toward the platform. Run on these.",
    items: [
      ["Ch 4", "Anti-Corruption", 88],
      ["Ch 7", "Democratic Reform", 84],
      ["Ch 51", "Veterans", 82],
      ["Ch 32", "Healthcare", 82],
      ["Ch 26", "Fiscal Accountability", 80],
      ["Ch 10", "Digital Privacy", 80],
      ["Ch 1", "Reclaim Doctrine", 78],
      ["Ch 27", "National Debt", 76],
      ["Ch 54", "A Government You Own", 76],
      ["Ch 53", "Who This Helps", 74],
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 54 — A GOVERNMENT YOU OWN — NOT ONE THAT OWNS YOU
// ─────────────────────────────────────────────────────────────────────────────

export const RECLAIMED = [
  ["Purchasing Power", "of your dollar"],
  ["Ownership", "of your retirement"],
  ["Safety", "of your food"],
  ["Privacy", "of your data"],
  ["Accountability", "of your representatives"],
  ["Efficiency", "of your infrastructure"],
  ["Strength", "of your borders"],
  ["Future", "your kids were supposed to inherit"],
];

// What 54 Chapters Deliver — verbatim source. (Chapter count refers to the
// original V4 numbering; V4.1 is 54 chapters with the addition of Ch 12.)
export const DELIVERS = [
  {
    v: "24% → 15%",
    l: "Federal spending as share of GDP",
    s: "$2.2–2.5 trillion in annual federal spending reallocated from waste, redundancy, and institutional self-preservation to productive investment — without gutting services.",
  },
  {
    v: "−30 to −40%",
    l: "Healthcare costs cut",
    s: "Through transparency and competition. Administrative overhead capped, international drug reciprocity, insurance-as-reimbursement transition (Ch 32, 33).",
  },
  {
    v: "$22.4T",
    l: "Unfunded liabilities eliminated",
    s: "Through retirement ownership transition (Ch 31) and fiscal discipline. Every working American becomes a capital owner instead of a creditor of an insolvent program.",
  },
  {
    v: "$1.9T → Surplus",
    l: "Federal deficit closure",
    s: "From a $1.9 trillion annual deficit to structural surplus within a single two-term presidency under midpoint assumptions (Ch 14). 60–70% closure even under conservative projections.",
  },
];

// The Governing Logic — Executive Spine (7 principles, verbatim)
export const SPINE = [
  {
    n: "1",
    title: "The Problem",
    body: "Structural decay through opacity, misaligned incentives, and institutional immunity.",
  },
  {
    n: "2",
    title: "The Principle",
    body: "Sovereignty in governance, not government in people. Compassion measured by results, not intentions.",
  },
  {
    n: "3",
    title: "The Power Shift",
    body: "A fourth Population Branch restores citizen ownership. Term limits, donation bans, trading prohibitions, and enforcement end institutional immunity.",
  },
  {
    n: "4",
    title: "The Economic Engine",
    body: "Inflation reverses through spending discipline, retirement ownership, tariff-funded domestic investment, and productive capacity expansion.",
  },
  {
    n: "5",
    title: "The Human Investment",
    body: "Healthcare costs collapse through transparency. Education redirects to classrooms. Welfare graduates recipients. Disability benefits reach livable levels.",
  },
  {
    n: "6",
    title: "The Physical Foundation",
    body: "Infrastructure that pays for itself. Nuclear energy as carbon-free baseload. Clean water through source control. Food sovereignty as national security.",
  },
  {
    n: "7",
    title: "The Outcome",
    body: "A durable republic where opportunity replaces welfare, ownership replaces dependency, freedom is preserved through consequence, and every institution answers to the people it serves.",
  },
];

// The Test — verbatim source
export const TEST_CONDITIONS = [
  "Capable people can build without permission.",
  "Markets reward value creation over extraction.",
  "Institutions serve the public rather than themselves.",
  "Abuse is impossible to hide.",
  "Freedom is real — not rhetorical.",
  "Government earns its authority every single day.",
];

// Closing copy — verbatim source paragraph from Chapter 53.
export const CLOSING_PARAGRAPH =
  "No platform in modern American political history has combined this level of structural reform across governance, economics, healthcare, education, infrastructure, defense, justice, and technology into a single, internally consistent framework with implementation timelines and accountability metrics for every chapter.";

// Source-anchored quote opening Chapter 52.
export const OPENING_QUOTE =
  "If nobody in power opposes a reform platform, the platform isn't reforming anything.";

// Header summary numbers used in the page hero.
export const PART_AVERAGE = {
  total: 69,
  gop: 67,
  dem: 65,
  ind: 75,
};
