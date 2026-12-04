import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 52, title: "AI, Automation & Innovation Accountability", desc: "33% Labor Reinvestment Rule: companies whose AI or automation causes a documented workforce reduction must reinvest at least a third of the labor savings in the workers it displaced — wage insurance, retraining and job placement — or in remaining employees. Algorithmic transparency. Deepfake criminalization with personal liability." },
  { ch: 17, title: "Structural Wage Growth & Worker Economic Security", desc: "Portable benefits, the Benefits Transition Bridge, criminal wage-theft enforcement, mandatory profit sharing, and antitrust against employer monopsony. Workers displaced by AI land on a bridge — not a cliff." },
  { ch: 31, title: "Stakeholder Fiduciary Duty & Workforce Reform", desc: "Statutory fiduciary duty re-anchored to employees first. Workforce Excellence Score rewards retention and retraining. Employer Raise Credit up to 100% on raises below $40K." },
  { ch: 21, title: "Tariff-Backed Domestic Reinvestment", desc: "Strategic tariffs on critical supply chains; tariff revenue goes to deficit reduction. Domestic producers can get a capped appropriation of up to $25B a year, which recipients keep only if their U.S. payroll holds — productivity gains from automation are allowed." },
  { ch: 37, title: "Welfare Exit & Economic Independence", desc: "Benefits cliff converted to a 50¢-per-dollar gradual taper. Lump-sum investment with a certified financial advisor. Education and job placement pipeline for displaced workers." },
  { ch: 9, title: "Deregulation With Enforcement", desc: "Targets a 30–40% cut in compliance costs, which a NAM-commissioned study puts at $2.1 trillion a year, with small firms paying about 29% more per employee. Streamlining helps small-business hiring while strict enforcement keeps bad actors accountable." },
];

export default function Employment() {
  return (
    <ImpactTopicPage
      breadcrumb="AI & Job Security"
      eyebrow="AI · Automation · Employment · Workforce Transition"
      title="How Reclaim Protects Jobs in the Age of AI"
      subtitle="AI will reshape many jobs. The question isn't whether automation happens — it's whether displaced workers have somewhere to land. Today about two in three long-tenured displaced workers are back at work by the next survey, and only about half of those in full-time jobs earn as much as before (BLS, January 2026). The 33% Labor Reinvestment Rule, wage insurance, portable benefits and the Benefits Transition Bridge are built to change both numbers."
      metricKey="employment"
      stats={[
        { value: "3.6% vs 4.0%", label: "Unemployment at Year 20 — Reclaim integrated middle case (range 3.4–3.8%) vs CBO's long-term rate (2046)", estimate: true, source: "CBO Feb 2026 long-term projections; Reclaim integrated audit (Dec 2026)" },
        { value: "82.2% vs 76.7%", label: "Good-job rate ($40K line, CPS) at Year 20 — Reclaim (range 79.8–84.3%) vs CBO; 69.4% today", estimate: true, source: "Reclaim integrated audit (Dec 2026); CPS" },
        { value: "66.1% · 49%", label: "Today: share of long-tenured displaced workers reemployed, and share of full-time reemployed earning as much as before", source: "BLS Displaced Worker Survey, January 2026" },
      ]}
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Workforce Transition Architecture"
      chaptersHeadline="Six chapters that give displaced workers somewhere to land."
    />
  );
}
