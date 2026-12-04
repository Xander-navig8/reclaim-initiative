import React from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";

// Compact breadcrumb shown at the top of standalone content pages. Uses the
// same monospace eyebrow style as the section headers so it visually slots in
// above the page's primary SectionHeader without competing with it.
export default function PageBreadcrumb({ label }) {
  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        maxWidth: 1280,
        margin: "0 auto",
        padding: "32px 24px 0",
        display: "flex",
        gap: 10,
        alignItems: "center",
        flexWrap: "wrap",
        fontFamily: T.fontSans,
        fontSize: 13,
        letterSpacing: "0.08em",
        fontWeight: 600,
        textTransform: "uppercase",
        color: T.muted,
      }}
    >
      <Link
        to="/"
        className="tap"
        style={{
          color: T.muted,
          textDecoration: "none",
          transition: "color 0.18s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = T.gold)}
        onMouseLeave={(e) => (e.currentTarget.style.color = T.muted)}
      >
        Home
      </Link>
      <span aria-hidden style={{ color: T.border }}>/</span>
      <span style={{ color: T.text }}>{label}</span>
    </nav>
  );
}
