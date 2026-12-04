import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 17, title: "Structural Wage Growth & Worker Economic Security", desc: "Pay transparency, criminal wage-theft enforcement, antitrust against labor cartels, portable benefits, mandatory profit sharing. Estimate: about +19% real wages over 10 years vs CBO +7.2% (integrated middle case) [estimate]." },
  { ch: 31, title: "Stakeholder Fiduciary Duty & Workforce Reform", desc: "Statutory fiduciary duty re-anchored to employees and consumers. Workforce Excellence Score. Employer Raise Credit up to 100% on raises below $40K." },
  { ch: 23, title: "The Invisible Surcharge", desc: "Seller-Blind Financing reduces cost of living — wages go further when hidden surcharges are stripped from prices." },
  { ch: 26, title: "Tax-Free Necessities & Federal Consumption Tax", desc: "Constitutional protection: 0% tax on groceries, medicine, childcare, basic utilities. Take-home pay rises without a single employer writing a bigger check." },
  { ch: 37, title: "Welfare Exit & Economic Independence", desc: "Benefits cliff converted to a 50¢-per-dollar gradual taper. Lump-sum investment with a certified financial advisor. Education and job placement pipeline." },
  { ch: 21, title: "Tariff-Backed Domestic Reinvestment", desc: "Strategic tariffs on sectors where offshoring displaces U.S. capacity. Tariff revenue goes to deficit reduction (Ch 15); domestic production support is a capped appropriation with wage and training rules." },
];

export default function Wages() {
  return (
    <ImpactTopicPage
      breadcrumb="Wages"
      eyebrow="Wages · Real Growth · Worker Security"
      title="How Reclaim Aims to Beat CBO on Real Wages"
      subtitle="A recurring Employer Raise Credit, labor-market competition, and lower health costs aim to beat CBO's real-wage baseline (about +7.2% over 10 years). Integrated audit, middle case: about +19% over 10 years (range +15% to +28%) and +30% over 20 years (+26.5% to +41%) [estimate]."
      metricKey="wages"
      stats={[
        { value: "+19% vs +7.2%", label: "Real wages over 10 years — Reclaim integrated middle case (range +15% to +28%) vs CBO", estimate: true, source: "CBO Feb 2026 (ECI wages ÷ CPI-U); Reclaim integrated audit (Dec 2026)" },
        { value: "+30% vs +14.6%", label: "Real wages over 20 years — Reclaim integrated middle case (range +26.5% to +41%) vs CBO", estimate: true, source: "CBO Feb 2026; Reclaim integrated audit (Dec 2026)" },
      ]}
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Wage Architecture"
      chaptersHeadline="Six chapters that aim to lift real wages above CBO's baseline of about 0.7%/yr."
    />
  );
}
