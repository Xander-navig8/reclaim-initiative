import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 13, title: "Politician Pay & Financial Isolation Reform", desc: "$250K salary — the only income source during service. No trading, no boards, no side deals. All assets in a blind trust on day one. Net worth may not grow more than 20% above salary per year — unexplained wealth triggers automatic forensic audit. No asset sales for 5 years after leaving office. Pay them well, lock them down." },
  { ch: 4, title: "Anti-Corruption & Radical Transparency", desc: "Real-time donation ledgers on immutable blockchains. Total congressional trading ban. Mandatory audits of every agency including the Fed and Pentagon — no exclusions. Propaganda criminalized. Civil asset forfeiture abolished. Every dollar that touches politics is publicly traceable." },
  { ch: 7, title: "Democratic Reform & Political Accountability", desc: "Constitutional amendment to overturn Citizens United — money is not speech, corporations are not people. 90-day campaign window: no fundraising or campaigning until 3 months before election day. 12-year term limits. Super PACs abolished. Gerrymandering eliminated." },
  { ch: 5, title: "The Population Branch — A Fourth Branch of Government", desc: "Citizens get constitutional authority to propose legislation and veto enacted bills with a 60% supermajority. The emergency brake politicians will never install themselves. Government answers to the people — structurally, not rhetorically." },
  { ch: 6, title: "National Vote of No Confidence & Constituent Recall", desc: "Two levels of accountability. Constituents can recall their direct representative with a 60% district vote — special election in 90 days. Or the nuclear option: a national 65% supermajority dissolves the entire executive and legislative branches. Your representative works for you. If they stop, you fire them." },
  { ch: 48, title: "Government Liability & Qualified Immunity Abolition", desc: "Qualified immunity abolished. Misconduct settlements paid from the offending department's budget — not taxpayer general funds. Officer professional liability insurance: uninsurable becomes unemployable. Union co-liability for shielding bad actors." },
];

export default function GovernmentTrust() {
  return (
    <ImpactTopicPage
      breadcrumb="Government Trust"
      eyebrow="Politician Restrictions · Transparency · Citizen Power · Accountability"
      title="Pay Them Well. Lock Them Down. Let the People Fire Them."
      subtitle="Trust in government has collapsed to 20%. Here's why: politicians trade stocks on inside information, run permanent fundraising campaigns, face no consequences for misconduct, and can't be removed between elections. The Reclaim Initiative imposes the strictest financial controls on politicians in any democracy — salary-only income, annual net worth growth capped at 20% above salary, 5-year post-service asset freeze, blind trusts — while giving citizens a constitutional fourth branch, a National Vote of No Confidence, and the power to overturn Citizens United. Trust projected to 52% by Year 20."
      metricKey="trust"
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Accountability Architecture"
      chaptersHeadline="Six chapters that lock politicians down, open government up, and give citizens the power to clean house."
    />
  );
}
