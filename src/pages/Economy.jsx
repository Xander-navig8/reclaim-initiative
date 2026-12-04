import React from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";
import { LineSeries, BarGroup, ChartFigure, ModelPending, seriesTable } from "../components/charts.jsx";
import { atlasLineSeries, PartyChips } from "../components/MetricChart.jsx";
import { SRA, TREND_ATLAS, TREND_HORIZONS } from "../data/analysis.js";
import {
  ECONOMY_CHAPTERS,
  POLICY_STACK,
  SECTION_COPY,
} from "../data/economy.js";
import { chapterPath } from "../data/chapter-slugs.js";
import MarkerText from "../ui/MarkerText.jsx";

// Trend Atlas metrics (Today, Yr 1, Yr 5, Yr 10, Yr 20) from the one
// scoreboard table: baseline solid, Reclaim dashed with its model band.
const atlasMetric = (key) => TREND_ATLAS.flatMap((g) => g.metrics).find((m) => m.key === key);

function Eyebrow({ children }) {
  return (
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
      — {children}
    </div>
  );
}

function SectionHeading({ children, maxWidth }) {
  return (
    <h2
      style={{
        margin: "0 0 12px 0",
        fontSize: "clamp(24px, 3vw, 36px)",
        fontWeight: 900,
        letterSpacing: "-0.01em",
        lineHeight: 1.1,
        color: T.text,
        maxWidth: maxWidth || 880,
      }}
    >
      {children}
    </h2>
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
        maxWidth: 720,
      }}
    >
      {children}
    </p>
  );
}

function StatCallout({ value, label, source }) {
  const estimate = /estimate/i.test(label) || /estimate/i.test(String(value));
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderLeft: `3px solid ${T.gold}`,
        borderRadius: 6,
        padding: "18px 22px",
        minWidth: 0,
        flex: "1 1 200px",
      }}
    >
      <div
        style={{
          fontFamily: T.fontMono,
          fontSize: 24,
          fontWeight: 900,
          color: T.gold,
          letterSpacing: "-0.02em",
          lineHeight: 1.15,
          overflowWrap: "anywhere",
        }}
      >
        {value}
        {estimate && <span style={{ fontSize: 13, fontWeight: 700, color: T.muted, marginLeft: 8, letterSpacing: "0.04em" }}>[estimate]</span>}
      </div>
      <div
        style={{
          fontSize: 13,
          color: T.textDim,
          marginTop: 4,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          lineHeight: 1.4,
        }}
      >
        {label}
      </div>
      {source && <div style={{ fontSize: 13, color: "var(--fg-muted)", marginTop: 6, lineHeight: 1.4 }}>Source: {source}</div>}
    </div>
  );
}

export default function Economy() {
  const c = SECTION_COPY;
  const gdpMetric = atlasMetric("gdp");
  const gdpSeries = atlasLineSeries(gdpMetric);
  const smallbizMetric = atlasMetric("smallbiz");
  const fmtPct = (v) => `${v.toFixed(1)}%`;
  const gdpTakeaway = `GDP growth: CBO ${fmtPct(gdpMetric.byPlatform[0][4])} at Year 20 (2046); Reclaim integrated middle case ${fmtPct(gdpMetric.byPlatform[5][4])} (range 2.0–2.5%), ${fmtPct(gdpMetric.byPlatform[5][3])} at Year 10 (range 1.9–2.2%) [estimate]`;

  return (
    <main style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label="Economic Impact" />

      {/* ── 1. Hero ── */}
      <section style={{ padding: "48px 24px 24px", textAlign: "center" }}>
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
            {c.hero.eyebrow}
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
            <MarkerText text={c.hero.body} />
          </p>
        </div>
      </section>

      {/* ── 2. Capital Injection ── */}
      <section style={{ padding: "64px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Eyebrow>{c.capitalInjection.eyebrow}</Eyebrow>
          <SectionHeading>{c.capitalInjection.headline}</SectionHeading>
          <SectionBody><MarkerText text={c.capitalInjection.body} /></SectionBody>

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
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  color: T.muted,
                  marginBottom: 16,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                Cumulative SRA Capital Entering U.S. Markets ($T) · 4% real planning return
              </div>
              <ChartFigure
                source={SRA.sourceLine.replace(/^Source:\s*/, "")}
                estimate
                legend={[{ label: "Cumulative SRA capital, 4% real ($T nominal)", color: T.gold, bar: true, estimate: true, highlight: true }]}
                table={{ columns: ["Horizon", "4% real ($T)", "10% nominal ($T)"], rows: SRA.cumulative.map((d) => [d.year, `$${d.low}T`, `$${d.high}T`]) }}
                tableCaption="Cumulative SRA capital in markets"
              >
                <BarGroup
                  series={SRA.cumulative.map((d) => ({
                    label: d.year,
                    value: d.value,
                    color: T.gold,
                    highlight: d.year === "Yr 20",
                    estimate: true,
                  }))}
                  height={220}
                  unit="$T"
                  formatValue={(v) => `$${v}T`}
                  ariaLabel={`Cumulative SRA capital in markets, 4% real planning return: $0 through Year 5, $${SRA.cumulative[2].value}T at Year 10, $${SRA.cumulative[3].value}T at Year 20 [estimate]`}
                />
              </ChartFigure>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <StatCallout
                value={SRA.annualInjection}
                label="Annual contributions redirected into owned accounts"
                source="Ch 32 timeline"
              />
              <StatCallout
                value={`$${SRA.cumulative[3].value}T`}
                label={`Cumulative market capital by Year 20 (4% real; up to $${SRA.cumulative[3].high}T at 10% nominal) [estimate]`}
                source="SRA study cohort model, Trustees 2026 payroll"
              />
              <StatCallout
                value="4% real"
                label="SRA planning return (2% stress, 6% optimistic) [estimate]"
                source="adopted planning bands (S61)"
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
          <SectionBody><MarkerText text={c.gdp.body} /></SectionBody>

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
                fontFamily: T.fontSans,
                fontSize: 13,
                color: T.muted,
                marginBottom: 16,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Real GDP Growth (%) · CBO Baseline vs Reclaim Lever Model
            </div>
            <ChartFigure
              source={gdpMetric.sourceLine.replace(/^Sources?:\s*/, "")}
              estimate
              legend={gdpSeries}
              table={seriesTable(TREND_HORIZONS, gdpSeries, fmtPct)}
              tableCaption="Real GDP growth by horizon (%)"
              footnote={<MarkerText text={gdpMetric.notes.join(" ")} />}
            >
              <LineSeries
                xLabels={TREND_HORIZONS}
                series={gdpSeries}
                height={240}
                yMin={0}
                yMax={3}
                formatY={fmtPct}
                ariaLabel={gdpTakeaway}
              />
              <PartyChips metricKey="gdp" />
            </ChartFigure>
          </div>

          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              marginTop: 20,
            }}
          >
            <StatCallout value="2.2% (2.0–2.5%)" label="Reclaim GDP growth · Yr 20 (estimate, integrated middle case)" source="Reclaim integrated audit (Dec 2026)" />
            <StatCallout value="1.6%" label="CBO baseline · 2046" source="CBO long-term economic projections (Feb 2026)" />
            <StatCallout
              value="$60–80B"
              label="Deficit cut per +1% GDP, mid-2030s (CBO rule of thumb)"
              source="CBO, How Changes in Economic Conditions Might Affect the Federal Budget"
            />
          </div>
        </div>
      </section>

      {/* ── 4. Small & Medium Business ── */}
      <section style={{ padding: "0 24px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Eyebrow>{c.smallBiz.eyebrow}</Eyebrow>
          <SectionHeading>{c.smallBiz.headline}</SectionHeading>
          <SectionBody><MarkerText text={c.smallBiz.body} /></SectionBody>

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
                fontFamily: T.fontSans,
                fontSize: 13,
                color: T.muted,
                marginBottom: 16,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Small Business Growth (%) · Model pending
            </div>
            <ChartFigure
              source={smallbizMetric.sourceLine.replace(/^Sources?:\s*/, "")}
              footnote={<MarkerText text={smallbizMetric.notes.join(" ")} />}
            >
              <ModelPending
                title="Model pending"
                reason="CBO does not project small-business growth, so there is no official baseline, and the size of Reclaim's effect is not yet modeled. The former six-platform lines had no model behind them."
                ariaLabel="Small business growth: model pending — no series is drawn"
              />
              <PartyChips metricKey="smallbiz" />
            </ChartFigure>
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
                        display: "inline-flex",
                        alignItems: "center",
                        minHeight: 44,
                        minWidth: 44,
                        marginLeft: 4,
                        padding: "0 8px",
                        fontFamily: T.fontSans,
                        fontSize: 13,
                        color: T.textDim,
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
          <SectionBody><MarkerText text={c.sp500.body} /></SectionBody>

          {/* The six-platform S&P 500 return chart was removed on 4 Dec 2026
              (household rollup §5): a return assumption is not an outcome and
              no platform can promise one. The historical average and the
              planning return stay as labelled tiles. */}
          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <StatCallout value="6.8%" label="S&P 500 real return · 1928–2025 average" source="Damodaran, NYU Stern, historical returns 1928–2025" />
            <StatCallout value="4%" label="SRA planning return (real) · estimate" source="adopted planning bands: 4% real, 2% stress, 6% optimistic" />
            <StatCallout value="184M" label="Covered workers who become owners (2026)" source="SSA, workers in covered employment, 2026" />
          </div>
        </div>
      </section>

      {/* ── 6. Market Stability ── */}
      <section style={{ padding: "0 24px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Eyebrow>{c.stability.eyebrow}</Eyebrow>
          <SectionHeading>{c.stability.headline}</SectionHeading>
          <SectionBody><MarkerText text={c.stability.body} /></SectionBody>

          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <StatCallout value="$1.42T/yr" label="Locked-in annual contributions · full transition (Yr 25+)" source="Ch 32 timeline" />
            <StatCallout value="59.5" label="Earliest tax-free withdrawal age" source="Ch 32" />
            <StatCallout value="$0.7T" label="SWF countercyclical buyer · Yr 20 (2026 $, estimate)" source="Ch 16 SWF seeding (royalties, spectrum, asset sales)" />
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
                      fontFamily: T.fontSans,
                      fontSize: 13,
                      color: T.muted,
                      letterSpacing: "0.08em",
                      fontWeight: 600,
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
