// Reclaim Initiative — Part IX · Implementation & Reality
// Source: Part_IX_Implementation_Reality.docx (Final Reclaim Initiative Data Room).
// All copy below is verbatim or near-verbatim from the source document.
//
// Chapter numbering: the V4.0 source numbers were shifted +1 from Ch 12 up for
// V4.1 (new Ch 12, Five-Pillar Law Test), and shifted again in December 2026
// (v3 build, Task 0) for the new Ch 14 (Undivided Allegiance) and Ch 43
// (Weather Modification): Nov-2026 live Ch 14–41 → +1, Ch 42–54 → +2. All
// chapter references in this file use the CURRENT 56-chapter numbering.
//   • Politician Pay & Financial Isolation            = Ch 13
//   • Path to Surplus                                 = Ch 15
//   • Who This Helps, Who It Threatens — and Why      = Ch 55
//   • A Government You Own — Not One That Owns You    = Ch 56

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 55 — WHO THIS HELPS, WHO IT THREATENS — AND WHY
// ─────────────────────────────────────────────────────────────────────────────

export const HELPS = [
  {
    group: "Workers",
    body: "Stable employment through retention incentives (Ch 17, 31), rising wages through the Wage Elevation System and employer raise credits, individually owned retirement accounts replacing Social Security's 1–2% return with 7%+ market growth (Ch 32; transition funding in Ch 32), protection during downturns through corporate stabilization without bailouts (Ch 22), portable benefits that follow you between jobs, and compensation transparency that ends pay secrecy.",
    chapters: [17, 22, 31, 32],
  },
  {
    group: "Small & Mid-Sized Businesses",
    body: "Level playing field against subsidized incumbents through anti-monopoly enforcement (Ch 25). Reduced regulatory burden through outcome-based deregulation (Ch 9). Retention incentives that make raises cheaper than turnover (Ch 17). Access to capital through housing and credit reform (Ch 24). Tax-free necessities — the individual version of business expense write-offs — reducing employee cost-of-living pressure (Ch 26). No more competing against corporations getting bailouts you'll never see (Ch 22).",
    chapters: [9, 17, 22, 24, 25, 26],
  },
  {
    group: "Homeowners & Borrowers",
    body: "Missed payment stabilization preventing foreclosure spirals. Portable mortgages that follow you when you move. Mortgages you can buy back when rates rise, no prepayment penalties, and total-interest disclosure. Anti-monopoly protections against institutional investors buying up neighborhoods (Ch 25). The Invisible Surcharge chapter (Ch 23) exposing how hidden debt costs every household $1,382/year before they buy anything.",
    chapters: [23, 24, 25],
  },
  {
    group: "Patients",
    body: "Transparent healthcare pricing — 94% of Americans support this (Ch 33). Administrative cost caps cutting the 30% overhead that doubles peer nations. International drug reciprocity ending the practice of paying 3× what Canadians pay for the same pill (Ch 34). Preventive care expansion. Pharmacist test-and-treat and minor-ailment prescribing — strep, UTI, contraception, vaccines, and maintenance refills without a doctor visit or an ER bill. Insurance-as-reimbursement transition ending the insurance-industrial complex's toll-booth model.",
    chapters: [33, 34],
  },
  {
    group: "Farmers & Ranchers",
    body: "Protection from monopolistic processors who pay pennies on the retail dollar. Domestic production incentives through a capped annual appropriation (Ch 21). Reduced chemical dependency as 3,000+ additives legal here but banned in Europe get reviewed (Ch 39). Small farm carve-outs in every regulatory framework. Food sovereignty as national security.",
    chapters: [21, 39],
  },
  {
    group: "Veterans",
    body: "Expanded healthcare and mental health services including the first dedicated Veterans' Mental Health & Suicide Prevention chapter in any party platform (Ch 53). Housing support. Job placement. A military that no longer sends them to wars nobody voted for (Ch 46). Pentagon audit accountability so their sacrifice isn't funding contractor waste.",
    chapters: [46, 53],
  },
  {
    group: "Parents",
    body: "Safe food without banned chemicals (Ch 39). School meals made from scratch, not reheated industrial product (Ch 35). Digital privacy protections for children (Ch 10). Education spending directed to classrooms — not admin — 65 cents of every dollar never reaches a student (Ch 35). Childcare economic policy that doesn't punish families for having kids (Ch 30), and a per-child Survival Deduction that raises a household's non-taxable income for every child (Ch 16). Family Sovereignty doctrine protecting parental authority (Ch 29).",
    chapters: [10, 16, 29, 30, 35, 39],
  },
  {
    group: "Students & Young Workers",
    body: "Student loan reform requiring schools to share the loss when degrees don't lead to jobs (Ch 36). Education that ties funding to outcomes, not enrollment (Ch 35). Retirement accounts that start compounding at 18 instead of being drained into a system returning 1–2% (Ch 32). Tax-free necessities — modeled on business write-offs — reducing cost of living while building careers (Ch 26).",
    chapters: [26, 32, 35, 36],
  },
  {
    group: "Disabled Americans",
    body: "Livable benefits — $62K Sovereign Disability Income calibrated to geographic cost of living, not a poverty-level national flat rate (Ch 38). Recovery pathways with nutritionists, financial coaches, and treatment plans. A system that doesn't punish you for trying to work by yanking benefits the moment you earn $1 over the cliff. Zero tolerance for fraud. Dignity as the baseline.",
    chapters: [38],
  },
  {
    group: "Every Taxpayer",
    body: "Government that delivers more for less. Spending cut from 24% of GDP to the staged ceiling (at most 20% of GDP by Year 10, a ceiling of 20% and a target of 18% by Year 20, and 15% only once legacy Social Security outlays fall below 1% of GDP) — not by gutting services, but by eliminating the $400–700B in annual waste, fraud, and administrative bloat (Ch 11). Every dollar audited. Every program sunset-tested. Every politician financially locked down (Ch 13). A path to surplus whose timing depends on the scored model (Ch 15) [PENDING: scored fiscal model]. National debt paydown strategy that's honest about tradeoffs (Ch 28).",
    chapters: [11, 13, 15, 28],
  },
  {
    // Added December 2026 with Ch 14 (Task 2). Lines from the chapter draft's "Who Supports It".
    group: "Voters, Veterans & Communities Targeted by Foreign Influence",
    body: "Everyone who writes, enforces, or judges American law answers to one country (Ch 14). Sworn allegiance disclosure for candidates, nominees, appointees and clearance holders. A lifetime ban on post-office foreign paychecks. Foreign-agent law with penalties scaled to the money. National-security and counterintelligence professionals, veterans who served one flag, and immigrant and diaspora communities targeted by foreign governments' influence operations — with no test based on birthplace, ancestry, religion, or how you became a citizen.",
    chapters: [14],
  },
  {
    // Added December 2026 with Ch 43 (Task 1). Lines from the chapter draft's "Key Supporters".
    group: "Farmers, Water Districts & Anyone Under a Seeded Sky",
    body: "If something is being put into the sky above your home, you have a right to know what it is, who is doing it, and why — the same day (Ch 43). An Open Sky Registry with a 24-hour public log, no exemption for government or contractors, county consent votes for cloud seeding, independent evaluation of programs using public money, and an open air-and-precipitation sampling network so claims can be tested instead of argued. Farmers, ranchers and water districts that rely on seeding keep it, with credible evaluation.",
    chapters: [43],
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
    chapters: [4, 7, 27],
    extraction: "$4.1B / yr",
  },
  {
    group: "Federal Reserve Officials",
    body: "Operating without public scrutiny, trading stocks while setting monetary policy, and distributing emergency lending that peaked at about $1.2 trillion outstanding ($16 trillion in cumulative transactions) in secret during crises while American savers earn near-zero. Federal Reserve Reform (Ch 20) ends congressional stock trading, mandates public-facing audit transparency, and constrains the discretionary power that enables monetary policy to serve Wall Street over Main Street.",
    chapters: [19, 20],
    extraction: "~$1.2T peak / $16T cumulative secret lending",
  },
  {
    group: "Corporate Executives & Too-Big-to-Fail Banks",
    body: "Accustomed to bailouts without consequences, planned obsolescence without liability, and regulatory capture as a business strategy. Corporate Stabilization (Ch 22) replaces blank-check bailouts with conditional frameworks. Consumer Protection (Ch 51) enforces right-to-repair and anti-planned-obsolescence. The Invisible Surcharge (Ch 23) exposes how corporate debt costs get passed to every household.",
    chapters: [22, 23, 25, 51],
    extraction: "$1,382 / household / yr",
  },
  {
    group: "Pharmaceutical Companies",
    body: "Profiting from FDA pay-to-play where the regulator is funded by the companies it regulates, blocking international competition so Americans pay 3× Canadian prices, and spending more on marketing than research. FDA reform (Ch 34) ends industry funding of regulators, enables international drug reciprocity, and creates competition that hasn't existed in the American pharmaceutical market.",
    chapters: [33, 34],
    extraction: "3× Canadian pricing",
  },
  {
    // Ported from the live site (Dec 2026); live chapters [32] = healthcare = Ch 33 after Task 0.
    group: "Physician & Scope-of-Practice Lobbies",
    body: "That treat pharmacies and nurse practitioners as a competitive threat rather than an access network. A federal pharmacist-prescribing floor and NP clinic expansion divert strep, UTI, contraception, and maintenance refills from $200 urgent-care and $2,000 ER visits. Idaho, the UK, and Canada already do this. The lobby is defending a monopoly, not a safety standard.",
    chapters: [33],
    extraction: "$200 UC / $2,000 ER diversion",
  },
  {
    group: "Private Prison Operators",
    body: "Whose revenue model literally depends on putting Americans in cages. The No-Victim, No-Cage Doctrine (Ch 48) eliminates incarceration for victimless offenses, converts private facilities to treatment centers, and removes the financial incentive to lobby for harsher sentencing. An industry that profits from human captivity has no place in a free country.",
    chapters: [48],
  },
  {
    group: "Defense Contractors",
    body: "Dependent on $800+ billion in annual spending that can't pass an audit, and wars that serve shareholders rather than national security. Military Restraint (Ch 46) mandates Pentagon audit compliance, ends blank-check spending, and requires congressional war authorization for every conflict. Foreign Aid Reform (Ch 47) stops the money pipeline that funds geopolitical adventures nobody voted for.",
    chapters: [46, 47],
    extraction: "$800B+ / yr unaudited",
  },
  {
    group: "Media Conglomerates",
    body: "Operating without disclosure requirements, ownership transparency, or algorithmic accountability. Media Accountability (Ch 8) distinguishes news from commentary, requires ownership disclosure, and creates consequences for deliberate misinformation presented as journalism. Say whatever you want — but call it news, follow rules.",
    chapters: [8],
  },
  {
    group: "Big Tech & Data Brokers",
    body: "Your data built trillion-dollar companies. You got $0. Digital Privacy & Data Sovereignty (Ch 10) treats personal data as property, requires compensation for its use, and creates enforcement mechanisms that the EU has but America has never implemented. AI Accountability (Ch 52) adds algorithmic transparency and outcome liability.",
    chapters: [10, 52],
    extraction: "Trillions in data value",
  },
  {
    group: "Government Employee Unions",
    body: "Shielding misconduct from accountability, resisting performance-based evaluation, and operating as political entities under the protection of collective bargaining. Government Liability (Ch 50) abolishes qualified immunity, ties departmental budgets to misconduct costs, and reforms union accountability so protection serves the public interest — not institutional self-preservation.",
    chapters: [50],
  },
  {
    group: "Any Institution That Profits from Complexity, Opacity, or Dependency",
    body: "The insurance companies denying claims through administrative attrition (Ch 42). The universities charging $80K/year for degrees that don't lead to jobs (Ch 36). The welfare bureaucracy measuring success by enrollment instead of exits (Ch 37). The regulatory apparatus that exists to perpetuate itself rather than protect anyone (Ch 9, 11). If your business model depends on people not understanding the system, this platform is coming for you.",
    chapters: [9, 11, 36, 37, 42],
  },
  {
    // Added December 2026 with Ch 14 (Task 2). Lines from the chapter draft's "Who Opposes It".
    group: "Foreign Governments & the Former Officials They Pay",
    body: "Former officials and lobbying firms paid by foreign governments and foreign state companies, foreign governments that buy access in Washington, and Members of Congress who prefer self-policing ethics committees. Undivided Allegiance (Ch 14) closes the door on foreign paychecks before, during, and after office, publishes every pardon and declination in a foreign-agent case, and replaces party-controlled enforcement with an independent office.",
    chapters: [14],
  },
  {
    // Added December 2026 with Ch 43 (Task 1). Lines from the chapter draft's "Expected Opposition".
    group: "Unreported Atmospheric Operators & Solar-Geoengineering Developers",
    body: "Operators who dislike real-time logs and fees, defense and intelligence agencies on contractor reporting, and solar-geoengineering developers who want outdoor trials without public consent. Weather Modification, Geoengineering & Atmospheric Accountability (Ch 43) posts every release within 24 hours, repeals the federal and contractor exclusion, and bans outdoor solar geoengineering outside a licensed, small-scale research exception.",
    chapters: [43],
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
    s: "Anti-Corruption (Ch 4 · 85%), Democratic Reform (Ch 7 · 82%), Veterans' Mental Health (Ch 53 · 82%). Each commands supermajority support across every partisan segment.",
  },
  {
    v: "17 of 54",
    l: "Tier 1 chapters at 70%+ total favorability (54 scored chapters; 2 pending poll)",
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
      ["Ch 53", "Veterans' Mental Health", 82],
      ["Ch 33", "Healthcare Cost Control", 80],
      ["Ch 27", "Fiscal Accountability", 78],
      ["Ch 10", "Digital Privacy", 76],
      ["Ch 15", "Path to Surplus", 72],
      ["Ch 41", "Infrastructure", 72],
      ["Ch 51", "Consumer Protection", 72],
      ["Ch 22", "Corporate Accountability", 72],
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
      ["Ch 19", "Currency Stability", 50],
      ["Ch 18", "Inflation Suppression", 53],
      ["Ch 5", "Population Branch", 55],
      ["Ch 54", "Agency Decentralization", 55],
    ],
  },
  {
    label: "Republican Red Meat",
    threshold: "75%+ GOP Support",
    color: "red",
    why: "Where the platform meets Republican voters on their highest priorities — and exceeds them on accountability and fiscal discipline.",
    items: [
      ["Ch 7", "Democratic Reform", 86],
      ["Ch 53", "Veterans' Mental Health", 85],
      ["Ch 4", "Anti-Corruption", 82],
      ["Ch 11", "Govt Efficiency", 82],
      ["Ch 27", "Fiscal Accountability", 82],
      ["Ch 47", "Foreign Aid", 82],
      ["Ch 15", "Path to Surplus", 80],
      ["Ch 44", "Immigration", 78],
      ["Ch 9", "Deregulation", 78],
      ["Ch 28", "National Debt", 78],
    ],
  },
  {
    label: "Democrat Blue Meat",
    threshold: "75%+ DEM Support",
    color: "blue",
    why: "Where the platform meets Democratic voters on healthcare, justice, and consumer protection — without abandoning fiscal discipline.",
    items: [
      ["Ch 4", "Anti-Corruption", 86],
      ["Ch 33", "Healthcare", 82],
      ["Ch 48", "Criminal Justice", 80],
      ["Ch 49", "Reproductive Rights", 80],
      ["Ch 53", "Veterans", 80],
      ["Ch 10", "Digital Privacy", 78],
      ["Ch 39", "Food Safety", 78],
      ["Ch 51", "Consumer Protection", 78],
      ["Ch 30", "Childcare", 74],
      ["Ch 24", "Housing", 72],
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
      ["Ch 53", "Veterans", 82],
      ["Ch 33", "Healthcare", 82],
      ["Ch 27", "Fiscal Accountability", 80],
      ["Ch 10", "Digital Privacy", 80],
      ["Ch 1", "Reclaim Doctrine", 78],
      ["Ch 28", "National Debt", 76],
      ["Ch 56", "A Government You Own", 76],
      ["Ch 55", "Who This Helps", 74],
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 56 — A GOVERNMENT YOU OWN — NOT ONE THAT OWNS YOU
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

// What 56 Chapters Deliver — verbatim source. (The source said "54 chapters";
// the platform has 56 since December 2026. Figures below were NOT recomputed.)
export const DELIVERS = [
  {
    v: "24% → 20% / 18%",
    l: "Federal spending as share of GDP (20% ceiling by Year 10; 18% target by Year 20; 15% only once legacy Social Security is under 1% of GDP)",
    s: "About $1.07 trillion a year at the 20% ceiling and $1.71 trillion at the 18% target (2026 dollars, from CBO's FY2026 outlays of 23.35% of GDP) [estimate] in annual federal spending reallocated from waste, redundancy, and institutional self-preservation to productive investment — without gutting services.",
  },
  {
    v: "−30 to −40%",
    l: "Healthcare costs cut",
    s: "Through transparency and competition. Administrative overhead capped, international drug reciprocity, insurance-as-reimbursement transition (Ch 33, 34).",
  },
  {
    v: "$22.4T",
    l: "Unfunded liabilities eliminated",
    s: "Through retirement ownership transition (Ch 32) and fiscal discipline. Every working American becomes a capital owner instead of a creditor of an insolvent program.",
  },
  {
    v: "$1.9T → Surplus",
    l: "Federal deficit closure",
    s: "From a $1.85 trillion annual deficit (FY2026, CBO) toward a federal surplus, with deficit-closing capacity of $1.00–2.08 trillion a year at maturity [estimate] (Ch 15). Surplus size and timing are published only from a scored model [PENDING: scored fiscal model]. The low end covers about 54% of the FY2026 deficit [recomputed: $1.00T ÷ $1.85T].",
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
    body: "Prices held to a published 1%-a-year path through spending discipline, retirement ownership, a capped appropriation for domestic production, and productive capacity expansion; tariff revenue goes to deficit reduction.",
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

// Closing copy — verbatim source paragraph from Chapter 55.
export const CLOSING_PARAGRAPH =
  "No platform in modern American political history has combined this level of structural reform across governance, economics, healthcare, education, infrastructure, defense, justice, and technology into a single, internally consistent framework with implementation timelines and accountability metrics for every chapter.";

// Source-anchored quote opening Chapter 56 (the mechanical renumbering of a stale "Chapter 52" comment; the quote opens the closing manifesto).
export const OPENING_QUOTE =
  "If nobody in power opposes a reform platform, the platform isn't reforming anything.";

// Header summary numbers used in the page hero.
export const PART_AVERAGE = {
  total: 69,
  gop: 67,
  dem: 65,
  ind: 75,
};
