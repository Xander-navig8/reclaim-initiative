import React, { useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import { LineSeries } from "./charts.jsx";
import { DEBT_TRAJECTORY, SRA, NET_WORTH_FINAL_BY_HORIZON } from "../data/analysis.js";
import HorizonToggle, { DEFAULT_HORIZON, getHorizon } from "./HorizonToggle.jsx";

// Per-horizon canonical headline values for the teaser cards. All numbers
// verbatim from "How Reclaim Delivers" (February 2026):
//   • $85K family advantage: TOTAL ANNUAL ADVANTAGE row of $85K Household P&L
//   • Scoreboard wins: Year-N Score line of each Full Scoreboard table
//   • SRA balance ($85K family): SRA Balance (Ch 30) row of $85K Household P&L
const TEASER_BY_HORIZON = {
  yr1: {
    advantage: "+$22,310",
    advantageDetail:
      "$12,577 discretionary today (15% of earnings) jumps to $33,005 in Year 1. SRA balance: $12,018. Survival Deduction + CDCTC hit immediately.",
    score: "15/22",
    scoreLabel: "Scoreboard contests won at Yr 1 — Lib 6 · Soc 3 · GOP 2 · Dem 1 · CBO 0",
  },
  yr5: {
    advantage: "+$44,857",
    advantageDetail:
      "Reclaim discretionary $46,632 vs Status Quo $5,765. SRA balance: $77,159. FCT online; healthcare admin reforms compounding.",
    score: "18/22",
    scoreLabel: "Scoreboard contests won at Yr 5 — Lib 3 · Soc 2 · GOP 1 · Dem 0 · CBO 0",
  },
  yr10: {
    advantage: "+$74,471",
    advantageDetail:
      "Reclaim discretionary $62,049 vs Status Quo −$2,509 (status quo families going underwater). SRA: $212,848.",
    score: "20/22",
    scoreLabel: "Scoreboard contests won at Yr 10 — Lib 3 · Soc 2 · GOP 0 · Dem 0 · CBO 0",
  },
  yr20: {
    advantage: "+$148,877",
    advantageDetail:
      "$12,577 discretionary today (15% of earnings) becomes $94,287 (64% of earnings) by Year 20, with a $832,637 retirement account.",
    score: "72/88",
    scoreLabel: "Cumulative scoreboard contests won — 2.6× all other platforms combined (28)",
  },
};

export default function AnalysisTeaser() {
  const [horizon, setHorizon] = useState(DEFAULT_HORIZON);
  const horizonInfo = getHorizon(horizon);
  const view = TEASER_BY_HORIZON[horizon];
  const netWorth = NET_WORTH_FINAL_BY_HORIZON[horizon];
  return (
    <section
      id="analysis-teaser"
      style={{
        padding: "120px 24px",
        background: `linear-gradient(180deg, ${T.bg} 0%, ${T.bg2} 100%)`,
        borderTop: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 32,
            marginBottom: 48,
          }}
        >
          <div style={{ maxWidth: 920 }}>
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 12,
                color: T.gold,
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              — How Reclaim Delivers · The Visual Analysis
            </div>
            <h2
              style={{
                margin: "0 0 18px 0",
                fontSize: "clamp(32px, 4.5vw, 52px)",
                fontWeight: 900,
                letterSpacing: "-0.025em",
                lineHeight: 1.05,
                color: T.text,
              }}
            >
              How Reclaim Delivers.{" "}
              <span style={{ color: T.gold }}>
                A Policy-by-Policy Breakdown of Every Major Benefit.
              </span>
            </h2>
            <p
              style={{
                margin: 0,
                color: T.textDim,
                fontSize: 17,
                lineHeight: 1.6,
                maxWidth: 760,
              }}
            >
              6-Way Comparison · 22 Metrics · 4 Time Horizons. CBO Baseline vs
              Republican vs Democrat vs Libertarian vs Socialist/DSA vs
              Reclaim. With Full Economic Scoreboards, Household Savings
              Projections &amp; Chapter References Across the Full Platform.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 24,
            flexWrap: "wrap",
            marginBottom: 20,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 11,
                color: T.muted,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontWeight: 700,
                marginBottom: 6,
              }}
            >
              Time Horizon · {horizonInfo.long}
            </div>
            <div
              style={{
                fontSize: 13,
                color: T.muted,
                fontStyle: "italic",
                maxWidth: 520,
                lineHeight: 1.5,
              }}
            >
              {horizonInfo.desc}
            </div>
          </div>
          <HorizonToggle value={horizon} onChange={setHorizon} />
        </div>

        <div
          className="teaser-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: 20,
            alignItems: "stretch",
          }}
        >
          <TeaserCard
            eyebrow="National Debt — % of GDP"
            title="100%+ today → 55–78% (Reclaim) vs 155% (CBO) at Year 20"
            big={view.score}
            bigLabel={view.scoreLabel}
          >
            <LineSeries
              xLabels={DEBT_TRAJECTORY.map((d) => d.year)}
              series={[
                {
                  label: "CBO",
                  color: T.muted,
                  values: DEBT_TRAJECTORY.map((d) => d.cbo),
                  dashed: true,
                },
                {
                  label: "RECLAIM",
                  color: T.gold,
                  values: DEBT_TRAJECTORY.map((d) => d.rcl),
                  highlight: true,
                },
              ]}
              height={180}
              yMin={50}
              yMax={170}
              formatY={(v) => `${Math.round(v)}%`}
              ariaLabel="Debt-to-GDP trajectory"
            />
          </TeaserCard>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: 20,
            }}
          >
            <SmallStatCard
              eyebrow={`$85K Family of Four · ${horizonInfo.long}`}
              big={view.advantage}
              bigLabel="Total annual advantage vs Status Quo"
              detail={view.advantageDetail}
            />
            <SmallStatCard
              eyebrow="SRA Capital Injection"
              big={SRA.annualInjection}
              bigLabel="Per year, redirected from SS IOUs into your account"
              detail="Same 12.4% payroll deduction. $40T cumulative in markets by Year 20. SRA: 12.5% mandatory, 10% returns, portable, inheritable."
            />
          </div>
        </div>

        <div
          style={{
            marginTop: 28,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 1,
            background: T.border,
            overflow: "hidden",
          }}
          className="teaser-row"
        >
          {netWorth.map((r, i) => {
            const isNeg = r.multiple.trim().startsWith("-");
            return (
              <div
                key={i}
                style={{
                  background: T.surface,
                  padding: "20px 18px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 11,
                    color: T.muted,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 6,
                  }}
                >
                  {r.bracket}
                </div>
                <div
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 22,
                    fontWeight: 900,
                    color: isNeg ? T.crimsonHi : T.gold,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.05,
                  }}
                >
                  {r.multiple}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: T.textDim,
                    marginTop: 8,
                  }}
                >
                  {horizonInfo.long} Total Annual Advantage
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 40,
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <Link
            to="/analysis"
            style={{
              padding: "16px 28px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 14,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = T.goldHi;
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = T.gold;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Open How Reclaim Delivers →
          </Link>
          <a
            href="#platform"
            style={{
              padding: "16px 28px",
              background: "transparent",
              color: T.text,
              border: `1.5px solid ${T.borderStrong}`,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 14,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Read the 54-Chapter Platform
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .teaser-grid { grid-template-columns: 1fr !important; }
          .teaser-row { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}

function TeaserCard({ eyebrow, title, big, bigLabel, children }) {
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 8,
        padding: "28px 28px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "1 1 60%" }}>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 11,
              color: T.gold,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 800,
              color: T.text,
              lineHeight: 1.3,
            }}
          >
            {title}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 36,
              fontWeight: 900,
              color: T.gold,
              letterSpacing: "-0.03em",
              lineHeight: 1,
            }}
          >
            {big}
          </div>
          <div
            style={{
              fontSize: 11,
              color: T.muted,
              marginTop: 6,
              maxWidth: 200,
            }}
          >
            {bigLabel}
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}

function SmallStatCard({ eyebrow, big, bigLabel, detail }) {
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderLeft: `3px solid ${T.gold}`,
        borderRadius: 8,
        padding: "24px 26px",
      }}
    >
      <div
        style={{
          fontFamily: T.fontMono,
          fontSize: 11,
          color: T.gold,
          fontWeight: 700,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontFamily: T.fontMono,
          fontSize: 36,
          fontWeight: 900,
          color: T.gold,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          marginBottom: 8,
        }}
      >
        {big}
      </div>
      <div
        style={{
          fontSize: 13,
          fontWeight: 700,
          color: T.text,
          marginBottom: 10,
          lineHeight: 1.4,
        }}
      >
        {bigLabel}
      </div>
      <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.55 }}>
        {detail}
      </div>
    </div>
  );
}
