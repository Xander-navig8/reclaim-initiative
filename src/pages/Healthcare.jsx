import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 32, title: "Healthcare Cost Control & Preventive Care", desc: "Insurance profit caps, fee-for-service transparency, admin costs cut from 30% to peer-nation levels, drug price reciprocity from EU/Japan/Canada, preventive-care expansion." },
  { ch: 33, title: "FDA Accountability & Drug Innovation Reform", desc: "Structural separation of safety, trials, and approval. End industry funding of regulators. International reciprocity for drugs cleared by EMA, Health Canada, PMDA, or TGA." },
  { ch: 22, title: "The Invisible Surcharge", desc: "Seller-Blind Financing Doctrine — providers price to cash, insurance and loans reimburse the buyer. ~$1,382/yr saved per family." },
  { ch: 38, title: "Food Sovereignty, Farming & Public Health Standards", desc: "Adopt the EU's banned-substance list. Restrict prophylactic antibiotic use. Chronic-disease prevention through food quality — upstream cost reduction." },
  { ch: 37, title: "Disability Reform & Livable Benefits", desc: "Sovereign Disability Income — minimum $62K/yr, indexed to local cost of living. 36-month Recovery Protocol so trying to work doesn't cost everything." },
  { ch: 51, title: "Veterans' Mental Health & Suicide Prevention", desc: "Same-day crisis access. Alternative-treatment trials (MDMA, psilocybin, equine, HBOT). 100% Veterans Crisis Line answer rate. Housing-first." },
];

export default function Healthcare() {
  return (
    <ImpactTopicPage
      breadcrumb="Healthcare"
      eyebrow="Healthcare · Cost Control · Preventive Care"
      title="How Reclaim Cuts Healthcare Costs by 40% Without Single-Payer"
      subtitle="Six chapters attack the structural cost drivers — insurance admin bloat, opaque pricing, FDA capture, and chronic disease from food-supply failure. Median family healthcare cost drops from $26K today to $16K by Year 20."
      metricKey="healthcare"
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Healthcare Architecture"
      chaptersHeadline="Six chapters that collectively cut household healthcare costs without nationalizing the system."
    />
  );
}
