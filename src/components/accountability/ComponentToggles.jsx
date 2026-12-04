import React from "react";
import { T } from "../../styles/theme.js";
import {
  COMPONENT_ORDER,
  COMPONENT_SHORT,
  COMPONENT_TOGGLE_LABEL,
  DEFAULT_COMPONENTS,
} from "../../data/accountability/config.js";
import { useComponentToggles, toggleComponent, resetComponents } from "../../data/accountability/prefs.js";
import { isDefaultSet } from "../../data/accountability/score.js";
import { COMPONENT_COLOR } from "./ComponentBar.jsx";
import { Switch, Btn, mono } from "./ui.jsx";

/**
 * The five default parts (O, F, Fam, S, C) are on; V, L and W are off by
 * default. Turning a part on/off recomputes the displayed score client-side.
 */
export default function ComponentToggles({ methodology, compact = false }) {
  const [enabled] = useComponentToggles();
  const comps = methodology?.components || [];
  const byKey = Object.fromEntries(comps.map((c) => [c.key, c]));
  const isDefault = isDefaultSet(enabled);

  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 8,
        padding: compact ? 14 : 18,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
        <div style={{ ...mono, color: T.gold, fontWeight: 800 }}>Score parts</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 11, color: T.muted, fontFamily: T.fontMono }}>
            {isDefault ? "Published default set" : "Custom set — recomputed client-side"}
          </span>
          {!isDefault && (
            <Btn small onClick={resetComponents}>
              Reset to default
            </Btn>
          )}
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: compact ? "1fr" : "repeat(auto-fit, minmax(260px, 1fr))",
          gap: compact ? 8 : 12,
        }}
      >
        {COMPONENT_ORDER.map((k) => {
          const meta = byKey[k];
          const on = enabled.includes(k);
          const isDefaultPart = DEFAULT_COMPONENTS.includes(k);
          const label = (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: COMPONENT_COLOR[k], display: "inline-block" }} />
              <strong>{meta?.label || COMPONENT_SHORT[k]}</strong>
              <span style={{ fontSize: 11, color: T.muted, fontFamily: T.fontMono }}>
                {k} · max {meta?.max ?? "—"}
                {!isDefaultPart && " · off by default"}
              </span>
            </span>
          );
          const hint = COMPONENT_TOGGLE_LABEL[k] || (compact ? null : meta?.note);
          return (
            <Switch
              key={k}
              id={`cmp-${k}`}
              checked={on}
              onChange={() => toggleComponent(k)}
              label={label}
              hint={hint}
            />
          );
        })}
      </div>
    </div>
  );
}
