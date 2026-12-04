import React, { useState, useRef, useCallback } from "react";
import { T } from "../styles/theme.js";

const FONT_MONO = T.fontMono;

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

export function BarGroup({
  series,           // [{ label, value, color, highlight? }]
  height = 220,
  unit = "",
  formatValue,
  ariaLabel,
}) {
  const [activeBar, setActiveBar] = useState(null);
  const values = series.map((s) => s.value);
  const dataMax = Math.max(0, ...values);
  const dataMin = Math.min(0, ...values);
  const range = (dataMax - dataMin) || 1;

  const barArea = height - 44;
  const zeroY = dataMax <= 0 ? 0 : (dataMax / range) * barArea;
  const hasNeg = dataMin < 0;
  const w = 100 / series.length;

  const fmtV = (v) => (formatValue ? formatValue(v) : `${v}${unit}`);

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      style={{ position: "relative", height, paddingBottom: 24 }}
      onMouseLeave={() => setActiveBar(null)}
    >
      {/* Zero baseline */}
      {hasNeg && (
        <div
          style={{
            position: "absolute",
            top: zeroY,
            left: 0,
            right: 0,
            height: 2,
            background: "rgba(255,255,255,0.28)",
            zIndex: 1,
          }}
        >
          <span
            style={{
              position: "absolute",
              right: 0,
              top: -8,
              fontFamily: FONT_MONO,
              fontSize: 12,
              color: T.muted,
              letterSpacing: "0.08em",
            }}
          >
            0
          </span>
        </div>
      )}

      <div style={{ display: "flex", gap: 0, height: barArea, position: "relative" }}>
        {series.map((s, i) => {
          const isNeg = s.value < 0;
          const barH = (Math.abs(s.value) / range) * barArea;
          const hovered = activeBar === i;

          return (
            <div
              key={i}
              onMouseEnter={() => setActiveBar(i)}
              style={{
                width: `${w}%`,
                height: "100%",
                position: "relative",
                padding: "0 6px",
                cursor: "crosshair",
              }}
            >
              {/* Hover tooltip */}
              {hovered && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "rgba(11,18,32,0.95)",
                    border: `1px solid ${T.borderStrong}`,
                    borderRadius: 6,
                    padding: "8px 12px",
                    pointerEvents: "none",
                    zIndex: 10,
                    whiteSpace: "nowrap",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: T.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>
                    {s.label}
                  </div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: s.color, fontWeight: 800 }}>
                    {fmtV(s.value)}
                  </div>
                </div>
              )}

              {/* Value label — sits just outside the bar end */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  top: isNeg ? zeroY + barH + 4 : zeroY - barH - 18,
                  fontFamily: FONT_MONO,
                  fontSize: 12,
                  color: s.highlight ? T.gold : T.textDim,
                  fontWeight: s.highlight ? 800 : 600,
                  whiteSpace: "nowrap",
                  zIndex: 2,
                }}
              >
                {fmtV(s.value)}
              </div>

              {/* The bar itself */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  top: isNeg ? zeroY : zeroY - barH,
                  width: "78%",
                  maxWidth: 56,
                  height: Math.max(barH, 2),
                  background: s.color,
                  borderRadius: isNeg ? "0 0 4px 4px" : "4px 4px 0 0",
                  boxShadow: hovered
                    ? `0 0 0 2px ${T.gold}, 0 ${isNeg ? "4" : "-4"}px 20px rgba(212,175,55,0.55)`
                    : s.highlight
                      ? `0 0 0 1px ${T.gold}, 0 ${isNeg ? "2" : "-2"}px 16px rgba(212,175,55,0.45)`
                      : "none",
                  transition: "all 0.2s ease",
                  opacity: activeBar !== null && !hovered ? 0.5 : 1,
                }}
              />

              {/* Label at bottom */}
              <div
                style={{
                  position: "absolute",
                  bottom: -22,
                  left: "50%",
                  transform: "translateX(-50%)",
                  fontFamily: FONT_MONO,
                  fontSize: 12,
                  color: hovered ? T.gold : s.highlight ? T.gold : T.muted,
                  fontWeight: hovered || s.highlight ? 800 : 600,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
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

export function LineSeries({
  xLabels,           // ["Today","Yr 1","Yr 5","Yr 10","Yr 20"]
  series,            // [{ label, color, values: [..], dashed?, highlight? }]
  height = 240,
  yUnit = "",
  yMin,              // optional override
  yMax,              // optional override
  formatY,
  highlightIdx: externalHighlight,
  ariaLabel,
}) {
  const [activeIdx, setActiveIdx] = useState(null);
  const wrapRef = useRef(null);

  const hIdx = activeIdx ?? externalHighlight;

  // Null values are [TO FILL] cells: they break the line and draw no point.
  const isNum = (v) => typeof v === "number" && Number.isFinite(v);
  const allVals = series.flatMap((s) => s.values).filter(isNum);
  const axis = niceAxis(allVals);
  const _yMax = yMax ?? axis.hi;
  const _yMin = yMin ?? axis.lo;
  const range = _yMax - _yMin || 1;

  const W = 600;
  const H = height;
  const padL = 54;
  const padR = 16;
  const padT = 16;
  const padB = 36;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const x = (i) => padL + (i / (xLabels.length - 1)) * innerW;
  const y = (v) => padT + innerH - ((v - _yMin) / range) * innerH;

  const tickVals = [];
  for (let v = _yMin; v <= _yMax + axis.step * 0.001; v += axis.step) {
    tickVals.push(Math.round(v * 1e6) / 1e6);
  }

  const fmtVal = useCallback(
    (v) => {
      const clean = Number.isInteger(v) ? v : Math.round(v * 100) / 100;
      return formatY ? formatY(clean) : `${clean}${yUnit}`;
    },
    [formatY, yUnit],
  );

  const colW = innerW / xLabels.length;
  const tooltipLeftPct = activeIdx !== null
    ? ((x(activeIdx)) / W) * 100
    : 0;

  const sorted = activeIdx !== null
    ? [...series]
        .map((s, si) => ({ ...s, _si: si }))
        .sort((a, b) => (isNum(b.values[activeIdx]) ? b.values[activeIdx] : -Infinity) - (isNum(a.values[activeIdx]) ? a.values[activeIdx] : -Infinity))
    : [];

  return (
    <div
      ref={wrapRef}
      style={{ position: "relative" }}
      onMouseLeave={() => setActiveIdx(null)}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={ariaLabel}
        style={{ width: "100%", height: "auto", display: "block", cursor: "crosshair" }}
        preserveAspectRatio="none"
      >
        {tickVals.map((v, i) => (
          <g key={`y${i}`}>
            <line
              x1={padL}
              y1={y(v)}
              x2={W - padR}
              y2={y(v)}
              stroke={T.border}
              strokeWidth={1}
            />
            <text
              x={padL - 8}
              y={y(v) + 4}
              fill={T.muted}
              fontSize={12}
              fontFamily={FONT_MONO}
              textAnchor="end"
            >
              {fmtVal(v)}
            </text>
          </g>
        ))}

        {typeof hIdx === "number" && hIdx >= 0 && hIdx < xLabels.length && (
          <line
            x1={x(hIdx)}
            y1={padT}
            x2={x(hIdx)}
            y2={H - padB}
            stroke={T.gold}
            strokeWidth={1}
            strokeDasharray="3 3"
            opacity={0.45}
          />
        )}

        {xLabels.map((lbl, i) => {
          const active = i === hIdx;
          return (
            <text
              key={`x${i}`}
              x={x(i)}
              y={H - 12}
              fill={active ? T.gold : T.muted}
              fontSize={12}
              fontFamily={FONT_MONO}
              textAnchor="middle"
              letterSpacing="0.06em"
              fontWeight={active ? 800 : 400}
            >
              {lbl.toUpperCase()}
            </text>
          );
        })}

        {series.map((s, si) => {
          let pen = false;
          const path = s.values
            .map((v, i) => {
              if (!isNum(v)) { pen = false; return ""; }
              const cmd = pen ? "L" : "M";
              pen = true;
              return `${cmd} ${x(i)} ${y(v)}`;
            })
            .filter(Boolean)
            .join(" ");
          return (
            <g key={si}>
              <path
                d={path}
                stroke={s.color}
                strokeWidth={s.highlight ? 3 : 1.6}
                fill="none"
                strokeDasharray={s.dashed ? "5 4" : "none"}
                strokeLinejoin="round"
                strokeLinecap="round"
                opacity={s.highlight ? 1 : 0.85}
              />
              {s.values.map((v, i) => {
                if (!isNum(v)) return null;
                const active = i === hIdx;
                return (
                  <circle
                    key={i}
                    cx={x(i)}
                    cy={y(v)}
                    r={active ? (s.highlight ? 6 : 4) : s.highlight ? 4 : 2.5}
                    fill={s.color}
                    stroke={active ? T.bg : T.bg}
                    strokeWidth={active ? 2 : 1}
                  />
                );
              })}
            </g>
          );
        })}

        {/* Invisible hit-area columns for hover detection */}
        {xLabels.map((_lbl, i) => (
          <rect
            key={`hit${i}`}
            x={i === 0 ? padL : x(i) - colW / 2}
            y={padT}
            width={i === 0 || i === xLabels.length - 1 ? colW / 2 + (i === 0 ? 0 : padR) : colW}
            height={innerH}
            fill="transparent"
            onMouseEnter={() => setActiveIdx(i)}
          />
        ))}
      </svg>

      {activeIdx !== null && (
        <div
          style={{
            position: "absolute",
            left: `${tooltipLeftPct}%`,
            top: 8,
            transform: tooltipLeftPct > 70
              ? "translateX(-90%)"
              : tooltipLeftPct < 30
                ? "translateX(-10%)"
                : "translateX(-50%)",
            background: "rgba(11,18,32,0.95)",
            border: `1px solid ${T.borderStrong}`,
            borderRadius: 6,
            padding: "10px 14px",
            pointerEvents: "none",
            zIndex: 10,
            minWidth: 160,
            backdropFilter: "blur(8px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 12,
              color: T.gold,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 700,
              marginBottom: 8,
              paddingBottom: 6,
              borderBottom: `1px solid ${T.border}`,
            }}
          >
            {xLabels[activeIdx]}
          </div>
          {sorted.map((s) => (
            <div
              key={s._si}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "3px 0",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: s.color,
                  flexShrink: 0,
                  boxShadow: s.highlight ? `0 0 4px ${s.color}` : "none",
                }}
              />
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 12,
                  color: s.highlight ? T.gold : T.textDim,
                  fontWeight: s.highlight ? 800 : 600,
                  flex: 1,
                }}
              >
                {s.label}
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 12,
                  color: s.highlight ? T.gold : T.text,
                  fontWeight: 800,
                }}
              >
                {isNum(s.values[activeIdx]) ? fmtVal(s.values[activeIdx]) : "[TO FILL]"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ChartLegend({ series }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 16,
        fontFamily: FONT_MONO,
        fontSize: 12,
        color: T.muted,
      }}
    >
      {series.map((s, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: s.highlight ? T.gold : T.muted,
            fontWeight: s.highlight ? 800 : 600,
          }}
        >
          <span
            style={{
              width: 16,
              height: 3,
              background: s.color,
              borderRadius: 2,
              opacity: s.dashed ? 0.7 : 1,
              backgroundImage: s.dashed
                ? `repeating-linear-gradient(90deg, ${s.color} 0 4px, transparent 4px 8px)`
                : "none",
            }}
          />
          {s.label}
        </div>
      ))}
    </div>
  );
}

export function DivergingBars({ items, height = 180, ariaLabel }) {
  // items: [{ label, value }] — value can be negative or positive
  const maxAbs = Math.max(0.01, ...items.map((i) => Math.abs(i.value)));
  return (
    <div role="img" aria-label={ariaLabel} style={{ width: "100%" }}>
      {items.map((it, i) => {
        const pos = it.value >= 0;
        const pct = (Math.abs(it.value) / maxAbs) * 50;
        return (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "140px 1fr 80px",
              gap: 12,
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <div
              style={{
                fontSize: 12,
                color: T.textDim,
                textAlign: "right",
              }}
            >
              {it.label}
            </div>
            <div
              style={{
                position: "relative",
                height: 22,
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
                  left: pos ? "50%" : `${50 - pct}%`,
                  width: `${pct}%`,
                  background: pos ? T.crimson : T.sage,
                  borderRadius: pos ? "0 3px 3px 0" : "3px 0 0 3px",
                }}
              />
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 12,
                color: pos ? T.crimsonHi : T.sage,
                fontWeight: 800,
              }}
            >
              {pos ? "+" : ""}
              ${it.value}K
            </div>
          </div>
        );
      })}
    </div>
  );
}

// IncomeBars — renders one row per household bracket, comparing today's
// baseline income against Status Quo and Reclaim income at a chosen horizon.
// Visual order: dim "Today" reference bar on top, mid-toned "Status Quo" bar,
// then bold "Reclaim" gold bar (longest). Trailing badge is the source's
// canonical "Total Annual Advantage" (which includes cost-side wins on top of
// the raw income delta).
export function IncomeBars({ rows, horizonLabel = "Yr 20", ariaLabel }) {
  const max = Math.max(
    1,
    ...rows.flatMap((r) => [r.today || 0, r.sq || 0, r.rcl || 0])
  );
  const advNeg = (str) => typeof str === "string" && str.trim().startsWith("-");
  const fmt = (v) => {
    const sign = v < 0 ? "-" : "";
    const abs = Math.abs(v);
    return `${sign}$${abs < 1000 ? `${abs.toFixed(abs < 10 ? 1 : 0)}K` : `${(abs / 1000).toFixed(2)}M`}`;
  };
  return (
    <div role="img" aria-label={ariaLabel}>
      {rows.map((r, i) => {
        const todayPct = (r.today / max) * 100;
        const sqPct = (r.sq / max) * 100;
        const rclPct = (r.rcl / max) * 100;
        const multipleNeg = advNeg(r.multiple);
        const incomeDelta = r.rcl - r.sq;
        return (
          <div
            key={i}
            style={{
              padding: "20px 0",
              borderBottom:
                i < rows.length - 1 ? `1px solid ${T.border}` : "none",
            }}
          >
            {/* Header: bracket name + total advantage */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 12,
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <div style={{ fontWeight: 800, color: T.text, fontSize: 14 }}>
                {r.label}
              </div>
              <div style={{ display: "flex", gap: 14, alignItems: "baseline" }}>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 12,
                    color: T.muted,
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                  }}
                >
                  Income +{fmt(incomeDelta).replace("$", "$")}
                </div>
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    color: multipleNeg ? T.crimsonHi : T.gold,
                    fontWeight: 900,
                  }}
                >
                  {r.multiple}
                </div>
              </div>
            </div>

            {/* Three stacked bar rows */}
            <BarRow
              label="Today"
              valueLabel={fmt(r.today)}
              widthPct={todayPct}
              color={T.muted}
              opacity={0.6}
            />
            <BarRow
              label="Status Quo"
              sublabel={horizonLabel}
              valueLabel={fmt(r.sq)}
              widthPct={sqPct}
              color={T.crimsonHi}
              opacity={0.85}
            />
            <BarRow
              label="Reclaim"
              sublabel={horizonLabel}
              valueLabel={fmt(r.rcl)}
              widthPct={rclPct}
              color={T.gold}
              opacity={1}
              highlight
            />
          </div>
        );
      })}
    </div>
  );
}

function BarRow({ label, sublabel, valueLabel, widthPct, color, opacity = 1, highlight }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "120px 1fr 84px",
        gap: 12,
        alignItems: "center",
        marginBottom: 6,
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 12,
          color: highlight ? T.gold : T.muted,
          fontWeight: highlight ? 800 : 600,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {label}
        {sublabel && (
          <span
            style={{ color: T.muted, fontWeight: 600, marginLeft: 6 }}
          >
            · {sublabel}
          </span>
        )}
      </div>
      <div
        style={{
          height: 16,
          background: T.bg,
          borderRadius: 3,
          border: `1px solid ${T.border}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${Math.max(widthPct, 0.5)}%`,
            background: color,
            opacity,
            transition: "width 0.4s ease",
            boxShadow: highlight ? "0 0 8px rgba(244,196,48,0.45)" : "none",
          }}
        />
      </div>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 12,
          color: highlight ? T.gold : T.textDim,
          fontWeight: highlight ? 800 : 600,
          textAlign: "right",
        }}
      >
        {valueLabel}
      </div>
    </div>
  );
}

export function CompareBars({ rows, height = 28, ariaLabel }) {
  // rows: [{ label, sq, rcl, multiple }]
  // Some horizons have negative SQ values (status quo families going underwater).
  // We render those as zero-width bars with an inline "underwater" indicator.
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
        const sqPosWidth = (Math.max(0, r.sq) / max) * 100;
        const rclPosWidth = (Math.max(0, r.rcl) / max) * 100;
        const sqUnderwater = r.sq < 0;
        const rclUnderwater = r.rcl < 0;
        const multipleNeg = advNeg(r.multiple);
        return (
          <div
            key={i}
            style={{
              padding: "16px 0",
              borderBottom:
                i < rows.length - 1 ? `1px solid ${T.border}` : "none",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 8,
              }}
            >
              <div style={{ fontWeight: 800, color: T.text, fontSize: 14 }}>
                {r.label}
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  color: multipleNeg ? T.crimsonHi : T.gold,
                  fontWeight: 900,
                }}
              >
                {r.multiple}
              </div>
            </div>
            <div
              style={{
                position: "relative",
                height,
                background: T.bg,
                borderRadius: 4,
                overflow: "hidden",
                border: `1px solid ${T.border}`,
              }}
            >
              {sqUnderwater ? (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 6,
                    background: T.crimsonHi,
                    boxShadow: `0 0 6px ${T.crimsonHi}`,
                  }}
                  title={`SQ underwater ${fmt(r.sq)}`}
                />
              ) : (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${sqPosWidth}%`,
                    background: T.muted,
                    opacity: 0.55,
                  }}
                />
              )}
              {rclUnderwater ? null : (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    height: "55%",
                    width: `${rclPosWidth}%`,
                    background: T.gold,
                    boxShadow: "0 -1px 6px rgba(244,196,48,0.4)",
                  }}
                />
              )}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 6,
                fontFamily: FONT_MONO,
                fontSize: 12,
                color: T.muted,
              }}
            >
              <span style={{ color: sqUnderwater ? T.crimsonHi : T.muted }}>
                SQ {fmt(r.sq)}
                {sqUnderwater ? " · underwater" : ""}
              </span>
              <span style={{ color: rclUnderwater ? T.crimsonHi : T.gold }}>
                RCL {fmt(r.rcl)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
