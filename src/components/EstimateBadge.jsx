import React, { useId, useState } from "react";
import { T } from "../styles/theme.js";
import "../styles/issues.css";

// "Estimate · under independent audit" badge. Yellow outline, never filled.
// Text carries the meaning (not color). The tooltip is a focusable button so
// it is reachable by keyboard; on touch devices (no hover) the explanation is
// also shown inline below the badge via the `inlineNote` prop.
const AUDIT_NOTE =
  "Reclaim projections are the platform's own estimates and are under independent audit. Figures may change when the audit finishes.";

export default function EstimateBadge({ compact = false, inlineNote = false }) {
  const [open, setOpen] = useState(false);
  const tipId = useId();
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "flex-start", gap: 4 }}>
      <button
        type="button"
        className="is-focusable"
        aria-describedby={tipId}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          background: "transparent",
          border: `1px solid ${T.yellow}`,
          color: T.yellow,
          borderRadius: 999,
          padding: compact ? "3px 9px" : "5px 11px",
          fontFamily: T.fontMono,
          fontSize: compact ? 10 : 11,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          fontWeight: 700,
          lineHeight: 1.4,
          cursor: "help",
          minHeight: compact ? 24 : 28,
        }}
      >
        <span aria-hidden style={{ fontWeight: 900 }}>~</span>
        {compact ? "Estimate · under audit" : "Estimate · under independent audit"}
        <span
          role="tooltip"
          id={tipId}
          style={{
            position: "absolute",
            left: 0,
            top: "calc(100% + 8px)",
            zIndex: 20,
            width: 260,
            padding: "10px 12px",
            background: T.surface2,
            border: `1px solid ${T.borderStrong}`,
            borderRadius: 6,
            color: T.text,
            fontFamily: T.fontSans,
            fontSize: 12,
            lineHeight: 1.5,
            letterSpacing: 0,
            textTransform: "none",
            fontWeight: 500,
            textAlign: "left",
            boxShadow: T.shadowSm,
            opacity: open ? 1 : 0,
            visibility: open ? "visible" : "hidden",
            transition: "opacity 0.15s",
            pointerEvents: "none",
          }}
        >
          {AUDIT_NOTE}
        </span>
      </button>
      {inlineNote && (
        <span style={{ fontSize: 12, color: T.muted, lineHeight: 1.5 }}>{AUDIT_NOTE}</span>
      )}
    </span>
  );
}

export { AUDIT_NOTE };
