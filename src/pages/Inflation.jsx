import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 18, title: "Inflation Suppression & Fiscal Discipline", desc: "Swiss-debt-brake spending cap with cyclical adjustment. Domestic supply expansion through a capped appropriation. Sustained sub-2% inflation; the move from 2% to 1% has a one-time output cost, so the path phases in." },
  { ch: 19, title: "Currency Stability & the 1% Price Path", desc: "Five simultaneous channels — retirement ownership, productivity-tied wage growth, money-supply discipline, supply-chain resilience, and confidence restoration — with a published 1%-a-year price-level path." },
  { ch: 20, title: "Federal Reserve Reform & Monetary Accountability", desc: "Full GAO audit authority. Money creation constrained to market-priced collateral. Emergency lending disclosed within 12 months." },
  { ch: 26, title: "Tax-Free Necessities & Federal Consumption Tax", desc: "Constitutional 0% tax on survival necessities. The 9% FCT on everything else lifts the price level once, by about 2–3% [estimate]; the price path looks through that one-time step." },
  { ch: 40, title: "Energy Independence & Pro-Nuclear Infrastructure", desc: "Nuclear as primary baseload — 400 GW by 2050. Cheap, stable energy costs suppress the structural price floor that feeds CPI." },
  { ch: 24, title: "Housing, Credit & Loan Market Stabilization", desc: "Housing costs are the single largest CPI component. Lower mortgage rates and working assumptions cut payments; shelter inflation eases only as fast as new supply arrives." },
];

export default function Inflation() {
  return (
    <ImpactTopicPage
      breadcrumb="Inflation"
      eyebrow="Inflation · CPI · Price Stability"
      title="How Reclaim Holds Prices to 1% a Year — A Rule, Backed by Supply"
      subtitle="Ch 19 writes a 1%-a-year price path into the Fed's mandate — about 1.3% on CPI-U — phased in from today's 3.7% (CPI-U, Sept 2026). Energy, housing, healthcare and food reforms lower those costs directly and make the path cheaper to hold. Getting from 2% to 1% has a one-time cost in output, which is why the path phases in rather than snapping down."
      metricKey="inflation"
      stats={[
        { value: "1.3% vs 2.3%", label: "CPI-U inflation from about Year 4 — Reclaim's 1%-a-year PCE price path on CPI-U vs CBO (2031–36)", estimate: true, source: "CBO Feb 2026; Ch 19 price-level rule (CBO CPI-U–PCE wedge)" },
        { value: "3.7%", label: "CPI-U, 12-month change, September 2026 — today's starting point", source: "BLS CPI-U, Sept 2026" },
      ]}
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Inflation Architecture"
      chaptersHeadline="Six chapters: one sets the price path, five lower the costs underneath it."
    />
  );
}
