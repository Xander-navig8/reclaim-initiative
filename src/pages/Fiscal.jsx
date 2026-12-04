import React from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";
import { FiscalSection } from "./Analysis.jsx";
import { chapterPath } from "../data/chapter-slugs.js";
import { FISCAL_TARGET_LINES, FISCAL_CH15_CARD, FY2026_DEFICIT_T } from "../data/analysis.js";

const FISCAL_CHAPTERS = [
  { ch: 15, title: "Path to Surplus — Fiscal Trajectory", desc: FISCAL_CH15_CARD },
  { ch: 18, title: "Inflation Suppression & Fiscal Discipline", desc: "Swiss-debt-brake spending cap with cyclical adjustment. Domestic-production support through a capped annual appropriation (Ch 21); tariff revenue goes to deficit reduction (Ch 15). [DRAFT] Sustained sub-2% inflation. Moving from 2% to 1% has a one-time output cost, so the path phases in." },
  { ch: 16, title: "The Sovereignty Revenue Model", desc: "Survival Deduction lets individuals write off the cost of staying alive — just like businesses write off operating costs. FCT, tariff revenue, IRS gap recovery, and a Sovereign Wealth Fund." },
  { ch: 11, title: "Government Efficiency — The Obligation Doctrine", desc: "Federal spending capped by law (at most 20% of GDP by Year 10, a ceiling of 20% and a target of 18% by Year 20, and 15% only once legacy Social Security outlays fall below 1% of GDP) through reallocation, not austerity. $65–160B/yr in waste and improper-payment savings as scored (0.2–0.5% of GDP) [estimate] (GAO: $186B improper payments, FY2025). Mandatory annual audits." },
  { ch: 19, title: "Currency Stability & Inflation Reversal", desc: "Five simultaneous channels — retirement ownership, productivity-tied wage growth, money-supply discipline, supply-chain resilience, and confidence restoration — with a published 1%-a-year price-level path." },
  { ch: 20, title: "Federal Reserve Reform & Monetary Accountability", desc: "Full GAO audit. Money creation constrained to market-priced collateral. Secret emergency lending (peak ~$1.2T; $16T cumulative) ended. Emergency lending disclosed within 12 months." },
  { ch: 40, title: "Energy Independence & Pro-Nuclear Infrastructure", desc: "Nuclear as primary baseload — 400 GW by 2050. Cheap, stable energy costs suppress the structural price floor that feeds CPI." },
  { ch: 24, title: "Housing, Credit & Loan Market Stabilization", desc: "Housing costs are the single largest CPI component. Lower mortgage rates and working assumptions cut payments; shelter inflation eases only as fast as new supply arrives." },
  { ch: 26, title: "Tax-Free Necessities & Federal Consumption Tax", desc: "Necessary expenses are write-offs — just like businesses. Constitutional 0% tax on survival necessities. Removes the bottom of the CPI basket from the tax base entirely." },
  { ch: 27, title: "Fiscal Accountability & Results-Based Budgeting", desc: "Single-subject bills, mandatory spending offsets, citizen-benefit statements, Independent Legislative Impact Office." },
  { ch: 28, title: "National Debt & Fiscal Honesty", desc: "Real-time public debt dashboard. Surplus dedicated to paydown. Debt-to-GDP target: below CBO every year — about 112% of GDP at Year 15 (92–129%) vs CBO 132%, final Dec 4 2026 run, middle case, with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design [estimate]." },
];

export default function Fiscal() {
  return (
    <main
      style={{
        background: T.bg,
        minHeight: "100vh",
        paddingTop: 96,
      }}
    >
      <PageBreadcrumb label="Gov Spending, Debt & Inflation" />

      <section
        style={{
          padding: "48px 24px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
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
            Gov Spending · Debt · Inflation · Path to Surplus
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(32px, 4vw, 52px)",
              fontWeight: 900,
              color: T.text,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
            }}
          >
            How Reclaim Eliminates the Deficit, Pays Down the Debt, and Kills Inflation
          </h1>
          <p
            style={{
              margin: "20px auto 0",
              maxWidth: 720,
              fontSize: 17,
              lineHeight: 1.6,
              color: T.textDim,
            }}
          >
            Eleven chapters build the fiscal architecture — from the {FY2026_DEFICIT_T}
            deficit [CBO] toward a smaller one (integrated fiscal model, final Dec 4 2026 run with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design: about 3.2% of GDP in Year 10 and 4.3% in Year 20, middle case [estimate]),
            from 23.4% of GDP in federal spending to a 20% ceiling with an 18%
            target by Year 20, from 100.6% debt-to-GDP toward a declining path
            that is lower than CBO's (about 109% of GDP in Year 10 and 117% in Year 20,
            vs CBO 120% and 145% [estimate]), and from 3.7% inflation (CPI-U,
            Sept 2026) to a 1%-a-year price path (PCE) phased in by about Year 4. National Debt and Inflation
            charted against the CBO baseline over twenty years, with each party's official-platform direction alongside. [DRAFT]
          </p>
        </div>
      </section>

      <FiscalSection />

      <section style={{ padding: "0 24px 0" }}>
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "40px 32px",
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            alignItems: "center",
          }}
          className="fiscal-efficiency"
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
              The federal government currently consumes 23.4% of GDP (FY2026,
              CBO). The Reclaim Initiative holds that everything government
              needs to accomplish can be achieved through reallocation and waste
              elimination inside a staged cap: at most 20% of GDP by Year 10, a
              20% ceiling with an 18% target by Year 20, and 15% only once
              legacy Social Security outlays fall below 1% of GDP. An estimated
              $400–700 billion in annual federal spending is recoverable waste.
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
            {FISCAL_TARGET_LINES.spending}
            <br />
            {FISCAL_TARGET_LINES.deficit}
            <br />
            {FISCAL_TARGET_LINES.debt}
            <br />
            {FISCAL_TARGET_LINES.inflation}
            <br />
            {FISCAL_TARGET_LINES.interest}
            <br />
            {FISCAL_TARGET_LINES.legacyBonds}
            <br />
            <span style={{ color: T.gold }}># Result</span>
            <br />
            {FISCAL_TARGET_LINES.result}
          </div>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .fiscal-efficiency {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>

      <section style={{ padding: "64px 24px 80px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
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
            — Driving Chapters · The Fiscal & Inflation Architecture
          </div>
          <h3
            style={{
              margin: "0 0 32px 0",
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: T.text,
              maxWidth: 880,
            }}
          >
            Eleven chapters that close the deficit, redesign revenue, compress inflation, and pay down the debt.
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
              gap: 12,
            }}
          >
            {FISCAL_CHAPTERS.map((c) => (
              <Link
                key={c.ch}
                to={chapterPath(c.ch)}
                style={{
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderLeft: `3px solid ${T.gold}`,
                  borderRadius: 6,
                  padding: "20px 22px",
                  textDecoration: "none",
                  color: "inherit",
                  transition: "all 0.2s",
                  display: "grid",
                  gridTemplateRows: "subgrid",
                  gridRow: "span 3",
                  gap: 0,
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
                    fontFamily: T.fontSans,
                    fontSize: 13,
                    color: T.muted,
                    letterSpacing: "0.08em",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    paddingBottom: 6,
                    alignSelf: "start",
                  }}
                >
                  Ch {c.ch}
                </div>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: T.text,
                    lineHeight: 1.3,
                    paddingBottom: 8,
                    alignSelf: "start",
                  }}
                >
                  {c.title}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: T.textDim,
                    lineHeight: 1.5,
                  }}
                >
                  {c.desc}
                </div>
              </Link>
            ))}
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
                display: "inline-block",
                padding: "14px 28px",
                border: `1.5px solid ${T.borderStrong}`,
                borderRadius: 4,
                color: T.text,
                fontWeight: 800,
                fontSize: 14,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = T.gold;
                e.currentTarget.style.color = T.gold;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = T.borderStrong;
                e.currentTarget.style.color = T.text;
              }}
            >
              ← Back to Visual Analysis
            </Link>
            <Link
              to="/platform"
              style={{
                display: "inline-block",
                padding: "14px 28px",
                background: T.gold,
                color: T.bg,
                borderRadius: 4,
                fontWeight: 800,
                fontSize: 14,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                textDecoration: "none",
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
              Read the Full Platform →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
