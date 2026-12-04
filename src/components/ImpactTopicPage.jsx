import React from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import PageBreadcrumb from "./PageBreadcrumb.jsx";
import { FISCAL_METRICS } from "../data/analysis.js";
import MetricChart from "./MetricChart.jsx";
import { ChartFigure, DivergingBars } from "./charts.jsx";
import LinkifyChapters from "./LinkifyChapters.jsx";
import MarkerText from "../ui/MarkerText.jsx";
import { chapterPath } from "../data/chapter-slugs.js";

// Stat tile: value, label, optional "[estimate]" and its own source line, so
// the figure never stands without its label (chart rules 1–2).
export function StatTile({ value, label, estimate = false, source, tone = "gold" }) {
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderLeft: `3px solid ${tone === "muted" ? T.borderStrong : T.gold}`,
        borderRadius: 6,
        padding: "16px 18px",
        minWidth: 0,
      }}
    >
      <div style={{ fontFamily: T.fontMono, fontSize: 22, fontWeight: 900, color: tone === "muted" ? T.text : T.gold, letterSpacing: "-0.02em", lineHeight: 1.15, overflowWrap: "anywhere" }}>
        {value}
        {estimate && <span style={{ fontSize: 13, fontWeight: 700, color: T.muted, marginLeft: 8, letterSpacing: "0.04em" }}>[estimate]</span>}
      </div>
      <div style={{ fontSize: 13, color: T.textDim, marginTop: 6, lineHeight: 1.45 }}>{label}</div>
      {source && <div style={{ fontSize: 13, color: "var(--fg-muted)", marginTop: 6, lineHeight: 1.45 }}>Source: {source}</div>}
    </div>
  );
}

export default function ImpactTopicPage({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  metricKey,
  chartTitle,
  stats,
  levers,
  chapters,
  chaptersEyebrow,
  chaptersHeadline,
}) {
  const metric = FISCAL_METRICS[metricKey];

  return (
    <main style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label={breadcrumb} />

      {/* ── Hero ── */}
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
            {eyebrow}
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
            {title}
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
            <MarkerText text={subtitle} />
          </p>
        </div>
      </section>

      {/* ── Chart section ── */}
      <section
        style={{
          padding: "64px 24px",
          background: T.bg2,
          borderTop: `1px solid ${T.border}`,
          borderBottom: `1px solid ${T.border}`,
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          {stats && stats.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 12,
                marginBottom: 20,
              }}
            >
              {stats.map((s, i) => (
                <StatTile key={i} {...s} />
              ))}
            </div>
          )}
          <div
            style={{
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
            <h2
              style={{
                margin: "0 0 12px 0",
                color: T.text,
                fontSize: 22,
                fontWeight: 800,
                lineHeight: 1.3,
              }}
            >
              {chartTitle || metric.headline}
            </h2>
            <p
              style={{
                margin: "0 0 22px 0",
                color: T.textDim,
                fontSize: 14,
                lineHeight: 1.6,
              }}
            >
              <LinkifyChapters text={metric.intro} accent={T.gold} />
            </p>
            <MetricChart metric={metric} height={300} />
          </div>
          {levers && (
            <div
              style={{
                marginTop: 20,
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 8,
                padding: "28px clamp(14px, 3vw, 28px) 32px",
              }}
            >
              <div style={{ fontFamily: T.fontSans, color: T.gold, fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>
                {levers.eyebrow}
              </div>
              <h2 style={{ margin: "0 0 12px 0", color: T.text, fontSize: 22, fontWeight: 800, lineHeight: 1.3 }}>{levers.title}</h2>
              {levers.intro && <p style={{ margin: "0 0 22px 0", color: T.textDim, fontSize: 14, lineHeight: 1.6 }}><MarkerText text={levers.intro} /></p>}
              <ChartFigure
                source={levers.source}
                estimate
                table={{ columns: ["Lever", levers.valueLabel, "Range"], rows: levers.rows.map((r) => [r.label, r.value == null ? r.sub : `${r.value}%`, r.range ? `${r.range[0]}–${r.range[1]}%` : null]) }}
                tableCaption={levers.title}
              >
                <DivergingBars
                  items={levers.rows}
                  format={(v) => `${v}%`}
                  positiveColor={T.gold}
                  positiveText={T.gold}
                  estimate
                  ariaLabel={levers.ariaLabel}
                  labelWidth="minmax(120px, 260px)"
                  valueWidth="minmax(80px, 120px)"
                />
              </ChartFigure>
            </div>
          )}
        </div>
      </section>

      {/* ── Driving chapters ── */}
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
            — {chaptersEyebrow}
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
            {chaptersHeadline}
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(360px, 100%), 1fr))",
              gap: 12,
            }}
          >
            {chapters.map((c) => (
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
                  style={{ fontSize: 13, color: T.textDim, lineHeight: 1.5 }}
                >
                  <MarkerText text={c.desc} />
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
              ← Visual Analysis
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
