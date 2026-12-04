// Chapter URL scheme (December 2026 renumbering, Task 0 step 0h, option R1).
//
// Canonical chapter URL: /chapter/<slug>. The slug resolver below is the only
// place that knows both the new chapter number and the legacy (Nov 2026) live
// number. Legacy numeric URLs /chapter/N for N = 1..54 keep their OLD meaning
// and are redirected (client-side <Navigate replace>; see pages/Chapter.jsx)
// to the slug of the chapter that had that number. /chapter/55 and /chapter/56
// never existed and go to the platform index.
//
// Renumbering map (old live number -> new number):
//   1–13 unchanged · 14–41 -> +1 · 42–54 -> +2 · new 14 (Undivided Allegiance)
//   and new 43 (Weather Modification). [design choice — Xander can move]

export const CHAPTER_SLUGS = {
  1: "the-reclaim-doctrine",
  2: "core-principles-consistency-framework",
  3: "what-is-new-what-is-proven",
  4: "anti-corruption-radical-transparency",
  5: "the-population-branch",
  6: "national-vote-of-no-confidence-constituent-recall",
  7: "democratic-reform-political-accountability",
  8: "media-accountability-information-integrity",
  9: "deregulation-with-enforcement",
  10: "digital-privacy-data-sovereignty",
  11: "government-efficiency-the-obligation-doctrine",
  12: "the-five-pillar-law-test",
  13: "politician-pay-financial-isolation",
  14: "undivided-allegiance-foreign-influence-dual-loyalty-public-office",
  15: "path-to-surplus",
  16: "the-sovereignty-revenue-model",
  17: "structural-wage-growth-wes",
  18: "inflation-suppression-fiscal-discipline",
  19: "currency-stability-inflation-reversal",
  20: "federal-reserve-reform",
  21: "tariff-backed-domestic-reinvestment",
  22: "corporate-stabilization-without-bailouts",
  23: "the-invisible-surcharge",
  24: "housing-credit-loan-market-stabilization",
  25: "anti-monopoly-homeownership-protection",
  26: "tax-free-necessities-federal-consumption-tax",
  27: "fiscal-accountability-results-based-budgeting",
  28: "national-debt-fiscal-honesty",
  29: "family-sovereignty",
  30: "childcare-family-economic-policy",
  31: "labor-wages-workforce-utilization",
  32: "unified-retirement-architecture-sra",
  33: "healthcare-cost-control-preventive-care",
  34: "fda-accountability-drug-innovation",
  35: "education-reform-school-efficiency",
  36: "student-loan-higher-ed-rationalization",
  37: "welfare-exit-economic-independence",
  38: "disability-reform-livable-benefits",
  39: "food-sovereignty-farming-public-health",
  40: "energy-independence-pro-nuclear",
  41: "infrastructure-that-pays-for-itself",
  42: "insurance-natural-disasters-resilience",
  43: "weather-modification-geoengineering-atmospheric-accountability",
  44: "immigration-border-rationalization",
  45: "gun-rights-with-responsibility",
  46: "military-restraint-national-defense",
  47: "foreign-aid-reform-americans-first",
  48: "criminal-justice-no-victim-no-cage",
  49: "reproductive-rights-bodily-sovereignty",
  50: "government-liability-qi-abolition",
  51: "consumer-protection-product-accountability",
  52: "ai-automation-innovation-accountability",
  53: "veterans-mental-health-suicide-prevention",
  54: "federal-agency-decentralization",
  55: "who-this-helps-who-it-threatens-and-why",
  56: "a-government-you-own-not-one-that-owns-you",
};

export const TOTAL_CHAPTERS = 56;
export const LEGACY_TOTAL_CHAPTERS = 54;

const SLUG_TO_CH = Object.fromEntries(
  Object.entries(CHAPTER_SLUGS).map(([n, slug]) => [slug, parseInt(n, 10)])
);

export function slugFor(ch) {
  return CHAPTER_SLUGS[parseInt(ch, 10)] || null;
}

export function chapterFromSlug(slug) {
  return SLUG_TO_CH[String(slug)] ?? null;
}

// Legacy (Nov 2026 live) number -> new number. null when N was never a chapter.
export function legacyToNew(n) {
  const k = parseInt(n, 10);
  if (!Number.isInteger(k) || k < 1 || k > LEGACY_TOTAL_CHAPTERS) return null;
  if (k <= 13) return k;
  if (k <= 41) return k + 1;
  return k + 2;
}

// Build the canonical path for a chapter number.
export function chapterPath(ch) {
  const slug = slugFor(ch);
  return slug ? `/chapter/${slug}` : "/platform";
}

// Resolve the :ch route param. Returns one of:
//   { kind: "chapter", ch }            — a slug (or an exact new-number slug lookup)
//   { kind: "redirect", to }           — legacy numeric URL, send to its slug
//   { kind: "index" }                  — numeric 55/56 (never existed) -> platform index
//   { kind: "notfound" }
export function resolveChapterParam(param) {
  if (param == null) return { kind: "notfound" };
  const s = String(param);
  if (/^\d+$/.test(s)) {
    const n = parseInt(s, 10);
    const mapped = legacyToNew(n);
    if (mapped) return { kind: "redirect", to: chapterPath(mapped) };
    if (n === 55 || n === 56) return { kind: "index" };
    return { kind: "notfound" };
  }
  const ch = chapterFromSlug(s);
  if (ch) return { kind: "chapter", ch };
  return { kind: "notfound" };
}
