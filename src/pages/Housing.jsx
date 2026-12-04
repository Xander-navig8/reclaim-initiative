import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 24, title: "Housing, Credit & Loan Market Stabilization", desc: "Missed payments go to interest-only and the end of the term — no foreclosure spirals. FHA, VA and USDA assumptions that actually work (45-day decisions, fee at cost). A paid portability rider on new federally backed loans. No prepayment penalties or balloon traps; total interest shown before signing. A Danish-style buy-back is tested in a small, separately priced pilot." },
  { ch: 25, title: "Anti-Monopoly & Homeownership Protection", desc: "Cross-ownership caps on the BlackRock/Vanguard/State Street triopoly. Institutional housing acquisition caps. 30-day first-time buyer priority window." },
  { ch: 23, title: "The Invisible Surcharge", desc: "Seller-Blind Financing Doctrine — providers price to cash, insurance and loans reimburse the buyer. Phased elimination of corporate interest deductibility above $25M revenue." },
  { ch: 29, title: "Family Sovereignty & Single-Income Viability", desc: "Single-income mortgage qualification that counts the family's real cash support — the Primary Caregiver Tax Credit and income-splitting savings — so one earner can qualify without loosening underwriting." },
  { ch: 42, title: "Insurance, Natural Disasters & Resilience", desc: "Risk-priced insurance phased over 5 years. Resilience discounts. Repetitive-loss reform with mitigation or buyout." },
  { ch: 41, title: "Infrastructure That Pays for Itself", desc: "Mandatory underground power in new development. NEPA reform with 1-year EIS deadlines for federal projects. VMT replaces the gas tax. Most housing permits are local, so faster NEPA reviews alone do little for housing supply." },
];

export default function Housing() {
  return (
    <ImpactTopicPage
      breadcrumb="Housing"
      eyebrow="Housing · Affordability · Homeownership"
      title="Housing: Lower Payments, Easier Moves, and the Supply Gap Still to Close"
      subtitle="The median home costs 4.7 times the median household income (2025), against a 3.2x average in the 1990s. Reclaim's rate, mortgage and ownership reforms are projected to bring the mortgage payment on a median home to about 30% of income by Year 10, versus about 33% if nothing changes, and lift homeownership about 1 point [estimate; scored housing model pending]. Prices only fall back toward 3.5x if far more homes get built, and that is up to states and towns, not Washington."
      metricKey="housing"
      stats={[
        { value: "28.9% vs 33.0%", label: "Mortgage payment on a median home as a share of income at Year 10 — Reclaim integrated middle case (range 28.9–30.0%) vs status quo", estimate: true, source: "Reclaim integrated audit (Dec 2026); JCHS; CBO Feb 2026 house-price and income paths" },
        { value: "67.2% vs 64.0%", label: "Homeownership rate at Year 10 — Reclaim integrated middle case (range 65.7–69.5%) vs status quo", estimate: true, source: "Reclaim integrated audit (Dec 2026)" },
        { value: "4.7x (4.6–4.9x)", label: "Price-to-income at Year 10 and Year 20 — Reclaim integrated middle case vs about 4.7x on CBO's paths; prices barely move, payments do", estimate: true, source: "JCHS State of the Nation's Housing 2026; CBO Feb 2026; Reclaim integrated audit (Dec 2026)" },
        { value: "Model pending", label: "Housing affordability index — no defined index or scored model yet for any platform", tone: "muted", source: "Household rollup §4 (Dec 2026)" },
      ]}
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Housing Architecture"
      chaptersHeadline="Six chapters that aim to lower payments, make moving easier and lift homeownership."
    />
  );
}
