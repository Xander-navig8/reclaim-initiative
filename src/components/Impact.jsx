import React, { useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import {
  IMPACT_STATS,
  TICKER_FACTS,
  TOP_CHAPTERS,
  HOUSEHOLD_TRAJECTORY,
} from "../data/impact.js";
import { SectionHeader } from "./Pillars.jsx";
import HorizonToggle, { DEFAULT_HORIZON, getHorizon } from "./HorizonToggle.jsx";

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
          eyebrow="How Reclaim Delivers · The Bottom Line"
          title="An integrated economic operating system where every policy reinforces every other policy."
          intro="The Reclaim Party platform is not a collection of isolated policy ideas. The result is a compounding effect that no single-issue reform can achieve: lower taxes AND higher revenue; less government spending AND better services; more freedom AND stronger accountability."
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
                fontFamily: T.fontMono,
                fontSize: 11,
                color: T.muted,
                letterSpacing: "0.16em",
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
                fontSize: 12,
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

        <HouseholdTable horizon={horizon} horizonInfo={horizonInfo} />

        <div
          style={{
            marginTop: 64,
            padding: "40px 32px",
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            alignItems: "center",
          }}
          className="impact-call"
        >
          <div>
            <h3
              style={{
                margin: "0 0 12px 0",
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: "-0.02em",
                color: T.text,
                lineHeight: 1.15,
              }}
            >
              Government Efficiency Is an Obligation, Not Austerity.
            </h3>
            <p
              style={{
                margin: 0,
                color: T.textDim,
                fontSize: 16,
                lineHeight: 1.65,
              }}
            >
              The federal government currently consumes roughly 24% of GDP. The
              Reclaim Party holds that everything government needs to
              accomplish can be achieved through reallocation and waste
              elimination at a fraction of current consumption — targeting 15%
              of GDP long-term. An estimated $400–700 billion in annual federal
              spending is recoverable waste.
            </p>
          </div>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 13,
              lineHeight: 1.9,
              color: T.textDim,
              padding: 24,
              background: T.bg,
              border: `1px solid ${T.border}`,
              borderRadius: 6,
              borderLeft: `3px solid ${T.gold}`,
            }}
          >
            <span style={{ color: T.gold }}># Federal target — Year 20</span>
            <br />
            spending = 15–17% of GDP
            <br />
            deficit_to_gdp = -0.5% (surplus territory)
            <br />
            debt_to_gdp = 66% (vs CBO 155%)
            <br />
            interest_savings = $40–50B per $1T paid down
            <br />
            unfunded_liabilities = $0 (SRA transition complete)
            <br />
            <span style={{ color: T.gold }}># Result</span>
            <br />
            debt_trajectory.declining ={" "}
            <span style={{ color: T.sage }}>true</span>
          </div>
        </div>

        <Favorability />
      </div>

      <Ticker />

      <style>{`
        @media (max-width: 900px) {
          .impact-call {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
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
            fontFamily: T.fontMono,
            fontSize: 9,
            color: T.gold,
            letterSpacing: "0.14em",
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
          fontSize: 12,
          color: T.muted,
          lineHeight: 1.5,
        }}
      >
        {s}
      </div>
    </div>
  );
}

function HouseholdTable({ horizon, horizonInfo }) {
  const hLong = horizonInfo.long;
  return (
    <div style={{ marginTop: 64 }}>
      <div
        style={{
          fontFamily: T.fontMono,
          color: T.gold,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          marginBottom: 16,
        }}
      >
        — What Real Families Actually Save · {hLong} Household P&L
      </div>
      <h3
        style={{
          margin: "0 0 24px 0",
          fontSize: "clamp(24px, 3vw, 36px)",
          fontWeight: 900,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
          color: T.text,
        }}
      >
        Every household bracket sees massive improvement under Reclaim — from low-income single parents to high earners.
      </h3>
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
              "1.5fr 1.6fr 0.9fr 1fr 1fr 1fr",
            background: T.bg2,
            borderBottom: `1px solid ${T.border}`,
          }}
        >
          {[
            "Bracket / Profile",
            "Source Description",
            `${hLong} Income`,
            `${hLong} SQ Disc.`,
            `${hLong} RCL Disc.`,
            `${hLong} SRA`,
          ].map((h, i) => (
            <div
              key={i}
              style={{
                padding: "16px 18px",
                fontFamily: T.fontMono,
                fontSize: 11,
                fontWeight: 700,
                color: T.muted,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              {h}
            </div>
          ))}
        </div>
        {HOUSEHOLD_TRAJECTORY.map((row, i) => {
          const view = row.byHorizon[horizon];
          const sqIsNeg = view.sqDisc.trim().startsWith("-");
          const advIsNeg = view.adv.trim().startsWith("-");
          return (
            <div
              key={i}
              className="hh-table"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1.5fr 1.6fr 0.9fr 1fr 1fr 1fr",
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
                    fontSize: 11,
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
          fontSize: 12,
          color: T.muted,
          fontStyle: "italic",
        }}
      >
        Includes SRA balance, accumulated savings, home equity gains, and
        reduced debt. Status Quo includes normal career progression. SRA loan
        provision means wealth is accessible before retirement. All numbers
        anchor to BLS Consumer Expenditure Survey data; status quo uses CBO
        baseline projections (1.0–1.5% real wage growth, 2.5–3.0% inflation).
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

function Favorability() {
  return (
    <div style={{ marginTop: 80 }}>
      <div
        style={{
          fontFamily: T.fontMono,
          color: T.gold,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          marginBottom: 16,
        }}
      >
        — Favorability Assessment · Cross-Partisan Appeal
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
        Tier 1 chapters with cross-partisan support across Republicans, Democrats, and Independents.
      </h3>
      <p
        style={{
          margin: "0 0 32px 0",
          color: T.textDim,
          fontSize: 16,
          lineHeight: 1.6,
          maxWidth: 720,
        }}
      >
        Cross-partisan favorability score maintained above 65% overall. Estimates
        based on Gallup, Pew, Marist, KFF, BSG/FWD.us, Bisconti, and YouGov
        polling on comparable policies, 2023–2025. Novelty discount of 10–15%
        applied for unfamiliar proposals. All assume neutral framing.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 12,
        }}
      >
        {TOP_CHAPTERS.map((c, i) => {
          const chNum = parseInt(String(c.ch).replace(/[^\d]/g, ""), 10);
          return (
          <Link
            key={i}
            to={`/chapter/${chNum}`}
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderLeft: `3px solid ${T.gold}`,
              borderRadius: 6,
              padding: "18px 20px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              textDecoration: "none",
              color: "inherit",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = T.surface2;
              e.currentTarget.style.borderColor = T.borderStrong;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = T.surface;
              e.currentTarget.style.borderColor = T.border;
            }}
          >
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 18,
                fontWeight: 800,
                color: T.gold,
                minWidth: 36,
              }}
            >
              {c.rank}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 11,
                  fontFamily: T.fontMono,
                  color: T.muted,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                {c.ch}
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: T.text,
                  lineHeight: 1.3,
                }}
              >
                {c.title}
              </div>
            </div>
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 22,
                fontWeight: 900,
                color: T.sage,
                letterSpacing: "-0.02em",
              }}
            >
              {c.score}
            </div>
          </Link>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 28,
          display: "flex",
          gap: 14,
          flexWrap: "wrap",
        }}
      >
        <Link
          to="/favorability"
          style={{
            padding: "14px 24px",
            background: T.gold,
            color: T.bg,
            borderRadius: 4,
            fontSize: 13,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            textDecoration: "none",
          }}
        >
          See the full Favorability Analysis →
        </Link>
        <Link
          to="/favorability#full-matrix"
          style={{
            padding: "14px 24px",
            border: `1.5px solid ${T.borderStrong}`,
            color: T.text,
            borderRadius: 4,
            fontSize: 13,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            textDecoration: "none",
          }}
        >
          Open the 54-chapter matrix
        </Link>
      </div>
    </div>
  );
}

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
              fontFamily: T.fontMono,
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
