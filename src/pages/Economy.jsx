import React from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";
import { LineSeries, BarGroup, ChartLegend } from "../components/charts.jsx";
import { PLATFORMS, SHOWDOWN, SRA } from "../data/analysis.js";
import {
  ECONOMY_CHAPTERS,
  POLICY_STACK,
  SECTION_COPY,
} from "../data/economy.js";
import { chapterPath } from "../data/chapter-slugs.js";

const HORIZONS = ["yr1", "yr5", "yr10", "yr20"];
const X_LABELS = ["Yr 1", "Yr 5", "Yr 10", "Yr 20"];

function metricByPlatform(metricKey) {
  return PLATFORMS.map((p) => {
    const isReclaim = p.key === "rcl";
    const isBaseline = p.key === "cbo";
    return {
      label: p.label,
      color: p.color,
      highlight: isReclaim,
      dashed: isBaseline,
      values: HORIZONS.map((h) => {
        const row = SHOWDOWN[h].metrics.find((m) => m.key === metricKey);
        return row ? row.values[PLATFORMS.indexOf(p)] : 0;
      }),
    };
  });
}

function Eyebrow({ children }) {
  return (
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
      — {children}
    </div>
  );
}

function SectionHeading({ children, maxWidth }) {
  return (
    <h3
      style={{
        margin: "0 0 12px 0",
        fontSize: "clamp(24px, 3vw, 36px)",
        fontWeight: 900,
        letterSpacing: "-0.02em",
        lineHeight: 1.1,
        color: T.text,
        maxWidth: maxWidth || 880,
      }}
    >
      {children}
    </h3>
  );
}

function SectionBody({ children }) {
  return (
    <p
      style={{
        margin: "0 0 32px 0",
        fontSize: 16,
        lineHeight: 1.65,
        color: T.textDim,
        maxWidth: 800,
      }}
    >
      {children}
    </p>
  );
}

function StatCallout({ value, label }) {
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderLeft: `3px solid ${T.gold}`,
        borderRadius: 6,
        padding: "18px 22px",
        minWidth: 200,
      }}
    >
      <div
        style={{
          fontFamily: T.fontMono,
          fontSize: 26,
          fontWeight: 900,
          color: T.gold,
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 12,
          color: T.muted,
          marginTop: 4,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function Economy() {
  const c = SECTION_COPY;
  const gdpSeries = metricByPlatform("gdp");
  const smallbizSeries = metricByPlatform("smallbiz");
  const sp500Series = metricByPlatform("sp500");

  return (
    <main style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label="Economic Impact" />

      {/* ── 1. Hero ── */}
      <section style={{ padding: "48px 24px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div
            style={{
              fontFamily: T.fontMono,
              color: T.gold,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            {c.hero.eyebrow}
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(32px, 4vw, 52px)",
              fontWeight: 900,
              color: T.text,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
            }}
          >
            {c.hero.headline}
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
            {c.hero.body}
          </p>
        </div>
      </section>

      {/* ── 2. Capital Injection ── */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Eyebrow>{c.capitalInjection.eyebrow}</Eyebrow>
          <SectionHeading>{c.capitalInjection.headline}</SectionHeading>
          <SectionBody>{c.capitalInjection.body}</SectionBody>

          <div
            className="econ-capital-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 24,
              alignItems: "start",
            }}
          >
            <div
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 8,
                padding: "24px 28px",
              }}
            >
              <div
                style={{
                  fontFamily: T.fontMono,
                  fontSize: 13,
                  color: T.muted,
                  marginBottom: 16,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Cumulative SRA Capital Entering U.S. Markets ($T)
              </div>
              <BarGroup
                series={SRA.cumulative.map((d) => ({
                  label: d.year,
                  value: d.value,
                  color: T.gold,
                  highlight: d.year === "Yr 20",
                }))}
                height={200}
                unit="$T"
                formatValue={(v) => `$${v}T`}
                ariaLabel="Cumulative SRA capital injection into U.S. equity markets"
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <StatCallout
                value={SRA.annualInjection}
                label="Annual structural equity demand"
              />
              <StatCallout
                value={`$${SRA.cumulative[3].value}T`}
                label="Cumulative market capital by Year 20"
              />
              <StatCallout
                value="4% real"
                label="SRA planning return (2% stress, 6% optimistic) [estimate]"
              />
              <div
                style={{
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderRadius: 6,
                  padding: "16px 20px",
                  fontSize: 13,
                  color: T.textDim,
                  lineHeight: 1.6,
                }}
              >
                <strong style={{ color: T.text }}>The wealth effect:</strong>{" "}
                Every covered worker becomes a direct owner of capital
                through the unified Sovereign Retirement Account — Tier 1
                mandatory contributions on top of voluntary Tier 2 and employer
                Tier 3 match. This creates broad-based demand that doesn't
                depend on corporate buybacks or Fed intervention. Because SRA
                withdrawals are age-gated, this capital is structurally locked
                in — contributions keep buying through downturns. The
                lasting gain is new national saving that builds the capital
                stock, not higher stock prices.
              </div>
            </div>
          </div>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .econ-capital-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── 3. GDP Growth ── */}
      <section style={{ padding: "0 24px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Eyebrow>{c.gdp.eyebrow}</Eyebrow>
          <SectionHeading>{c.gdp.headline}</SectionHeading>
          <SectionBody>{c.gdp.body}</SectionBody>

          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              padding: "24px 28px",
            }}
          >
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 13,
                color: T.muted,
                marginBottom: 16,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              GDP Growth (%) · Six-Platform Comparison
            </div>
            <LineSeries
              xLabels={X_LABELS}
              series={gdpSeries}
              height={220}
              yUnit="%"
              formatY={(v) => `${v}%`}
              ariaLabel="GDP growth trajectory across six platforms"
            />
            <ChartLegend series={gdpSeries} />
          </div>

          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              marginTop: 20,
            }}
          >
            <StatCallout value="1.6–1.8%" label="Reclaim GDP growth · Yr 20 (estimate)" />
            <StatCallout value="1.6%" label="CBO baseline · 2046" />
            <StatCallout
              value="$60–80B"
              label="Deficit cut per +1% GDP, mid-2030s (CBO rule of thumb)"
            />
          </div>
        </div>
      </section>

      {/* ── 4. Small & Medium Business ── */}
      <section style={{ padding: "0 24px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Eyebrow>{c.smallBiz.eyebrow}</Eyebrow>
          <SectionHeading>{c.smallBiz.headline}</SectionHeading>
          <SectionBody>{c.smallBiz.body}</SectionBody>

          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              padding: "24px 28px",
            }}
          >
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 13,
                color: T.muted,
                marginBottom: 16,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              Small Business Growth (%) · Six-Platform Comparison
            </div>
            <LineSeries
              xLabels={X_LABELS}
              series={smallbizSeries}
              height={220}
              yUnit="%"
              formatY={(v) => `${v}%`}
              ariaLabel="Small business growth trajectory across six platforms"
            />
            <ChartLegend series={smallbizSeries} />
          </div>

          <div
            className="econ-biz-drivers"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              marginTop: 24,
            }}
          >
            {[
              {
                title: "Tax Simplification",
                desc: "The Fair Consumption Tax and Survival Deduction simplify filing for small businesses. The size of the compliance saving is not yet estimated [model pending].",
                ch: 16,
              },
              {
                title: "Compliance Costs Cut 30–40%",
                desc: "Small firms pay about 29% more per employee in compliance costs than large firms, by a NAM-commissioned estimate. Ch 9 targets a 30–40% cut through sunsets, consolidation and outcome-based rules.",
                ch: 9,
              },
              {
                title: "Equal Emergency Credit",
                desc: "TARP was authorized at $700B and disbursed $443.5B, almost all of it to banks, AIG and automakers. Structured stabilization gives small businesses equal access to emergency credit.",
                ch: 22,
              },
              {
                title: "Wealthier Customer Base",
                desc: "When households keep more of what they earn, they spend more locally. Household gains are on the Household Impact page (recompute pending under v3).",
                ch: null,
              },
            ].map((d, i) => (
              <div
                key={i}
                style={{
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderLeft: `3px solid ${T.gold}`,
                  borderRadius: 6,
                  padding: "18px 22px",
                }}
              >
                <div
                  style={{ fontWeight: 700, color: T.text, marginBottom: 6 }}
                >
                  {d.title}
                  {d.ch && (
                    <Link
                      to={chapterPath(d.ch)}
                      style={{
                        marginLeft: 8,
                        fontFamily: T.fontMono,
                        fontSize: 12,
                        color: T.muted,
                        textDecoration: "none",
                      }}
                    >
                      Ch {d.ch} →
                    </Link>
                  )}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: T.textDim,
                    lineHeight: 1.55,
                  }}
                >
                  {d.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .econ-biz-drivers { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── 5. S&P 500 / Stock Market ── */}
      <section style={{ padding: "0 24px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Eyebrow>{c.sp500.eyebrow}</Eyebrow>
          <SectionHeading>{c.sp500.headline}</SectionHeading>
          <SectionBody>{c.sp500.body}</SectionBody>

          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              padding: "24px 28px",
            }}
          >
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 13,
                color: T.muted,
                marginBottom: 16,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              S&P 500 Annual Return (%) · Six-Platform Comparison
            </div>
            <LineSeries
              xLabels={X_LABELS}
              series={sp500Series}
              height={220}
              yUnit="%"
              formatY={(v) => `${v}%`}
              ariaLabel="S&P 500 return trajectory across six platforms"
            />
            <ChartLegend series={sp500Series} />
          </div>

          <div
            style={{
              marginTop: 20,
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <StatCallout value="6.8%" label="S&P 500 real return · 1928–2025 average" />
            <StatCallout value="4%" label="SRA planning return (real) · estimate" />
            <StatCallout value="184M" label="Covered workers who become owners (2026)" />
          </div>
        </div>
      </section>

      {/* ── 6. Market Stability ── */}
      <section style={{ padding: "0 24px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Eyebrow>{c.stability.eyebrow}</Eyebrow>
          <SectionHeading>{c.stability.headline}</SectionHeading>
          <SectionBody>{c.stability.body}</SectionBody>

          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <StatCallout value="$1.42T/yr" label="Locked-in annual contributions · full transition (Yr 25+)" />
            <StatCallout value="59.5" label="Earliest tax-free withdrawal age" />
            <StatCallout value="$0.7T" label="SWF countercyclical buyer · Yr 20 (2026 $, estimate)" />
          </div>
        </div>
      </section>

      {/* ── 7. Business-Friendly Policy Stack ── */}
      <section style={{ padding: "0 24px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Eyebrow>Business-Friendly Policy Stack</Eyebrow>
          <SectionHeading>
            Six structural reforms that make the U.S. the best place on Earth
            to start and grow a business.
          </SectionHeading>

          <div
            className="econ-policy-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
              gap: 12,
            }}
          >
            {POLICY_STACK.map((p, i) => (
              <div
                key={i}
                style={{
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderRadius: 8,
                  padding: "24px 24px 20px",
                  display: "grid",
                  gridTemplateRows: "subgrid",
                  gridRow: "span 3",
                  gap: 0,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    paddingBottom: 8,
                    alignSelf: "start",
                  }}
                >
                  <span style={{ fontSize: 22 }}>{p.icon}</span>
                  <span
                    style={{
                      fontFamily: T.fontMono,
                      fontSize: 12,
                      color: T.muted,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                    }}
                  >
                    {p.chapter}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: T.text,
                    lineHeight: 1.25,
                    paddingBottom: 8,
                    alignSelf: "start",
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: T.textDim,
                    lineHeight: 1.6,
                  }}
                >
                  {p.summary}
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .econ-policy-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── 7. Driving Chapters ── */}
      <section style={{ padding: "0 24px 80px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Eyebrow>Driving Chapters · The Economic Architecture</Eyebrow>
          <SectionHeading>
            Eight chapters that collectively build a structurally pro-growth
            economy.
          </SectionHeading>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
              gap: 12,
            }}
          >
            {ECONOMY_CHAPTERS.map((ch) => (
              <Link
                key={ch.ch}
                to={chapterPath(ch.ch)}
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
                    fontFamily: T.fontMono,
                    fontSize: 12,
                    color: T.muted,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    paddingBottom: 6,
                    alignSelf: "start",
                  }}
                >
                  Ch {ch.ch}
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
                  {ch.title}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: T.textDim,
                    lineHeight: 1.5,
                  }}
                >
                  {ch.desc}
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
