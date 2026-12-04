import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 16, title: "The Sovereignty Revenue Model", desc: "The Survival Deduction: businesses write off operating expenses before paying tax — individuals should too. No income tax on the first $60K per adult (capped at $90K for a couple), plus $12K per child, sized to cover housing, food, healthcare, childcare, transport, and utilities. Federal Consumption Tax, Sovereign Wealth Fund, and citizen-directed allocation." },
  { ch: 26, title: "Tax-Free Necessities & Federal Consumption Tax", desc: "Necessary expenses are write-offs — just like businesses. Constitutional protection: 0% tax on groceries, medicine, childcare, and basic utilities, and no FCT on the home you live in. Tiered FCT: 9% standard, 18–25% vice/harm, 25% luxury cap. Simple rules: 0% on necessities and three rates on everything else; a simpler income tax stays alongside it." },
  { ch: 9, title: "Deregulation With Enforcement", desc: "Outside estimates put federal regulatory costs near $2 trillion a year, falling harder per employee on small firms [source pending — non-government estimates]. Savings from streamlining [TO FILL — scored estimate]. Fewer rules — but the ones that remain carry prison time for executives, not fines for companies." },
  { ch: 15, title: "Path to Surplus — Fiscal Trajectory", desc: "Three-bucket fiscal model toward closing the $1.85T deficit (CBO, FY2026): new revenue, waste recovery, and structural GDP growth. Each 1% higher GDP adds about $55–85B a year in federal revenue (2026–2036) [estimate]." },
  { ch: 23, title: "The Invisible Surcharge", desc: "Seller-Blind Financing Doctrine and phased elimination of corporate interest deductibility above $25M revenue. Small businesses under $25M retain full deductibility. ~$1,382/yr saved per family in hidden corporate debt costs." },
  { ch: 27, title: "Fiscal Accountability & Results-Based Budgeting", desc: "Single-subject bills. Mandatory spending offsets. Citizen-benefit statements on every law. Independent Legislative Impact Office. Every dollar of government spending accountable and traceable." },
];

export default function Taxation() {
  return (
    <ImpactTopicPage
      breadcrumb="Taxation"
      eyebrow="Personal Taxes · Business Taxes · Tax Code Reform"
      title="Businesses Write Off Expenses. Families Should Too."
      subtitle="Businesses deduct necessary expenses before paying tax — individuals don't. The Survival Deduction takes a family's basic costs out of income tax, groceries, medicine, childcare and utilities stay at 0%, and a tiered Federal Consumption Tax (9% standard) covers the rest. Complying with today's system takes about 6.5 billion hours a year (IRS). The middle fifth of households pays about 14.5% of income in all federal taxes today (TPC, 2026) — 22% is a bracket, not what families pay. Income tax falls for most households; whether total taxes fall depends on how the FCT and the Legacy-and-Floor Charge are offset, which is still being scored."
      metricKey="taxation"
      chartTitle="Middle fifth, all federal taxes counted: 14.5% today → 15.2% at Year 10 (worse) → 11.8% at Year 20 (better), final Dec 4 2026 run, middle case, with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design [estimate]"
      stats={[
        { value: "14.5% → 15.2%", label: "Total federal tax rate, middle fifth, today vs Year 10 under Reclaim (range 15.0–15.5%) with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design — higher while the Legacy-and-Floor Charge runs and most workers still pay Social Security tax", estimate: true, source: "TPC 2026 current law; Reclaim final Dec 4 2026 run (results_final.json), middle case" },
        { value: "11.8%", label: "Middle fifth at Year 20 (range 11.6–12.1%) — below today's 14.5%; the second fifth pays 6.0% (vs 9.8% today) and the top fifth 25.4% (vs 25.3%)", estimate: true, source: "Reclaim final Dec 4 2026 run (results_final.json), middle case" },
        { value: "$60K/adult + $12K", label: "Survival Deduction: no income tax on the first $60,000 of each adult's income (a couple sharing a home capped at $90,000 combined) plus $12,000 per child or dependent, national, indexed to chained CPI-U, phasing down above $400,000; static cost about $620B a year (1.9% of GDP)", estimate: true, source: "Ch 16 (Xander, Dec 4 2026); Tax-Calculator microsimulation" },
        { value: "$13,500", label: "Legacy-and-Floor Charge wage exemption per worker (2026 $, indexed); about 14.5% on wages above it, revenue-neutral", estimate: true, source: "impact/household/model.py (SSA 2023 wages; 2026 OASDI base $184,500)" },
      ]}
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Tax Reform Architecture"
      chaptersHeadline="Six chapters that cut income taxes, add a consumption tax, and change who pays what."
    />
  );
}
