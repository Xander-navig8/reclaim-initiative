import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 24, title: "Housing, Credit & Loan Market Stabilization", desc: "Missed payments redirected to interest-only and end-of-term — no foreclosure spirals. Portable and assumable mortgages. Danish-style mortgages you can buy back; no prepayment penalties; total-interest disclosure. [TO FILL — Xander: wording]" },
  { ch: 25, title: "Anti-Monopoly & Homeownership Protection", desc: "Cross-ownership caps on the BlackRock/Vanguard/State Street triopoly. Institutional housing acquisition caps. 30-day first-time buyer priority window." },
  { ch: 23, title: "The Invisible Surcharge", desc: "Seller-Blind Financing Doctrine — providers price to cash, insurance and loans reimburse the buyer. Phased elimination of corporate interest deductibility above $25M revenue." },
  { ch: 29, title: "Family Sovereignty & Single-Income Viability", desc: "Single-income mortgage qualification reform so a family with one earner can still buy a home on one salary." },
  { ch: 42, title: "Insurance, Natural Disasters & Resilience", desc: "Risk-priced insurance phased over 5 years. Resilience discounts. Repetitive-loss reform with mitigation or buyout." },
  { ch: 41, title: "Infrastructure That Pays for Itself", desc: "Mandatory underground power in new development. NEPA reform with 1-year EIS deadlines. VMT replaces the gas tax — housing supply unlocked by faster permitting." },
];

export default function Housing() {
  return (
    <ImpactTopicPage
      breadcrumb="Housing"
      eyebrow="Housing · Affordability · Homeownership"
      title="How Reclaim Returns the Price-to-Income Multiple to 3.5x"
      subtitle="Six chapters dismantle the structural forces — institutional buyers, opaque lending, corporate interest subsidies, and permitting gridlock — that pushed the median home to 5.5x income. Reclaim returns to the 3.0–3.5x norm that defined the 1960s–1990s."
      metricKey="housing"
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Housing Architecture"
      chaptersHeadline="Six chapters that collectively restore homeownership to the American middle class."
    />
  );
}
