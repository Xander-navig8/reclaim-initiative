import React from "react";
import { T } from "../styles/theme.js";

const FONT_MONO = T.fontMono;

function niceMax(values, padPct = 0.08) {
  const max = Math.max(0, ...values);
  if (max === 0) return 1;
  return max * (1 + padPct);
}

function niceMin(values) {
  const min = Math.min(0, ...values);
  return min;
}

export function BarGroup({
  series,           // [{ label, value, color, highlight? }]
  height = 220,
  unit = "",
  formatValue,
  ariaLabel,
}) {
  const max = niceMax(series.map((s) => Math.abs(s.value)));
  const w = 100 / series.length;

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 0,
        height,
        position: "relative",
        background:
          "linear-gradient(to bottom, transparent 0, transparent calc(100% - 1px), rgba(255,255,255,0.06) calc(100% - 1px))",
      }}
    >
      {series.map((s, i) => {
        const h = (Math.abs(s.value) / max) * (height - 44);
        return (
          <div
            key={i}
            style={{
              width: `${w}%`,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              position: "relative",
              padding: "0 6px",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11,
                color: s.highlight ? T.gold : T.textDim,
                fontWeight: s.highlight ? 800 : 600,
                marginBottom: 6,
                whiteSpace: "nowrap",
              }}
            >
              {formatValue ? formatValue(s.value) : `${s.value}${unit}`}
            </div>
            <div
              style={{
                width: "78%",
                maxWidth: 56,
                height: h,
                background: s.color,
                borderRadius: "4px 4px 0 0",
                boxShadow: s.highlight
                  ? `0 0 0 1px ${T.gold}, 0 -2px 16px rgba(212,175,55,0.45)`
                  : "none",
                transition: "all 0.4s ease",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -22,
                fontFamily: FONT_MONO,
                fontSize: 10,
                color: s.highlight ? T.gold : T.muted,
                fontWeight: s.highlight ? 800 : 600,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              {s.label}
            </div>
          </div>
        );
      })}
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
  ariaLabel,
}) {
  const allVals = series.flatMap((s) => s.values);
  const _yMax = yMax ?? niceMax(allVals);
  const _yMin = yMin ?? niceMin(allVals);
  const range = _yMax - _yMin || 1;

  const W = 600;
  const H = height;
  const padL = 44;
  const padR = 16;
  const padT = 16;
  const padB = 36;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const x = (i) => padL + (i / (xLabels.length - 1)) * innerW;
  const y = (v) => padT + innerH - ((v - _yMin) / range) * innerH;

  const ticks = 5;
  const tickVals = [];
  for (let i = 0; i <= ticks; i++) {
    tickVals.push(_yMin + ((_yMax - _yMin) * i) / ticks);
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel}
      style={{ width: "100%", height: "auto", display: "block" }}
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
            fontSize={10}
            fontFamily={FONT_MONO}
            textAnchor="end"
          >
            {formatY ? formatY(v) : `${Math.round(v * 10) / 10}${yUnit}`}
          </text>
        </g>
      ))}

      {xLabels.map((lbl, i) => (
        <text
          key={`x${i}`}
          x={x(i)}
          y={H - 12}
          fill={T.muted}
          fontSize={10}
          fontFamily={FONT_MONO}
          textAnchor="middle"
          letterSpacing="0.06em"
        >
          {lbl.toUpperCase()}
        </text>
      ))}

      {series.map((s, si) => {
        const path = s.values
          .map((v, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(v)}`)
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
            {s.values.map((v, i) => (
              <circle
                key={i}
                cx={x(i)}
                cy={y(v)}
                r={s.highlight ? 4 : 2.5}
                fill={s.color}
                stroke={T.bg}
                strokeWidth={1}
              />
            ))}
          </g>
        );
      })}
    </svg>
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
        fontSize: 11,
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
                    fontSize: 11,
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
          fontSize: 11,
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
                fontSize: 11,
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
