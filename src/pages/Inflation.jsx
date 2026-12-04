import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 18, title: "Inflation Suppression & Fiscal Discipline", desc: "Swiss-debt-brake spending cap with cyclical adjustment. Domestic supply expansion through a capped appropriation. Sustained sub-2% inflation without rate-hike-induced recessions." },
  { ch: 19, title: "Currency Stability & Inflation Reversal", desc: "Five simultaneous channels — retirement ownership, productivity-tied wage growth, money-supply discipline, supply-chain resilience, and confidence restoration — with a published 1%-a-year price-level path." },
  { ch: 20, title: "Federal Reserve Reform & Monetary Accountability", desc: "Full GAO audit authority. Money creation constrained to market-priced collateral. Emergency lending disclosed within 12 months." },
  { ch: 26, title: "Tax-Free Necessities & Federal Consumption Tax", desc: "Constitutional 0% tax on survival necessities. FCT removes the bottom of the CPI basket from the tax base entirely." },
  { ch: 40, title: "Energy Independence & Pro-Nuclear Infrastructure", desc: "Nuclear as primary baseload — 400 GW by 2050. Cheap, stable energy costs suppress the structural price floor that feeds CPI." },
  { ch: 24, title: "Housing, Credit & Loan Market Stabilization", desc: "Housing costs are the single largest CPI component. Restoring the 3.0–3.5x price-to-income norm directly compresses shelter inflation." },
];

export default function Inflation() {
  return (
    <ImpactTopicPage
      breadcrumb="Inflation"
      eyebrow="Inflation · CPI · Price Stability"
      title="How Reclaim Drives Inflation Below 2% — Structurally, Not Cyclically"
      subtitle="Six chapters attack every major CPI component — energy, housing, healthcare, food, and monetary policy — to structurally compress inflation from 3.0% today to 1.0% by Year 20. No rate-hike recessions required."
      metricKey="inflation"
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Inflation Architecture"
      chaptersHeadline="Six chapters that structurally compress CPI across every major cost category."
    />
  );
}
