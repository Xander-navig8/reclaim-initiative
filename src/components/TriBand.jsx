import React from "react";
import { T } from "../styles/theme.js";

/**
 * Tri-color band — Red · Yellow · Blue, in equal thirds.
 * Visual signature for "above partisanship" — incorporates all parties.
 */
export default function TriBand({ height = 4, style = {}, animated = false }) {
  return (
    <div
      aria-hidden
      style={{
        display: "flex",
        height,
        width: "100%",
        overflow: "hidden",
        borderRadius: 2,
        boxShadow: animated
          ? `0 0 24px rgba(244,196,48,0.25), 0 0 24px rgba(230,57,70,0.15)`
          : "none",
        ...style,
      }}
    >
      <div
        style={{
          flex: 1,
          background: T.red,
          boxShadow: animated ? `inset 0 0 8px ${T.redHi}` : "none",
        }}
      />
      <div
        style={{
          flex: 1,
          background: T.yellow,
          boxShadow: animated ? `inset 0 0 8px ${T.yellowHi}` : "none",
        }}
      />
      <div
        style={{
          flex: 1,
          background: T.blue,
          boxShadow: animated ? `inset 0 0 8px ${T.blueHi}` : "none",
        }}
      />
    </div>
  );
}

/**
 * Tri-color label badge — small inline pill that says "ALL PARTIES" or similar
 * with a left-edge tri-color stripe.
 */
export function TriBadge({ children }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 12px 6px 6px",
        borderRadius: 999,
        border: `1px solid ${T.borderStrong}`,
        background: "rgba(255,255,255,0.03)",
        fontFamily: T.fontMono,
        fontSize: 11,
        fontWeight: 700,
        color: T.text,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
      }}
    >
      <span
        style={{
          display: "inline-flex",
          width: 28,
          height: 14,
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <span style={{ flex: 1, background: T.red }} />
        <span style={{ flex: 1, background: T.yellow }} />
        <span style={{ flex: 1, background: T.blue }} />
      </span>
      {children}
    </span>
  );
}
