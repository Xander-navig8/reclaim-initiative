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
  INCOME_BY_HORIZON,
  INCOME_BADGE_DEFINITION,
  ANALYSIS_HEADLINE_STATS,
  TREND_ATLAS,
  TREND_HORIZONS,
  FISCAL_METRICS,
  FISCAL_METRIC_ORDER,
  FISCAL_PLATFORMS,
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
} from "../data/analysis.js";
import { findWinners } from "../data/projections/winners.js";
import {
  BarGroup,
  LineSeries,
  ChartLegend,
  DivergingBars,
  IncomeBars,
} from "../components/charts.jsx";
import HorizonToggle, { DEFAULT_HORIZON, getHorizon } from "../components/HorizonToggle.jsx";
import LinkifyChapters from "../components/LinkifyChapters.jsx";
import ShareBanner from "../components/ShareBanner.jsx";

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
      <NetWorthFinal />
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
            fontSize: 12,
            letterSpacing: "0.16em",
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
            letterSpacing: "-0.03em",
            lineHeight: 0.98,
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
            maxWidth: 800,
            color: T.textDim,
            fontSize: 18,
            lineHeight: 1.55,
          }}
        >
          With Full Economic Scoreboards, Household Savings Projections &amp;
          Chapter References Across the Full Platform. 6-Way Comparison · 22
          Metrics · 4 Time Horizons. CBO Baseline vs Republican vs Democrat vs
          Libertarian vs Socialist/DSA vs Reclaim.
        </p>
        <p
          style={{
            margin: "20px auto 0",
            maxWidth: 800,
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
            maxWidth: 800,
            color: T.muted,
            fontSize: 12,
            fontFamily: T.fontMono,
          }}
        >
          Baselines: CBO Feb 2026, CMS, KFF, Census, Pew, JCHS (sources under each chart). {UNSCORED_SUBTITLE}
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
                {s.l}
              </div>
              <div style={{ fontSize: 12, color: T.muted, lineHeight: 1.5 }}>
                {s.s}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TREND ATLAS (16 small-multiple line charts, mirrors PDF p.1–4) ---------- */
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
          eyebrow="How Reclaim Delivers · Platform Showdown"
          title="Wages, Earnings & Spending Power. Savings, Poverty & Dependency. Housing, Small Business & Growth. Fiscal Health, Trust & Freedom."
          intro={`Every chart shows the same 20-year arc — Today, Year 1, Year 5, Year 10, Year 20 — for all six platforms benchmarked against the CBO Feb 2026 baseline (CMS, KFF, Census, Pew and JCHS where CBO has no series). Toggle the horizon to compare snapshots at Year 1, Year 5, Year 10, and Year 20. In these projections the Reclaim trajectory is the only one that delivers rising real wages, a falling cost burden, a narrowing deficit and a declining debt-to-GDP curve simultaneously; the Reclaim debt and deficit lines are a labelled illustration until the v3 model is scored. ${UNSCORED_SUBTITLE}`}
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
              style={{
                padding: "12px 18px",
                background: activeId === g.id ? T.gold : "transparent",
                color: activeId === g.id ? T.bg : T.textDim,
                border: `1px solid ${
                  activeId === g.id ? T.gold : T.borderStrong
                }`,
                borderRadius: 4,
                fontFamily: T.fontMono,
                fontSize: 12,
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
              fontFamily: T.fontMono,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.18em",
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
              fontFamily: T.fontMono,
              fontSize: 12,
              color: T.muted,
              fontStyle: "italic",
            }}
          >
            Snapshot: {horizonInfo.long} · {horizonInfo.desc}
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
                fontFamily: T.fontMono,
                fontSize: 12,
                fontWeight: 700,
                color: T.gold,
                letterSpacing: "0.18em",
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
                  fontFamily: T.fontMono,
                  fontSize: 12,
                  letterSpacing: "0.18em",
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
                    fontFamily: T.fontMono,
                    fontSize: 12,
                    color: T.text,
                    fontWeight: 700,
                    lineHeight: 1.45,
                  }}
                >
                  <span style={{ color: T.gold }}>›</span> {h}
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
  const series = PLATFORMS.map((p, i) => ({
    label: p.label,
    color: p.color,
    values: metric.byPlatform[i],
    highlight: p.key === "rcl",
    dashed: p.key !== "rcl",
  }));
  const reclaim = metric.byPlatform[5];
  const cbo = metric.byPlatform[0];
  const reclaimAt = reclaim[horizonIdx];
  const cboAt = cbo[horizonIdx];

  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 8,
        padding: "20px 22px 22px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 12,
              fontWeight: 800,
              color: T.gold,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            {metric.label}
          </div>
          <div
            style={{
              color: T.muted,
              fontFamily: T.fontMono,
              fontSize: 12,
              letterSpacing: "0.06em",
            }}
          >
            {metric.unit ? `(${metric.unit})` : "\u00A0"}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 12,
              color: T.muted,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            {horizonShort}
          </div>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 14,
              color: T.gold,
              fontWeight: 900,
            }}
          >
            {metric.format(reclaimAt)}
          </div>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 12,
              color: T.muted,
            }}
          >
            CBO {metric.format(cboAt)}
          </div>
        </div>
      </div>

      <LineSeries
        xLabels={TREND_HORIZONS}
        series={series}
        height={180}
        yMin={metric.yMin}
        yMax={metric.yMax}
        formatY={metric.format}
        highlightIdx={horizonIdx}
        ariaLabel={`${metric.label} trajectory across six platforms (snapshot at ${horizonShort})`}
      />
      <MetricFootnote metric={metric} />
    </div>
  );
}

// Visible labels under every small-multiple: the Reclaim series tag (or the
// "unscored" label), any [TO FILL] cells, and the metric's source notes.
function MetricFootnote({ metric }) {
  const pend = [];
  (metric.pending || []).forEach((row, pi) => {
    const hs = row.map((r, hi) => (r && hi > 0 ? TREND_HORIZONS[hi] : null)).filter(Boolean);
    if (hs.length) pend.push(`${PLATFORMS[pi].label} ${hs.join("/")}: ${MARK.toFill(row.find(Boolean))}`);
  });
  return (
    <div
      style={{
        marginTop: 10,
        fontFamily: T.fontMono,
        fontSize: 12,
        color: T.muted,
        lineHeight: 1.5,
      }}
    >
      Reclaim series: {metric.tag ? (metric.tag.startsWith("[") ? metric.tag : `[${metric.tag}]`) : MARK.unscored}.
      {pend.length > 0 && <> Pending: {pend.join("; ")}.</>}
      {metric.notes.length > 0 && <> {metric.notes.join(" ")}</>}
    </div>
  );
}

// Headlines are derived from the metric values at the selected horizon:
// "<Metric> <Reclaim val> vs CBO <CBO val>" (the Yr 20 set is pre-generated
// in analysis.js from the same table).
function autoHeadlines(group, horizonIdx) {
  return group.metrics.map((m) => {
    const r = m.byPlatform[5][horizonIdx];
    const c = m.byPlatform[0][horizonIdx];
    return `${m.label} ${m.format(r)} vs CBO ${m.format(c)}`;
  });
}

function AtlasLegend() {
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
          fontFamily: T.fontMono,
          fontSize: 12,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: T.muted,
          marginBottom: 10,
        }}
      >
        Platforms
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {PLATFORMS.map((p) => (
          <div
            key={p.key}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: T.fontMono,
              fontSize: 12,
              color: p.key === "rcl" ? T.gold : T.textDim,
              fontWeight: p.key === "rcl" ? 800 : 600,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 18,
                height: 3,
                borderRadius: 2,
                background: p.color,
                opacity: p.key === "rcl" ? 1 : 0.85,
                backgroundImage:
                  p.key === "rcl"
                    ? "none"
                    : `repeating-linear-gradient(90deg, ${p.color} 0 4px, transparent 4px 8px)`,
              }}
            />
            {p.label}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- PLATFORM SHOWDOWN (six-platform bar groups) ---------- */
function PlatformShowdown() {
  const [year, setYear] = useState("yr20");
  const [metric, setMetric] = useState("earn");
  const block = SHOWDOWN[year];
  const m = block.metrics.find((mm) => mm.key === metric) || block.metrics[0];

  // [TO FILL] cells (null) draw no bar; they are listed under the chart.
  const series = PLATFORMS.map((p, i) => ({
    label: p.label,
    value: m.values[i],
    color: p.color,
    highlight: p.key === "rcl",
  })).filter((s) => s.value != null);
  const pendingBars = PLATFORMS.map((p, i) => (m.values[i] == null ? `${p.label}: ${m.pending[i]}` : null)).filter(Boolean);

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
          eyebrow="Full Scoreboard · 22 Metrics · 4 Time Horizons"
          title="All six platforms, head-to-head. Year 1, Year 5, Year 10, Year 20."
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
          <YearTabs active={year} onChange={setYear} />
          <MetricTabs
            metrics={block.metrics}
            active={metric}
            onChange={setMetric}
          />

          <div
            style={{
              padding: "32px 28px 56px",
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 24,
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: T.fontMono,
                    color: T.gold,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  {block.label} · {m.label}
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: T.text,
                    marginTop: 6,
                  }}
                >
                  {m.label} ({m.unit})
                </div>
              </div>
              <ReclaimDelta metric={m} />
            </div>

            <BarGroup
              series={series}
              height={260}
              unit={m.unit}
              ariaLabel={`${block.label} ${m.label} comparison`}
              formatValue={(v) => formatMetric(m.key, v)}
            />
            <div
              style={{
                marginTop: 16,
                fontFamily: T.fontMono,
                fontSize: 12,
                color: T.muted,
                lineHeight: 1.6,
              }}
            >
              {pendingBars.length > 0 && <div>Pending — {pendingBars.join("; ")}.</div>}
              {m.tags[5] && <div>Reclaim value: {m.tags[5].startsWith("[") ? m.tags[5] : `[${m.tags[5]}]`}.</div>}
              {m.notes.length > 0 && <div>{m.notes.join(" ")}</div>}
              <div>{m.source === "deck" ? ALL_SOURCES.deck : `${ALL_SOURCES[m.source]} ${ALL_SOURCES.deck}`}</div>
            </div>
          </div>

          <ShowdownTable block={block} />
        </div>
      </div>
    </section>
  );
}

function YearTabs({ active, onChange }) {
  const years = ["yr1", "yr5", "yr10", "yr20"];
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {years.map((y) => (
        <button
          key={y}
          onClick={() => onChange(y)}
          style={{
            padding: "10px 18px",
            background: active === y ? T.gold : "transparent",
            color: active === y ? T.bg : T.textDim,
            border: `1px solid ${active === y ? T.gold : T.borderStrong}`,
            borderRadius: 4,
            fontFamily: T.fontMono,
            fontSize: 12,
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

function MetricTabs({ metrics, active, onChange }) {
  const refs = React.useRef([]);
  const onKeyDown = (e, idx) => {
    let next = null;
    if (e.key === "ArrowRight") next = (idx + 1) % metrics.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + metrics.length) % metrics.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = metrics.length - 1;
    if (next == null) return;
    e.preventDefault();
    onChange(metrics[next].key);
    const el = refs.current[next];
    if (el) el.focus();
  };
  return (
    <div role="tablist" aria-label="Metric" className="seg-tabs">
      {metrics.map((m, i) => {
        const selected = active === m.key;
        return (
          <button
            key={m.key}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            className={`seg-tab${selected ? " is-selected" : ""}`}
            onClick={() => onChange(m.key)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {m.label}
          </button>
        );
      })}
    </div>
  );
}

function ReclaimDelta({ metric }) {
  const cbo = metric.values[0];
  const rcl = metric.values[5];
  if (cbo == null || rcl == null) {
    return (
      <div style={{ textAlign: "right", fontFamily: T.fontMono, fontSize: 12, color: T.muted, maxWidth: 260 }}>
        RECLAIM vs CBO: {MARK.toFill(cbo == null ? metric.pending[0]?.replace(/^\[TO FILL — |\]$/g, "") : metric.pending[5]?.replace(/^\[TO FILL — |\]$/g, ""))}
      </div>
    );
  }
  if (cbo === 0 && rcl === 0) return null;
  const delta = rcl - cbo;
  const pct = cbo !== 0 ? ((delta / Math.abs(cbo)) * 100).toFixed(1) : delta > 0 ? "+∞" : "0";
  const positive = metric.invert ? delta < 0 : delta > 0;
  return (
    <div
      style={{
        textAlign: "right",
        fontFamily: T.fontMono,
      }}
    >
      <div style={{ fontSize: 12, color: T.muted, letterSpacing: "0.08em" }}>
        RECLAIM vs CBO
      </div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 900,
          color: positive ? T.gold : T.redText,
        }}
      >
        {delta > 0 ? "+" : ""}
        {pct}%
      </div>
    </div>
  );
}

// Tie-aware: every platform sharing the best value is highlighted, and a
// shared contest counts for no one (see projections/winners.js).
function ShowdownTable({ block }) {
  // Winner cells: green (the section intro says "GREEN = WINNER"); the Reclaim
  // column is always gold, winner or not.
  const WIN = T.tierGreen;
  return (
    <div className="showdown">
      <div className="showdown-scroll" tabIndex={0} role="region" aria-label="Six-platform comparison table">
        <div className="showdown-table" role="table" aria-label={block.title || "Six-platform comparison"}>
          <div className="showdown-row showdown-head" role="row">
            {["Metric", ...PLATFORMS.map((p) => p.label)].map((h, i) => (
              <div
                key={i}
                role="columnheader"
                className={`showdown-cell${i === 0 ? " is-metric" : ""}${i === 6 ? " is-reclaim" : ""}`}
                style={{
                  fontFamily: T.fontMono,
                  fontSize: 12,
                  fontWeight: 800,
                  color: i === 6 ? T.gold : T.muted,
                  letterSpacing: "0.12em",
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
            return (
              <div key={ri} className="showdown-row" role="row">
                <div
                  role="rowheader"
                  className="showdown-cell is-metric"
                  style={{ fontSize: 13, color: T.text, fontWeight: 700 }}
                >
                  {m.label}
                  {m.unit && (
                    <span
                      style={{
                        marginLeft: 8,
                        color: T.muted,
                        fontFamily: T.fontMono,
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      ({m.unit})
                    </span>
                  )}
                  {shared && (
                    <span
                      style={{
                        marginLeft: 8,
                        color: T.muted,
                        fontFamily: T.fontMono,
                        fontSize: 12,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      shared
                    </span>
                  )}
                </div>
                {m.values.map((v, ci) => {
                  const isWinner = winners.includes(ci);
                  const isReclaim = ci === 5;
                  const pending = v == null;
                  return (
                    <div
                      key={ci}
                      role="cell"
                      title={pending ? m.pending[ci] : m.tags[ci] || undefined}
                      className={`showdown-cell data${isReclaim ? " is-reclaim" : ""}${isWinner ? " is-winner" : ""}${shared && isWinner ? " is-shared" : ""}`}
                      style={{
                        fontSize: pending ? 12 : 13,
                        fontWeight: isReclaim || isWinner ? 900 : 600,
                        color: pending ? T.muted : isReclaim ? T.gold : isWinner ? WIN : T.textDim,
                        textAlign: "right",
                      }}
                    >
                      {pending ? "[TO FILL]" : formatMetric(m.key, v)}
                      {!pending && m.tags[ci] && <span style={{ color: T.muted }}> †</span>}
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
          fontFamily: T.fontMono,
          fontSize: 12,
          color: T.muted,
          lineHeight: 1.6,
        }}
      >
        <div>
          GREEN = best value; "shared" rows highlight every platform at the best value and count for no one. † = labelled cell
          (hover for the label). [TO FILL] = pending cell. {UNSCORED_SUBTITLE}
        </div>
        {block.metrics
          .filter((m) => m.notes.length || m.tags.some(Boolean) || m.pending.some(Boolean))
          .map((m) => {
            // Group platforms that share the same label / pending reason.
            const groupBy = (arr) => {
              const g = new Map();
              arr.forEach((txt, i) => {
                if (!txt) return;
                const norm = txt.startsWith("[") ? txt : `[${txt}]`;
                g.set(norm, [...(g.get(norm) || []), PLATFORMS[i].label]);
              });
              return [...g.entries()].map(([txt, ps]) => `${ps.join(", ")} ${txt}`);
            };
            const tagList = groupBy(m.tags);
            const pendList = groupBy(m.pending);
            return (
              <div key={m.key} style={{ marginTop: 4 }}>
                <span style={{ color: T.textDim }}>{m.label}:</span> {[...tagList, ...pendList].join("; ")}
                {m.notes.length ? ` ${m.notes.join(" ")}` : ""}
              </div>
            );
          })}
        <div style={{ marginTop: 6 }}>
          Sources: {ALL_SOURCES.cbo} {ALL_SOURCES.cms} {ALL_SOURCES.kff} {ALL_SOURCES.census} {ALL_SOURCES.pew} {ALL_SOURCES.bea} {ALL_SOURCES.deck}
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
          eyebrow="Year 20 — Full Platform Maturity · Reclaim projection, unscored"
          title={SHOWDOWN_HEADLINES_TITLE}
          intro={SHOWDOWN_HEADLINES_INTRO}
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
                  fontFamily: T.fontMono,
                  fontSize: 12,
                  letterSpacing: "0.16em",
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
                        color: T.gold,
                        fontSize: 18,
                        letterSpacing: "-0.02em",
                        minWidth: 86,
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
                      {it.note}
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
            fontFamily: T.fontMono,
            color: T.gold,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.18em",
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
          {PATH_TO_SURPLUS_TITLE}
        </h3>
        <p
          style={{
            margin: "12px 0 0",
            color: T.textDim,
            fontSize: 14,
            lineHeight: 1.6,
          }}
        >
          National Debt and Inflation toggles with all six platform trajectories on a single axis, against the CBO Feb 2026 baseline. Reclaim debt and deficit lines are shown as a labelled illustration until the v3 model is scored.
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
  // Default metric is National Debt — preserves the section's headline identity
  // while opening the door to four additional toggle views (Healthcare, Wages,
  // Inflation, Housing) all rendered in the same chart slot.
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
          title={PATH_TO_SURPLUS_TITLE}
          intro={
            <LinkifyChapters
              text={`${PATH_TO_SURPLUS_INTRO} Toggle the chart below to see the same six platforms on inflation.`}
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
                  label:
                    isBaseline && pKey === "cbo"
                      ? metric.baselineLabel || platform.label
                      : platform.label,
                  color: platform.color,
                  values: metric.series.map((d) => d[pKey]),
                  dashed: isBaseline,
                  highlight: isReclaim,
                };
              })}
              height={280}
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

          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              padding: "28px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: T.fontMono,
                  color: T.gold,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                Path to Surplus
              </div>
              <h4
                style={{
                  margin: "6px 0 0 0",
                  color: T.text,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                {SURPLUS_CAPTION}
              </h4>
            </div>

            <SurplusBars />

            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 12,
                color: T.muted,
                lineHeight: 1.6,
              }}
            >
              Bars = Reclaim deficit % of GDP × CBO nominal GDP for that year (negative = deficit). Reclaim Year 5–20 values are the
              illustration below; a pending cell would render as a grey bar. {FISCAL_ILLUSTRATION.label}{" "}
              <LinkifyChapters text={FISCAL_ILLUSTRATION.text} accent={T.gold} />
            </div>

            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 12,
                color: T.muted,
                background: T.bg,
                border: `1px solid ${T.border}`,
                borderLeft: `3px solid ${T.gold}`,
                padding: "14px 16px",
                lineHeight: 1.65,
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
                fontFamily: T.fontMono,
                fontSize: 12,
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
  const max = Math.max(1, ...data.map((d) => Math.abs(d.value ?? 0)));
  return (
    <div style={{ display: "grid", gap: 8 }}>
      {data.map((d, i) => {
        if (d.value == null) {
          return (
            <div
              key={i}
              style={{ display: "grid", gridTemplateColumns: "70px 1fr 90px", gap: 10, alignItems: "center" }}
              title={d.pending}
            >
              <div style={{ fontFamily: T.fontMono, fontSize: 12, color: T.muted, letterSpacing: "0.06em" }}>{d.label}</div>
              <div style={{ position: "relative", height: 20, background: T.bg, borderRadius: 3, border: `1px dashed ${T.borderStrong}` }}>
                <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: T.borderStrong }} />
                <div style={{ position: "absolute", left: "35%", width: "30%", height: "100%", background: T.borderStrong, opacity: 0.5, borderRadius: 3 }} />
              </div>
              <div style={{ fontFamily: T.fontMono, fontSize: 12, color: T.muted, textAlign: "right" }}>pending</div>
            </div>
          );
        }
        const pct = (Math.abs(d.value) / max) * 50;
        return (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "70px 1fr 90px",
              gap: 10,
              alignItems: "center",
            }}
          >
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 12,
                color: T.muted,
                letterSpacing: "0.06em",
              }}
            >
              {d.label}
            </div>
            <div
              style={{
                position: "relative",
                height: 20,
                background: T.bg,
                borderRadius: 3,
                border: `1px solid ${T.border}`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 0,
                  bottom: 0,
                  width: 1,
                  background: T.borderStrong,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  height: "100%",
                  left: d.neg ? `${50 - pct}%` : "50%",
                  width: `${pct}%`,
                  background: d.neg ? T.crimson : T.sage,
                  borderRadius: d.neg ? "3px 0 0 3px" : "0 3px 3px 0",
                  boxShadow: !d.neg
                    ? "0 0 8px rgba(137,166,115,0.6)"
                    : "none",
                }}
              />
            </div>
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 12,
                fontWeight: 800,
                color: d.neg ? T.crimsonHi : T.sage,
                textAlign: "right",
              }}
            >
              {d.value > 0 ? "+" : "−"}${Math.abs(d.value).toLocaleString()}B{d.tag ? " †" : ""}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- SRA CAPITAL INJECTION ---------- */
function SRASection() {
  return (
    <section style={{ padding: "80px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="S&amp;P 500 Market Impact & SRA Capital Injection"
          title="$1.42T/yr redirected at full transition (Year 25+); phased in by age cohort from Year 5."
          intro={`${SRA.payrollNote}. ${SRA.returnsNote} Timing follows Ch 32's own Timeline: Years 5–24 payroll redirection by age cohort; the $1.42T/yr flow applies at Year 25+.`}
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
              Cumulative SRA Capital In Markets
            </div>
            <h4
              style={{
                margin: "0 0 20px 0",
                color: T.text,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              {SRA.cumulativeTitle}
            </h4>
            <LineSeries
              xLabels={["Today", ...SRA.cumulativeChart.map((d) => d.year)]}
              series={[
                {
                  label: "4% real (baseline, $T)",
                  color: T.gold,
                  values: [0, ...SRA.cumulativeChart.map((d) => d.low)],
                  highlight: true,
                },
                {
                  label: "10% nominal (upper band, $T)",
                  color: T.goldDim,
                  values: [0, ...SRA.cumulativeChart.map((d) => d.high)],
                  dashed: true,
                },
              ]}
              height={260}
              yMin={0}
              yMax={45}
              formatY={(v) => `$${Math.round(v)}T`}
              ariaLabel="Cumulative SRA capital in markets (4% real to 10% nominal band)"
            />
            <ChartLegend
              series={[
                { label: "4% real baseline", color: T.gold, highlight: true },
                { label: "10% nominal (upper band)", color: T.goldDim, dashed: true },
              ]}
            />
            <div
              style={{
                marginTop: 20,
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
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
                      fontFamily: T.fontMono,
                      fontSize: 12,
                      color: T.muted,
                      letterSpacing: "0.1em",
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
                fontFamily: T.fontMono,
                fontSize: 12,
                color: T.muted,
                lineHeight: 1.6,
              }}
            >
              {SRA.cumulativeNote} Cohort flows: $0 through Year 5; the diverted payroll flow reaches about 1.8% of GDP at Year 10 and 4.1% at Year 20 [estimate].
            </div>
          </div>

          <div
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              padding: "28px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: T.fontMono,
                  color: T.gold,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                S&P 500 Market Impact
              </div>
              <h4
                style={{
                  margin: "6px 0 0 0",
                  color: T.text,
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                {SRA.spProjection.headline}
              </h4>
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
                the curve.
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
                  fontFamily: T.fontMono,
                  fontSize: 12,
                  fontWeight: 800,
                  color: T.muted,
                  letterSpacing: "0.12em",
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
                    fontSize: 12,
                  }}
                >
                  <div style={{ color: T.text, fontWeight: 700 }}>
                    {b.bracket}
                  </div>
                  <div
                    style={{
                      textAlign: "right",
                      fontFamily: T.fontMono,
                      color: T.textDim,
                    }}
                  >
                    ${b.yr1}K
                  </div>
                  <div
                    style={{
                      textAlign: "right",
                      fontFamily: T.fontMono,
                      color: T.textDim,
                    }}
                  >
                    ${b.yr5}K
                  </div>
                  <div
                    style={{
                      textAlign: "right",
                      fontFamily: T.fontMono,
                      color: T.textDim,
                    }}
                  >
                    ${b.yr10}K
                  </div>
                  <div
                    style={{
                      textAlign: "right",
                      fontFamily: T.fontMono,
                      color: T.gold,
                      fontWeight: 800,
                    }}
                  >
                    ${b.yr20}K
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 12,
                color: T.muted,
                fontStyle: "italic",
                lineHeight: 1.6,
              }}
            >
              {SRA.payrollNote}. {SRA.byHouseholdCaption}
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
          intro="Pick a bracket. Every metric compared: Reclaim trajectory vs. normal career path under status quo. Earnings, essentials, discretionary, effective tax rate, and net worth. These tables are Reclaim projections from Feb 2026 [unscored]; the Dec 2026 household rollup, which counts the FCT and the Legacy-and-Floor Charge, finds the typical family about even at Year 10 and ahead by about $4,900 a year at Year 20 [estimate]."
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
              style={{
                padding: "12px 18px",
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
              fontFamily: T.fontMono,
              fontSize: 12,
              fontWeight: 700,
              color: T.gold,
              letterSpacing: "0.18em",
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
            {h.summary}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 12,
              color: T.muted,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Yr 20 Net Worth Multiple
          </div>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: h.multiplePending ? 14 : 44,
              fontWeight: 900,
              color: h.multiplePending ? T.muted : T.gold,
              letterSpacing: "-0.03em",
              lineHeight: 1.2,
              marginTop: 4,
            }}
          >
            {h.multiple}
          </div>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 12,
              color: T.textDim,
              marginTop: 6,
            }}
          >
            <span style={{ color: T.gold }}>{h.netWorthYr20.rcl}</span>
            <span style={{ color: T.muted }}> vs {h.netWorthYr20.sq} SQ</span>
          </div>
        </div>
      </div>

      <div
        className="hh-chart-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        <ChartCard title="Earnings ($K)" subtitle="Reclaim vs Status Quo">
          <LineSeries
            xLabels={HORIZON_LABELS}
            series={[
              {
                label: "Status Quo",
                color: T.muted,
                values: h.earnings.sq,
                dashed: true,
              },
              {
                label: "RECLAIM",
                color: T.gold,
                values: h.earnings.rcl,
                highlight: true,
              },
            ]}
            height={220}
            formatY={(v) => `$${Math.round(v)}K`}
            ariaLabel={`${h.bracket} earnings`}
          />
          <ChartLegend
            series={[
              { label: "Status Quo", color: T.muted, dashed: true },
              { label: "RECLAIM", color: T.gold, highlight: true },
            ]}
          />
        </ChartCard>

        <ChartCard title="Essential Costs ($K)" subtitle="Lower is better">
          <LineSeries
            xLabels={HORIZON_LABELS}
            series={[
              {
                label: "Status Quo COL",
                color: T.crimson,
                values: h.essentials.sq,
                dashed: true,
              },
              {
                label: "RECLAIM COL",
                color: T.gold,
                values: h.essentials.rcl,
                highlight: true,
              },
            ]}
            height={220}
            formatY={(v) => `$${Math.round(v)}K`}
            ariaLabel={`${h.bracket} essential costs`}
          />
          <ChartLegend
            series={[
              { label: "Status Quo COL", color: T.crimson, dashed: true },
              { label: "RECLAIM COL", color: T.gold, highlight: true },
            ]}
          />
        </ChartCard>

        <ChartCard
          title="Discretionary Income ($K)"
          subtitle="What's actually yours after essentials"
        >
          <LineSeries
            xLabels={HORIZON_LABELS}
            series={[
              {
                label: "Status Quo",
                color: T.muted,
                values: h.discretionary.sq,
                dashed: true,
              },
              {
                label: "RECLAIM",
                color: T.gold,
                values: h.discretionary.rcl,
                highlight: true,
              },
            ]}
            height={220}
            formatY={(v) => `$${Math.round(v)}K`}
            ariaLabel={`${h.bracket} discretionary income`}
          />
          <ChartLegend
            series={[
              { label: "Status Quo", color: T.muted, dashed: true },
              { label: "RECLAIM", color: T.gold, highlight: true },
            ]}
          />
        </ChartCard>

        <ChartCard
          title="Effective Tax Rate (%)"
          subtitle="Reclaim vs Status Quo"
        >
          <LineSeries
            xLabels={HORIZON_LABELS}
            series={[
              {
                label: "Status Quo",
                color: T.muted,
                values: h.effRate.sq,
                dashed: true,
              },
              {
                label: "RECLAIM",
                color: T.gold,
                values: h.effRate.rcl,
                highlight: true,
              },
            ]}
            height={220}
            formatY={(v) => `${v.toFixed(1)}%`}
            ariaLabel={`${h.bracket} effective tax rate`}
          />
          <ChartLegend
            series={[
              { label: "Status Quo", color: T.muted, dashed: true },
              { label: "RECLAIM", color: T.gold, highlight: true },
            ]}
          />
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
          title="Annual Advantage vs Status Quo"
          subtitle={`${h.advantageDefinition} — Yr 20: +$${Math.round(h.advantage[4])}K/year (computed from the tables above)`}
        >
          <AdvantageBars values={h.advantage} />
        </ChartCard>

        <ChartCard
          title="Year 20 Tax Snapshot"
          subtitle={`${h.yr20Tax.net} — net = sum of the bars`}
        >
          <DivergingBars
            items={h.yr20Tax.breakdown.filter((r) => typeof r.value === "number")}
            ariaLabel={`${h.bracket} Year 20 tax snapshot`}
          />
          <div
            style={{
              marginTop: 14,
              fontFamily: T.fontMono,
              fontSize: 12,
              color: T.muted,
              lineHeight: 1.6,
            }}
          >
            Red = paid · Green = saved through Survival Deduction & Credits
            {h.yr20Tax.breakdown
              .filter((r) => typeof r.value !== "number")
              .map((r) => (
                <div key={r.label} style={{ marginTop: 6, color: T.textDim }}>
                  <LinkifyChapters text={r.label} accent={T.gold} /> — {r.pending} (no value; excluded from the sum)
                </div>
              ))}
          </div>
        </ChartCard>
      </div>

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

function AdvantageBars({ values }) {
  const labels = HORIZON_LABELS;
  const max = Math.max(...values, 1);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 8,
        height: 220,
        position: "relative",
      }}
    >
      {values.map((v, i) => {
        const h = (v / max) * 180;
        return (
          <div
            key={i}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 6,
              position: "relative",
            }}
          >
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 12,
                color: i === values.length - 1 ? T.gold : T.textDim,
                fontWeight: i === values.length - 1 ? 800 : 600,
              }}
            >
              {v > 0 ? `+$${Math.round(v)}K` : v < 0 ? `−$${Math.round(-v)}K` : "$0K"}
            </div>
            <div
              style={{
                width: "60%",
                height: Math.max(2, h),
                background:
                  i === values.length - 1
                    ? T.gold
                    : `linear-gradient(180deg, ${T.gold} 0%, ${T.goldDim} 100%)`,
                opacity: i === 0 ? 0.4 : 1,
                borderRadius: "4px 4px 0 0",
                boxShadow:
                  i === values.length - 1
                    ? "0 -2px 16px rgba(212,175,55,0.45)"
                    : "none",
              }}
            />
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 12,
                color: T.muted,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {labels[i]}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ChartCard({ title, subtitle, children }) {
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 8,
        padding: "24px 26px",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: T.fontMono,
            color: T.gold,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div style={{ color: T.textDim, fontSize: 13, lineHeight: 1.5 }}>
            {subtitle}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

/* ---------- HOUSEHOLD INCOME COMPARISON ---------- */
function NetWorthFinal() {
  const [horizon, setHorizon] = useState(DEFAULT_HORIZON);
  const horizonInfo = getHorizon(horizon);
  const rows = INCOME_BY_HORIZON[horizon];
  const yr20 = INCOME_BY_HORIZON.yr20;
  const beyond = yr20.filter((r) => r.gapK > r.rcl - r.sq).length;
  return (
    <section style={{ padding: "80px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow={`Household Income — Today → ${horizonInfo.long}`}
          title={
            horizon === "yr1"
              ? "Year 1: WES, Survival Deduction, and CDCTC start raising every bracket — even before FCT and SRA fully kick in."
              : horizon === "yr5"
              ? "Year 5: WES raise credits and the FCT compound; domestic-production support runs as a capped appropriation. Reclaim incomes are pulling away from the status quo. [DRAFT]"
              : horizon === "yr10"
              ? "Year 10: Wage-driven recovery in full effect. Reclaim incomes 25–35% above status quo across the board. [DRAFT]"
              : `Year 20: Every bracket earns more under Reclaim — and the cost-side wins (FCT-free necessities, healthcare reform, tax cuts) push the discretionary-income gap beyond the raw income gap in ${beyond} of ${yr20.length} brackets.`
          }
          intro={`Read each row as: starting income today (grey), Status Quo at ${horizonInfo.long} (red), Reclaim at ${horizonInfo.long} (gold). The trailing badge is the ${INCOME_BADGE_DEFINITION}; it includes cost-side wins as well as the raw RCL − SQ income delta. ${UNSCORED_SUBTITLE}`}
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
            {horizonInfo.long} · {horizonInfo.desc}
          </div>
          <HorizonToggle value={horizon} onChange={setHorizon} />
        </div>
        <div
          style={{
            marginTop: 24,
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            padding: "20px 28px 24px",
          }}
        >
          <IncomeBars
            rows={rows}
            horizonLabel={horizonInfo.long}
            ariaLabel={`Household income comparison at ${horizonInfo.long} — five brackets`}
          />
        </div>
        <div
          style={{
            marginTop: 18,
            display: "flex",
            justifyContent: "center",
            gap: 22,
            flexWrap: "wrap",
            fontSize: 12,
            color: T.muted,
            fontFamily: T.fontMono,
          }}
        >
          <LegendDot color={T.muted} label="Today (baseline income)" />
          <LegendDot color={T.crimsonHi} label="Status Quo at horizon" />
          <LegendDot color={T.gold} label="Reclaim at horizon" />
        </div>
      </div>
    </section>
  );
}

function LegendDot({ color, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span
        style={{
          width: 14,
          height: 8,
          background: color,
          borderRadius: 2,
          display: "inline-block",
        }}
      />
      <span>{label}</span>
    </div>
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
            fontFamily: T.fontMono,
            fontSize: 12,
            fontWeight: 700,
            color: T.gold,
            letterSpacing: "0.18em",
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
          The platform works on BOTH sides of the ledger simultaneously: you earn more AND things cost less.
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
            Every household bracket sees improvement under Reclaim in these
            projections — from low-income single parents to high earners. The
            gains compound over time as structural reforms mature. {WIN_COUNTS.methodology}
          </p>
          <p style={{ margin: 0 }}>
            Household necessity spending anchored to BLS Consumer Expenditure
            Survey 2023. Reclaim cost reductions applied per-chapter
            trajectories with CAGRs of 2.5–3.5% (Reclaim projection, unscored).
            Status quo uses the CBO Feb 2026 baseline (real wages about +0.7%/yr
            = ECI wages ÷ CPI-U; CPI-U 2.3% over 2031–36). Tax calculations
            trace to specific credits, deductions, and rate schedules per
            chapter; the v3 per-child Survival Deduction (Ch 16) and the
            Legacy-and-Floor Charge (Ch 32) are not yet scored into the tables.{" "}
            {SRA.returnsNote}
          </p>
          <p style={{ margin: 0 }}>
            Every baseline value on this page cites CBO (Feb 2026), CMS, KFF,
            Census, Pew or JCHS under its chart. Party and Reclaim columns are
            Reclaim projections, unscored; every count, total and headline is
            computed from one data table (src/data/projections), never typed
            twice. Where a value has no source yet, the page shows [TO FILL].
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
          fontFamily: T.fontMono,
          color: T.gold,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.2em",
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
          letterSpacing: "-0.02em",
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
