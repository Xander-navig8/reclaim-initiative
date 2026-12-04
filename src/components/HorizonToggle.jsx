import React from "react";
import { T } from "../styles/theme.js";

// Source-canonical horizons from "How Reclaim Delivers" (February 2026):
//   • Yr 1  — Survival Deduction + CDCTC hit immediately. Architecture begins.
//   • Yr 5  — FCT online. Healthcare admin reforms cut costs. SRA building.
//   • Yr 10 — Healthcare 18% → 13–15% of GDP.
//   • Yr 20 — SWF at about $685B (2026 $, estimate). Income tax 8–12%. (The "cost of living cut by half" claim was retired 4 Dec 2026: no model.)
//
// The user's "4 / 10 / 20" framing maps to Year 5 (≈ first presidential term)
// because no Year-4 numbers exist in the source. We offer all four canonical
// horizons so the data stays verbatim.

export const HORIZONS = [
  {
    key: "yr1",
    short: "Yr 1",
    long: "Year 1",
    desc: "Survival Deduction + CDCTC hit immediately. Architecture begins.",
  },
  {
    key: "yr5",
    short: "Yr 5",
    long: "Year 5",
    desc: "FCT fully online. Healthcare admin reforms cut costs. SRA building.",
  },
  {
    key: "yr10",
    short: "Yr 10",
    long: "Year 10",
    desc: "Health spending about 6.6% below the CMS path (19.7% vs 21.1% of GDP) [estimate].",
  },
  {
    key: "yr20",
    short: "Yr 20",
    long: "Year 20",
    desc: "SWF at about $685B (2026 $, estimate). Income tax 8–12%. Typical family about $8,200 a year ahead vs the baseline, middle case [estimate].",
  },
];

export const DEFAULT_HORIZON = "yr20";

export function getHorizon(key) {
  return HORIZONS.find((h) => h.key === key) || HORIZONS[3];
}

/**
 * Reusable horizon toggle — Yr 1 / Yr 5 / Yr 10 / Yr 20.
 * Pass `value` and `onChange`. Optional `align: "start" | "center" | "end"`,
 * optional `showCaption: true` to render the source description below.
 */
export default function HorizonToggle({
  value,
  onChange,
  align = "start",
  showCaption = false,
  size = "md",
  ariaLabel = "Time horizon",
}) {
  const justify =
    align === "center"
      ? "center"
      : align === "end"
      ? "flex-end"
      : "flex-start";
  const padding = size === "sm" ? "8px 14px" : "11px 18px";
  const fontSize = 12;
  const active = getHorizon(value);

  return (
    <div style={{ display: "flex", justifyContent: justify, flexDirection: "column", gap: 8 }}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        style={{
          display: "inline-flex",
          gap: 4,
          padding: 4,
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 999,
          alignSelf: align === "center" ? "center" : align === "end" ? "flex-end" : "flex-start",
        }}
      >
        {HORIZONS.map((h) => {
          const on = value === h.key;
          return (
            <button
              key={h.key}
              role="tab"
              aria-selected={on}
              onClick={() => onChange(h.key)}
              title={h.long}
              style={{
                padding,
                background: on ? T.gold : "transparent",
                color: on ? T.bg : T.textDim,
                border: "none",
                borderRadius: 999,
                fontFamily: T.fontMono,
                fontSize,
                fontWeight: 800,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.18s",
              }}
              onMouseEnter={(e) => {
                if (!on) e.currentTarget.style.color = T.text;
              }}
              onMouseLeave={(e) => {
                if (!on) e.currentTarget.style.color = T.textDim;
              }}
            >
              {h.short}
            </button>
          );
        })}
      </div>
      {showCaption && (
        <div
          style={{
            fontSize: 12,
            color: T.muted,
            fontStyle: "italic",
            lineHeight: 1.5,
            maxWidth: 580,
            alignSelf:
              align === "center" ? "center" : align === "end" ? "flex-end" : "flex-start",
            textAlign: align === "center" ? "center" : align === "end" ? "right" : "left",
          }}
        >
          {active.long} · {active.desc}
        </div>
      )}
    </div>
  );
}
