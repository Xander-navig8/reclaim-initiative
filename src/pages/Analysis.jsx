import React, { useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import {
  PLATFORMS,
  SHOWDOWN,
  SHOWDOWN_HEADLINES,
  SHOWDOWN_HEADLINES_INTRO,
  SHOWDOWN_HEADLINES_TITLE,
  SRA,
  HOUSEHOLDS,
  HORIZON_LABELS,
  ANALYSIS_HEADLINE_STATS,
  TREND_ATLAS,
  TREND_HORIZONS,
  FISCAL_METRICS,
  FISCAL_METRIC_ORDER,
  WIN_COUNTS,
  formatMetric,
  surplusBars,
  SURPLUS_CAPTION,
  FISCAL_ILLUSTRATION,
  FISCAL_TARGET_LINES,
  PATH_TO_SURPLUS_TITLE,
  PATH_TO_SURPLUS_INTRO,
  MARK,
  UNSCORED_SUBTITLE,
  ALL_SOURCES,
  TYPICAL_FAMILY_LINE,
  PARTY_NUMERIC_SHOWN,
  PARTY_SOURCE_LINE,
} from "../data/analysis.js";
import { SHOWDOWN_METRICS } from "../data/projections/scoreboard.js";
import { findWinners, cellOutcome, OUTCOME_LABEL, OPPONENT_LONG } from "../data/projections/winners.js";
import { gradeFor, GRADE_SOURCE } from "../data/projections/party-direction.js";
import {
  QUINTILE_TAX,
  QUINTILE_NET,
  QUINTILE_LABELS,
  QUINTILE_SHORT,
  NET_WORTH_FINAL,
  ROLLUP_SOURCE,
  ROLLUP_HONEST,
  quintileTaxDelta,
  fmtUsd,
} from "../data/household-rollup.js";
import {
  LineSeries,
  ChartFigure,
  ModelPending,
  DivergingBars,
  GroupedDivergingBars,
  SegmentBar,
  DirectionChip,
  seriesTable,
} from "../components/charts.jsx";
import MetricChart, { PartyChips, atlasLineSeries } from "../components/MetricChart.jsx";
import TypicalFamilyChart from "../components/TypicalFamilyChart.jsx";
import HorizonToggle, { DEFAULT_HORIZON, getHorizon } from "../components/HorizonToggle.jsx";
import LinkifyChapters from "../components/LinkifyChapters.jsx";
import MarkerText from "../ui/MarkerText.jsx";
import ShareBanner from "../components/ShareBanner.jsx";

const METRIC_COUNT = SHOWDOWN_METRICS.length;
const platformOf = (key) => PLATFORMS.find((p) => p.key === key);
// The party source line in numeric mode; the grading note if the switch is off.
const PARTY_NOTE = PARTY_NUMERIC_SHOWN ? PARTY_SOURCE_LINE : GRADE_SOURCE;
const PARTY_COPY = PARTY_NUMERIC_SHOWN
  ? "Republican, Democratic, Libertarian and Socialist/DSA as modeled trajectories (auditor party-platform model, middle case, with their cautious–as-designed range)"
  : "Republican, Democrat, Libertarian and Socialist/DSA as direction grades";

export default function Analysis() {
  return (
    <main
      style={{
        background: T.bg,
        minHeight: "100vh",
        paddingTop: 96,
      }}
    >
      <Hero />
      <HeadlineStats />
      <TrendAtlas />
      <PlatformShowdown />
      <ShowdownHeadlines />
      <FiscalTeaser />
      <SRASection />
      <HouseholdSection />
      <QuintileNetSection />
      <Methodology />
      <ShareBanner />
    </main>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section
      style={{
        padding: "80px 24px 60px",
        textAlign: "center",
        position: "relative",
        background: `radial-gradient(ellipse at 50% 0%, ${T.bg2} 0%, ${T.bg} 70%)`,
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 14px",
            border: `1px solid ${T.borderStrong}`,
            borderRadius: 999,
            fontSize: 13,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: T.gold,
            fontWeight: 700,
            background: "rgba(212,175,55,0.06)",
            marginBottom: 32,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: T.gold,
              boxShadow: `0 0 12px ${T.gold}`,
            }}
          />
          How Reclaim Delivers · The Visual Analysis
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: "clamp(40px, 6vw, 80px)",
            fontWeight: 900,
            letterSpacing: "-0.01em",
            lineHeight: 1.05,
            color: T.text,
          }}
        >
          How Reclaim Delivers.{" "}
          <span style={{ color: T.gold }}>
            A Policy-by-Policy Breakdown of Every Major Benefit.
          </span>
        </h1>
        <p
          style={{
            margin: "28px auto 0",
            maxWidth: 720,
            color: T.textDim,
            fontSize: 18,
            lineHeight: 1.55,
          }}
        >
          With Full Economic Scoreboards, Household Projections &amp; Chapter
          References Across the Full Platform. Six platforms on {METRIC_COUNT}{" "}
          Metrics · 4 Time Horizons: CBO Baseline, Reclaim (PAAT-42 final run), and{" "}
          {PARTY_COPY}. Where a model gives no number, the cell says so.
        </p>
        <p
          style={{
            margin: "20px auto 0",
            maxWidth: 720,
            color: T.gold,
            fontSize: 14,
            fontFamily: T.fontMono,
            letterSpacing: "0.06em",
            fontWeight: 700,
          }}
        >
          {WIN_COUNTS.hero}
        </p>
        <p
          style={{
            margin: "12px auto 0",
            maxWidth: 720,
            color: T.muted,
            fontSize: 13,
            fontFamily: T.fontSans,
          }}
        >
          Baselines: CBO Feb 2026, CMS, KFF, Census, Pew, JCHS, TPC (sources under each chart). {UNSCORED_SUBTITLE}
        </p>
        <div
          style={{
            marginTop: 28,
            display: "flex",
            gap: 12,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/impact"
            style={{
              padding: "12px 22px",
              border: `1.5px solid ${T.borderStrong}`,
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              color: T.text,
            }}
          >
            ← Back to Home
          </Link>
          <a
            href="#trend-atlas"
            style={{
              padding: "12px 22px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Skip to the Scoreboards ↓
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- HEADLINE STATS ---------- */
function HeadlineStats() {
  return (
    <section style={{ padding: "40px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 1,
            background: T.border,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {ANALYSIS_HEADLINE_STATS.map((s, i) => (
            <div
              key={i}
              style={{
                background: T.surface,
                padding: "32px 24px",
                display: "grid",
                gridTemplateRows: "subgrid",
                gridRow: "span 3",
                gap: 0,
              }}
            >
              <div
                style={{
                  fontSize: "clamp(28px, 3.4vw, 44px)",
                  fontWeight: 900,
                  color: T.gold,
                  letterSpacing: "-0.03em",
                  fontFamily: T.fontMono,
                  lineHeight: 1,
                  paddingBottom: 16,
                  alignSelf: "start",
                  overflowWrap: "anywhere",
                }}
              >
                {s.v}
              </div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: T.text,
                  paddingBottom: 8,
                  lineHeight: 1.4,
                  alignSelf: "start",
                }}
              >
                <MarkerText text={s.l} />
              </div>
              <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.5 }}>
                <MarkerText text={s.s} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TREND ATLAS (16 small-multiple line charts) ---------- */
// Horizon key (yr1/yr5/yr10/yr20) → index into TREND_HORIZONS (Today=0).
const HORIZON_TO_INDEX = { yr1: 1, yr5: 2, yr10: 3, yr20: 4 };

function TrendAtlas() {
  const [activeId, setActiveId] = useState(TREND_ATLAS[0].id);
  const [horizon, setHorizon] = useState(DEFAULT_HORIZON);
  const group = TREND_ATLAS.find((g) => g.id === activeId) || TREND_ATLAS[0];
  const horizonIdx = HORIZON_TO_INDEX[horizon] ?? 4;
  const horizonInfo = getHorizon(horizon);

  return (
    <section
      id="trend-atlas"
      style={{
        padding: "80px 24px 96px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="How Reclaim Delivers · Trend Atlas"
          title="Wages, Earnings & Spending Power. Savings, Poverty & Dependency. Housing, Small Business & Growth. Fiscal Health, Trust & Freedom."
          intro={`Every chart shows the same 20-year arc — Today, Year 1, Year 5, Year 10, Year 20 — for the named baseline (CBO Feb 2026; CMS, KFF, Census, Pew, JCHS and TPC where CBO has no series), for Reclaim, and for the four party platforms. Baseline series are solid; Reclaim estimates are thick dashed with a shaded range where a Dec 2026 model gives one; party lines are thin dashed in each party's colour with their own marker and range (${PARTY_NUMERIC_SHOWN ? "auditor party-platform model, middle case; Years 1 and 5 are not modeled for non-fiscal party metrics, so those lines join Today to Year 10 directly" : "direction grades from their official platforms"}); metrics with no model yet say "Model pending". Toggle the horizon to compare snapshots. ${UNSCORED_SUBTITLE}`}
        />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginTop: 32,
            marginBottom: 8,
          }}
        >
          {TREND_ATLAS.map((g) => (
            <button
              key={g.id}
              onClick={() => setActiveId(g.id)}
              aria-pressed={activeId === g.id}
              style={{
                padding: "12px 18px",
                minHeight: 44,
                background: activeId === g.id ? T.gold : "transparent",
                color: activeId === g.id ? T.bg : T.textDim,
                border: `1px solid ${
                  activeId === g.id ? T.gold : T.borderStrong
                }`,
                borderRadius: 4,
                fontFamily: T.fontSans,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 16,
            marginTop: 18,
            marginBottom: 4,
          }}
        >
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: T.muted,
              textTransform: "uppercase",
            }}
          >
            Horizon
          </div>
          <HorizonToggle
            value={horizon}
            onChange={setHorizon}
            ariaLabel="Trend Atlas time horizon"
            size="sm"
          />
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              color: T.muted,
              fontStyle: "italic",
            }}
          >
            Snapshot: {horizonInfo.long} · <MarkerText text={horizonInfo.desc} />
          </div>
        </div>

        <div
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "1.1fr 2fr",
            gap: 24,
            alignItems: "start",
          }}
          className="atlas-shell"
        >
          <aside
            style={{
              position: "sticky",
              top: 100,
              padding: "26px 28px",
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderLeft: `3px solid ${T.gold}`,
              borderRadius: 6,
            }}
          >
            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 13,
                fontWeight: 700,
                color: T.gold,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              {group.label}
            </div>
            <p
              style={{
                margin: "0 0 18px",
                color: T.textDim,
                fontSize: 14,
                lineHeight: 1.65,
              }}
            >
              {group.summary}
            </p>
            <div
              style={{
                display: "grid",
                gap: 8,
                paddingTop: 16,
                borderTop: `1px solid ${T.border}`,
              }}
            >
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  letterSpacing: "0.08em",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  color: T.muted,
                }}
              >
                {horizonInfo.long} Headlines
              </div>
              {(horizon === "yr20"
                ? group.yr20Headlines
                : autoHeadlines(group, horizonIdx)
              ).map((h, i) => (
                <div
                  key={i}
                  style={{
                    fontFamily: T.fontSans,
                    fontSize: 13,
                    color: T.text,
                    fontWeight: 700,
                    lineHeight: 1.45,
                    overflowWrap: "anywhere",
                  }}
                >
                  <span style={{ color: T.gold }}>›</span> <MarkerText text={h} />
                </div>
              ))}
            </div>
            <AtlasLegend />
          </aside>

          <div
            className="atlas-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
            }}
          >
            {group.metrics.map((m) => (
              <TrendCard
                key={m.key}
                metric={m}
                horizonIdx={horizonIdx}
                horizonShort={horizonInfo.short}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .atlas-shell { grid-template-columns: 1fr !important; }
          .atlas-shell > aside { position: static !important; }
          .atlas-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function TrendCard({ metric, horizonIdx = 4, horizonShort = "Yr 20" }) {
  const series = atlasLineSeries(metric);
  const reclaim = metric.byPlatform[5];
  const cbo = metric.byPlatform[0];
  const reclaimAt = reclaim[horizonIdx];
  const cboAt = cbo[horizonIdx];
  // Party values at the selected horizon ("—" where the party model gives none);
  // only for metrics the party model covers at all.
  const partyAt = PLATFORMS.map((p, i) => ({ p, i }))
    .filter(({ p, i }) => !["cbo", "rcl"].includes(p.key) && metric.byPlatform[i].slice(1).some((v) => v != null))
    .map(({ p, i }) => ({ p, v: metric.byPlatform[i][horizonIdx] }));
  const rclTag = metric.tag ? (metric.tag.startsWith("[") ? metric.tag : `[${metric.tag}]`) : MARK.unscored;
  const outcome = (() => {
    if (reclaimAt == null) return "untested";
    if (cboAt == null) return "no_baseline";
    if (reclaimAt === cboAt) return "tie";
    return (metric.invert ? reclaimAt < cboAt : reclaimAt > cboAt) ? "win" : "worse";
  })();
  const takeaway = `${metric.label}: ${metric.baselineLabel} ${metric.format(cboAt)} at ${horizonShort}; Reclaim ${metric.format(reclaimAt)}${metric.estimate ? " [estimate]" : ""} — ${OUTCOME_LABEL[outcome].toLowerCase()}`;

  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 8,
        padding: "20px clamp(12px, 2vw, 22px) 22px",
        minWidth: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: 12,
          marginBottom: 10,
          flexWrap: "wrap",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              fontWeight: 800,
              color: T.gold,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {metric.label}
            {metric.estimate && <span style={{ color: T.muted, fontWeight: 600, letterSpacing: "0.04em", textTransform: "none", marginLeft: 8 }}>[estimate]</span>}
          </div>
          <div
            style={{
              color: T.muted,
              fontFamily: T.fontMono,
              fontSize: 13,
              letterSpacing: "0.06em",
            }}
          >
            {metric.unit ? `(${metric.unit})` : "\u00A0"}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              color: T.muted,
              letterSpacing: "0.08em",
              fontWeight: 600,
              textTransform: "uppercase",
            }}
          >
            {horizonShort} · {outcome === "worse" ? "Reclaim worse" : outcome === "win" ? "Reclaim better" : outcome === "tie" ? "tie" : outcome === "untested" ? "untested" : "no baseline"}
          </div>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 14,
              color: reclaimAt == null ? T.muted : T.gold,
              fontWeight: 900,
            }}
          >
            {reclaimAt == null ? "Model pending" : metric.format(reclaimAt)}
          </div>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              color: T.muted,
            }}
          >
            {metric.baselineLabel} {cboAt == null ? "pending" : metric.format(cboAt)}
          </div>
          {PARTY_NUMERIC_SHOWN && partyAt.length > 0 && (
            <div style={{ fontFamily: T.fontMono, fontSize: 12, color: T.textDim, marginTop: 4, display: "flex", gap: 8, justifyContent: "flex-end", flexWrap: "wrap" }}>
              {partyAt.map(({ p, v }) => (
                <span key={p.key} title={`${p.label.replace(".", "")}: auditor party-platform model, middle case`}>
                  <span aria-hidden="true" style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: p.color, marginRight: 4, verticalAlign: "middle" }} />
                  {p.label.replace(".", "")} {v == null ? "—" : metric.format(v)}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <ChartFigure
        source={metric.sourceLine.replace(/^Sources?:\s*/, "")}
        estimate={metric.estimate}
        compact
        legend={series.length ? series : null}
        table={series.length ? seriesTable(TREND_HORIZONS, series, metric.format) : null}
        tableCaption={`${metric.label} — values by horizon`}
        footnote={<MetricFootnote metric={metric} rclTag={rclTag} />}
      >
        {metric.modelPending ? (
          <ModelPending
            title="Model pending"
            reason={(metric.pending[5].find(Boolean) || "no scored model yet")}
            height={220}
            ariaLabel={`${metric.label}: model pending — no Reclaim series is drawn`}
          />
        ) : (
          <LineSeries
            xLabels={TREND_HORIZONS}
            series={series}
            height={220}
            yMin={metric.yMin}
            yMax={metric.yMax}
            formatY={metric.format}
            highlightIdx={horizonIdx}
            ariaLabel={takeaway}
          />
        )}
        <PartyChips metricKey={metric.key} />
      </ChartFigure>
    </div>
  );
}

// Visible labels under every small-multiple: the Reclaim series tag (or the
// "unscored" label), any pending cells, and the metric's source notes.
function MetricFootnote({ metric, rclTag }) {
  // Platforms with the same pending horizons and reason share one entry
  // (the four parties, usually), so the note stays short.
  const groups = new Map();
  (metric.pending || []).forEach((row, pi) => {
    if (metric.withheld[pi].some(Boolean)) return;
    const hs = row.map((r, hi) => (r && hi > 0 ? TREND_HORIZONS[hi] : null)).filter(Boolean);
    if (!hs.length) return;
    const text = `${hs.join("/")}: ${MARK.toFill(row.find(Boolean))}`;
    if (!groups.has(text)) groups.set(text, []);
    groups.get(text).push(PLATFORMS[pi].label);
  });
  const pend = [...groups.entries()].map(([text, ps]) => `${ps.join("/")} ${text}`);
  const anyParty = metric.byPlatform.some((vals, pi) => !["cbo", "rcl"].includes(PLATFORMS[pi].key) && vals.slice(1).some((v) => v != null));
  return (
    <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.muted, lineHeight: 1.5 }}>
      Reclaim series: <MarkerText text={rclTag} />.
      {pend.length > 0 && <> Pending: <MarkerText text={pend.join("; ")} />.</>}
      {metric.notes.length > 0 && <> <MarkerText text={metric.notes.join(" ")} /></>}
      {(!PARTY_NUMERIC_SHOWN || anyParty) && <> {PARTY_NOTE}</>}
    </div>
  );
}

// Headlines are derived from the metric values at the selected horizon:
// "<Metric> <Reclaim val> vs <baseline> <val>" (the Yr 20 set is pre-generated
// in analysis.js from the same table).
function autoHeadlines(group, horizonIdx) {
  return group.metrics.map((m) => {
    const r = m.byPlatform[5][horizonIdx];
    const c = m.byPlatform[0][horizonIdx];
    const rt = r == null ? "Model pending" : `${m.format(r)}${m.estimate ? " [estimate]" : ""}`;
    return `${m.label} ${rt} vs ${m.baselineLabel} ${c == null ? "pending" : m.format(c)}`;
  });
}

function AtlasLegend() {
  const cbo = platformOf("cbo");
  const rcl = platformOf("rcl");
  return (
    <div
      style={{
        marginTop: 18,
        paddingTop: 16,
        borderTop: `1px solid ${T.border}`,
      }}
    >
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 13,
          letterSpacing: "0.08em",
          fontWeight: 600,
          textTransform: "uppercase",
          color: T.muted,
          marginBottom: 10,
        }}
      >
        How to read the charts
      </div>
      <div style={{ display: "grid", gap: 8, fontFamily: T.fontSans, fontSize: 13, color: T.textDim }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg aria-hidden="true" width="28" height="12" viewBox="0 0 28 12"><line x1="0" y1="6" x2="28" y2="6" stroke={cbo.color} strokeWidth="2" /><circle cx="14" cy="6" r="3.5" fill={cbo.color} stroke={T.bg} /></svg>
          Baseline (CBO or named source) — solid, circle markers
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: T.gold, fontWeight: 800 }}>
          <svg aria-hidden="true" width="28" height="12" viewBox="0 0 28 12"><line x1="0" y1="6" x2="28" y2="6" stroke={rcl.color} strokeWidth="3" strokeDasharray="7 5" /><polygon points="14,1 19,6 14,11 9,6" fill={rcl.color} stroke={T.bg} /></svg>
          Reclaim estimate — thick dashed, diamond markers, shaded range
        </div>
        {PARTY_NUMERIC_SHOWN ? (
          <>
            {[
              ["gop", "Republican", "square"],
              ["dem", "Democratic", "triangle"],
              ["lib", "Libertarian", "cross"],
              ["soc", "Socialist/DSA", "ring (dotted line)"],
            ].map(([key, name, shape]) => {
              const pl = platformOf(key);
              return (
                <div key={key} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <svg aria-hidden="true" width="28" height="12" viewBox="0 0 28 12">
                    <line x1="0" y1="6" x2="28" y2="6" stroke={pl.color} strokeWidth="1.6" strokeDasharray={key === "soc" ? "2 3" : "5 4"} />
                    {key === "gop" && <rect x="10.5" y="2.5" width="7" height="7" fill={pl.color} stroke={T.bg} />}
                    {key === "dem" && <polygon points="14,2 18.5,10 9.5,10" fill={pl.color} stroke={T.bg} />}
                    {key === "lib" && <path d="M10 2 L18 10 M18 2 L10 10" stroke={pl.color} strokeWidth="2" />}
                    {key === "soc" && <circle cx="14" cy="6" r="3.5" fill="none" stroke={pl.color} strokeWidth="2" />}
                  </svg>
                  {name} — thin dashed, {shape} markers, lighter range
                </div>
              );
            })}
            <div style={{ color: T.muted }}>
              Party lines: auditor party-platform model, middle case, same chains and three cases as the Reclaim model [estimate]. Non-fiscal party metrics exist only at Year 10 and Year 20, so those lines join Today to Year 10 directly; Year 1 and Year 5 party cells are blank, never interpolated. Socialist/DSA debt, deficit and spending run off the top of their axes and are labelled off scale.
            </div>
          </>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <DirectionChip grade="better" party="GOP" partyColor={platformOf("gop").color} />
            <span style={{ color: T.muted }}>Parties: direction grades from their official platforms (better / same / worse than baseline / no position); "not graded" until the grading page is attached</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- PLATFORM SHOWDOWN (per-metric grid) ---------- */
function PlatformShowdown() {
  const [year, setYear] = useState("yr20");
  const block = SHOWDOWN[year];

  return (
    <section
      id="showdown"
      style={{
        padding: "80px 24px",
        borderTop: `1px solid ${T.border}`,
        background: T.bg2,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow={`Full Scoreboard · ${METRIC_COUNT} Metrics · 4 Time Horizons`}
          title="Baseline vs Reclaim, metric by metric. Year 1, Year 5, Year 10, Year 20."
          intro={`${WIN_COUNTS.showdownIntro} ${UNSCORED_SUBTITLE}`}
        />

        <div
          style={{
            marginTop: 40,
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 24,
          }}
        >
          <WinCountBar />
          <YearTabs active={year} onChange={setYear} />
          <ShowdownGrid block={block} />
        </div>
      </div>
    </section>
  );
}

// Win-count bars over all 84 cells: Reclaim vs the baseline, then Reclaim
// vs each party platform (wins / ties / worse / no opponent value /
// untested), with the counts as text. Computed from winners.js, never typed.
function WinCountBar() {
  const o = WIN_COUNTS.outcomes;
  const segsFor = (t, who) => [
    { key: "win", label: `Reclaim better than ${who}`, value: t.win, color: T.gold },
    { key: "tie", label: "ties (shared, credited to no one)", value: t.tie, color: T.textDim },
    { key: "worse", label: `Reclaim worse than ${who}`, value: t.worse, color: T.red },
    { key: "no_baseline", label: `no ${who} number`, value: t.no_baseline, color: T.muted, hatched: true },
    { key: "untested", label: "untested (Reclaim model pending)", value: t.untested, color: T.textDim, hatched: true },
  ];
  const segs = segsFor(o.total, "baseline");
  const partyRows = PARTY_NUMERIC_SHOWN ? ["gop", "dem", "lib", "soc"].map((p) => ({ p, t: WIN_COUNTS.opponents[p] })) : [];
  return (
    <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "20px clamp(14px, 3vw, 28px)", display: "grid", gap: 22 }}>
      <ChartFigure
        title={`Win count vs the CBO baseline · ${o.cells} cells (${o.metrics} metrics × ${o.horizons} horizons)`}
        subtitle={WIN_COUNTS.outcomeSentence}
        source={`computed from src/data/projections/scoreboard.js by winners.js (tie-aware); ${PARTY_NUMERIC_SHOWN ? "the party bars below score the same cells against each party's modeled value" : "party columns are direction grades and do not score"}`}
        compact
        table={{ columns: ["Outcome", "Cells"], rows: segs.map((s) => [s.label, String(s.value)]) }}
        tableCaption="Win count by outcome, Reclaim vs the baseline"
      >
        <SegmentBar segments={segs} total={o.cells} ariaLabel={WIN_COUNTS.outcomeSentence} />
      </ChartFigure>
      {partyRows.length > 0 && (
        <ChartFigure
          title="Win count vs each party platform · same 84 cells"
          subtitle={WIN_COUNTS.partySentence}
          source={PARTY_SOURCE_LINE}
          compact
          table={{
            columns: ["Opponent", "Reclaim better", "Tie", "Reclaim worse", "No party number", "Untested"],
            rows: partyRows.map(({ p, t }) => [OPPONENT_LONG[p], String(t.total.win), String(t.total.tie), String(t.total.worse), String(t.total.no_baseline), String(t.total.untested)]),
          }}
          tableCaption="Win count by outcome, Reclaim vs each party"
        >
          <div style={{ display: "grid", gap: 14 }}>
            {partyRows.map(({ p, t }) => {
              const pl = platformOf(p);
              const s = segsFor(t.total, OPPONENT_LONG[p]);
              const label = `Reclaim vs ${OPPONENT_LONG[p]}: better in ${t.total.win}, tied in ${t.total.tie}, worse in ${t.total.worse}; ${t.total.no_baseline} cells have no party number and ${t.total.untested} are untested`;
              return (
                <div key={p}>
                  <div style={{ fontFamily: T.fontSans, fontSize: 13, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: T.textDim, marginBottom: 6, display: "flex", alignItems: "center", gap: 8 }}>
                    <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 2, background: pl.color, display: "inline-block" }} />
                    vs {OPPONENT_LONG[p]}
                  </div>
                  <SegmentBar segments={s} total={t.cells} ariaLabel={label} />
                </div>
              );
            })}
          </div>
        </ChartFigure>
      )}
    </div>
  );
}

function YearTabs({ active, onChange }) {
  const years = ["yr1", "yr5", "yr10", "yr20"];
  return (
    <div role="tablist" aria-label="Scoreboard horizon" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {years.map((y) => (
        <button
          key={y}
          role="tab"
          aria-selected={active === y}
          onClick={() => onChange(y)}
          style={{
            padding: "10px 18px",
            minHeight: 44,
            background: active === y ? T.gold : "transparent",
            color: active === y ? T.bg : T.textDim,
            border: `1px solid ${active === y ? T.gold : T.borderStrong}`,
            borderRadius: 4,
            fontFamily: T.fontSans,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          {SHOWDOWN[y].label}
        </button>
      ))}
    </div>
  );
}

// One row per metric, columns Baseline / Reclaim / GOP / DEM / Lib / Soc.
// Cells show a sourced value (party cells: the party-platform model's middle
// case, with the cautious–as-designed range on hover) or say "not modeled";
// the best value across all six columns is marked with a check and the word
// "best", never colour alone (the existing tie rule: a shared best counts for
// no one). Sticky first column on mobile; the scroll region stays focusable.
function ShowdownGrid({ block }) {
  const WIN = T.tierGreen;
  const columns = ["Metric", "Baseline", "Reclaim", ...PLATFORMS.filter((p) => !["cbo", "rcl"].includes(p.key)).map((p) => p.label)];
  const order = ["cbo", "rcl", "gop", "dem", "lib", "soc"];
  const idxOf = Object.fromEntries(PLATFORMS.map((p, i) => [p.key, i]));
  const rangeText = (key, b) => (b ? `range ${formatMetric(key, b.low)}–${formatMetric(key, b.high)}` : "");
  return (
    <div className="showdown">
      <div className="showdown-scroll" tabIndex={0} role="region" aria-label={`Scoreboard grid, ${block.label}: baseline, Reclaim and the four party platforms by metric`}>
        <div className="showdown-table showdown-grid" role="table" aria-label={`${block.label} scoreboard grid`}>
          <div className="showdown-row showdown-head" role="row">
            {columns.map((h, i) => (
              <div
                key={i}
                role="columnheader"
                className={`showdown-cell${i === 0 ? " is-metric" : ""}${i === 2 ? " is-reclaim" : ""}`}
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  fontWeight: 800,
                  color: i === 2 ? T.gold : T.muted,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  textAlign: i === 0 ? "left" : "right",
                }}
              >
                {h}
              </div>
            ))}
          </div>
          {block.metrics.map((m, ri) => {
            const { winners } = findWinners(m.values, m.invert);
            const shared = winners.length > 1;
            const metric = SHOWDOWN_METRICS.find((x) => x.key === m.key);
            const outcome = cellOutcome(metric, Object.keys(SHOWDOWN).find((k) => SHOWDOWN[k] === block));
            return (
              <div key={ri} className="showdown-row" role="row">
                <div
                  role="rowheader"
                  className="showdown-cell is-metric"
                  style={{ fontSize: 13, color: T.text, fontWeight: 700, lineHeight: 1.3 }}
                >
                  {m.label}
                  {m.unit && (
                    <span style={{ marginLeft: 6, color: T.muted, fontFamily: T.fontMono, fontSize: 13, fontWeight: 600 }}>({m.unit})</span>
                  )}
                  <div style={{ marginTop: 3, fontFamily: T.fontSans, fontSize: 13, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: outcome === "worse" ? T.redText : outcome === "win" ? WIN : T.muted }}>
                    {outcome === "win" ? "Reclaim better" : outcome === "worse" ? "Reclaim worse" : outcome === "tie" ? "shared" : outcome === "untested" ? "untested" : "no baseline"}
                    {m.band && outcome !== "untested" ? ` · range ${formatMetric(m.key, m.band.low)}–${formatMetric(m.key, m.band.high)}` : ""}
                  </div>
                </div>
                {order.map((pKey) => {
                  const ci = idxOf[pKey];
                  const v = m.values[ci];
                  const isWinner = winners.includes(ci);
                  const isReclaim = pKey === "rcl";
                  const isPartyCol = !["cbo", "rcl"].includes(pKey);
                  const withheld = m.withheld[ci];
                  const pending = v == null;
                  if (withheld) {
                    const pl = platformOf(pKey);
                    return (
                      <div key={pKey} role="cell" className="showdown-cell data" style={{ textAlign: "right" }}>
                        <DirectionChip grade={gradeFor(m.key, pKey)} partyColor={pl.color} />
                      </div>
                    );
                  }
                  const partyTitle = isPartyCol && !pending ? ["auditor party-platform model, middle case [estimate]", rangeText(m.key, m.bands[ci])].filter(Boolean).join("; ") : null;
                  return (
                    <div
                      key={pKey}
                      role="cell"
                      title={pending ? m.pending[ci] : partyTitle || m.tags[ci] || undefined}
                      className={`showdown-cell data${isReclaim ? " is-reclaim" : ""}${isWinner ? " is-winner" : ""}${shared && isWinner ? " is-shared" : ""}`}
                      style={{
                        fontSize: 13,
                        fontWeight: isReclaim || isWinner ? 900 : 600,
                        color: pending ? T.muted : isReclaim ? T.gold : isWinner ? WIN : T.textDim,
                        textAlign: "right",
                        lineHeight: 1.3,
                      }}
                    >
                      {pending ? (isReclaim ? "Model pending" : isPartyCol ? "not modeled" : "pending") : formatMetric(m.key, v)}
                      {!pending && isReclaim && m.tags[ci] && /estimate/i.test(m.tags[ci]) && <span style={{ color: T.textDim, fontWeight: 600 }}> est.</span>}
                      {!pending && isPartyCol && <span style={{ color: T.muted, fontWeight: 600 }}> est.</span>}
                      {!pending && isWinner && (
                        <div style={{ fontFamily: T.fontSans, fontSize: 13, fontWeight: 700, color: shared ? T.muted : WIN, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                          {shared ? "● shared best" : "✓ best"}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div
        style={{
          padding: "14px 16px",
          borderTop: `1px solid ${T.border}`,
          fontFamily: T.fontSans,
          fontSize: 13,
          color: T.muted,
          lineHeight: 1.6,
        }}
      >
        <div>
          "✓ best" marks the best value across all six columns; "shared best" marks a tie, credited to no one. "est." = a Dec 2026 model estimate (hover the cell for the label and, on party cells, the cautious–as-designed range); "Model pending" = no scored Reclaim value; {PARTY_NUMERIC_SHOWN ? '"not modeled" = the party model gives no number for that party at that horizon (Year 1 and Year 5 for every non-fiscal metric, and every horizon for the 8 metrics it does not cover)' : "party cells are direction grades"}. {UNSCORED_SUBTITLE} {PARTY_NOTE}
        </div>
        {block.metrics
          .filter((m) => m.notes.length || m.tags.some(Boolean))
          .map((m) => {
            const tagList = [];
            m.tags.forEach((txt, i) => {
              if (!txt || m.withheld[i]) return;
              tagList.push(`${PLATFORMS[i].label} [${txt.replace(/^\[|\]$/g, "")}]`);
            });
            return (
              <div key={m.key} style={{ marginTop: 4 }}>
                <span style={{ color: T.textDim }}>{m.label}:</span> {tagList.join("; ")}
                {m.notes.length ? ` ${m.notes.join(" ")}` : ""}
              </div>
            );
          })}
        <div style={{ marginTop: 6 }}>
          Sources: {ALL_SOURCES.cbo} {ALL_SOURCES.cms} {ALL_SOURCES.kff} {ALL_SOURCES.census} {ALL_SOURCES.pew} {ALL_SOURCES.bea} {ALL_SOURCES.tpc} {ALL_SOURCES.levers} {ALL_SOURCES.deck} {PARTY_NUMERIC_SHOWN ? ALL_SOURCES.parties : ""}
        </div>
      </div>
    </div>
  );
}

/* ---------- SHOWDOWN HEADLINES (4 themed groups) ---------- */
function ShowdownHeadlines() {
  return (
    <section style={{ padding: "80px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Year 20 — Full Platform Maturity · estimates labelled, the rest unscored"
          title={<MarkerText text={SHOWDOWN_HEADLINES_TITLE} />}
          intro={<MarkerText text={SHOWDOWN_HEADLINES_INTRO} />}
        />
        <div
          style={{
            marginTop: 40,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {SHOWDOWN_HEADLINES.map((g, gi) => (
            <div
              key={gi}
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 8,
                padding: "24px 22px",
              }}
            >
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: T.gold,
                  fontWeight: 700,
                  marginBottom: 16,
                }}
              >
                {g.group}
              </div>
              <div style={{ display: "grid", gap: 12 }}>
                {g.items.map((it, ii) => (
                  <div
                    key={ii}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto 1fr",
                      gap: 14,
                      alignItems: "baseline",
                      padding: "10px 0",
                      borderTop: ii > 0 ? `1px solid ${T.border}` : "none",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: T.fontMono,
                        fontWeight: 900,
                        color: /pending/i.test(it.stat) ? T.muted : T.gold,
                        fontSize: /pending/i.test(it.stat) ? 14 : 18,
                        letterSpacing: "-0.02em",
                        minWidth: 86,
                        maxWidth: 120,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {it.stat}
                    </div>
                    <div
                      style={{
                        color: T.textDim,
                        fontSize: 13,
                        lineHeight: 1.4,
                      }}
                    >
                      <MarkerText text={it.note} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FISCAL: TEASER CARD (links to /fiscal) ---------- */
function FiscalTeaser() {
  return (
    <section
      style={{
        padding: "60px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <Link
        to="/fiscal"
        style={{
          display: "block",
          maxWidth: 960,
          margin: "0 auto",
          padding: "36px 32px",
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 8,
          textDecoration: "none",
          transition: "border-color 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = T.gold;
          e.currentTarget.style.boxShadow = `0 0 24px rgba(212,175,55,0.12)`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = T.border;
          e.currentTarget.style.boxShadow = "none";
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
            marginBottom: 8,
          }}
        >
          Gov Spending · Debt · Path to Surplus
        </div>
        <h3
          style={{
            margin: 0,
            color: T.text,
            fontSize: 24,
            fontWeight: 800,
          }}
        >
          <MarkerText text={PATH_TO_SURPLUS_TITLE} />
        </h3>
        <p
          style={{
            margin: "12px 0 0",
            color: T.textDim,
            fontSize: 14,
            lineHeight: 1.6,
          }}
        >
          National Debt and Inflation toggles against the CBO Feb 2026 baseline{PARTY_NUMERIC_SHOWN ? ", with the four party platforms' modeled debt paths alongside" : ""}. Reclaim's debt and deficit lines are the integrated fiscal model's middle case (PAAT-42 final run), labelled [estimate] with their cautious–as-designed range.
        </p>
        <span
          style={{
            display: "inline-block",
            marginTop: 16,
            color: T.gold,
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          View Fiscal Analysis →
        </span>
      </Link>
    </section>
  );
}

/* ---------- FISCAL: DEBT TRAJECTORY + SURPLUS ---------- */
export function FiscalSection() {
  const [metricKey, setMetricKey] = useState("debt");
  const metric = FISCAL_METRICS[metricKey];

  return (
    <section
      style={{
        padding: "80px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Path to Surplus & National Debt Trajectory"
          title={<MarkerText text={PATH_TO_SURPLUS_TITLE} />}
          intro={
            <LinkifyChapters
              text={`${PATH_TO_SURPLUS_INTRO} Toggle the chart below to see inflation on the same baseline.`}
              accent={T.gold}
            />
          }
        />

        <FiscalMetricToggle
          active={metricKey}
          onChange={setMetricKey}
        />

        <div
          className="fiscal-grid"
          style={{
            marginTop: 24,
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr",
            gap: 20,
          }}
        >
          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              padding: "28px clamp(14px, 3vw, 28px) 32px",
              minWidth: 0,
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
            <h3
              style={{
                margin: "0 0 12px 0",
                color: T.text,
                fontSize: 22,
                fontWeight: 800,
                lineHeight: 1.3,
              }}
            >
              {metric.headline}
            </h3>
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

          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              padding: "28px clamp(14px, 3vw, 28px)",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              minWidth: 0,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: T.fontSans,
                  color: T.gold,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Path to Surplus
              </div>
              <h3
                style={{
                  margin: "6px 0 0 0",
                  color: T.text,
                  fontSize: 20,
                  fontWeight: 800,
                  lineHeight: 1.3,
                }}
              >
                <MarkerText text={SURPLUS_CAPTION} />
              </h3>
            </div>

            <SurplusBars />

            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 13,
                color: T.muted,
                lineHeight: 1.6,
              }}
            >
              Bars = Reclaim deficit % of GDP × CBO nominal GDP for that year (negative = deficit), cap-enforced path; hatched = estimate. {FISCAL_ILLUSTRATION.label}{" "}
              <LinkifyChapters text={FISCAL_ILLUSTRATION.text} accent={T.gold} />
            </div>

            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 13,
                color: T.muted,
                background: T.bg,
                border: `1px solid ${T.border}`,
                borderLeft: `3px solid ${T.gold}`,
                padding: "14px 16px",
                lineHeight: 1.65,
                overflowWrap: "anywhere",
              }}
            >
              <span style={{ color: T.gold }}># Year 20 fiscal target</span>
              <br />
              {FISCAL_TARGET_LINES.spending}
              <br />
              {FISCAL_TARGET_LINES.deficit}
              <br />
              {FISCAL_TARGET_LINES.debt}
              <br />
              {FISCAL_TARGET_LINES.interest}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .fiscal-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function FiscalMetricToggle({ active, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Fiscal metric selector"
      style={{
        marginTop: 32,
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        padding: 6,
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 8,
      }}
    >
      {FISCAL_METRIC_ORDER.map((key) => {
        const m = FISCAL_METRICS[key];
        const isActive = key === active;
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(key)}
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
            <span
              style={{
                fontWeight: 800,
                fontSize: 13,
                letterSpacing: "0.02em",
              }}
            >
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
  );
}

// Bars are deficit % of GDP × CBO nominal GDP from the scoreboard deficit
// series (projections/fiscal.js). No dollar value is typed here.
export function SurplusBars() {
  const data = surplusBars().map((d) => ({ ...d, neg: d.value != null && d.value < 0 }));
  const fmtB = (v) => `${v > 0 ? "+" : v < 0 ? "−" : ""}$${Math.abs(v).toLocaleString()}B`;
  const items = data.map((d) => ({
    label: d.label,
    value: d.value == null ? null : d.value,
    estimate: d.horizon !== "today",
    color: d.value == null ? undefined : d.value < 0 ? T.red : T.blue,
  }));
  const takeaway = `Reclaim deficit in dollars, cap-enforced path: ${data.map((d) => `${d.label} ${d.value == null ? "pending" : fmtB(d.value)}`).join(", ")} [estimate]`;
  return (
    <ChartFigure
      source="CBO Feb 2026 nominal GDP × the Reclaim deficit path (auditor lever model, cap enforced) [estimate]; FY2026 = CBO"
      estimate
      compact
      table={{ columns: ["Year", "Deficit (−) / surplus (+), $B", "% of GDP"], rows: data.map((d) => [d.label, d.value == null ? null : fmtB(d.value), d.pct == null ? null : `${d.pct}%`]) }}
      tableCaption="Reclaim deficit path in dollars"
    >
      <DivergingBars
        items={items}
        format={fmtB}
        positiveColor={T.blue}
        negativeColor={T.red}
        positiveText={T.blueText}
        negativeText={T.redText}
        ariaLabel={takeaway}
        labelWidth="minmax(60px, 72px)"
        valueWidth="minmax(80px, 96px)"
      />
    </ChartFigure>
  );
}

/* ---------- SRA CAPITAL INJECTION ---------- */
function SRASection() {
  const xLabels = ["Today", ...SRA.cumulativeChart.map((d) => d.year)];
  const low = [0, ...SRA.cumulativeChart.map((d) => d.low)];
  const high = [0, ...SRA.cumulativeChart.map((d) => d.high)];
  const series = [
    {
      key: "sra",
      label: "4% real planning return ($T)",
      endLabel: "4% real",
      color: T.gold,
      values: low,
      dash: "dash",
      marker: "diamond",
      width: 3,
      highlight: true,
      estimate: true,
      band: { low, high },
    },
    {
      key: "sra_hi",
      label: "10% nominal (upper band, $T)",
      endLabel: "10% nominal",
      color: T.goldDim,
      values: high,
      dash: "dot",
      marker: "ring",
      width: 1.6,
      estimate: true,
    },
  ];
  const fmtT = (v) => `$${Math.round(v)}T`;
  const takeaway = `Cumulative SRA capital in markets: $0 through Year 5, about $${SRA.cumulativeChart[2].low}–${SRA.cumulativeChart[2].high}T at Year 10 and $${Math.round(SRA.cumulativeChart[4].low)}–${Math.round(SRA.cumulativeChart[4].high)}T at Year 20 (4% real to 10% nominal band) [estimate]`;
  return (
    <section style={{ padding: "80px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="S&amp;P 500 Market Impact & SRA Capital Injection"
          title="$1.42T/yr redirected at full transition (Year 25+); phased in by age cohort from Year 5."
          intro={<MarkerText text={`${SRA.payrollNote}. ${SRA.returnsNote} Timing follows Ch 32's own Timeline: Years 5–24 payroll redirection by age cohort; the $1.42T/yr flow applies at Year 25+.`} />}
        />

        <div
          className="sra-grid"
          style={{
            marginTop: 40,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
          }}
        >
          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              padding: "28px clamp(14px, 3vw, 28px) 32px",
              minWidth: 0,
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
              Cumulative SRA Capital In Markets
            </div>
            <h3
              style={{
                margin: "0 0 20px 0",
                color: T.text,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              <MarkerText text={SRA.cumulativeTitle} />
            </h3>
            <ChartFigure
              source={SRA.sourceLine.replace(/^Source:\s*/, "")}
              estimate
              legend={series}
              table={seriesTable(xLabels, series.map((s) => ({ ...s, band: null })), fmtT)}
              tableCaption="Cumulative SRA capital in markets ($T nominal)"
            >
              <LineSeries
                xLabels={xLabels}
                series={series}
                height={260}
                yMin={0}
                yMax={45}
                formatY={fmtT}
                ariaLabel={takeaway}
              />
            </ChartFigure>
            <div
              style={{
                marginTop: 20,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(96px, 1fr))",
                gap: 1,
                background: T.border,
                border: `1px solid ${T.border}`,
                borderRadius: 6,
                overflow: "hidden",
              }}
            >
              {SRA.cumulativeChart.map((d, i) => (
                <div
                  key={i}
                  style={{
                    background: T.bg,
                    padding: "14px 12px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: T.fontMono,
                      fontSize: 16,
                      fontWeight: 900,
                      color: T.gold,
                    }}
                  >
                    {d.low === d.high ? `$${d.low}T` : `$${d.low}–${d.high}T`}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSans,
                      fontSize: 13,
                      color: T.muted,
                      letterSpacing: "0.08em",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      marginTop: 4,
                    }}
                  >
                    {d.year}
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: T.fontSans,
                fontSize: 13,
                color: T.muted,
                lineHeight: 1.6,
              }}
            >
              <MarkerText text={`${SRA.cumulativeNote} Cohort flows: $0 through Year 5; the diverted payroll flow reaches about 1.8% of GDP at Year 10 and 4.1% at Year 20 [estimate].`} />
            </div>
          </div>

          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              padding: "28px clamp(14px, 3vw, 28px)",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              minWidth: 0,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: T.fontSans,
                  color: T.gold,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                S&P 500 Market Impact
              </div>
              <h3
                style={{
                  margin: "6px 0 0 0",
                  color: T.text,
                  fontSize: 22,
                  fontWeight: 800,
                  lineHeight: 1.3,
                }}
              >
                {SRA.spProjection.headline}
              </h3>
              <p
                style={{
                  marginTop: 12,
                  color: T.textDim,
                  fontSize: 14,
                  lineHeight: 1.6,
                }}
              >
                Driven by{" "}
                <LinkifyChapters
                  text="Ch 32 SRA"
                  accent={T.gold}
                />: payroll redirection phased in by age cohort from Year 5
                ($1.42T/yr only at full transition, Year 25+), about
                ${Math.round(SRA.cumulativeChart[4].low)}–{Math.round(SRA.cumulativeChart[4].high)}T cumulative
                in markets by Year 20 [estimate]. Corporate revenue from wage-driven
                consumption (
                <LinkifyChapters text="Ch 17" accent={T.gold} />,{" "}
                <LinkifyChapters text="Ch 31" accent={T.gold} />), energy
                investment (
                <LinkifyChapters text="Ch 40" accent={T.gold} />), and
                consumption growth (
                <LinkifyChapters text="Ch 26" accent={T.gold} />) reinforce
                the curve. Since 1928 the S&P 500 has returned about 10.0% a year before inflation and 6.8% after (NYU Stern, Damodaran data, 1928–2025); Reclaim assumes no uplift.
              </p>
            </div>

            <div
              style={{
                background: T.bg,
                border: `1px solid ${T.border}`,
                borderRadius: 6,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.2fr repeat(4, 1fr)",
                  background: T.bg2,
                  borderBottom: `1px solid ${T.border}`,
                  padding: "10px 12px",
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  fontWeight: 800,
                  color: T.muted,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                <div>SRA Balance ($K)</div>
                <div style={{ textAlign: "right" }}>Yr 1</div>
                <div style={{ textAlign: "right" }}>Yr 5</div>
                <div style={{ textAlign: "right" }}>Yr 10</div>
                <div style={{ textAlign: "right", color: T.gold }}>Yr 20</div>
              </div>
              {SRA.byHousehold.map((b, i) => (
                <div
                  key={i}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.2fr repeat(4, 1fr)",
                    padding: "12px 12px",
                    borderBottom:
                      i < SRA.byHousehold.length - 1
                        ? `1px solid ${T.border}`
                        : "none",
                    fontSize: 13,
                  }}
                >
                  <div style={{ color: T.text, fontWeight: 700 }}>
                    {b.bracket}
                  </div>
                  <div style={{ textAlign: "right", fontFamily: T.fontMono, color: T.textDim }}>${b.yr1}K</div>
                  <div style={{ textAlign: "right", fontFamily: T.fontMono, color: T.textDim }}>${b.yr5}K</div>
                  <div style={{ textAlign: "right", fontFamily: T.fontMono, color: T.textDim }}>${b.yr10}K</div>
                  <div style={{ textAlign: "right", fontFamily: T.fontMono, color: T.gold, fontWeight: 800 }}>${b.yr20}K</div>
                </div>
              ))}
            </div>

            <div
              style={{
                fontFamily: T.fontSans,
                fontSize: 13,
                color: T.muted,
                fontStyle: "italic",
                lineHeight: 1.6,
              }}
            >
              <MarkerText text={`${SRA.payrollNote}. ${SRA.byHouseholdCaption}`} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .sra-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ---------- HOUSEHOLD DEEP-DIVES ---------- */
function HouseholdSection() {
  const [activeId, setActiveId] = useState(HOUSEHOLDS[0].id);
  const h = HOUSEHOLDS.find((x) => x.id === activeId);

  return (
    <section
      style={{
        padding: "80px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="What Real Families Actually Save · Household P&amp;L Analysis"
          title="Every dollar traced to policy. Five income brackets. Twenty-year arc."
          intro={<MarkerText text="Pick a bracket. Every metric compared: Reclaim trajectory vs. normal career path under status quo. Earnings, essentials, discretionary, effective tax rate, and net worth. These tables are Reclaim projections from Feb 2026 [unscored]; the Dec 2026 integrated audit, which counts the FCT and the Legacy-and-Floor Charge, finds the typical family ahead by about $4,200 a year at Year 10 and $8,200 at Year 20 (final Dec 4 2026 run, middle case, with the Survival Deduction (design D: $60K per adult, $90K couple cap, +$12K per dependent), its offsets and the Ch 31 Raise Credit final design; cautious–as-designed +$1,800 to +$7,400 and +$6,100 to +$12,600); the middle and upper fifths pay more federal tax at Year 10 [estimate]. Essential costs and discretionary income show Model pending until a cost-of-living model exists; the tax-rate, bottom-line and SRA net-worth charts below use the rollup's income fifths, and the net-worth figure on each card is the modeled SRA balance net of Social Security given up (net_worth_final.json), not the deck's multiple." />}
        />

        <div
          style={{
            display: "flex",
            gap: 6,
            flexWrap: "wrap",
            marginTop: 32,
            marginBottom: 24,
          }}
        >
          {HOUSEHOLDS.map((hh) => (
            <button
              key={hh.id}
              onClick={() => setActiveId(hh.id)}
              aria-pressed={activeId === hh.id}
              style={{
                padding: "12px 18px",
                minHeight: 44,
                background: activeId === hh.id ? T.gold : "transparent",
                color: activeId === hh.id ? T.bg : T.textDim,
                border: `1px solid ${
                  activeId === hh.id ? T.gold : T.borderStrong
                }`,
                borderRadius: 4,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.04em",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {hh.bracket}
            </button>
          ))}
        </div>

        <HouseholdView h={h} />
      </div>
    </section>
  );
}

function HouseholdView({ h }) {
  const earnSeries = [
    { key: "sq", label: "Status Quo (deck, unscored)", endLabel: "Status quo", color: T.muted, values: h.earnings.sq, dash: "solid", marker: "circle", width: 2 },
    { key: "rcl", label: "RECLAIM (deck, unscored)", endLabel: "Reclaim", color: T.gold, values: h.earnings.rcl, dash: "dash", marker: "diamond", width: 3, highlight: true },
  ];
  const fmtK = (v) => `$${Math.round(v)}K`;
  return (
    <div
      style={{
        display: "grid",
        gap: 20,
      }}
    >
      <div
        style={{
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderLeft: `3px solid ${T.gold}`,
          borderRadius: 8,
          padding: "24px 28px",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 24,
          alignItems: "center",
        }}
        className="hh-summary"
      >
        <div>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              fontWeight: 700,
              color: T.gold,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 6,
            }}
          >
            {h.profile}
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 900,
              color: T.text,
              letterSpacing: "-0.02em",
              marginBottom: 6,
            }}
          >
            {h.bracket}
          </div>
          <div style={{ color: T.textDim, fontSize: 14, lineHeight: 1.55 }}>
            Feb 2026 deck (unscored): {h.summary}
            {!h.multiplePending && (
              <> · Yr 20 net worth {h.multiple} (deck: <MarkerText text={h.netWorthYr20.rcl} /> vs <MarkerText text={h.netWorthYr20.sq} /> SQ; unscored, superseded by the modeled SRA figure at right)</>
            )}
          </div>
        </div>
        <NetWorthSlot h={h} />
      </div>

      <div
        className="hh-chart-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        <ChartCard title="Earnings ($K)" subtitle={`Reclaim vs Status Quo — Feb 2026 deck, unscored. The modeled figure is average earnings for all workers, not by bracket: $62K today → ${formatMetric("earn", SHOWDOWN.yr10.metrics.find((m) => m.key === "earn").values[5])} at Year 10 and ${formatMetric("earn", SHOWDOWN.yr20.metrics.find((m) => m.key === "earn").values[5])} at Year 20 (PAAT-42 final run, middle case; see the Avg Earnings row of the scoreboard) [estimate].`}>
          <ChartFigure
            source={`${ALL_SOURCES.deck}`}
            legend={earnSeries}
            compact
            table={seriesTable(HORIZON_LABELS, earnSeries, fmtK)}
            tableCaption={`${h.bracket} earnings by horizon ($K)`}
          >
            <LineSeries
              xLabels={HORIZON_LABELS}
              series={earnSeries}
              height={220}
              formatY={fmtK}
              ariaLabel={`${h.bracket} earnings: status quo ${fmtK(h.earnings.sq[4])} vs Reclaim ${fmtK(h.earnings.rcl[4])} at Year 20 (Feb 2026 deck, unscored)`}
            />
          </ChartFigure>
        </ChartCard>

        <ChartCard title="Essential Costs ($K)" subtitle="Model pending — no cost-of-living model yet">
          <ChartFigure source="household rollup §4 (Dec 2026): no cost-of-living model; CBO publishes no such index" compact>
            <ModelPending
              title="Model pending"
              reason="The Feb 2026 essentials path had no model behind it; the topic models give health spending about 3.8% below the CMS path and the mortgage payment share about 3 points lower at Year 10 [estimate], far from the former 40–50% fall."
              ariaLabel={`${h.bracket} essential costs: model pending — no series is drawn`}
            />
          </ChartFigure>
        </ChartCard>

        <ChartCard title="Discretionary Income ($K)" subtitle="Model pending — depends on the essentials model">
          <ChartFigure source="household rollup §4 (Dec 2026): discretionary income waits on the cost-of-living model; the typical-family bottom line below is the modeled figure" compact>
            <ModelPending
              title="Model pending"
              reason="Discretionary income = income after taxes and essentials; until essentials are modeled, see the typical-family net change (taxes, wages, health) below."
              ariaLabel={`${h.bracket} discretionary income: model pending — no series is drawn`}
            />
          </ChartFigure>
        </ChartCard>

        <ChartCard
          title="Effective Federal Tax Rate (%)"
          subtitle="All federal taxes by income fifth — today vs Reclaim at Year 10 and Year 20. The middle and upper fifths pay more at Year 10 [estimate]"
        >
          <QuintileTaxChart />
        </ChartCard>
      </div>

      <div
        className="hh-bottom-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1.3fr 1fr",
          gap: 20,
        }}
      >
        <ChartCard
          title="Typical Family — Yearly Change vs Baseline"
          subtitle={<MarkerText text={TYPICAL_FAMILY_LINE} />}
        >
          <div style={{ display: "grid", gap: 20 }}>
            <TypicalFamilyChart horizon="yr10" title="Year 10" compact />
            <TypicalFamilyChart horizon="yr20" title="Year 20" compact />
          </div>
        </ChartCard>

        <ChartCard
          title="Year 20 Tax Snapshot"
          subtitle="Change in the effective federal tax rate by income fifth, Year 20 vs today (percentage points) [estimate]"
        >
          <QuintileTaxDeltaChart />
          <div
            style={{
              marginTop: 10,
              fontFamily: T.fontSans,
              fontSize: 13,
              color: T.muted,
              lineHeight: 1.6,
            }}
          >
            Red = pays more · Blue = pays less. These rates count the Legacy-and-Floor Charge; its dollar amount per household is not yet published <MarkerText text={h.yr20Tax.breakdown.find((r) => typeof r.value !== "number")?.pending || ""} />.
          </div>
        </ChartCard>
      </div>

      <NetWorthByFifth />

      <style>{`
        @media (max-width: 900px) {
          .hh-summary { grid-template-columns: 1fr !important; }
          .hh-chart-grid,
          .hh-bottom-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

// Modeled net worth for the bracket card (net_worth_final.json, PAAT-42 final
// run). The file gives SRA balances by income fifth and for the young $84K
// family, not by deck bracket, so only the $85K family of four has a modeled
// counterpart; the other cards point to the table by fifth below. The deck's
// per-bracket net-worth multiples are unscored and no longer headline the
// card (they stay in the summary line, labelled).
function NetWorthSlot({ h }) {
  const yf = h.id === "h85" ? NET_WORTH_FINAL.middle.youngFamily84k : null;
  const yfLo = NET_WORTH_FINAL.cautious.youngFamily84k;
  const yfHi = NET_WORTH_FINAL.design.youngFamily84k;
  return (
    <div style={{ textAlign: "right", maxWidth: 360 }}>
      <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.muted, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase" }}>
        Yr 20 Net Worth Added — SRA, net of Social Security given up
      </div>
      {yf ? (
        <>
          <div style={{ fontFamily: T.fontMono, fontSize: 40, fontWeight: 900, color: T.gold, letterSpacing: "-0.03em", lineHeight: 1.2, marginTop: 4 }}>
            {fmtUsd(yf.yr20.net)}
          </div>
          <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.textDim, marginTop: 6, lineHeight: 1.5 }}>
            Young $84K family, middle case: balance {fmtUsd(yf.yr20.gross, { sign: false })} less {fmtUsd(yf.yr20.givenUp, { sign: false })} of Social Security given up (range {fmtUsd(yfLo.yr20)} to {fmtUsd(yfHi.yr20)}); {fmtUsd(yf.yr10.net)} at Year 10; {fmtUsd(yf.retirementAge65.net)} at 65 (range {fmtUsd(yfLo.retirementAge65)} to {fmtUsd(yfHi.retirementAge65)}) [estimate].
          </div>
        </>
      ) : (
        <>
          <div style={{ fontFamily: T.fontSans, fontSize: 14, fontWeight: 800, color: T.muted, marginTop: 6 }}>No modeled figure for this bracket</div>
          <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.textDim, marginTop: 6, lineHeight: 1.5 }}>
            The PAAT-42 run gives SRA net worth by income fifth and for a young $84K family, not by deck bracket — see the table by fifth below. The deck's multiple is unscored.
          </div>
        </>
      )}
    </div>
  );
}

// Net worth added through the SRA by income fifth (net_worth_final.json):
// net = gross balance − present value of Social Security benefits given up,
// Year 10 and Year 20, middle case with the cautious–as-designed range.
function NetWorthByFifth() {
  const nw = NET_WORTH_FINAL;
  const rows = QUINTILE_LABELS.map((l, i) => ({
    label: l,
    bars: [
      { key: "yr10", label: "Yr 10 net", value: nw.middle.yr10[i].net, color: T.textDim, estimate: true },
      { key: "yr20", label: "Yr 20 net", value: nw.middle.yr20[i].net, color: T.gold, estimate: true },
    ],
  }));
  const f = (v) => fmtUsd(v, { sign: false });
  const table = {
    columns: ["Household", "Yr 10 balance", "Yr 10 SS given up", "Yr 10 net (cautious–as designed)", "Yr 20 balance", "Yr 20 SS given up", "Yr 20 net (cautious–as designed)"],
    rows: [
      ...QUINTILE_LABELS.map((l, i) => [
        l,
        f(nw.middle.yr10[i].gross), f(nw.middle.yr10[i].givenUp), `${fmtUsd(nw.middle.yr10[i].net)} (${fmtUsd(nw.cautious.yr10[i])} to ${fmtUsd(nw.design.yr10[i])})`,
        f(nw.middle.yr20[i].gross), f(nw.middle.yr20[i].givenUp), `${fmtUsd(nw.middle.yr20[i].net)} (${fmtUsd(nw.cautious.yr20[i])} to ${fmtUsd(nw.design.yr20[i])})`,
      ]),
      [
        "Young family, $84K",
        f(nw.middle.youngFamily84k.yr10.gross), f(nw.middle.youngFamily84k.yr10.givenUp), `${fmtUsd(nw.middle.youngFamily84k.yr10.net)} (${fmtUsd(nw.cautious.youngFamily84k.yr10)} to ${fmtUsd(nw.design.youngFamily84k.yr10)})`,
        f(nw.middle.youngFamily84k.yr20.gross), f(nw.middle.youngFamily84k.yr20.givenUp), `${fmtUsd(nw.middle.youngFamily84k.yr20.net)} (${fmtUsd(nw.cautious.youngFamily84k.yr20)} to ${fmtUsd(nw.design.youngFamily84k.yr20)})`,
      ],
    ],
  };
  const mid = nw.middle.yr20[2];
  const takeaway = `Net worth added through the SRA, net of Social Security given up, middle case: Year 20 ${QUINTILE_SHORT.map((s, i) => `${s} ${fmtUsd(nw.middle.yr20[i].net)}`).join(", ")}; Year 10 ${QUINTILE_SHORT.map((s, i) => `${s} ${fmtUsd(nw.middle.yr10[i].net)}`).join(", ")} [estimate]`;
  return (
    <ChartCard
      title="Net Worth Added Through the SRA — by Income Fifth"
      subtitle={`Gross SRA balance less the present value of Social Security benefits given up, 2026 dollars, middle case (bars) with the cautious–as-designed range (table). The middle fifth adds about ${f(mid.gross)} gross and ${fmtUsd(mid.net)} net by Year 20; the young $84K family ${fmtUsd(nw.middle.youngFamily84k.yr20.net)} net by Year 20 and ${fmtUsd(nw.middle.youngFamily84k.retirementAge65.net)} at 65 (range ${fmtUsd(nw.cautious.youngFamily84k.retirementAge65)} to ${fmtUsd(nw.design.youngFamily84k.retirementAge65)}). This is the modeled replacement for the deck's net-worth multiples, which had no model behind them [estimate].`}
    >
      <ChartFigure
        source={nw.source}
        estimate
        compact
        legend={[
          { label: "Year 10 net", color: T.textDim, bar: true, estimate: true },
          { label: "Year 20 net", color: T.gold, bar: true, estimate: true, highlight: true },
        ]}
        table={table}
        tableCaption="Net worth added through the SRA by income fifth (2026 $)"
      >
        <GroupedDivergingBars rows={rows} format={fmtUsd} ariaLabel={takeaway} />
      </ChartFigure>
    </ChartCard>
  );
}

// Effective federal tax rate by income fifth (QUINTILE_TAX): today (TPC)
// solid vs Reclaim Year 10 / Year 20 dashed [estimate]. X axis = the fifths.
function QuintileTaxChart() {
  const fmtP = (v) => `${v.toFixed(1)}%`;
  const series = [
    { key: "today", label: "Today (TPC 2026 current law)", endLabel: "Today", color: T.muted, values: QUINTILE_TAX.today, dash: "solid", marker: "circle", width: 2 },
    { key: "yr10", label: "Reclaim Yr 10", endLabel: "Reclaim Yr 10", color: T.red, values: QUINTILE_TAX.yr10, dash: "dash", marker: "square", width: 2, estimate: true },
    { key: "yr20", label: "Reclaim Yr 20", endLabel: "Reclaim Yr 20", color: T.gold, values: QUINTILE_TAX.yr20, dash: "dash", marker: "diamond", width: 3, highlight: true, estimate: true },
  ];
  const mid = 2;
  const takeaway = `Effective federal tax rate by income fifth: middle fifth ${fmtP(QUINTILE_TAX.today[mid])} today, ${fmtP(QUINTILE_TAX.yr10[mid])} at Year 10 (worse) and ${fmtP(QUINTILE_TAX.yr20[mid])} at Year 20 under Reclaim; lowest fifth ${fmtP(QUINTILE_TAX.today[0])} → ${fmtP(QUINTILE_TAX.yr20[0])} [estimate]`;
  return (
    <ChartFigure
      source={`${ALL_SOURCES.tpc}`}
      estimate
      legend={series}
      compact
      table={seriesTable(QUINTILE_SHORT, series, fmtP)}
      tableCaption="Effective federal tax rate by income fifth (%)"
    >
      <LineSeries
        xLabels={QUINTILE_SHORT}
        series={series}
        height={220}
        yMin={0}
        yMax={30}
        formatY={fmtP}
        compactTicks={QUINTILE_SHORT}
        ariaLabel={takeaway}
      />
    </ChartFigure>
  );
}

function QuintileTaxDeltaChart() {
  const d20 = quintileTaxDelta("yr20");
  const fmtPt = (v) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(1)} pt`;
  const items = QUINTILE_LABELS.map((l, i) => ({ label: l, value: d20[i], sub: `${QUINTILE_TAX.today[i].toFixed(1)}% → ${QUINTILE_TAX.yr20[i].toFixed(1)}%` }));
  const takeaway = `Year 20 change in effective federal tax rate by fifth: ${QUINTILE_LABELS.map((l, i) => `${l} ${fmtPt(d20[i])}`).join(", ")} [estimate]`;
  return (
    <ChartFigure
      source={`${ALL_SOURCES.tpc}`}
      estimate
      compact
      table={{ columns: ["Fifth", "Today", "Reclaim Yr 20", "Change"], rows: QUINTILE_LABELS.map((l, i) => [l, `${QUINTILE_TAX.today[i].toFixed(1)}%`, `${QUINTILE_TAX.yr20[i].toFixed(1)}%`, fmtPt(d20[i])]) }}
      tableCaption="Year 20 tax snapshot by income fifth"
    >
      <DivergingBars
        items={items}
        format={fmtPt}
        positiveColor={T.red}
        negativeColor={T.blue}
        positiveText={T.redText}
        negativeText={T.blueText}
        estimate
        ariaLabel={takeaway}
        labelWidth="minmax(72px, 110px)"
      />
    </ChartFigure>
  );
}

function ChartCard({ title, subtitle, children }) {
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 8,
        padding: "24px clamp(12px, 2vw, 26px)",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        minWidth: 0,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: T.fontSans,
            color: T.gold,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div style={{ color: T.textDim, fontSize: 13, lineHeight: 1.5 }}>
            {typeof subtitle === "string" ? <MarkerText text={subtitle} /> : subtitle}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

/* ---------- NET CHANGE BY INCOME FIFTH (household rollup) ---------- */
function QuintileNetSection() {
  const [horizon, setHorizon] = useState(DEFAULT_HORIZON);
  const horizonInfo = getHorizon(horizon);
  const net = QUINTILE_NET[horizon];
  const rows = QUINTILE_LABELS.map((l, i) => ({
    label: l,
    bars: [
      { key: "yr10", label: "Yr 10", value: QUINTILE_NET.yr10[i], color: T.textDim, estimate: true },
      { key: "yr20", label: "Yr 20", value: QUINTILE_NET.yr20[i], color: T.gold, estimate: true },
    ],
  }));
  const minMax = (arr) => [Math.min(...arr), Math.max(...arr)];
  const [lo10, hi10] = minMax(QUINTILE_NET.yr10);
  const [lo20, hi20] = minMax(QUINTILE_NET.yr20);
  const title =
    horizon === "yr10"
      ? `Year 10: every fifth ahead, from ${fmtUsd(lo10)} (lowest) to ${fmtUsd(hi10)} (fourth) a year; middle fifth ${fmtUsd(QUINTILE_NET.yr10[2])}, top fifth ${fmtUsd(QUINTILE_NET.yr10[4])} — final Dec 4 2026 run, middle case [estimate].`
      : horizon === "yr20"
        ? `Year 20: every fifth ahead, from ${fmtUsd(lo20)} (lowest) to ${fmtUsd(hi20)} (top) a year — final Dec 4 2026 run, middle case [estimate].`
        : `${horizonInfo.long}: model pending — the household rollup covers Year 10 (${fmtUsd(lo10)} to ${fmtUsd(hi10)}) and Year 20 (${fmtUsd(lo20)} to ${fmtUsd(hi20)}).`;
  const takeaway = `Net yearly change by income fifth (tax plus wages, 2026 $): Year 10 ${QUINTILE_SHORT.map((s, i) => `${s} ${fmtUsd(QUINTILE_NET.yr10[i])}`).join(", ")}; Year 20 ${QUINTILE_SHORT.map((s, i) => `${s} ${fmtUsd(QUINTILE_NET.yr20[i])}`).join(", ")} [estimate]`;
  return (
    <section style={{ padding: "80px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow={`Net Change by Income Fifth — ${horizonInfo.long}`}
          title={<MarkerText text={title} />}
          intro={<MarkerText text={`Each row is one income fifth; bars show the yearly change against the CBO baseline at Year 10 and Year 20 (tax plus wages, excluding health and housing), negative to the left of zero. ${ROLLUP_HONEST} ${UNSCORED_SUBTITLE}`} />}
        />
        <div
          style={{
            marginTop: 28,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 24,
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: T.muted,
              fontStyle: "italic",
              maxWidth: 580,
              lineHeight: 1.5,
            }}
          >
            {horizonInfo.long} · <MarkerText text={horizonInfo.desc} />
          </div>
          <HorizonToggle value={horizon} onChange={setHorizon} />
        </div>
        <div
          style={{
            marginTop: 24,
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            padding: "20px clamp(14px, 3vw, 28px) 24px",
          }}
        >
          <ChartFigure
            source={`${ROLLUP_SOURCE}; tax plus wages, excluding health and housing, 2026 dollars`}
            estimate
            legend={[
              { label: "Year 10", color: T.textDim, bar: true, estimate: true },
              { label: "Year 20", color: T.gold, bar: true, estimate: true, highlight: true },
            ]}
            table={{ columns: ["Income fifth", "Yr 10", "Yr 20"], rows: QUINTILE_LABELS.map((l, i) => [l, fmtUsd(QUINTILE_NET.yr10[i]), fmtUsd(QUINTILE_NET.yr20[i])]) }}
            tableCaption="Net yearly change by income fifth (2026 $)"
          >
            {net ? (
              <GroupedDivergingBars rows={rows} format={fmtUsd} ariaLabel={takeaway} />
            ) : (
              <ModelPending title="Model pending" reason={`The household rollup covers Years 10 and 20; ${horizonInfo.long} is not modeled.`} ariaLabel={`Net change by income fifth at ${horizonInfo.long}: model pending`} />
            )}
          </ChartFigure>
        </div>
      </div>
    </section>
  );
}

/* ---------- METHODOLOGY ---------- */
function Methodology() {
  return (
    <section
      style={{
        padding: "60px 24px 100px",
        borderTop: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 13,
            fontWeight: 700,
            color: T.gold,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          The Defining Advantage · Methodology
        </div>
        <h3
          style={{
            margin: "0 0 16px 0",
            fontSize: 24,
            color: T.text,
            fontWeight: 900,
            letterSpacing: "-0.02em",
          }}
        >
          The platform works on BOTH sides of the ledger: what you earn and what you pay. The charts show where the evidence supports that and where it does not yet.
        </h3>
        <div
          style={{
            color: T.textDim,
            fontSize: 15,
            lineHeight: 1.7,
            display: "grid",
            gap: 14,
          }}
        >
          <p style={{ margin: 0 }}>
            <MarkerText text={`${ROLLUP_HONEST} ${WIN_COUNTS.methodology}`} />
          </p>
          <p style={{ margin: 0 }}>
            Household necessity spending in the Feb 2026 tables anchored to BLS Consumer Expenditure
            Survey 2023 (Reclaim projection, unscored; essentials and discretionary income now show Model pending).
            Status quo uses the CBO Feb 2026 baseline (real wages about +0.7%/yr
            = ECI wages ÷ CPI-U; CPI-U 2.3% over 2031–36). The Dec 2026 household rollup counts
            all federal taxes (TPC method) including the FCT and the Legacy-and-Floor Charge with the
            revenue-neutral $13,500 wage exemption; the quintile tax rates on this page include the charge, and its
            dollar amount per household is not yet published.{" "}
            <MarkerText text={SRA.returnsNote} />
          </p>
          <p style={{ margin: 0 }}>
            Every baseline value on this page cites CBO (Feb 2026), CMS, KFF,
            Census, Pew, JCHS or TPC under its chart. Reclaim series are the PAAT-42 final run and the Dec 2026 lever-model estimates
            (dashed, labelled [estimate], with their cautious–as-designed range) where a model exists and Reclaim projections, unscored, where it does not.{" "}
            {PARTY_NUMERIC_SHOWN
              ? "Party columns are the auditor party-platform model (Dec 2026): each platform's official planks run through the same chains and three cases as the Reclaim integrated model, middle case shown, never the Feb 2026 deck's numbers; where that model gives no number (Years 1 and 5 for non-fiscal metrics, and eight metrics it does not cover) the cell says so."
              : "Party columns are direction grades from each party's official platform, never the deck's numbers."}{" "}
            Every count, total and headline is
            computed from one data table (src/data/projections), never typed
            twice. Where a value has no source yet, the page shows [TO FILL] or Model pending.
          </p>
        </div>
        <div style={{ marginTop: 32 }}>
          <Link
            to="/platform"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "14px 22px",
              border: `1.5px solid ${T.gold}`,
              color: T.gold,
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            See the 56-chapter platform →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- SHARED ---------- */
function SectionHead({ eyebrow, title, intro }) {
  return (
    <div style={{ maxWidth: 880 }}>
      <div
        style={{
          fontFamily: T.fontSans,
          color: T.gold,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 14,
        }}
      >
        — {eyebrow}
      </div>
      <h2
        style={{
          margin: "0 0 16px 0",
          fontSize: "clamp(28px, 4vw, 44px)",
          fontWeight: 900,
          letterSpacing: "-0.01em",
          lineHeight: 1.05,
          color: T.text,
        }}
      >
        {title}
      </h2>
      {intro && (
        <p
          style={{
            margin: 0,
            color: T.textDim,
            fontSize: 17,
            lineHeight: 1.6,
          }}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
