import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 16, title: "Structural Wage Growth & Worker Economic Security", desc: "Pay transparency, criminal wage-theft enforcement, antitrust against labor cartels, portable benefits, mandatory profit sharing. 4–5%/yr real wage growth." },
  { ch: 30, title: "Stakeholder Fiduciary Duty & Workforce Reform", desc: "Statutory fiduciary duty re-anchored to employees and consumers. Workforce Excellence Score. Employer Raise Credit up to 100% on raises below $40K." },
  { ch: 22, title: "The Invisible Surcharge", desc: "Seller-Blind Financing reduces cost of living — wages go further when hidden surcharges are stripped from prices." },
  { ch: 25, title: "Tax-Free Necessities & Federal Consumption Tax", desc: "Constitutional protection: 0% tax on groceries, medicine, childcare, basic utilities. Take-home pay rises without a single employer writing a bigger check." },
  { ch: 36, title: "Welfare Exit & Economic Independence", desc: "Benefits cliff converted to a 50¢-per-dollar gradual taper. Lump-sum investment with a certified financial advisor. Education and job placement pipeline." },
  { ch: 20, title: "Tariff-Backed Domestic Reinvestment", desc: "Strategic tariffs on sectors where offshoring displaces U.S. capacity. Revenue reinvested into domestic production — more jobs, higher wages." },
];

export default function Wages() {
  return (
    <ImpactTopicPage
      breadcrumb="Wages"
      eyebrow="Wages · Real Growth · Worker Security"
      title="How Reclaim Delivers +120% Real Wage Growth Over 20 Years"
      subtitle="Six chapters compound structural wage growth at 4–5% per year — criminal wage-theft enforcement, antitrust against employer cartels, tax-free necessities, profit sharing, and cost-of-living reform that makes every dollar go further."
      metricKey="wages"
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Wage Architecture"
      chaptersHeadline="Six chapters that compound real wage growth from 0.5%/yr (status quo) to 4–5%/yr."
    />
  );
}
