import React, { useState, useRef, useCallback, useEffect, useId, useMemo } from "react";
import { T } from "../styles/theme.js";

// Chart primitives (Public Ledger design system, Dec 2026 redesign).
//
// Rules every chart here follows (household rollup brief §6):
//  1. Estimates look different from data: official series are solid lines or
//     bars; Reclaim estimates are dashed lines or hatched bars, with a shaded
//     low–high band where the model gives a range, and "[estimate]" in the
//     legend and the aria-label.
//  2. A source line sits under every chart (ChartFigure, ≥12px, --fg-muted).
//  3. Colour is never the only cue: each series has a dash pattern and a
//     marker shape; line ends are labelled directly; the legend is a backup.
//  4. Mobile (390px): charts are full width, ≥220px tall, no horizontal
//     scroll, labels ≥12px, at most four x-tick labels, tooltips on tap and
//     keyboard focus, hit targets ≥44px.
//  5. Accessible data: role="img" + an aria-label that states the takeaway,
//     and a "Show the numbers" toggle that renders the same data as a table.
//  7. No entrance animation (base.css also honours prefers-reduced-motion).

const FONT_MONO = T.fontMono;
const isNum = (v) => typeof v === "number" && Number.isFinite(v);

function niceStep(range, targetTicks = 5) {
  if (range === 0) return 1;
  const rough = range / targetTicks;
  const mag = Math.pow(10, Math.floor(Math.log10(rough)));
  const norm = rough / mag;
  let step;
  if (norm <= 1.5) step = 1;
  else if (norm <= 3.5) step = 2;
  else if (norm <= 7.5) step = 5;
  else step = 10;
  return step * mag;
}

function niceAxis(values, targetTicks = 5) {
  const rawMax = Math.max(0, ...values);
  const rawMin = Math.min(0, ...values);
  if (rawMax === rawMin) return { lo: 0, hi: 1, step: 1 };
  const step = niceStep(rawMax - rawMin, targetTicks);
  const lo = Math.floor(rawMin / step) * step;
  const hi = Math.ceil(rawMax / step) * step;
  return { lo, hi, step };
}

// Container width (px) via ResizeObserver; `fallback` for SSR / first paint.
function useWidth(ref, fallback = 600) {
  const [w, setW] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver((entries) => {
      const cw = entries[0]?.contentRect?.width;
      if (cw) setW(Math.round(cw));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

// CSS hatch used for estimate bars (never colour alone: the hatch is the cue).
export const hatch = (color, bg = "transparent") =>
  `repeating-linear-gradient(135deg, ${color} 0 5px, ${bg} 5px 9px)`;

const DASH = {
  solid: "none",
  dash: "7 5",
  dot: "2 5",
};
const dashFor = (s) => (s.dash ? DASH[s.dash] || "none" : s.dashed ? DASH.dash : "none");

// Marker shapes, drawn at (x, y) with half-size r.
function Marker({ shape = "circle", x, y, r = 4, color, active }) {
  const stroke = T.bg;
  const sw = active ? 2 : 1.25;
  switch (shape) {
    case "diamond":
      return <polygon points={`${x},${y - r - 1} ${x + r + 1},${y} ${x},${y + r + 1} ${x - r - 1},${y}`} fill={color} stroke={stroke} strokeWidth={sw} />;
    case "square":
      return <rect x={x - r} y={y - r} width={r * 2} height={r * 2} fill={color} stroke={stroke} strokeWidth={sw} />;
    case "triangle":
      return <polygon points={`${x},${y - r - 1} ${x + r + 1},${y + r} ${x - r - 1},${y + r}`} fill={color} stroke={stroke} strokeWidth={sw} />;
    case "cross":
      return (
        <g stroke={color} strokeWidth={active ? 3 : 2.2} strokeLinecap="round">
          <line x1={x - r} y1={y - r} x2={x + r} y2={y + r} />
          <line x1={x - r} y1={y + r} x2={x + r} y2={y - r} />
        </g>
      );
    case "ring":
      return <circle cx={x} cy={y} r={r} fill={T.surface} stroke={color} strokeWidth={active ? 3 : 2.2} />;
    default:
      return <circle cx={x} cy={y} r={r} fill={color} stroke={stroke} strokeWidth={sw} />;
  }
}

// Legend swatch for a series (line sample with dash + marker, or a hatched
// block for bars) — the same cues as the plot, so the legend reads without
// colour.
export function Swatch({ series }) {
  const s = series;
  const color = s.color;
  if (s.bar) {
    return (
      <span
        aria-hidden="true"
        style={{
          width: 16,
          height: 12,
          borderRadius: 2,
          display: "inline-block",
          flexShrink: 0,
          background: s.hatched || s.estimate ? hatch(color) : color,
          border: `1px solid ${color}`,
        }}
      />
    );
  }
  return (
    <svg aria-hidden="true" width="28" height="12" viewBox="0 0 28 12" style={{ flexShrink: 0, overflow: "visible" }}>
      <line x1="0" y1="6" x2="28" y2="6" stroke={color} strokeWidth={s.highlight ? 3 : 2} strokeDasharray={dashFor(s)} strokeLinecap="round" />
      <Marker shape={s.marker} x={14} y={6} r={3.5} color={color} />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// ChartFigure — the frame every chart sits in: optional heading, the chart,
// legend, source line (≥12px, --fg-muted), and "Show the numbers" (a <table>
// of the same data). `table` = { columns: [..], rows: [[..], ..] }.
// ---------------------------------------------------------------------------
export function ChartFigure({
  title,
  subtitle,
  source,
  estimate = false,
  estimateNote,
  legend,
  table,
  tableCaption,
  children,
  footnote,
  compact = false,
}) {
  const [open, setOpen] = useState(false);
  const tid = useId();
  return (
    <figure className="chart-figure" style={{ margin: 0, minWidth: 0 }}>
      {(title || subtitle) && (
        <figcaption style={{ marginBottom: 10 }}>
          {title && (
            <div style={{ fontFamily: T.fontSans, fontSize: 13, fontWeight: 800, color: T.gold, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {title}
              {estimate && <span style={{ color: T.muted, fontWeight: 600, marginLeft: 8, letterSpacing: "0.06em", textTransform: "none" }}>[estimate]</span>}
            </div>
          )}
          {subtitle && <div style={{ color: T.textDim, fontSize: 13, lineHeight: 1.5, marginTop: 4 }}>{subtitle}</div>}
        </figcaption>
      )}
      {children}
      {legend && legend.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <ChartLegend series={legend} />
        </div>
      )}
      <div
        style={{
          marginTop: compact ? 8 : 12,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "6px 16px",
        }}
      >
        <p className="chart-source" style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: "var(--fg-muted)", flex: "1 1 240px", minWidth: 0 }}>
          Source: {source}
          {estimate && estimateNote ? ` ${estimateNote}` : ""}
        </p>
        {table && (
          <button
            type="button"
            className="chart-numbers-toggle"
            aria-expanded={open}
            aria-controls={tid}
            onClick={() => setOpen((v) => !v)}
            style={{
              minHeight: 44,
              padding: "10px 14px",
              background: "transparent",
              border: `1px solid ${T.borderStrong}`,
              borderRadius: 6,
              color: T.text,
              fontFamily: T.fontSans,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            {open ? "Hide the numbers" : "Show the numbers"}
          </button>
        )}
      </div>
      {table && open && (
        <div id={tid} style={{ marginTop: 10, overflowX: "auto" }}>
          <table className="chart-table" style={{ borderCollapse: "collapse", width: "100%", fontSize: 13, fontFamily: FONT_MONO, color: T.textDim }}>
            <caption style={{ textAlign: "left", color: T.muted, padding: "4px 0 8px", fontSize: 13 }}>{tableCaption || title || "Chart data"}</caption>
            <thead>
              <tr>
                {table.columns.map((c, i) => (
                  <th key={i} scope="col" style={{ textAlign: i === 0 ? "left" : "right", padding: "6px 8px", borderBottom: `1px solid ${T.borderStrong}`, color: T.text, fontWeight: 800, whiteSpace: "nowrap" }}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((cell, ci) =>
                    ci === 0 ? (
                      <th key={ci} scope="row" style={{ textAlign: "left", padding: "6px 8px", borderBottom: `1px solid ${T.border}`, color: T.text, fontWeight: 700 }}>
                        {cell}
                      </th>
                    ) : (
                      <td key={ci} style={{ textAlign: "right", padding: "6px 8px", borderBottom: `1px solid ${T.border}`, whiteSpace: "nowrap" }}>
                        {cell == null || cell === "" ? "—" : cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {footnote && <div style={{ marginTop: 10, fontSize: 13, lineHeight: 1.6, color: T.muted }}>{footnote}</div>}
    </figure>
  );
}

// Build the "Show the numbers" table for a set of line series.
export function seriesTable(xLabels, series, fmt, { bandLabel = "range" } = {}) {
  const f = (v) => (isNum(v) ? (fmt ? fmt(v) : String(v)) : null);
  const rows = [];
  for (const s of series) {
    rows.push([s.label + (s.estimate ? " [estimate]" : ""), ...s.values.map(f)]);
    if (s.band) {
      rows.push([`${s.label} ${bandLabel} (low)`, ...s.band.low.map(f)]);
      rows.push([`${s.label} ${bandLabel} (high)`, ...s.band.high.map(f)]);
    }
  }
  return { columns: ["Series", ...xLabels], rows };
}

// ---------------------------------------------------------------------------
// ModelPending — the empty state for a metric with no model yet. Same frame
// and height as a chart so the layout does not jump.
// ---------------------------------------------------------------------------
export function ModelPending({ title = "Model pending", reason, height = 220, ariaLabel }) {
  return (
    <div
      role="img"
      aria-label={ariaLabel || `${title}: ${reason || "no series is drawn"}`}
      style={{
        minHeight: height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 24,
        border: `1px dashed ${T.borderStrong}`,
        borderRadius: 8,
        background: hatch("rgba(255,255,255,0.03)"),
      }}
    >
      <div style={{ fontFamily: T.fontSans, fontSize: 14, fontWeight: 800, color: T.text, letterSpacing: "0.08em", textTransform: "uppercase" }}>{title}</div>
      {reason && <div style={{ marginTop: 8, fontSize: 13, lineHeight: 1.5, color: T.textDim, maxWidth: 480 }}>{reason}</div>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// BarGroup — one bar per series entry. `hatched`/`estimate` draws the bar as
// a hatch (estimate), `highlight` marks the Reclaim bar. Value labels are
// always visible (the tooltip is a convenience, not the only reading).
// ---------------------------------------------------------------------------
export function BarGroup({
  series,           // [{ label, value, color, highlight?, estimate?, hatched? }]
  height = 220,
  unit = "",
  formatValue,
  ariaLabel,
}) {
  const [activeBar, setActiveBar] = useState(null);
  const values = series.map((s) => s.value).filter(isNum);
  const dataMax = Math.max(0, ...values);
  const dataMin = Math.min(0, ...values);
  const range = (dataMax - dataMin) || 1;

  const barArea = Math.max(height, 220) - 56;
  const zeroY = dataMax <= 0 ? 0 : (dataMax / range) * barArea;
  const hasNeg = dataMin < 0;
  const w = 100 / series.length;

  const fmtV = (v) => (formatValue ? formatValue(v) : `${v}${unit}`);

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      style={{ position: "relative", height: Math.max(height, 220), paddingBottom: 36 }}
      onMouseLeave={() => setActiveBar(null)}
    >
      {hasNeg && (
        <div style={{ position: "absolute", top: zeroY, left: 0, right: 0, height: 2, background: T.borderStrong, zIndex: 1 }}>
          <span style={{ position: "absolute", right: 0, top: -8, fontFamily: FONT_MONO, fontSize: 13, color: T.muted, letterSpacing: "0.08em" }}>0</span>
        </div>
      )}

      <div style={{ display: "flex", gap: 0, height: barArea, position: "relative" }}>
        {series.map((s, i) => {
          const isNeg = s.value < 0;
          const barH = isNum(s.value) ? (Math.abs(s.value) / range) * barArea : 0;
          const hovered = activeBar === i;
          const est = s.estimate || s.hatched;
          const fill = est ? hatch(s.color) : s.color;

          return (
            <div
              key={i}
              onMouseEnter={() => setActiveBar(i)}
              onClick={() => setActiveBar((a) => (a === i ? null : i))}
              style={{ width: `${w}%`, height: "100%", position: "relative", padding: "0 4px", cursor: "pointer", minWidth: 0 }}
            >
              {hovered && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "rgba(11,18,32,0.96)",
                    border: `1px solid ${T.borderStrong}`,
                    borderRadius: 6,
                    padding: "8px 12px",
                    pointerEvents: "none",
                    zIndex: 10,
                    whiteSpace: "nowrap",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.muted, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>
                    {s.label}
                    {est ? " [estimate]" : ""}
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: T.text, fontWeight: 800 }}>{isNum(s.value) ? fmtV(s.value) : "pending"}</div>
                </div>
              )}

              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  top: isNeg ? zeroY + barH + 4 : zeroY - barH - 18,
                  fontFamily: FONT_MONO,
                  fontSize: 13,
                  color: s.highlight ? T.gold : T.textDim,
                  fontWeight: s.highlight ? 800 : 600,
                  whiteSpace: "nowrap",
                  zIndex: 2,
                }}
              >
                {isNum(s.value) ? fmtV(s.value) : "pending"}
                {est && <span style={{ color: T.muted, fontWeight: 600 }}> est.</span>}
              </div>

              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  top: isNeg ? zeroY : zeroY - barH,
                  width: "78%",
                  maxWidth: 56,
                  height: Math.max(barH, 2),
                  background: fill,
                  border: est ? `1.5px solid ${s.color}` : "none",
                  boxSizing: "border-box",
                  borderRadius: isNeg ? "0 0 4px 4px" : "4px 4px 0 0",
                  outline: hovered || s.highlight ? `2px solid ${s.highlight ? T.gold : T.text}` : "none",
                  outlineOffset: 1,
                  opacity: activeBar !== null && !hovered ? 0.6 : 1,
                }}
              />

              <div
                style={{
                  position: "absolute",
                  top: barArea + 6,
                  left: 2,
                  right: 2,
                  textAlign: "center",
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  lineHeight: 1.2,
                  color: hovered || s.highlight ? T.gold : T.muted,
                  fontWeight: hovered || s.highlight ? 800 : 600,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  overflowWrap: "anywhere",
                }}
              >
                {s.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// LineSeries — multi-series line chart. Each series:
//   { label, color, values[], dash: "solid"|"dash"|"dot", marker, width,
//     highlight, estimate, band: { low[], high[] }, sparse, endLabel }
// `dashed: true` (legacy) = dash. Nulls break the line unless `sparse`.
// ---------------------------------------------------------------------------
export function LineSeries({
  xLabels,
  series,
  height = 240,
  yUnit = "",
  yMin,
  yMax,
  formatY,
  highlightIdx: externalHighlight,
  ariaLabel,
  compactTicks = ["Today", "Yr 5", "Yr 10", "Yr 20"],
}) {
  const [activeIdx, setActiveIdx] = useState(null);
  const [focused, setFocused] = useState(false);
  const wrapRef = useRef(null);
  const patternId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const W = useWidth(wrapRef, 600);
  const compact = W < 520;

  const hIdx = activeIdx ?? externalHighlight;

  const allVals = series.flatMap((s) => [...s.values, ...(s.band ? [...s.band.low, ...s.band.high] : [])]).filter(isNum);
  const axis = niceAxis(allVals);
  const _yMax = yMax ?? axis.hi;
  const _yMin = yMin ?? axis.lo;
  const range = _yMax - _yMin || 1;

  const H = Math.max(height, 220);
  const padL = compact ? 46 : 56;
  // Right gutter holds the direct end labels ("Reclaim 75.6% ·est"): size it
  // from the longest label at ~7.4px per mono character, capped.
  const longestEnd = series.reduce((m, s) => {
    let li = -1;
    for (let i = s.values.length - 1; i >= 0; i--) if (isNum(s.values[i])) { li = i; break; }
    if (li < 0) return m;
    const txt = `${s.endLabel || s.label} ${formatY ? formatY(s.values[li]) : `${s.values[li]}${yUnit}`}${s.estimate ? " ·est" : ""}`;
    return Math.max(m, txt.length);
  }, 0);
  const padR = compact ? 14 : Math.min(260, 30 + Math.round(longestEnd * 7.4));
  const padT = 18;
  const padB = 34;
  const innerW = Math.max(40, W - padL - padR);
  const innerH = H - padT - padB;
  const n = xLabels.length;

  const x = (i) => padL + (i / (n - 1)) * innerW;
  // Values well beyond a fixed axis (more than 2% of its range) are pinned
  // to its edge and flagged "off scale" (Socialist/DSA debt passes 200% of
  // GDP on a 200% axis); the table and tooltip keep the real number. A hair
  // outside the axis still draws where it falls.
  const offTol = range * 0.02;
  const offScale = (v) => (isNum(v) ? (v > _yMax + offTol ? "above" : v < _yMin - offTol ? "below" : null) : null);
  const clampV = (v) => (offScale(v) ? Math.min(Math.max(v, _yMin), _yMax) : v);
  const y = (v) => padT + innerH - ((clampV(v) - _yMin) / range) * innerH;

  const tickVals = [];
  const step = niceStep(range, 5);
  for (let v = Math.ceil(_yMin / step) * step; v <= _yMax + step * 0.001; v += step) tickVals.push(Math.round(v * 1e6) / 1e6);
  if (!tickVals.length) tickVals.push(_yMin, _yMax);

  const fmtVal = useCallback(
    (v) => {
      const clean = Number.isInteger(v) ? v : Math.round(v * 100) / 100;
      return formatY ? formatY(clean) : `${clean}${yUnit}`;
    },
    [formatY, yUnit],
  );

  const colW = innerW / (n - 1 || 1);
  const showTick = (lbl) => !compact || compactTicks.includes(lbl) || n <= 4;

  // Direct end labels, de-overlapped (min 15px apart).
  const endLabels = useMemo(() => {
    if (compact) return [];
    const items = series
      .map((s, si) => {
        let li = -1;
        for (let i = s.values.length - 1; i >= 0; i--) if (isNum(s.values[i])) { li = i; break; }
        if (li < 0) return null;
        return { si, s, i: li, yv: y(s.values[li]), text: `${s.endLabel || s.label} ${fmtVal(s.values[li])}${offScale(s.values[li]) ? " (off scale)" : ""}` };
      })
      .filter(Boolean)
      .sort((a, b) => a.yv - b.yv);
    for (let k = 1; k < items.length; k++) if (items[k].yv - items[k - 1].yv < 15) items[k].yv = items[k - 1].yv + 15;
    for (let k = items.length - 1; k >= 0; k--) {
      const maxY = H - padB - 2 - (items.length - 1 - k) * 15;
      if (items[k].yv > maxY) items[k].yv = maxY;
    }
    return items;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [series, compact, W, H, _yMin, _yMax]);

  const activeRows = activeIdx !== null
    ? [...series]
        .map((s, si) => ({ ...s, _si: si }))
        .sort((a, b) => (isNum(b.values[activeIdx]) ? b.values[activeIdx] : -Infinity) - (isNum(a.values[activeIdx]) ? a.values[activeIdx] : -Infinity))
    : [];

  const move = (d) => setActiveIdx((i) => Math.max(0, Math.min(n - 1, (i == null ? n - 1 : i) + d)));
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
    else if (e.key === "Home") { e.preventDefault(); setActiveIdx(0); }
    else if (e.key === "End") { e.preventDefault(); setActiveIdx(n - 1); }
    else if (e.key === "Escape") { setActiveIdx(null); }
  };

  const tooltipLeftPct = activeIdx !== null ? (x(activeIdx) / W) * 100 : 0;
  const liveText = activeIdx !== null
    ? `${xLabels[activeIdx]}: ${activeRows.map((s) => `${s.label} ${isNum(s.values[activeIdx]) ? fmtVal(s.values[activeIdx]) : "pending"}`).join(", ")}`
    : "";

  return (
    <div
      ref={wrapRef}
      className="chart-line"
      role="group"
      aria-label={`${ariaLabel}. Chart; use left and right arrow keys to read values by year.`}
      tabIndex={0}
      style={{ position: "relative", outline: "none", minWidth: 0 }}
      onMouseLeave={() => { if (!focused) setActiveIdx(null); }}
      onFocus={() => { setFocused(true); if (activeIdx == null) setActiveIdx(n - 1); }}
      onBlur={() => { setFocused(false); setActiveIdx(null); }}
      onKeyDown={onKeyDown}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        height={H}
        role="img"
        aria-label={ariaLabel}
        style={{ display: "block", cursor: "crosshair", overflow: "visible" }}
      >
        <defs>
          {/* One hatch per banded series, in that series' colour, so a party band never reads as Reclaim's. */}
          {series.map((s, si) =>
            s.band ? (
              <pattern key={si} id={`hatch-${patternId}-${si}`} patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="8" stroke={s.color} strokeWidth="2" opacity="0.45" />
              </pattern>
            ) : null,
          )}
        </defs>

        {tickVals.map((v, i) => (
          <g key={`y${i}`}>
            <line x1={padL} y1={y(v)} x2={W - padR} y2={y(v)} stroke={T.border} strokeWidth={1} />
            <text x={padL - 8} y={y(v) + 4} fill={T.muted} fontSize={13} fontFamily={FONT_MONO} textAnchor="end">
              {fmtVal(v)}
            </text>
          </g>
        ))}

        {typeof hIdx === "number" && hIdx >= 0 && hIdx < n && (
          <line x1={x(hIdx)} y1={padT} x2={x(hIdx)} y2={H - padB} stroke={T.gold} strokeWidth={1} strokeDasharray="3 3" opacity={0.6} />
        )}

        {xLabels.map((lbl, i) => {
          const active = i === hIdx;
          if (!showTick(lbl) && !active) return <line key={`xt${i}`} x1={x(i)} y1={H - padB} x2={x(i)} y2={H - padB + 4} stroke={T.border} />;
          return (
            <text
              key={`x${i}`}
              x={x(i)}
              y={H - 12}
              fill={active ? T.gold : T.muted}
              fontSize={13}
              fontFamily={T.fontSans}
              textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"}
              letterSpacing="0.06em"
              fontWeight={active ? 800 : 600}
            >
              {lbl.toUpperCase()}
            </text>
          );
        })}

        {/* Bands first so lines draw on top. */}
        {series.map((s, si) => {
          if (!s.band) return null;
          const pts = s.band.low.map((lo, i) => (isNum(lo) && isNum(s.band.high[i]) ? i : null)).filter((i) => i !== null);
          if (pts.length === 0) return null;
          // Anchor the band on the central line where only one side is known.
          const anchor = pts.length === 1 ? s.values.findIndex((v, i) => isNum(v) && i < pts[0]) : -1;
          const idxs = anchor >= 0 ? [anchor, ...pts] : pts;
          const upper = idxs.map((i) => `${x(i)},${y(i === anchor ? s.values[i] : s.band.high[i])}`);
          const lower = idxs.slice().reverse().map((i) => `${x(i)},${y(i === anchor ? s.values[i] : s.band.low[i])}`);
          return (
            <g key={`band${si}`}>
              <polygon points={[...upper, ...lower].join(" ")} fill={s.color} opacity={s.highlight ? 0.14 : 0.08} />
              <polygon points={[...upper, ...lower].join(" ")} fill={`url(#hatch-${patternId}-${si})`} opacity={s.highlight ? 0.5 : 0.3} />
              <polyline points={upper.join(" ")} fill="none" stroke={s.color} strokeWidth={1} strokeDasharray="2 4" opacity={s.highlight ? 0.7 : 0.45} />
              <polyline points={lower.join(" ")} fill="none" stroke={s.color} strokeWidth={1} strokeDasharray="2 4" opacity={s.highlight ? 0.7 : 0.45} />
            </g>
          );
        })}

        {series.map((s, si) => {
          let pen = false;
          const path = s.values
            .map((v, i) => {
              if (!isNum(v)) { if (!s.sparse) pen = false; return ""; }
              const cmd = pen ? "L" : "M";
              pen = true;
              return `${cmd} ${x(i)} ${y(v)}`;
            })
            .filter(Boolean)
            .join(" ");
          const sw = s.width || (s.highlight ? 3 : 1.8);
          return (
            <g key={si}>
              <path d={path} stroke={s.color} strokeWidth={sw} fill="none" strokeDasharray={dashFor(s)} strokeLinejoin="round" strokeLinecap="round" opacity={s.highlight ? 1 : 0.9} />
              {s.values.map((v, i) => {
                if (!isNum(v)) return null;
                const active = i === hIdx;
                const off = offScale(v);
                return (
                  <g key={i}>
                    <Marker shape={s.marker} x={x(i)} y={y(v)} r={active ? (s.highlight ? 6 : 5) : s.highlight ? 4.5 : 3.5} color={s.color} active={active} />
                    {off && (
                      <text x={x(i)} y={off === "above" ? y(v) - 8 : y(v) + 16} fill={s.color} fontSize={11} fontFamily={FONT_MONO} fontWeight={800} textAnchor="middle">
                        {off === "above" ? "▲" : "▼"} {fmtVal(v)}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {endLabels.map((e) => (
          <g key={`el${e.si}`}>
            <Marker shape={e.s.marker} x={x(e.i) + 12} y={e.yv} r={3.5} color={e.s.color} />
            <text x={x(e.i) + 20} y={e.yv + 4} fill={e.s.highlight ? T.gold : T.textDim} fontSize={13} fontFamily={FONT_MONO} fontWeight={e.s.highlight ? 800 : 600}>
              {e.text}
              {e.s.estimate ? " ·est" : ""}
            </text>
          </g>
        ))}

        {xLabels.map((_lbl, i) => (
          <rect
            key={`hit${i}`}
            x={i === 0 ? padL - 8 : x(i) - colW / 2}
            y={padT}
            width={i === 0 || i === n - 1 ? colW / 2 + 8 : colW}
            height={innerH}
            fill="transparent"
            onMouseEnter={() => setActiveIdx(i)}
            onClick={() => setActiveIdx((a) => (a === i ? null : i))}
          />
        ))}
      </svg>

      <span className="sr-only" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        {focused ? liveText : ""}
      </span>

      {activeIdx !== null && (
        <div
          style={{
            position: "absolute",
            left: `${tooltipLeftPct}%`,
            top: 8,
            transform: tooltipLeftPct > 70 ? "translateX(-100%)" : tooltipLeftPct < 30 ? "translateX(0)" : "translateX(-50%)",
            background: "rgba(11,18,32,0.96)",
            border: `1px solid ${T.borderStrong}`,
            borderRadius: 6,
            padding: "10px 14px",
            pointerEvents: "none",
            zIndex: 10,
            minWidth: 160,
            maxWidth: "min(340px, 92vw)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          }}
        >
          <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.gold, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700, marginBottom: 8, paddingBottom: 6, borderBottom: `1px solid ${T.border}` }}>
            {xLabels[activeIdx]}
          </div>
          {activeRows.map((s) => (
            <div key={s._si} style={{ display: "flex", alignItems: "center", gap: 8, padding: "3px 0" }}>
              <Swatch series={s} />
              <span style={{ fontFamily: T.fontSans, fontSize: 13, color: s.highlight ? T.gold : T.textDim, fontWeight: s.highlight ? 800 : 600, flex: 1 }}>
                {s.tooltipLabel || s.label}
                {s.estimate ? " [est.]" : ""}
              </span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: s.highlight ? T.gold : T.text, fontWeight: 800 }}>
                {isNum(s.values[activeIdx]) ? fmtVal(s.values[activeIdx]) : "pending"}
                {s.band && isNum(s.band.low[activeIdx]) && isNum(s.band.high[activeIdx]) ? (
                  <span style={{ color: T.muted, fontWeight: 600 }}> ({fmtVal(s.band.low[activeIdx])}–{fmtVal(s.band.high[activeIdx])})</span>
                ) : null}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ChartLegend — wraps above/below the plot; each entry shows the same dash +
// marker (or hatch) as the plot and the word "[estimate]" where it applies.
// ---------------------------------------------------------------------------
export function ChartLegend({ series }) {
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexWrap: "wrap",
        gap: "8px 18px",
        fontFamily: T.fontSans,
        fontSize: 13,
        color: T.muted,
      }}
    >
      {series.map((s, i) => (
        <li key={i} style={{ display: "flex", alignItems: "center", gap: 8, color: s.highlight ? T.gold : T.textDim, fontWeight: s.highlight ? 800 : 600, minHeight: 20 }}>
          <Swatch series={s} />
          <span>
            {s.label}
            {s.estimate ? <span style={{ color: T.muted, fontWeight: 600 }}> [estimate]</span> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

// ---------------------------------------------------------------------------
// DivergingBars — horizontal bars around a zero line. Items:
//   { label, value, range?: [lo, hi], color?, estimate?, sub? }
// Negative values draw left of zero, positive right; every bar has a text
// label; `range` draws a whisker. Colours: `positiveColor` / `negativeColor`.
// ---------------------------------------------------------------------------
export function DivergingBars({
  items,
  ariaLabel,
  format,
  positiveColor = T.crimson,
  negativeColor = T.sage,
  positiveText,
  negativeText,
  estimate = false,
  labelWidth = "minmax(84px, 136px)",
  valueWidth = "minmax(76px, 110px)",
}) {
  const fmt = format || ((v) => `${v >= 0 ? "+" : ""}$${v}K`);
  const maxAbs = Math.max(0.01, ...items.flatMap((i) => [Math.abs(i.value ?? 0), ...(i.range ? i.range.map(Math.abs) : [])]));
  const pct = (v) => (Math.abs(v) / maxAbs) * 50;
  const posText = positiveText || positiveColor;
  const negText = negativeText || negativeColor;
  const ref = useRef(null);
  const W = useWidth(ref, 600);
  // Below 480px the label and value sit above a full-width bar.
  const stacked = W < 480;
  return (
    <div ref={ref} role="img" aria-label={ariaLabel} style={{ width: "100%" }}>
      {items.map((it, i) => {
        const pending = !isNum(it.value);
        const pos = (it.value ?? 0) >= 0;
        const color = it.color || (pos ? positiveColor : negativeColor);
        const est = estimate || it.estimate;
        return (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: stacked ? "1fr auto" : `${labelWidth} 1fr ${valueWidth}`,
              gridTemplateAreas: stacked ? '"label value" "bar bar"' : '"label bar value"',
              gap: stacked ? "4px 10px" : 10,
              alignItems: "center",
              marginBottom: stacked ? 14 : 10,
              minHeight: 28,
            }}
          >
            <div style={{ gridArea: "label", fontSize: 13, lineHeight: 1.3, color: T.textDim, textAlign: stacked ? "left" : "right", fontWeight: it.strong ? 800 : 500 }}>
              {it.label}
            </div>
            <div style={{ gridArea: "bar", position: "relative", height: 24, background: T.bg, borderRadius: 3, border: `1px solid ${T.border}` }}>
              <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: T.borderStrong }} />
              {!pending && (
                <div
                  style={{
                    position: "absolute",
                    top: 3,
                    bottom: 3,
                    left: pos ? "50%" : `${50 - pct(it.value)}%`,
                    width: `${Math.max(pct(it.value), 0.4)}%`,
                    background: est ? hatch(color) : color,
                    border: est ? `1px solid ${color}` : "none",
                    boxSizing: "border-box",
                    borderRadius: pos ? "0 3px 3px 0" : "3px 0 0 3px",
                  }}
                />
              )}
              {it.range && isNum(it.range[0]) && isNum(it.range[1]) && (
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "50%",
                    height: 2,
                    marginTop: -1,
                    left: `${50 + (it.range[0] / maxAbs) * 50}%`,
                    width: `${((it.range[1] - it.range[0]) / maxAbs) * 50}%`,
                    background: T.text,
                    borderLeft: `2px solid ${T.text}`,
                    borderRight: `2px solid ${T.text}`,
                    boxShadow: `0 -4px 0 0 transparent`,
                  }}
                >
                  <span style={{ position: "absolute", left: -1, top: -5, width: 2, height: 12, background: T.text }} />
                  <span style={{ position: "absolute", right: -1, top: -5, width: 2, height: 12, background: T.text }} />
                </div>
              )}
            </div>
            <div style={{ gridArea: "value", fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.3, color: pending ? T.muted : pos ? posText : negText, fontWeight: 800, textAlign: stacked ? "right" : "left" }}>
              {pending ? it.pendingText || "Model pending" : fmt(it.value)}
              {it.range && (
                <div style={{ color: T.muted, fontWeight: 600 }}>
                  {fmt(it.range[0])} to {fmt(it.range[1])}
                </div>
              )}
              {it.sub && <div style={{ color: T.muted, fontWeight: 600 }}>{it.sub}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// GroupedDivergingBars — one row per group (e.g. income fifth), several bars
// per row (e.g. Yr 10, Yr 20), negatives left of zero, text labels always.
//   rows: [{ label, bars: [{ key, label, value, color, estimate? }] }]
// ---------------------------------------------------------------------------
export function GroupedDivergingBars({ rows, ariaLabel, format, labelWidth = "minmax(76px, 120px)", valueWidth = "minmax(96px, 150px)" }) {
  const fmt = format || ((v) => `${v >= 0 ? "+" : ""}${v}`);
  const maxAbs = Math.max(0.01, ...rows.flatMap((r) => r.bars.map((b) => Math.abs(b.value ?? 0))));
  const pct = (v) => (Math.abs(v) / maxAbs) * 50;
  const ref = useRef(null);
  const W = useWidth(ref, 600);
  const stacked = W < 480;
  return (
    <div ref={ref} role="img" aria-label={ariaLabel} style={{ width: "100%" }}>
      {rows.map((r, ri) => (
        <div
          key={ri}
          style={{
            display: "grid",
            gridTemplateColumns: stacked ? "1fr auto" : `${labelWidth} 1fr ${valueWidth}`,
            gridTemplateAreas: stacked ? '"label value" "bar bar"' : '"label bar value"',
            gap: stacked ? "4px 10px" : 10,
            alignItems: "center",
            padding: "8px 0",
            borderBottom: ri < rows.length - 1 ? `1px solid ${T.border}` : "none",
          }}
        >
          <div style={{ gridArea: "label", fontSize: 13, fontWeight: 700, color: T.text, textAlign: stacked ? "left" : "right", lineHeight: 1.3 }}>{r.label}</div>
          <div style={{ gridArea: "bar", position: "relative", background: T.bg, borderRadius: 3, border: `1px solid ${T.border}`, padding: "3px 0" }}>
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: T.borderStrong }} />
            {r.bars.map((b, bi) => {
              const pos = (b.value ?? 0) >= 0;
              return (
                <div key={bi} style={{ position: "relative", height: 10, margin: "3px 0" }}>
                  {isNum(b.value) && (
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        bottom: 0,
                        left: pos ? "50%" : `${50 - pct(b.value)}%`,
                        width: `${Math.max(pct(b.value), 0.4)}%`,
                        background: b.estimate ? hatch(b.color) : b.color,
                        border: b.estimate ? `1px solid ${b.color}` : "none",
                        boxSizing: "border-box",
                        borderRadius: pos ? "0 2px 2px 0" : "2px 0 0 2px",
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
          <div style={{ gridArea: "value", fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.35, textAlign: stacked ? "right" : "left" }}>
            {r.bars.map((b, bi) => (
              <div key={bi} style={{ color: T.textDim, fontWeight: 600 }}>
                <span style={{ color: T.muted }}>{b.label} </span>
                <span style={{ color: isNum(b.value) ? (b.value < 0 ? T.redText : T.text) : T.muted, fontWeight: 800 }}>{isNum(b.value) ? fmt(b.value) : "pending"}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// SegmentBar — a single stacked bar with a text count list beneath it (the
// numbers live in the list, never inside a coloured segment, so no small
// text sits on red or on a hatch). segments: [{ key, label, value, color, hatched? }]
// ---------------------------------------------------------------------------
export function SegmentBar({ segments, total, ariaLabel }) {
  const sum = total || segments.reduce((s, x) => s + x.value, 0) || 1;
  return (
    <div role="img" aria-label={ariaLabel}>
      <div style={{ display: "flex", height: 22, borderRadius: 4, overflow: "hidden", border: `1px solid ${T.borderStrong}`, background: T.bg }}>
        {segments.filter((s) => s.value > 0).map((s) => (
          <div
            key={s.key}
            title={`${s.label}: ${s.value}`}
            style={{
              width: `${(s.value / sum) * 100}%`,
              background: s.hatched ? hatch(s.color, T.bg) : s.color,
              borderRight: `1px solid ${T.bg}`,
            }}
          />
        ))}
      </div>
      <ul style={{ listStyle: "none", margin: "10px 0 0", padding: 0, display: "flex", flexWrap: "wrap", gap: "6px 18px", fontFamily: T.fontSans, fontSize: 13, color: T.textDim }}>
        {segments.map((s) => (
          <li key={s.key} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span aria-hidden="true" style={{ width: 14, height: 12, borderRadius: 2, display: "inline-block", background: s.hatched ? hatch(s.color) : s.color, border: `1px solid ${s.color}` }} />
            <span>
              <strong style={{ color: T.text }}>{s.value}</strong> {s.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// DirectionChip — a party's direction grade (better / same / worse / none /
// not yet graded). Text and glyph carry the meaning; the party colour is a
// small swatch only.
// ---------------------------------------------------------------------------
const CHIP_GLYPH = { better: "▲", same: "●", worse: "▼", none: "—", pending: "·" };
const CHIP_TEXT = { better: "better", same: "same", worse: "worse", none: "no position", pending: "not graded" };
export function DirectionChip({ grade, party, partyColor, long = false, title }) {
  const g = grade == null ? "pending" : grade;
  const text = long ? ({ better: "Better than baseline", same: "About the same as baseline", worse: "Worse than baseline", none: "No position", pending: "Not yet graded" })[g] : CHIP_TEXT[g];
  return (
    <span
      className={`dir-chip dir-${g}`}
      role="img"
      aria-label={`${party ? party + ": " : ""}${text}${g === "pending" ? " (official-platform grading pending)" : ""}`}
      title={title}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "3px 8px",
        minHeight: 24,
        borderRadius: 999,
        border: `1px solid ${g === "pending" ? T.border : T.borderStrong}`,
        background: g === "pending" ? "transparent" : T.bg,
        fontFamily: T.fontSans,
        fontSize: 13,
        fontWeight: 700,
        color: g === "pending" ? T.muted : T.textDim,
        letterSpacing: "0.04em",
        whiteSpace: "nowrap",
      }}
    >
      {partyColor && <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 2, background: partyColor, display: "inline-block" }} />}
      <span aria-hidden="true">{CHIP_GLYPH[g]}</span>
      {party && <span>{party}</span>}
      <span style={{ fontWeight: 600 }}>{text}</span>
    </span>
  );
}

// ---------------------------------------------------------------------------
// IncomeBars / CompareBars — Feb 2026 household-table bars. Kept for the
// recompute; the pages switched to GroupedDivergingBars (QUINTILE_NET) and
// ModelPending on 4 Dec 2026 (household rollup). Not removed: the deck's
// earnings series still render in the Analysis household section.
// ---------------------------------------------------------------------------
export function IncomeBars({ rows, horizonLabel = "Yr 20", ariaLabel }) {
  const max = Math.max(1, ...rows.flatMap((r) => [r.today || 0, r.sq || 0, r.rcl || 0]));
  const advNeg = (str) => typeof str === "string" && str.trim().startsWith("-");
  const fmt = (v) => {
    const sign = v < 0 ? "-" : "";
    const abs = Math.abs(v);
    return `${sign}$${abs < 1000 ? `${abs.toFixed(abs < 10 ? 1 : 0)}K` : `${(abs / 1000).toFixed(2)}M`}`;
  };
  return (
    <div role="img" aria-label={ariaLabel}>
      {rows.map((r, i) => {
        const multipleNeg = advNeg(r.multiple);
        const incomeDelta = r.rcl - r.sq;
        return (
          <div key={i} style={{ padding: "20px 0", borderBottom: i < rows.length - 1 ? `1px solid ${T.border}` : "none" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12, gap: 12, flexWrap: "wrap" }}>
              <div style={{ fontWeight: 800, color: T.text, fontSize: 14 }}>{r.label}</div>
              <div style={{ display: "flex", gap: 14, alignItems: "baseline" }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: T.muted, fontWeight: 600, letterSpacing: "0.06em" }}>Income +{fmt(incomeDelta)}</div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: multipleNeg ? T.crimsonHi : T.gold, fontWeight: 900 }}>{r.multiple}</div>
              </div>
            </div>
            <BarRow label="Today" valueLabel={fmt(r.today)} widthPct={(r.today / max) * 100} color={T.muted} opacity={0.6} />
            <BarRow label="Status Quo" sublabel={horizonLabel} valueLabel={fmt(r.sq)} widthPct={(r.sq / max) * 100} color={T.crimsonHi} opacity={0.85} />
            <BarRow label="Reclaim" sublabel={horizonLabel} valueLabel={fmt(r.rcl)} widthPct={(r.rcl / max) * 100} color={T.gold} opacity={1} highlight />
          </div>
        );
      })}
    </div>
  );
}

function BarRow({ label, sublabel, valueLabel, widthPct, color, opacity = 1, highlight }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(90px, 120px) 1fr 84px", gap: 12, alignItems: "center", marginBottom: 6 }}>
      <div style={{ fontFamily: T.fontSans, fontSize: 13, color: highlight ? T.gold : T.muted, fontWeight: highlight ? 800 : 600, letterSpacing: "0.04em", textTransform: "uppercase", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        {label}
        {sublabel && <span style={{ color: T.muted, fontWeight: 600, marginLeft: 6 }}>· {sublabel}</span>}
      </div>
      <div style={{ height: 16, background: T.bg, borderRadius: 3, border: `1px solid ${T.border}`, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${Math.max(widthPct, 0.5)}%`, background: color, opacity }} />
      </div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: highlight ? T.gold : T.textDim, fontWeight: highlight ? 800 : 600, textAlign: "right" }}>{valueLabel}</div>
    </div>
  );
}

export function CompareBars({ rows, height = 28, ariaLabel }) {
  const max = Math.max(0.1, ...rows.flatMap((r) => [Math.max(0, r.sq), Math.max(0, r.rcl)]));
  const advNeg = (str) => typeof str === "string" && str.trim().startsWith("-");
  const fmt = (v) => {
    const sign = v < 0 ? "-" : "";
    const abs = Math.abs(v);
    return `${sign}$${abs < 1000 ? `${abs.toFixed(abs < 10 ? 1 : 0)}K` : `${(abs / 1000).toFixed(1)}M`}`;
  };
  return (
    <div role="img" aria-label={ariaLabel}>
      {rows.map((r, i) => {
        const sqUnderwater = r.sq < 0;
        const rclUnderwater = r.rcl < 0;
        const multipleNeg = advNeg(r.multiple);
        return (
          <div key={i} style={{ padding: "16px 0", borderBottom: i < rows.length - 1 ? `1px solid ${T.border}` : "none" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
              <div style={{ fontWeight: 800, color: T.text, fontSize: 14 }}>{r.label}</div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: multipleNeg ? T.crimsonHi : T.gold, fontWeight: 900 }}>{r.multiple}</div>
            </div>
            <div style={{ position: "relative", height, background: T.bg, borderRadius: 4, overflow: "hidden", border: `1px solid ${T.border}` }}>
              {sqUnderwater ? (
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 6, background: T.crimsonHi }} title={`SQ underwater ${fmt(r.sq)}`} />
              ) : (
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(Math.max(0, r.sq) / max) * 100}%`, background: T.muted, opacity: 0.55 }} />
              )}
              {rclUnderwater ? null : (
                <div style={{ position: "absolute", left: 0, bottom: 0, height: "55%", width: `${(Math.max(0, r.rcl) / max) * 100}%`, background: T.gold }} />
              )}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontFamily: FONT_MONO, fontSize: 13, color: T.muted }}>
              <span style={{ color: sqUnderwater ? T.crimsonHi : T.muted }}>SQ {fmt(r.sq)}{sqUnderwater ? " · underwater" : ""}</span>
              <span style={{ color: rclUnderwater ? T.crimsonHi : T.gold }}>RCL {fmt(r.rcl)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
