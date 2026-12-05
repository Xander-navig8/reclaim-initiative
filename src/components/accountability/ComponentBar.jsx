import React from "react";
import { T } from "../../styles/theme.js";
import { COMPONENT_SHORT } from "../../data/accountability/config.js";
import { orderedComponents, fmtScore } from "../../data/accountability/score.js";

// Text-safe red/blue (the redesign's --red-text / --blue-text): these keys are
// also printed as 12px chip labels, where the raw tri-colours fall under AA.
export const COMPONENT_COLOR = {
  O: T.redText,
  F: T.yellow,
  H: "#E879B9",
  Fam: "#F08A4B",
  S: T.blueText,
  C: "#5FB3C9",
  V: "#A78BFA",
  L: T.muted,
  W: "#7DD3A3",
};

// Same palette for small text labels (headers, chips); main's COMPONENT_COLOR is
// already text-safe (redText / blueText), so this is an alias kept for callers.
export const COMPONENT_TEXT_COLOR = COMPONENT_COLOR;

/**
 * Stacked bar of the enabled components. `components` is the per-part points
 * object; `enabled` the list of keys that are on. Width is relative to `max`
 * (defaults to the largest default-set total that occurs, 55).
 */
export default function ComponentBar({ components = {}, enabled, max = 55, height = 10, showLegend = false, methodology }) {
  const keys = orderedComponents(enabled);
  const total = keys.reduce((s, k) => s + Math.max(0, Number(components[k] || 0)), 0);
  const scale = Math.min(1, total / max);
  const noteFor = (k) => methodology?.components?.find((c) => c.key === k)?.note;
  return (
    <div>
      <div
        role="img"
        aria-label={keys.map((k) => `${COMPONENT_SHORT[k]} ${fmtScore(components[k])}`).join(", ")}
        style={{
          display: "flex",
          height,
          width: "100%",
          background: T.bg,
          borderRadius: height / 2,
          overflow: "hidden",
          border: `1px solid ${T.border}`,
        }}
      >
        {total > 0 &&
          keys.map((k) => {
            const v = Math.max(0, Number(components[k] || 0));
            if (v <= 0) return null;
            return (
              <div
                key={k}
                title={`${COMPONENT_SHORT[k]}: ${fmtScore(v)}`}
                style={{
                  width: `${(v / total) * scale * 100}%`,
                  background: COMPONENT_COLOR[k],
                  opacity: 0.9,
                }}
              />
            );
          })}
      </div>
      {showLegend && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", marginTop: 8 }}>
          {keys.map((k) => (
            <span
              key={k}
              title={noteFor(k)}
              style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontFamily: T.fontMono, color: T.textDim }}
            >
              <span style={{ width: 8, height: 8, borderRadius: 2, background: COMPONENT_COLOR[k], display: "inline-block" }} />
              {COMPONENT_SHORT[k]} <strong style={{ color: T.text }}>{fmtScore(components[k])}</strong>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
