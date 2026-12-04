import React from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import PageBreadcrumb from "./PageBreadcrumb.jsx";
import { PLATFORMS, FISCAL_METRICS, FISCAL_PLATFORMS } from "../data/analysis.js";
import { LineSeries, ChartLegend } from "./charts.jsx";
import LinkifyChapters from "./LinkifyChapters.jsx";
import MarkerText from "../ui/MarkerText.jsx";
import { chapterPath } from "../data/chapter-slugs.js";

export default function ImpactTopicPage({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  metricKey,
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
              fontFamily: T.fontMono,
              color: T.gold,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.18em",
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
              letterSpacing: "-0.025em",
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
            {subtitle}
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
          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              padding: "28px 28px 36px",
            }}
          >
            <div
              style={{
                fontFamily: T.fontMono,
                color: T.gold,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              {metric.eyebrow}
            </div>
            <h4
              style={{
                margin: "0 0 12px 0",
                color: T.text,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {metric.headline}
            </h4>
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
            <LineSeries
              key={metric.key}
              xLabels={metric.series.map((d) => d.year)}
              series={FISCAL_PLATFORMS.map((pKey) => {
                const platform = PLATFORMS.find((p) => p.key === pKey);
                const isReclaim = pKey === "rcl";
                const isBaseline = pKey === "cbo";
                return {
                  label: isBaseline
                    ? metric.baselineLabel || platform.label
                    : platform.label,
                  color: platform.color,
                  values: metric.series.map((d) => d[pKey]),
                  dashed: isBaseline,
                  highlight: isReclaim,
                };
              })}
              height={300}
              yMin={metric.yMin}
              yMax={metric.yMax}
              formatY={metric.formatY}
              ariaLabel={`${metric.label} trajectory — all six platforms`}
            />
            <div style={{ marginTop: 20 }}>
              <ChartLegend
                series={Object.keys(metric.legend).map((pKey) => {
                  const platform = PLATFORMS.find((p) => p.key === pKey);
                  return {
                    label: metric.legend[pKey],
                    color: platform.color,
                    dashed: pKey === "cbo",
                    highlight: pKey === "rcl",
                  };
                })}
              />
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: 12,
                color: T.muted,
                lineHeight: 1.6,
                borderTop: `1px solid ${T.border}`,
                paddingTop: 14,
              }}
            >
              <LinkifyChapters text={metric.note} accent={T.gold} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Driving chapters ── */}
      <section style={{ padding: "64px 24px 80px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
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
              gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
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
                    fontFamily: T.fontMono,
                    fontSize: 12,
                    color: T.muted,
                    letterSpacing: "0.12em",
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
