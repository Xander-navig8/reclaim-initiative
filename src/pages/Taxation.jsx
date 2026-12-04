import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 16, title: "The Sovereignty Revenue Model", desc: "The Survival Deduction: businesses write off operating expenses before paying tax — individuals should too. $28–57K personal deduction for housing, food, healthcare, childcare, transport, and utilities. Federal Consumption Tax, Sovereign Wealth Fund, and citizen-directed allocation." },
  { ch: 26, title: "Tax-Free Necessities & Federal Consumption Tax", desc: "Necessary expenses are write-offs — just like businesses. Constitutional protection: 0% tax on groceries, medicine, childcare, and basic utilities. Tiered FCT: 9% standard, 18–25% vice/harm, 25% luxury cap. One page of logic — not 75,000." },
  { ch: 9, title: "Deregulation With Enforcement", desc: "$2.1 trillion in annual compliance costs crushing small businesses 30% harder per employee than large ones. Regulatory streamlining saves $630–840B/yr. Fewer rules — but the ones that remain carry prison time for executives, not fines for companies." },
  { ch: 15, title: "Path to Surplus — Fiscal Trajectory", desc: "Three-bucket fiscal model closing the $1.9T deficit: new revenue, waste recovery, and structural GDP growth. Each +1% GDP growth = $150–200B in federal revenue — reducing the need for income taxes." },
  { ch: 23, title: "The Invisible Surcharge", desc: "Seller-Blind Financing Doctrine and phased elimination of corporate interest deductibility above $25M revenue. Small businesses under $25M retain full deductibility. ~$1,382/yr saved per family in hidden corporate debt costs." },
  { ch: 27, title: "Fiscal Accountability & Results-Based Budgeting", desc: "Single-subject bills. Mandatory spending offsets. Citizen-benefit statements on every law. Independent Legislative Impact Office. Every dollar of government spending accountable and traceable." },
];

export default function Taxation() {
  return (
    <ImpactTopicPage
      breadcrumb="Taxation"
      eyebrow="Personal Taxes · Business Taxes · Tax Code Reform"
      title="Businesses Write Off Expenses. Families Should Too."
      subtitle="The federal tax code is 75,000 pages of complexity that costs Americans $400 billion per year just to comply with. Businesses deduct every necessary expense before paying tax — individuals don't. The Survival Deduction, Tax-Free Necessities, and a one-page Federal Consumption Tax cut the effective personal rate from 22% to 10% while increasing total federal revenue. Small businesses save $630–840B/yr in regulatory compliance. The tax code works for everyone — not just those who can afford an army of accountants."
      metricKey="taxation"
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Tax Reform Architecture"
      chaptersHeadline="Six chapters that cut personal taxes, simplify business taxes, and increase total revenue."
    />
  );
}
