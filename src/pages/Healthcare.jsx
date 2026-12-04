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
      title="How Reclaim Takes On Healthcare Prices Without Single-Payer"
      subtitle="Six chapters go after the structural cost drivers — high hospital and drug prices, insurance admin, opaque pricing, FDA capture, and chronic disease from the food supply. The average family premium is $28,303 today (KFF 2026); with the decided design it lands about 3–4% below the status-quo path by Year 10 [estimate]."
      metricKey="healthcareShare"
      stats={[
        { value: "20.3% vs 21.1%", label: "Health spending, % of GDP at Year 10 — Reclaim lever model vs the CMS path (range 19.6–20.8%)", estimate: true, source: "CMS NHE Projections 2025–34; Reclaim healthcare lever model (Dec 2026)" },
        { value: "$42.7K vs $44.2K", label: "Average family premium at Year 10 — Reclaim vs status quo (KFF 2026 grown at CMS employer-plan spending per enrollee)", estimate: true, source: "KFF 2026; CMS NHE Projections; Reclaim healthcare lever model" },
        { value: "$66.7K vs $69.2K", label: "Average family premium at Year 20 — Reclaim vs status quo (range $64.4K–$68.5K)", estimate: true, source: "KFF 2026; CMS NHE Projections; Reclaim healthcare lever model" },
        { value: "13–15% of GDP", label: "Chapter target, not a projection: needs a 27–34% cut from the 2034 CMS share", tone: "muted", source: "Ch 33; CMS NHE Projections 2025–34" },
      ]}
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Healthcare Architecture"
      chaptersHeadline="Six chapters that work on household healthcare costs without nationalizing the system."
    />
  );
}
