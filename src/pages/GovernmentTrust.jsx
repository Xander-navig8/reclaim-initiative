import React from "react";
import ImpactTopicPage from "../components/ImpactTopicPage.jsx";

const CHAPTERS = [
  { ch: 13, title: "Politician Pay & Financial Isolation Reform", desc: "$250K salary — the only income source during service. No trading, no boards, no side deals. All assets in a blind trust on day one. Net worth may not grow more than 20% above salary per year — unexplained wealth triggers automatic forensic audit. No asset sales for 5 years after leaving office. Pay them well, lock them down." },
  { ch: 4, title: "Anti-Corruption & Radical Transparency", desc: "Real-time donation ledgers and a public spending ledger, both tamper-proof, that follows every government dollar, federal to city, to its final payee. Total congressional trading ban. Mandatory audits of every agency including the Fed and Pentagon — no exclusions. Propaganda criminalized. Civil asset forfeiture abolished. Every public dollar, and every dollar that touches politics, is publicly traceable." },
  { ch: 7, title: "Democratic Reform & Political Accountability", desc: "Constitutional amendment to overturn Citizens United — money is not speech, corporations are not people. 90-day campaign window: no fundraising or campaigning until 3 months before election day. 12-year term limits. Super PACs abolished. Gerrymandering eliminated." },
  { ch: 5, title: "The Population Branch — A Fourth Branch of Government", desc: "Citizens get constitutional authority to propose legislation and to veto enacted bills by a simple majority of votes cast (60% for citizen-initiated laws). The emergency brake politicians will never install themselves. Government answers to the people — structurally, not rhetorically." },
  { ch: 6, title: "National Vote of No Confidence & Constituent Recall", desc: "Two levels of accountability. Constituents can recall their direct representative with a 60% district vote — special election in 90 days. Or the nuclear option: a national vote that gets 60% of votes cast and yes votes equal to at least 33% of registered voters or the last winning presidential candidate's vote total (77.3 million in 2024), whichever is higher, dissolves the entire executive and legislative branches, with one national election within 90 days. Your representative works for you. If they stop, you fire them." },
  { ch: 50, title: "Government Liability & Qualified Immunity Abolition", desc: "Qualified immunity barred by statute for state, local and federal officers. Misconduct settlements charged to the offending department's budget with no backfilling — no mid-year top-ups, no settlement bonds. Officer professional liability insurance: uninsurable becomes unemployable. Union co-liability for shielding bad actors." },
];

export default function GovernmentTrust() {
  return (
    <ImpactTopicPage
      breadcrumb="Government Trust"
      eyebrow="Politician Restrictions · Transparency · Citizen Power · Accountability"
      title="Pay Them Well. Lock Them Down. Let the People Fire Them."
      subtitle="Trust in government is at 17% (Pew, September 2025), one of the lowest readings in nearly seven decades of polling. The causes are structural: members of Congress trade stocks in the industries they oversee, run permanent fundraising campaigns, rarely face enforcement when they break disclosure rules, and can't be removed between elections. The Reclaim Initiative proposes financial controls on politicians stricter than any in current U.S. law — salary-only income, an automatic forensic audit when net worth rises faster than salary can explain, a 5-year post-service asset freeze, blind trusts — while giving citizens a constitutional fourth branch, a National Vote of No Confidence, and the power to overturn Citizens United. Trust is a result we will measure, not a number we promise: the goal is a sustained Pew reading above 30% (it has not topped 30% since 2007), and the integrated audit's middle case is 31% by Year 10 (range 22–43%) and 29% by Year 20 (23–39%) [estimate]."
      metricKey="trust"
      stats={[
        { value: "31% vs 18%", label: "Trust in the federal government at Year 10 — Reclaim integrated middle case vs status quo (Pew question)", estimate: true, source: "Pew Research Center, Public Trust in Government 1958–2025; Reclaim integrated audit (Dec 2026)" },
        { value: "22–43%", label: "Range at Year 10 (29% at Year 20, range 23–39%); above the cautious 22% the gain rests on the platform's economic results also landing", estimate: true, source: "Reclaim integrated audit (Dec 2026); cautious case = the government-trust scenario" },
      ]}
      chapters={CHAPTERS}
      chaptersEyebrow="Driving Chapters · The Accountability Architecture"
      chaptersHeadline="Six chapters that lock politicians down, open government up, and give citizens the power to clean house."
    />
  );
}
