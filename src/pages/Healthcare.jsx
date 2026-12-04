import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 33, title: "Healthcare Cost Control & Preventive Care", desc: "Opt-in state all-payer hospital budgets with a growth cap (Maryland model), price transparency, admin and coding simplification, insurance profit caps, drug-price competition, preventive care and pharmacist test-and-treat." },
  { ch: 34, title: "FDA Accountability & Drug Innovation Reform", desc: "Structural separation of safety, trials, and approval. End industry funding of regulators. International reciprocity for drugs cleared by EMA, Health Canada, PMDA, or TGA." },
  { ch: 23, title: "The Invisible Surcharge", desc: "Seller-Blind Financing Doctrine — providers publish one cash price; insurance and loans reimburse the buyer." },
  { ch: 39, title: "Food Sovereignty, Farming & Public Health Standards", desc: "Adopt the EU's banned-substance list. Restrict prophylactic antibiotic use. Chronic-disease prevention through food quality — a health gain first; cost savings not yet measured." },
  { ch: 38, title: "Disability Reform & Livable Benefits", desc: "Sovereign Disability Income — minimum $62K/yr, indexed to local cost of living. 36-month Recovery Protocol so trying to work doesn't cost everything." },
  { ch: 53, title: "Veterans' Mental Health & Suicide Prevention", desc: "Same-day crisis access. Alternative-treatment trials (MDMA, psilocybin, equine, HBOT). 100% Veterans Crisis Line answer rate. Housing-first." },
];

export default function Healthcare() {
  return (
    <ImpactTopicPage
      breadcrumb="Healthcare"
      eyebrow="Healthcare · Cost Control · Preventive Care"
      title="How Reclaim Cuts Health Spending Without Single-Payer"
      subtitle="Six chapters go after the structural cost drivers — high hospital and drug prices, insurance admin, opaque pricing, FDA capture, and chronic disease from the food supply. The average family premium (employer + worker) is about $63.7K at Year 20 instead of $69.2K on the current path (range $61.7K–$65.6K) [estimate]."
      metricKey="healthcareShare"
      levers={{
        eyebrow: "The four Dec 2026 additions · Yr 10 share of national health spending",
        title: "Four new Ch 33 policies, sized by the lever model [estimate]",
        intro: "Each row is the lever's Year-10 saving as a share of national health spending, central value with the model's range. The brand-drug reference price is counted inside the drug-price lever; Medicare savings-sharing (50% of the documented federal savings [design choice: 50% share]) is what lets the state global-budget lever spread, so it is counted there. The five round-2 measures (surprise-bill arbitration fix, affiliate rule, competition package, private-plan facility-fee ban, drug competition) are sized in dollars in Ch 33 (about $14B, $10B, $15B, $20B and $3B a year by Year 10) and are not yet in this share table [estimate].",
        valueLabel: "Yr 10, % of national health spending",
        source: "Reclaim healthcare lever model, Dec 2026 (healthcare/model_out.json, levers_yr10_pct) [estimate]",
        ariaLabel: "Four Ch 33 additions, Year-10 share of national health spending: Medicare Advantage coding fix 0.3% (range 0.15–0.37), site-neutral payment and public-plan price ceiling 0.5% (0.2–0.9), brand-drug reference price counted in the drug-price lever, Medicare savings-sharing counted in state global budgets 0.84% (0.3–1.81) [estimate]",
        rows: [
          { label: "Medicare Advantage coding fix", value: 0.3, range: [0.15, 0.37] },
          { label: "Site-neutral payment + public-money price ceiling", value: 0.5, range: [0.2, 0.9] },
          { label: "Brand-drug reference price", value: null, pendingText: "in the drug lever", sub: "counted inside the drug-price lever" },
          { label: "Medicare savings-sharing → state global budgets", value: 0.84, range: [0.3, 1.81], sub: "global-budget lever total" },
        ],
      }}
      stats={[
        { value: "19.7% vs 21.1%", label: "Health spending, % of GDP at Year 10 — Reclaim integrated middle case vs the CMS path (range 19.2–20.1%; about 6.6% below)", estimate: true, source: "CMS NHE Projections 2025–34; Reclaim integrated audit (Dec 2026)" },
        { value: "$42.7K vs $44.2K", label: "Average family premium at Year 10 — Reclaim vs status quo (KFF 2026 grown at CMS employer-plan spending per enrollee)", estimate: true, source: "KFF 2026; CMS NHE Projections; Reclaim healthcare lever model" },
        { value: "$63.7K vs $69.2K", label: "Average family premium at Year 20 — Reclaim integrated middle case vs status quo (range $61.7K–$65.6K)", estimate: true, source: "KFF 2026; CMS NHE Projections; Reclaim integrated audit (Dec 2026)" },
        { value: "13–15% of GDP", label: "Healthcare share target in Ch 33, not a projection: needs a 27–34% cut from the 2034 CMS share", tone: "muted", source: "Ch 33 healthcare target; CMS NHE Projections 2025–34" },
      ]}
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Healthcare Architecture"
      chaptersHeadline="Six chapters that work on household healthcare costs without nationalizing the system."
    />
  );
}
