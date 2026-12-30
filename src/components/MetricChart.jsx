import React from "react";
import { T } from "../styles/theme.js";
import { PLATFORMS, PLATFORM_STYLE, DRAWN_PLATFORMS, PARTY_PLATFORMS, PARTY_NUMERIC_SHOWN, PARTY_SOURCE_LINE } from "../data/analysis.js";
import { gradeFor, GRADE_SOURCE } from "../data/projections/party-direction.js";
import { LineSeries, ChartFigure, ModelPending, DirectionChip, seriesTable } from "./charts.jsx";
import LinkifyChapters from "./LinkifyChapters.jsx";

const platformOf = (key) => PLATFORMS.find((p) => p.key === key);
const PARTY_LONG = { gop: "Republican", dem: "Democratic", lib: "Libertarian", soc: "Socialist/DSA" };
const isParty = (key) => PARTY_PLATFORMS.includes(key);

// Low/high arrays for LineSeries from a per-horizon band list; null when the
// platform has no band at any horizon.
function bandArrays(bands) {
  if (!bands || !bands.some(Boolean)) return null;
  return { low: bands.map((b) => (b ? b.low : null)), high: bands.map((b) => (b ? b.high : null)) };
}

// One party series for either chart family: thin dashed line in the party
// colour with its own marker shape (PLATFORM_STYLE), the cautious–as-designed
// band, and `sparse` so the line joins the modeled horizons (Today, Yr 10,
// Yr 20 for non-fiscal metrics) across the unmodeled Yr 1 / Yr 5, which stay
// null in the table and the tooltip.
function partySeries(pKey, values, bands) {
  const platform = platformOf(pKey);
  const st = PLATFORM_STYLE[pKey];
  return {
    key: pKey,
    label: `${PARTY_LONG[pKey]} (party model)`,
    tooltipLabel: PARTY_LONG[pKey],
    endLabel: platform.label.replace(".", ""),
    color: platform.color,
    values,
    dash: st.dash,
    marker: st.marker,
    width: st.width,
    estimate: true,
    sparse: true,
    band: bandArrays(bands),
  };
}

// Series for one FISCAL_METRICS entry (analysis.js): baseline solid/circle,
// Reclaim thick dashed/diamond with its model band, any second Reclaim path
// dotted/ring and sparse, and the four party lines (PARTY_NUMERIC_SHOWN) with
// their bands. A platform with no number at any horizon is not drawn.
export function metricLineSeries(metric) {
  const out = [];
  for (const pKey of DRAWN_PLATFORMS) {
    const platform = platformOf(pKey);
    const st = PLATFORM_STYLE[pKey];
    const isReclaim = pKey === "rcl";
    const isBaseline = pKey === "cbo";
    const values = metric.series.map((d) => d[pKey]);
    if (values.every((v) => v == null)) continue;
    if (isParty(pKey)) {
      // Today is shared by every platform; a party with nothing after it
      // (inflation: no party channel) has no line.
      if (values.slice(1).every((v) => v == null)) continue;
      out.push(partySeries(pKey, values, metric.bands?.[pKey]));
      continue;
    }
    const band = isReclaim && metric.band && metric.band.some(Boolean)
      ? { low: metric.band.map((b) => (b ? b.low : null)), high: metric.band.map((b) => (b ? b.high : null)) }
      : null;
    out.push({
      key: pKey,
      label: isBaseline ? metric.baselineLabel || platform.label : platform.label,
      endLabel: isBaseline ? "Baseline" : isReclaim ? "Reclaim" : platform.label,
      color: platform.color,
      values,
      dash: isReclaim ? "dash" : st.dash,
      marker: st.marker,
      width: st.width,
      highlight: isReclaim,
      estimate: isReclaim && metric.estimate,
      band,
    });
  }
  for (const alt of metric.alt || []) {
    const isBase = alt.platform === "cbo";
    out.push({
      key: alt.key,
      label: alt.label,
      endLabel: isBase ? "Baseline (extrapolated)" : "Reclaim (identified)",
      color: isBase ? platformOf("cbo").color : T.gold,
      values: alt.values,
      dash: "dot",
      marker: "ring",
      width: 2,
      estimate: true,
      sparse: true,
    });
  }
  // Reclaim last so it draws on top.
  return out.sort((a, b) => (a.key === "rcl") - (b.key === "rcl"));
}

// Baseline (solid, circle), the four party lines (dashed, party marker, band)
// and Reclaim (thick dashed, diamond, band, drawn last) for a Trend Atlas
// metric (analysis.js atlasMetric). Party horizons the model does not give
// (Yr 1 / Yr 5 for non-fiscal metrics) stay null.
export function atlasLineSeries(metric) {
  const out = [];
  const cbo = platformOf("cbo");
  const rcl = platformOf("rcl");
  if (!metric.baselinePending) {
    out.push({ key: "cbo", label: metric.baselineLabel, endLabel: "Baseline", color: cbo.color, values: metric.byPlatform[0], dash: "solid", marker: PLATFORM_STYLE.cbo.marker, width: 2 });
  }
  if (PARTY_NUMERIC_SHOWN) {
    PARTY_PLATFORMS.forEach((pKey) => {
      const pi = PLATFORMS.findIndex((p) => p.key === pKey);
      const values = metric.byPlatform[pi];
      // Today is shared by every platform; a party with nothing after it has no line.
      if (values.slice(1).every((v) => v == null)) return;
      out.push(partySeries(pKey, values, metric.bands?.[pi]));
    });
  }
  if (!metric.modelPending) {
    const band = metric.band.some(Boolean) ? { low: metric.band.map((b) => (b ? b.low : null)), high: metric.band.map((b) => (b ? b.high : null)) } : null;
    out.push({ key: "rcl", label: "RECLAIM", endLabel: "Reclaim", color: rcl.color, values: metric.byPlatform[5], dash: "dash", marker: PLATFORM_STYLE.rcl.marker, width: 3, highlight: true, estimate: metric.estimate, band });
  }
  return out;
}

// Direction chips: only when the numeric party columns are switched off.
export function PartyChips({ metricKey, size = "sm" }) {
  if (PARTY_NUMERIC_SHOWN) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, marginTop: 10 }}>
      <span style={{ fontFamily: T.fontSans, fontSize: 13, color: T.muted, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase", marginRight: 4 }}>Parties</span>
      {PARTY_PLATFORMS.map((p) => {
        const pl = platformOf(p);
        return <DirectionChip key={p} party={pl.label.replace(".", "")} partyColor={pl.color} grade={gradeFor(metricKey, p)} long={size === "lg"} />;
      })}
    </div>
  );
}

// The party source line (numeric mode) or the grading note (direction mode).
export const PARTY_FOOTNOTE = PARTY_NUMERIC_SHOWN ? PARTY_SOURCE_LINE : GRADE_SOURCE;

// A complete FISCAL metric chart: line chart (or the Model-pending empty
// state), legend, party lines or chips, source line, numbers table.
export default function MetricChart({ metric, height = 280, showIntro = false, showNote = true, title }) {
  const xLabels = metric.series.map((d) => d.year);
  const series = metricLineSeries(metric);
  const legend = series.map((s) => ({ ...s, label: s.label }));
  const takeaway = `${metric.takeaway}${metric.estimate ? " [estimate]" : ""}`;
  const anyParty = series.some((s) => isParty(s.key));
  return (
    <ChartFigure
      title={title}
      source={metric.sourceLine.replace(/^Sources?:\s*/, "")}
      estimate={metric.estimate}
      legend={metric.modelPending ? null : legend}
      table={metric.modelPending ? null : seriesTable(xLabels, series, metric.formatValue)}
      tableCaption={`${metric.label} — values by horizon`}
      footnote={
        <>
          {showIntro && <p style={{ margin: "0 0 8px", color: T.textDim, fontSize: 13 }}><LinkifyChapters text={metric.intro} accent={T.gold} /></p>}
          {showNote && <LinkifyChapters text={metric.note} accent={T.gold} />}
          {(!PARTY_NUMERIC_SHOWN || anyParty) && <div style={{ marginTop: 6 }}>{PARTY_FOOTNOTE}</div>}
        </>
      }
    >
      {metric.modelPending ? (
        <ModelPending
          title="Model pending"
          reason={metric.pendingReason ? metric.pendingReason.replace(/^\[TO FILL — |\]$/g, "") : "No scored model yet"}
          height={Math.max(220, height - 40)}
          ariaLabel={`${metric.label}: model pending — no series is drawn`}
        />
      ) : (
        <LineSeries
          key={metric.key}
          xLabels={xLabels}
          series={series}
          height={height}
          yMin={metric.yMin}
          yMax={metric.yMax}
          formatY={metric.formatY}
          ariaLabel={takeaway}
        />
      )}
      <PartyChips metricKey={metric.scoreboardKey || metric.key} />
    </ChartFigure>
  );
}
