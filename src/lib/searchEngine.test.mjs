import { readFileSync } from "node:fs";
import { createSearchEngine } from "./searchEngine.js";
const data = JSON.parse(readFileSync(new URL("../data/issues.json", import.meta.url)));
const e = createSearchEngine(data);
const cases = [
  ["rent", "rent"], ["my insulin costs", "drug-prices"], ["veterans", "veterans"], ["corruption", "corruption"],
  ["insullin", "drug-prices"], ["helthcare", "health-costs"], ["cant afford my house", "homeownership"],
  ["stock trading", "congress-stock-trading"], ["my premiums went up", "health-costs"], ["groceries", "groceries"],
  ["will AI take my job", "ai-jobs"], ["social securty", "social-security"], ["border", "immigration"],
  ["gun control", "guns"], ["abortion", "abortion"], ["student debt", "student-loans"], ["daycare", "childcare"],
  ["electric bill", "energy"], ["tariffs", "tariffs-trade"], ["fentanyl", "opioids-fentanyl"], ["aipac", "aipac-israel-money"],
  ["lobbyists", "corruption"], ["chemtrails", "weather-modification"], ["taxes", "income-taxes"], ["national debt", "national-debt"],
  ["climate change", "climate-environment"], ["cloud seeding", "weather-modification"], ["flood insurance", "disasters-home-insurance"],
  ["big companies too big", "monopolies"], ["hidden fees", "junk-fees"], ["right to repair", "consumer-protection"],
  ["can i sue a cop", "qualified-immunity"], ["legalize weed", "drug-policy"], ["term limits", "term-limits"],
  ["recall congress", "recall-no-confidence"], ["citizen veto", "population-branch"], ["supreme court", "supreme-court"],
  ["gerrymandering", "gerrymandering"], ["free speech", "free-speech"], ["fake news", "media-trust"],
  ["too much red tape", "small-business-regulation"], ["audit the fed", "fed-interest-rates"], ["bank bailouts", "bailouts"],
  ["disability benefits", "disability"], ["food stamps", "welfare-poverty"], ["marriage penalty", "marriage-family"],
  ["mental health", "mental-health"], ["food dyes", "food-safety"], ["farm subsidies", "farmers"], ["potholes", "infrastructure"],
  ["homeless", "homelessness"], ["minimum wage", "minimum-wage"], ["unions", "unions"], ["401k", "retirement-savings"],
  ["sovereign wealth fund", "sovereign-wealth-fund"], ["sales tax", "consumption-tax"], ["tax cheats", "irs-tax-gap"],
  ["pentagon audit", "pentagon-audit"], ["foreign agents", "foreign-influence"], ["china", "china"], ["nato", "nato-allies"],
  ["kids on social media", "kids-online"], ["bitcoin", "crypto"], ["government shutdown", "budget-shutdowns"],
  ["move agencies out of dc", "agency-relocation"], ["fda approval", "fda-new-treatments"], ["primary care doctor", "primary-care"],
  ["doctor burnout", "doctor-burnout"], ["diabetes", "chronic-disease"], ["medical debt", "medical-debt"],
  ["surprise bill", "surprise-billing"], ["school shooting", "school-safety"], ["school vouchers", "school-choice"],
  ["trade school", "trade-schools"], ["green card", "legal-immigration"], ["asylum", "asylum"], ["asset forfeiture", "asset-forfeiture"],
  ["whistleblower", "whistleblowers"], ["mininum wage", "minimum-wage"], ["homless", "homelessness"], ["cryptocurency", "crypto"],
  ["chinese tiktok", "china"], ["foia transparency", "government-transparency"],
];
let pass = 0;
for (const [q, want] of cases) {
  const r = e.search(q); const got = r.results.map((x) => x.issue.id);
  const ok = got[0] === want; if (ok) pass++;
  console.log(`${ok ? "PASS" : "FAIL"}  "${q}" -> ${got.slice(0, 3).join(", ") || "(none)"}${r.corrected ? "  [corrected " + r.corrected.join(",") + "]" : ""}`);
}
// Data integrity checks (schema v2)
let dataOk = true; const chk = (c, m) => { if (!c) { dataOk = false; console.log("DATA FAIL: " + m); } };
chk(data.counts.toFill === 0, "no TO FILL issues remain");
chk(data.counts.complete + data.counts.partial === data.issues.length, "complete+partial = total");
const noPos = data.issues.filter((i) => i.reclaim.hasPosition === false);
chk(noPos.length === data.counts.reclaimNoPosition, "no-position count matches");
chk(noPos.every((i) => i.status === "partial" && i.reclaim.gap && i.reclaim.keyPoints.length === 0 && /^Reclaim has no position yet/.test(i.reclaim.summary)), "no-position entries render 'Reclaim has no position yet' and carry a gap");
chk(data.reclaimGaps.length === data.counts.reclaimNoPosition + data.counts.reclaimPartial, "reclaimGaps list matches counts");
chk(data.issues.every((i) => i.republican.sources.length + i.republican.record.length > 0 && i.democratic.sources.length + i.democratic.record.length > 0), "both parties sourced on every issue");
chk(data.issues.every((i) => (i.reclaimImpact || []).every((x) => x.projectionsAudit === "pending")), "every impact figure carries the pending-audit flag");
chk(data.issues.every((i) => i.chapters.every((c) => /^\/chapter\/[a-z0-9-]+$/.test(c.url))), "chapter URLs are v3 canonical (/chapter/<slug>)");
console.log(`data checks: ${dataOk ? "OK" : "FAILED"}; no-position: ${noPos.map((i) => i.id).join(", ")}`);
const z = e.search("zxqv purple"); console.log(`zero-results fallback: ${z.results.length} results, ${z.suggestions.length} popular suggestions`);
console.log("chapter lookup 'ch 33':", e.searchChapters("ch 33").map((c) => c.title).join("; "));
console.log(`\n${pass}/${cases.length} passed; vocab ${e._vocabSize}`);
process.exit(pass === cases.length && dataOk ? 0 : 1);
