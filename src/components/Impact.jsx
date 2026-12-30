import React, { useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import {
  IMPACT_STATS,
  TICKER_FACTS,
  HOUSEHOLD_TRAJECTORY,
  RETIREMENT_COMPARISON,
} from "../data/impact.js";
import {
  FISCAL_METRICS,
  HOUSEHOLD_METRIC_ORDER,
} from "../data/analysis.js";
import { ROLLUP_HONEST } from "../data/household-rollup.js";
import { BarGroup, ChartFigure } from "./charts.jsx";
import MetricChart from "./MetricChart.jsx";
import TypicalFamilyChart from "./TypicalFamilyChart.jsx";
import { SectionHeader } from "./Reclamations.jsx";
import HorizonToggle, { DEFAULT_HORIZON, getHorizon } from "./HorizonToggle.jsx";
import LinkifyChapters from "./LinkifyChapters.jsx";
import MarkerText from "../ui/MarkerText.jsx";

export default function Impact() {
  const [horizon, setHorizon] = useState(DEFAULT_HORIZON);
  const horizonInfo = getHorizon(horizon);
  return (
    <section
      id="impact"
      style={{
        padding: "120px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          as="h1"
          eyebrow="How Reclaim Delivers · The Bottom Line"
          title="An integrated economic operating system where every policy reinforces every other policy."
          intro="The Reclaim Initiative platform is not a collection of isolated policy ideas. The result is a compounding effect that no single-issue reform can achieve: lower taxes AND higher revenue; less government spending AND better services; more freedom AND stronger accountability."
        />

        <div
          style={{
            marginTop: 56,
            marginBottom: 28,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 24,
            flexWrap: "wrap",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 13,
                color: T.muted,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontWeight: 700,
                marginBottom: 6,
              }}
            >
              Time Horizon · Source-Canonical
            </div>
            <div
              style={{
                fontSize: 14,
                color: T.text,
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              {horizonInfo.long}
            </div>
            <div
              style={{
                fontSize: 13,
                color: T.muted,
                fontStyle: "italic",
                lineHeight: 1.5,
                maxWidth: 520,
              }}
            >
              {horizonInfo.desc}
            </div>
          </div>
          <HorizonToggle value={horizon} onChange={setHorizon} />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 1,
            background: T.border,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {IMPACT_STATS.map((s, i) => (
            <StatCard key={i} stat={s} horizon={horizon} />
          ))}
        </div>

        <TypicalFamily horizon={horizon} />

        <HouseholdTable />

        <RetirementAnalysis />

        <HouseholdMetrics />
      </div>

      <Ticker />
    </section>
  );
}

// Dec 2026 household rollup: the typical family's yearly change vs the CBO
// baseline at the selected horizon — taxes, wages, health and the net, with
// the model's range as a whisker. Years 1 and 5 are not modeled.
function TypicalFamily({ horizon }) {
  const hLong = getHorizon(horizon).long;
  return (
    <div style={{ marginTop: 56 }}>
      <div style={{ fontFamily: T.fontSans, color: T.gold, fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
        — Typical Family · Middle Fifth · {hLong}
      </div>
      <h2 style={{ margin: "0 0 10px 0", fontSize: "clamp(22px, 2.6vw, 30px)", fontWeight: 900, letterSpacing: "-0.01em", lineHeight: 1.15, color: T.text, maxWidth: 880 }}>
        Counting every new tax: <MarkerText text={ROLLUP_HONEST} />
      </h2>
      <p style={{ margin: "0 0 20px", fontSize: 14, lineHeight: 1.6, color: T.textDim, maxWidth: 720 }}>
        Middle fifth, about $91K income, 2026 dollars, yearly change against the CBO baseline. Federal taxes count the FCT and the Legacy-and-Floor Charge after the Survival Deduction and the $13,500 wage exemption; retirement-account balances are owned savings and are not counted. Positive = the family is better off.
      </p>
      <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "24px clamp(14px, 3vw, 28px) 24px" }}>
        <TypicalFamilyChart horizon={horizon} />
      </div>
    </div>
  );
}

function RetirementAnalysis() {
  const [horizon, setHorizon] = useState(DEFAULT_HORIZON);
  const horizonInfo = getHorizon(horizon);
  const hLong = horizonInfo.long;
  const [activeBracket, setActiveBracket] = useState(2); // default to $85K

  const fmt = (v) => {
    if (v >= 1000000) return `$${(v / 1000000).toFixed(1)}M`;
    if (v >= 1000) return `$${Math.round(v / 1000)}K`;
    return `$${v}`;
  };

  const row = RETIREMENT_COMPARISON[activeBracket];
  const sra = row.sra[horizon];
  const sraVol = row.sraVol?.[horizon] || 0;
  const sraMatch = row.sraMatch?.[horizon] || 0;
  const sraTotal = sra + sraVol + sraMatch;
  const ss = row.ssLumpSum[horizon];
  const multiplier = ss > 0 ? (sraTotal / ss).toFixed(1) : "∞";

  return (
    <div style={{ marginTop: 64 }}>
      <div
        style={{
          fontFamily: T.fontSans,
          color: T.gold,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 16,
        }}
      >
        — Retirement Wealth · SRA vs Social Security · {hLong}
      </div>
      <h3
        style={{
          margin: "0 0 8px 0",
          fontSize: "clamp(24px, 3vw, 36px)",
          fontWeight: 900,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
          color: T.text,
          maxWidth: 880,
        }}
      >
        Social Security returns 1–2%. The Sovereign Retirement Account is planned at a 4% real return (2% stress, 6% optimistic; the calculator below compounds at 7% nominal) [estimate]. Same payroll deduction. Different outcome.
      </h3>
      <div style={{ margin: "16px 0" }}>
        <HorizonToggle value={horizon} onChange={setHorizon} size="sm" />
      </div>
      <p style={{ margin: "0 0 32px 0", fontSize: 14, color: T.textDim, lineHeight: 1.6, maxWidth: 720 }}>
        The SRA is the single forward-going retirement vehicle — absorbing 401(k), IRA, SEP-IRA, Solo 401(k), and SIMPLE IRA functions into one unified five-tier account. <strong>Tier 1 Mandatory</strong> applies the same 12.4% payroll tax on wages up to the Social Security wage base ($168,600, indexed) — no one pays more than today. <strong>Tier 2 Voluntary</strong> absorbs the 401(k) employee deferral plus IRA contribution into one $30K/yr combined cap, Roth or Traditional choice preserved. <strong>Tier 3 Employer Match</strong> absorbs the 401(k) match function — up to 6% of salary, with a 100% federal credit for WES-qualifying employers on workers under $40K. Tiers 2 and 3 are 100% retained with no redistribution. The Graduated Solidarity Threshold ($500K–$3M, 5%–60%) applies only to Tier 1. Existing 401(k) and IRA balances are <strong>untouched</strong> — voluntary tax-free rollover only. No new legacy accounts after Year 5.
      </p>

      {/* Bracket selector */}
      <div
        style={{
          display: "flex",
          gap: 6,
          flexWrap: "wrap",
          marginBottom: 24,
        }}
      >
        {RETIREMENT_COMPARISON.map((r, i) => (
          <button
            key={r.bracket}
            onClick={() => setActiveBracket(i)}
            style={{
              padding: "10px 16px",
              background: i === activeBracket ? r.color : "transparent",
              color: i === activeBracket ? T.bg : T.textDim,
              border: `1px solid ${i === activeBracket ? r.color : T.borderStrong}`,
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.04em",
              cursor: "pointer",
              transition: "all 0.18s",
            }}
          >
            {r.bracket}
          </button>
        ))}
      </div>

      {/* Main comparison card */}
      <div
        style={{
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px 28px",
            borderBottom: `1px solid ${T.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: T.text }}>
              {row.bracket} — {row.label}
            </div>
            <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.muted, marginTop: 4, letterSpacing: "0.08em", fontWeight: 600 }}>
              {hLong.toUpperCase()} COMPARISON
            </div>
          </div>
          <div
            style={{
              padding: "10px 18px",
              background: "rgba(244,196,48,0.08)",
              border: `1px solid rgba(244,196,48,0.25)`,
              borderRadius: 6,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 900, fontFamily: T.fontMono, color: T.gold }}>
              {multiplier}×
            </div>
            <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.muted, letterSpacing: "0.06em", fontWeight: 600, marginTop: 2 }}>
              SRA vs SS
            </div>
          </div>
        </div>

        {/* Bar comparison */}
        <div style={{ padding: "28px 28px 32px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 1,
              background: T.border,
              borderRadius: 8,
              overflow: "hidden",
              marginBottom: 28,
            }}
          >
            {[
              { label: "Tier 1: Mandatory Base", value: sra, color: T.gold, sub: `12.4% on wages up to SS cap — subject to solidarity threshold` },
              ...(sraVol > 0 ? [{ label: "Tier 2: Voluntary Boost", value: sraVol, color: "#C9A84C", sub: `Absorbs 401(k) deferral + IRA — $30K/yr cap, 100% retained` }] : []),
              ...(sraMatch > 0 ? [{ label: "Tier 3: Employer Match", value: sraMatch, color: "#B8923D", sub: `Up to 6% of salary, 100% retained, max 2-yr vesting` }] : []),
              { label: "SRA Total", value: sraTotal, color: T.gold, sub: `Unified architecture — ${multiplier}× Social Security present value` },
              { label: "Social Security (Present Value)", value: ss, color: T.muted, sub: `12.4% payroll → government trust fund, 1–2% return` },
              { label: "Legacy 401(k)/IRA (untouched)", value: row.avg401k, color: T.blue, sub: `Existing balances stay yours forever — Fed SCF 2022` },
              { label: "Median Net Worth", value: row.medianNetWorth, color: row.color, sub: `All assets minus liabilities, Fed SCF 2022` },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  background: T.bg2,
                  padding: "24px 20px",
                }}
              >
                <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.muted, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase", marginBottom: 8 }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 28, fontWeight: 900, fontFamily: T.fontMono, color: item.color, letterSpacing: "-0.02em" }}>
                  {fmt(item.value)}
                </div>
                <div style={{ fontSize: 13, color: T.muted, marginTop: 6, lineHeight: 1.4 }}>
                  {item.sub}
                </div>
              </div>
            ))}
          </div>

          {/* Visual bar chart */}
          <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.muted, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase", marginBottom: 14 }}>
            {hLong} Balance Comparison
          </div>
          <ChartFigure
            source="SRA cohort model, 4% real (2% stress; the calculator above compounds at 7% nominal); Social Security present value = SSA-projected benefit × 240 months at 4%; legacy balances Vanguard How America Saves 2024 and Fed SCF 2022"
            estimate
            legend={[
              { label: "Unified SRA total", color: T.gold, bar: true, estimate: true, highlight: true },
              { label: "Social Security (present value)", color: "#8B96AB", bar: true },
              { label: "Legacy 401(k)/IRA", color: T.blue, bar: true },
              { label: "Median net worth", color: row.color, bar: true },
            ]}
            table={{
              columns: ["Balance", hLong],
              rows: [
                ["Unified SRA total [estimate]", fmt(sraTotal)],
                ["Social Security (present value)", fmt(ss)],
                ["Legacy 401(k)/IRA", fmt(row.avg401k)],
                ["Median net worth", fmt(row.medianNetWorth)],
              ],
            }}
            tableCaption={`${row.bracket} retirement balances at ${hLong}`}
          >
            <BarGroup
              series={[
                { label: "Unified SRA Total", value: sraTotal, color: T.gold, highlight: true, estimate: true },
                { label: "Social Security (PV)", value: ss, color: "#8B96AB" },
                { label: "Legacy 401(k)/IRA", value: row.avg401k, color: T.blue },
                { label: "Median Net Worth", value: row.medianNetWorth, color: row.color },
              ]}
              height={220}
              formatValue={fmt}
              ariaLabel={`${row.bracket} at ${hLong}: unified SRA total ${fmt(sraTotal)} [estimate] vs Social Security present value ${fmt(ss)}, legacy 401(k)/IRA ${fmt(row.avg401k)}, median net worth ${fmt(row.medianNetWorth)}`}
            />
          </ChartFigure>
        </div>

        {/* All brackets at current horizon */}
        <div
          style={{
            borderTop: `1px solid ${T.border}`,
            padding: "28px 28px 24px",
          }}
        >
          <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.gold, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700, marginBottom: 16 }}>
            All Brackets · {hLong} SRA Balance vs Social Security
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 1,
              background: T.border,
              borderRadius: 6,
              overflow: "hidden",
            }}
          >
            {RETIREMENT_COMPARISON.map((r, idx) => {
              const bSra = r.sra[horizon] + (r.sraVol?.[horizon] || 0) + (r.sraMatch?.[horizon] || 0);
              const bSs = r.ssLumpSum[horizon];
              const bMult = bSs > 0 ? (bSra / bSs).toFixed(1) : "∞";
              const isActive = idx === activeBracket;
              return (
                <button
                  key={r.bracket}
                  onClick={() => setActiveBracket(idx)}
                  style={{
                    background: isActive ? T.surface2 : T.bg2,
                    padding: "20px 16px",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    borderLeft: isActive ? `3px solid ${r.color}` : "3px solid transparent",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 800, color: T.text, marginBottom: 8 }}>
                    {r.bracket}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                    <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.gold, fontWeight: 700 }}>
                      SRA {fmt(bSra)}
                    </span>
                    <span
                      style={{
                        fontFamily: T.fontMono,
                        fontSize: 13,
                        color: T.gold,
                        fontWeight: 800,
                        background: "rgba(244,196,48,0.1)",
                        padding: "2px 6px",
                        borderRadius: 3,
                      }}
                    >
                      {bMult}×
                    </span>
                  </div>
                  <div style={{ fontFamily: T.fontMono, fontSize: 13, color: T.muted }}>
                    SS {fmt(bSs)}
                  </div>
                  {/* Mini comparison bar */}
                  <div style={{ marginTop: 8, display: "flex", gap: 2, height: 4, borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ flex: bSra, background: T.gold, borderRadius: 2, minWidth: 2 }} />
                    <div style={{ flex: Math.max(bSs, bSra * 0.02), background: T.muted, borderRadius: 2, minWidth: 2, opacity: 0.5 }} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Graduated Solidarity Threshold callout */}
        <div
          style={{
            borderTop: `1px solid ${T.border}`,
            padding: "24px 28px",
            background: "rgba(244,196,48,0.04)",
          }}
        >
          <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.gold, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700, marginBottom: 10 }}>
            Graduated Solidarity Threshold · Ch 32
          </div>
          <p style={{ margin: 0, fontSize: 14, color: T.textDim, lineHeight: 1.7 }}>
            <strong style={{ color: T.text }}>There is no cap.</strong> The SRA keeps growing indefinitely — full market
            returns compound on the entire balance. The solidarity threshold applies only to the{" "}
            <strong>mandatory bucket</strong> (12.4% on wages up to the SS cap). It starts at 5% when the mandatory
            balance crosses $500K and scales linearly to 60% at $3M. Voluntary contributions above the SS cap
            are <strong style={{ color: T.gold }}>100% retained, tax-free, with no redistribution</strong>. Redirected
            mandatory contributions fund three combined streams: the solidarity pool, Sovereign Wealth Fund
            disbursements (Ch 16), and a federal Survival SRA supplement for the bottom 40% of earners.
          </p>

          {/* Graduated scale visual */}
          <div style={{ margin: "20px 0 16px", padding: "16px 20px", background: T.bg2, borderRadius: 6, border: `1px solid ${T.border}` }}>
            <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.muted, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase", marginBottom: 12 }}>
              Graduated Solidarity Scale · Mandatory Bucket Only · $500K–$3M
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                { balance: "< $500K", rate: "0%",    kept: "100%", bar: 0 },
                { balance: "$500K",   rate: "5%",    kept: "95%",  bar: 5 },
                { balance: "$1M",     rate: "16%",   kept: "84%",  bar: 16 },
                { balance: "$1.5M",   rate: "27%",   kept: "73%",  bar: 27 },
                { balance: "$2M",     rate: "38%",   kept: "62%",  bar: 38 },
                { balance: "$2.5M",   rate: "49%",   kept: "51%",  bar: 49 },
                { balance: "$3M+",    rate: "60%",   kept: "40%",  bar: 60 },
              ].map((tier) => (
                <div key={tier.balance} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 70, fontFamily: T.fontMono, fontSize: 13, fontWeight: 700, color: T.text, flexShrink: 0, textAlign: "right" }}>
                    {tier.balance}
                  </div>
                  <div style={{ flex: 1, height: 12, background: T.border, borderRadius: 3, overflow: "hidden" }}>
                    {tier.bar > 0 && (
                      <div style={{ width: `${(tier.bar / 60) * 100}%`, height: "100%", background: T.gold, borderRadius: 3, transition: "width 0.3s" }} />
                    )}
                  </div>
                  <div style={{ width: 44, fontFamily: T.fontMono, fontSize: 13, fontWeight: 800, color: T.gold, textAlign: "right", flexShrink: 0 }}>
                    {tier.rate}
                  </div>
                  <div style={{ width: 78, fontFamily: T.fontMono, fontSize: 13, color: T.muted, textAlign: "right", flexShrink: 0, whiteSpace: "nowrap" }}>
                    keep {tier.kept}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 1,
              background: T.border,
              borderRadius: 6,
              overflow: "hidden",
            }}
          >
            {[
              { label: "Floor", value: "$500K", sub: "5% of mandatory contributions" },
              { label: "Maximum Rate", value: "60%", sub: "At $3M+ — account keeps growing" },
              { label: "Supplements to Bottom 40%", value: "[TO FILL — amount]", sub: "Solidarity + SWF + Survival SRA; no chapter sets the amount, so the calculator counts $0" },
              { label: "Voluntary Bucket", value: "100%", sub: "Above SS cap — tax-free, no solidarity" },
            ].map((item) => (
              <div key={item.label} style={{ background: T.bg2, padding: "16px 14px" }}>
                <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.muted, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase", marginBottom: 6 }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 20, fontWeight: 900, fontFamily: T.fontMono, color: T.gold, letterSpacing: "-0.02em" }}>
                  {item.value}
                </div>
                <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>{item.sub}</div>
              </div>
            ))}
          </div>
          <p style={{ margin: "14px 0 0", fontSize: 13, color: T.muted, lineHeight: 1.6 }}>
            The calculator above follows the integrated audit (Dec 2026): contributions start when a worker's cohort switches (Year 6),
            balances compound at a <strong style={{ color: T.gold }}>4% real return</strong> (2% stress, 6% optimistic) and are shown in 2026 dollars.
            Redistribution supplements are counted at $0 because no chapter sets their amount <MarkerText text="[TO FILL — supplement amount]" />.
            Tier 1 targets from the audit, Year 20, middle case: about $106K ($35K earner), $182K ($60K), $258K ($85K), $456K ($150K) and $561K ($500K),
            before netting out the Social Security benefits given up; the middle fifth's balance is about $78K gross and $9K net [estimate].
            This is not a wealth cap — your account never stops growing, Tier 2 and Tier 3 contributions are entirely yours, and the
            solidarity threshold applies only to the mandatory bucket.
          </p>
        </div>

        {/* Five-Tier Unified Architecture callout */}
        <div
          style={{
            borderTop: `1px solid ${T.border}`,
            padding: "24px 28px",
            background: "rgba(244,196,48,0.04)",
          }}
        >
          <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.gold, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700, marginBottom: 10 }}>
            Unified Five-Tier Architecture · Ch 32
          </div>
          <p style={{ margin: "0 0 16px 0", fontSize: 14, color: T.textDim, lineHeight: 1.7 }}>
            The SRA absorbs <strong>401(k), IRA, SEP-IRA, Solo 401(k), and SIMPLE IRA</strong> functions into one account.
            One statement. One rulebook. Portability, employer match, Roth choice, and self-direction all preserved.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 1,
              background: T.border,
              borderRadius: 6,
              overflow: "hidden",
            }}
          >
            {[
              { tier: "Tier 1", title: "Mandatory Base", body: "12.4% on wages up to SS cap. Replaces Social Security. Subject to solidarity threshold." },
              { tier: "Tier 2", title: "Voluntary Boost", body: "Absorbs 401(k) deferral + IRA contribution. $30K/yr combined cap. Roth or Traditional. 100% retained." },
              { tier: "Tier 3", title: "Employer Match", body: "Absorbs 401(k) match. Up to 6% of salary. WES employers get 100% federal credit on workers under $40K." },
              { tier: "Tier 4", title: "Self-Directed Sleeve", body: "Up to 25% of balance in individual stocks, real estate, alternatives. Absorbs IRA flexibility." },
              { tier: "Tier 5", title: "SRA-SE", body: "Self-employed variant. Replaces SEP-IRA, Solo 401(k), SIMPLE IRA. Quarterly contribution interface." },
            ].map((t) => (
              <div key={t.tier} style={{ background: T.bg2, padding: "16px 14px" }}>
                <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.gold, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 800, marginBottom: 6 }}>
                  {t.tier}
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, color: T.text, marginBottom: 6 }}>
                  {t.title}
                </div>
                <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.5 }}>{t.body}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Existing-Balance Firewall callout */}
        <div
          style={{
            borderTop: `1px solid ${T.border}`,
            padding: "24px 28px",
          }}
        >
          <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.blue, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700, marginBottom: 10 }}>
            The Existing-Balance Firewall · Your Money Stays Yours
          </div>
          <p style={{ margin: "0 0 14px 0", fontSize: 14, color: T.textDim, lineHeight: 1.7 }}>
            <strong style={{ color: T.text }}>Current 401(k) and IRA balances are UNTOUCHED. Period.</strong>{" "}
            $7T in 401(k)s and $13T+ in IRAs stay exactly where they are — your money, your tax bets,
            your existing rules. Voluntary tax-free rollover into the SRA is permitted (and actually a
            benefit, since today's Traditional-to-Roth conversions trigger taxes). Workers may keep
            parallel accounts indefinitely.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 1,
              background: T.border,
              borderRadius: 6,
              overflow: "hidden",
            }}
          >
            {[
              { label: "Existing Balances", value: "UNTOUCHED", sub: "Your money, your terms, current rules" },
              { label: "Voluntary Rollover", value: "TAX-FREE", sub: "Opt-in only — never default" },
              { label: "New 401(k)/IRA Accounts", value: "AFTER YR 5", sub: "No new legacy accounts opened" },
              { label: "Grandfathering", value: "FOREVER", sub: "Existing accounts keep current rules indefinitely" },
            ].map((item) => (
              <div key={item.label} style={{ background: T.bg2, padding: "16px 14px" }}>
                <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.muted, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase", marginBottom: 6 }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 18, fontWeight: 900, fontFamily: T.fontMono, color: T.blue, letterSpacing: "-0.01em" }}>
                  {item.value}
                </div>
                <div style={{ fontSize: 13, color: T.muted, marginTop: 4, lineHeight: 1.4 }}>{item.sub}</div>
              </div>
            ))}
          </div>
          <p style={{ margin: "14px 0 0 0", fontSize: 13, color: T.muted, fontStyle: "italic", lineHeight: 1.6 }}>
            HSA, FSA, and 529 plans are also untouched — they serve different purposes (healthcare,
            education) and the unified architecture deliberately does not absorb them.
          </p>
        </div>

        {/* Footnote */}
        <div
          style={{
            borderTop: `1px solid ${T.border}`,
            padding: "16px 28px",
            fontSize: 13,
            color: T.muted,
            lineHeight: 1.6,
            fontStyle: "italic",
          }}
        >
          <strong style={{ fontStyle: "normal", color: T.textDim }}>Methodology:</strong>{" "}
          Unified SRA architecture (Ch 32) modeled as three buckets: Tier 1 Mandatory (12.4% on wages up
          to SS wage base $168,600, indexed at ~2.5%/yr AWI, subject to graduated solidarity threshold
          $500K–$3M, 5%–60%), Tier 2 Voluntary (per-bracket default rate of salary, capped at $30K/yr
          combined 401(k)+IRA limit, 100% retained), Tier 3 Employer Match (per-bracket default rate of
          salary, max 6%, 100% retained). Modeled participation rates decline with income to reflect
          typical investor behavior — high earners have heavier non-SRA allocations (brokerage, real
          estate, private equity). Contributions begin when the worker's cohort switches (Year 6, integrated audit). All buckets compound at a 4% real return (2% stress, 6% optimistic) and balances are in 2026 dollars; Tier 1 lands within about 10% of the audit's targets (middle fifth about $66K at Year 10, $258K at Year 20). Tiers 2 and 3 are NOT subject to solidarity. Redistribution
          supplements combine three streams — solidarity pool, SWF disbursements (Ch 16), and federal
          Survival SRA (FCT/SWF funded) — counted at $0 until a chapter sets the amount. Existing 401(k)/IRA
          balances UNTOUCHED. Voluntary tax-free rollover only. No new legacy accounts after Year 5.
          Social Security present value uses SSA-projected monthly benefit × 240 months (20yr payout),
          discounted at 4%. Legacy 401(k)/IRA from Vanguard "How America Saves 2024" and Federal Reserve
          SCF 2022. SRA is portable, inheritable, and personally owned — Social Security is neither.
          Tier 4 self-directed sleeve (25% of balance) and Tier 5 SRA-SE (self-employed variant) are
          account configurations, not separate balance buckets.
        </div>
      </div>
    </div>
  );
}

function HouseholdMetrics() {
  const [metricKey, setMetricKey] = useState(HOUSEHOLD_METRIC_ORDER[0]);
  const metric = FISCAL_METRICS[metricKey];

  return (
    <div style={{ marginTop: 64 }}>
      <div
        style={{
          fontFamily: T.fontSans,
          color: T.gold,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 16,
        }}
      >
        — Cost of Living · Baseline vs Reclaim · 20-Year Trajectory
      </div>
      <h3
        style={{
          margin: "0 0 24px 0",
          fontSize: "clamp(24px, 3vw, 36px)",
          fontWeight: 900,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
          color: T.text,
          maxWidth: 880,
        }}
      >
        Healthcare, wages, and housing — the three cost-of-living pillars that determine whether your family gets ahead.
      </h3>
      <p style={{ margin: "-8px 0 20px", fontSize: 13, lineHeight: 1.6, color: T.muted, maxWidth: 720 }}>
        Baseline series are solid; Reclaim estimates are dashed with a shaded range where the model gives one. Metrics with no model yet show "Model pending" instead of a line. Party lines are the auditor party-platform model's middle case (thin dashed, each party's marker), drawn where that model gives a number.
      </p>

      <div
        role="tablist"
        aria-label="Household metric selector"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          padding: 6,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 8,
        }}
      >
        {HOUSEHOLD_METRIC_ORDER.map((key) => {
          const m = FISCAL_METRICS[key];
          const isActive = key === metricKey;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setMetricKey(key)}
              style={{
                flex: "1 1 160px",
                minWidth: 140,
                padding: "12px 14px",
                background: isActive ? T.gold : "transparent",
                color: isActive ? T.bg : T.text,
                border: `1px solid ${isActive ? T.gold : T.border}`,
                borderRadius: 4,
                cursor: "pointer",
                transition: "all 0.18s",
                textAlign: "left",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 4,
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = T.gold;
                  e.currentTarget.style.background = T.bg2;
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = T.border;
                  e.currentTarget.style.background = "transparent";
                }
              }}
            >
              <span style={{ fontWeight: 800, fontSize: 13, letterSpacing: "0.02em" }}>
                {m.label}
              </span>
              <span
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  color: isActive ? T.bg : T.muted,
                  letterSpacing: "0.06em",
                  opacity: isActive ? 0.85 : 1,
                }}
              >
                {m.short}
              </span>
            </button>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 20,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 8,
          padding: "28px clamp(14px, 3vw, 28px) 32px",
        }}
      >
        <div
          style={{
            fontFamily: T.fontSans,
            color: T.gold,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          {metric.eyebrow}
        </div>
        <h4 style={{ margin: "0 0 12px 0", color: T.text, fontSize: 22, fontWeight: 800, lineHeight: 1.3 }}>
          {metric.headline}
        </h4>
        <p style={{ margin: "0 0 22px 0", color: T.textDim, fontSize: 14, lineHeight: 1.6 }}>
          <LinkifyChapters text={metric.intro} accent={T.gold} />
        </p>
        <MetricChart metric={metric} height={280} />
      </div>
    </div>
  );
}

function StatCard({ stat, horizon }) {
  // Constant stats use { v, s } directly. Horizon-varying stats use byHorizon.
  const horizonView = stat.byHorizon ? stat.byHorizon[horizon] : null;
  const v = horizonView ? horizonView.v : stat.v;
  const s = horizonView ? horizonView.s : stat.s;
  const isHorizonVarying = !!stat.byHorizon;
  return (
    <div
      style={{
        background: T.surface,
        padding: "32px 24px",
        textAlign: "left",
        position: "relative",
      }}
    >
      {isHorizonVarying && (
        <div
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            fontFamily: T.fontSans,
            fontSize: 13,
            color: T.gold,
            letterSpacing: "0.08em",
            fontWeight: 800,
            textTransform: "uppercase",
            background: "rgba(244,196,48,0.08)",
            border: `1px solid rgba(244,196,48,0.25)`,
            borderRadius: 999,
            padding: "3px 8px",
          }}
        >
          {horizon.toUpperCase().replace("YR", "YR ")}
        </div>
      )}
      <div
        style={{
          fontSize: "clamp(28px, 3.4vw, 44px)",
          fontWeight: 900,
          color: T.gold,
          letterSpacing: "-0.03em",
          fontFamily: T.fontMono,
          lineHeight: 1,
          marginBottom: 16,
          wordBreak: "break-word",
          transition: "all 0.25s",
        }}
      >
        {v}
      </div>
      <div
        style={{
          fontSize: 14,
          color: T.text,
          fontWeight: 700,
          marginBottom: 8,
          lineHeight: 1.4,
        }}
      >
        {stat.l}
      </div>
      <div
        style={{
          fontSize: 13,
          color: T.muted,
          lineHeight: 1.5,
        }}
      >
        <LinkifyChapters text={s} accent={T.gold} />
      </div>
    </div>
  );
}

function HouseholdTable() {
  const [horizon, setHorizon] = useState(DEFAULT_HORIZON);
  const horizonInfo = getHorizon(horizon);
  const hLong = horizonInfo.long;
  return (
    <div style={{ marginTop: 64 }}>
      <div
        style={{
          fontFamily: T.fontSans,
          color: T.gold,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 16,
        }}
      >
        — What Real Families Actually Save · {hLong} Household P&L
      </div>
      <h3
        style={{
          margin: "0 0 8px 0",
          fontSize: "clamp(24px, 3vw, 36px)",
          fontWeight: 900,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
          color: T.text,
        }}
      >
        Five household profiles from the February 2026 deck (unscored) — read them against the December 2026 rollup above, which counts the FCT and the Legacy-and-Floor Charge.
      </h3>
      <p style={{ margin: "0 0 8px", fontSize: 13, lineHeight: 1.6, color: T.textDim, maxWidth: 720 }}>
        These tables omit the FCT and the Legacy-and-Floor Charge and use unscored wage and cost paths; the "advantage" figures are the deck's, not the model's. The integrated audit, re-run with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design, finds the typical family about $4,200 a year ahead at Year 10 and $8,200 at Year 20 in the middle case, with the middle and upper fifths paying more federal tax at Year 10 [estimate].
      </p>
      <div style={{ margin: "16px 0 24px" }}>
        <HorizonToggle value={horizon} onChange={setHorizon} size="sm" />
      </div>
      <div
        style={{
          border: `1px solid ${T.border}`,
          borderRadius: 8,
          overflow: "hidden",
          background: T.surface,
        }}
      >
        <div
          className="hh-table"
          style={{
            display: "grid",
            gridTemplateColumns:
              "1.5fr 1.5fr 1fr 1.25fr 1.25fr 1fr 1fr 1.25fr",
            background: T.bg2,
            borderBottom: `1px solid ${T.border}`,
          }}
        >
          {[
            { l: "Bracket / Profile" },
            { l: "Household Description" },
            { l: `${hLong} Household Income` },
            {
              l: `${hLong} Status Quo Disposable Income`,
              tooltip:
                "Disposable (after-tax, after-cost-of-living) income under the CBO baseline — what households are projected to keep at this horizon if nothing changes.",
            },
            {
              l: `${hLong} Reclaim Disposable Income`,
              tooltip:
                "Disposable income under the Reclaim platform at this horizon — same household, same horizon, post-platform.",
            },
            {
              l: `${hLong} Discretionary Income`,
              tooltip:
                "Income remaining after taxes AND essential expenses (housing, food, healthcare, transport). Reclaim vs Status Quo. This is money households can actually spend or save.",
            },
            {
              l: `${hLong} Effective Tax Rate`,
              tooltip:
                "Total federal tax burden as a percentage of gross income — Reclaim vs Status Quo. Negative rates mean net credits exceed taxes paid.",
            },
            {
              l: `${hLong} Retirement Account Balance`,
              tooltip:
                "Sovereign Retirement Account balance at this horizon — Ch 32's individually owned investment account, replacing Social Security's 1–2% return with 7%+ market growth.",
            },
          ].map((h, i) => (
            <div
              key={i}
              title={h.tooltip}
              style={{
                padding: "16px 18px",
                fontFamily: T.fontSans,
                fontSize: 13,
                fontWeight: 700,
                color: T.muted,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                lineHeight: 1.4,
              }}
            >
              {h.l}
            </div>
          ))}
        </div>
        {HOUSEHOLD_TRAJECTORY.map((row, i) => {
          const view = row.byHorizon[horizon];
          const sqIsNeg = view.sqDisc.trim().startsWith("-");
          const advIsNeg = view.adv.trim().startsWith("-");
          const effRclNeg = view.effRateRcl && view.effRateRcl.trim().startsWith("-");
          return (
            <div
              key={i}
              className="hh-table"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1.5fr 1.5fr 1fr 1.25fr 1.25fr 1fr 1fr 1.25fr",
                borderBottom:
                  i < HOUSEHOLD_TRAJECTORY.length - 1
                    ? `1px solid ${T.border}`
                    : "none",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = T.surface2;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <div style={hhCell}>
                <div style={{ fontWeight: 800, color: T.text }}>
                  {row.bracket}
                </div>
                <div
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 13,
                    color: advIsNeg ? T.crimsonHi : T.gold,
                    marginTop: 4,
                    fontWeight: 700,
                  }}
                >
                  {view.adv}
                </div>
              </div>
              <div style={{ ...hhCell, color: T.muted, fontSize: 13 }}>
                {row.desc}
              </div>
              <div style={{ ...hhCell, fontFamily: T.fontMono, color: T.text }}>
                {view.earn}
              </div>
              <div
                style={{
                  ...hhCell,
                  fontFamily: T.fontMono,
                  color: sqIsNeg ? T.crimsonHi : T.muted,
                  fontWeight: 700,
                }}
              >
                {view.sqDisc}
              </div>
              <div
                style={{
                  ...hhCell,
                  fontFamily: T.fontMono,
                  color: T.gold,
                  fontWeight: 800,
                }}
              >
                {view.rclDisc}
              </div>
              <div style={{ ...hhCell, fontFamily: T.fontMono, fontSize: 13 }}>
                <div>
                  <div style={{ color: T.gold, fontWeight: 800 }}>{view.discRcl}</div>
                  <div style={{ color: T.muted, fontSize: 13, marginTop: 2 }}>SQ {view.discSq}</div>
                </div>
              </div>
              <div style={{ ...hhCell, fontFamily: T.fontMono, fontSize: 13 }}>
                <div>
                  <div style={{ color: effRclNeg ? T.green : T.gold, fontWeight: 800 }}>{view.effRateRcl}</div>
                  <div style={{ color: T.muted, fontSize: 13, marginTop: 2 }}>SQ {view.effRateSq}</div>
                </div>
              </div>
              <div
                style={{
                  ...hhCell,
                  color: T.textDim,
                  fontSize: 13,
                  fontFamily: T.fontMono,
                }}
              >
                {view.sra}
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 14,
          fontSize: 13,
          color: T.muted,
          fontStyle: "italic",
          lineHeight: 1.6,
        }}
      >
        <strong style={{ color: T.textDim, fontStyle: "normal" }}>
          Column key:
        </strong>{" "}
        <strong style={{ color: T.textDim, fontStyle: "normal" }}>
          Status Quo
        </strong>{" "}
        = the CBO baseline projection if nothing changes (today's policy,
        forward 20 years).{" "}
        <strong style={{ color: T.textDim, fontStyle: "normal" }}>
          Reclaim
        </strong>{" "}
        = the same household, same horizon, under the Reclaim platform.{" "}
        <strong style={{ color: T.textDim, fontStyle: "normal" }}>
          Disposable income
        </strong>{" "}
        = what's left after taxes and cost of living are paid.{" "}
        <strong style={{ color: T.textDim, fontStyle: "normal" }}>
          Discretionary income
        </strong>{" "}
        = what's left after taxes AND essential expenses (housing, food,
        healthcare, transport) — money households can actually spend or save.{" "}
        <strong style={{ color: T.textDim, fontStyle: "normal" }}>
          Effective tax rate
        </strong>{" "}
        = total federal tax burden as % of gross income (negative means net
        credits exceed taxes paid).{" "}
        <strong style={{ color: T.textDim, fontStyle: "normal" }}>
          Retirement Account Balance
        </strong>{" "}
        = the individually owned Sovereign Retirement Account from Chapter 32,
        replacing Social Security's 1–2% return with 7%+ market growth.
        <br />
        <br />
        Total Annual Advantage (the gold/red figure under each bracket) folds
        in disposable-income gains plus retirement contributions, accumulated
        savings, home equity, and reduced debt service. All numbers anchor to
        BLS Consumer Expenditure Survey data; Status Quo uses CBO baseline
        projections (1.0–1.5% real wage growth, 2.5–3.0% inflation).
      </div>
      <style>{`
        @media (max-width: 900px) {
          .hh-table {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}

const hhCell = {
  padding: "16px 18px",
  fontSize: 14,
  display: "flex",
  alignItems: "center",
};

function Ticker() {
  const items = [...TICKER_FACTS, ...TICKER_FACTS];
  return (
    <div
      style={{
        marginTop: 80,
        overflow: "hidden",
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
        padding: "20px 0",
        background: T.bg,
        position: "relative",
        maskImage:
          "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 64,
          whiteSpace: "nowrap",
          animation: "ticker 80s linear infinite",
          width: "max-content",
        }}
      >
        {items.map((f, i) => (
          <span
            key={i}
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              color: T.muted,
              letterSpacing: "0.04em",
            }}
          >
            <span style={{ color: T.gold, marginRight: 12 }}>◆</span>
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}
