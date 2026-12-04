import React, { useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";

export default function ShareBanner() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.origin + "/candidates").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section
      style={{
        padding: "40px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
      }}
    >
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: 1, minWidth: 260 }}>
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 12,
              color: T.gold,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 700,
              marginBottom: 6,
            }}
          >
            — Share the Framework
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: T.text, lineHeight: 1.4 }}>
            Know a candidate who should see this?
          </div>
          <div style={{ fontSize: 13, color: T.textDim, marginTop: 4, lineHeight: 1.5 }}>
            Send them the For Candidates page — or share it with your representative.
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={handleCopy}
            style={{
              padding: "10px 18px",
              background: "transparent",
              border: `1px solid ${T.borderStrong}`,
              color: copied ? T.gold : T.text,
              borderRadius: 4,
              fontWeight: 700,
              fontSize: 12,
              fontFamily: T.fontMono,
              letterSpacing: "0.04em",
              cursor: "pointer",
              transition: "all 0.2s",
              textTransform: "uppercase",
            }}
          >
            {copied ? "Copied ✓" : "Copy Link"}
          </button>
          <a
            href={`mailto:?subject=The%20Reclaim%20Initiative%20%E2%80%94%20Policy%20Framework&body=Check%20out%20the%20Reclaim%20Initiative%3A%20${encodeURIComponent(window?.location?.origin || "https://thereclaiminitiative.org")}/candidates`}
            style={{
              padding: "10px 18px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontWeight: 700,
              fontSize: 12,
              fontFamily: T.fontMono,
              letterSpacing: "0.04em",
              textDecoration: "none",
              textTransform: "uppercase",
              transition: "all 0.2s",
            }}
          >
            Email to Rep →
          </a>
          <Link
            to="/candidates"
            style={{
              padding: "10px 18px",
              background: "transparent",
              border: `1px solid ${T.borderStrong}`,
              color: T.textDim,
              borderRadius: 4,
              fontWeight: 700,
              fontSize: 12,
              fontFamily: T.fontMono,
              letterSpacing: "0.04em",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            For Candidates →
          </Link>
        </div>
      </div>
    </section>
  );
}
