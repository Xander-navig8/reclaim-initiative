import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 52, title: "AI, Automation & Innovation Accountability", desc: "33% Labor Reinvestment Rule: companies that automate must reinvest one-third of labor savings into workforce transition, retraining, and new-role creation. Algorithmic transparency. Deepfake criminalization with personal liability." },
  { ch: 17, title: "Structural Wage Growth & Worker Economic Security", desc: "Portable benefits, the Benefits Transition Bridge, criminal wage-theft enforcement, mandatory profit sharing, and antitrust against employer monopsony. Workers displaced by AI land on a bridge — not a cliff." },
  { ch: 31, title: "Stakeholder Fiduciary Duty & Workforce Reform", desc: "Statutory fiduciary duty re-anchored to employees first. Workforce Excellence Score rewards retention and retraining. Employer Raise Credit up to 100% on raises below $40K." },
  { ch: 21, title: "Tariff-Backed Domestic Reinvestment", desc: "Strategic tariffs recycle capital into domestic production. Workforce utilization rules require minimum spending on wages and training. Automation that causes net job loss disqualifies recipients." },
  { ch: 37, title: "Welfare Exit & Economic Independence", desc: "Benefits cliff converted to a 50¢-per-dollar gradual taper. Lump-sum investment with a certified financial advisor. Education and job placement pipeline for displaced workers." },
  { ch: 9, title: "Deregulation With Enforcement", desc: "$2.1 trillion in annual compliance costs — hitting small firms 30% harder per employee. Regulatory streamlining unleashes small business hiring while strict enforcement keeps bad actors accountable." },
];

export default function Employment() {
  return (
    <ImpactTopicPage
      breadcrumb="AI & Job Security"
      eyebrow="AI · Automation · Employment · Workforce Transition"
      title="How Reclaim Protects Jobs in the Age of AI"
      subtitle="AI will reshape every industry. The question isn't whether automation happens — it's whether displaced workers have somewhere to land. The 33% Labor Reinvestment Rule, portable benefits, workforce transition infrastructure, and structural demand from 130 million new SRA capital owners create net job growth despite accelerating automation."
      metricKey="employment"
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Workforce Transition Architecture"
      chaptersHeadline="Six chapters that convert AI disruption from a jobs crisis into a jobs engine."
    />
  );
}
