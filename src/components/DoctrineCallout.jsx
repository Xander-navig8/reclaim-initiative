import React from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import { chapterPath } from "../data/chapter-slugs.js";

// The five pillars, surfaced as scannable chips instead of inline colored
// words. Colors map to the tri-color brand (freedom/red, finances/yellow,
// health/blue, transparency/gold, smaller-gov/sage).
const PILLARS = [
  { label: "Freedom", color: T.red },
  { label: "Household Finances", color: T.yellow },
  { label: "Public Health", color: T.blue },
  { label: "Transparency", color: T.gold },
  { label: "Smaller Government", color: T.sage },
];

// Slim, high-contrast doctrinal anchor between the Hero and the Twelve
// Reclamations. Surfaces the binding analytical standard (the Five-Pillar
// Law Test) without duplicating the full five-card layout on /five-pillar-test.
export default function DoctrineCallout() {
  return (
    <section
      id="doctrine"
      style={{
        padding: "96px 24px",
        background: `linear-gradient(180deg, ${T.bg} 0%, ${T.bg2} 100%)`,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
        <div
          style={{
            fontFamily: T.fontMono,
            color: T.gold,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            marginBottom: 22,
          }}
        >
          — The Binding Standard · Chapter 12
        </div>

        <h2
          style={{
            margin: "0 auto",
            maxWidth: 820,
            fontSize: "clamp(24px, 3vw, 40px)",
            lineHeight: 1.24,
            color: T.text,
            fontWeight: 800,
            letterSpacing: "-0.015em",
          }}
        >
          Every law must advance at least one of five pillars &mdash; without
          regressing the others.
        </h2>

        {/* Pillar chips — the five pillars made scannable */}
        <div
          style={{
            marginTop: 32,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 10,
          }}
        >
          {PILLARS.map((p) => (
            <span
              key={p.label}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                padding: "9px 16px",
                border: `1px solid ${T.borderStrong}`,
                borderRadius: 999,
                background: "rgba(255,255,255,0.03)",
                fontSize: 13,
                fontWeight: 700,
                color: T.text,
                letterSpacing: "0.01em",
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: p.color,
                  boxShadow: `0 0 10px ${p.color}`,
                }}
              />
              {p.label}
            </span>
          ))}
        </div>

        <p
          style={{
            fontSize: 15,
            color: T.muted,
            letterSpacing: "0.01em",
            maxWidth: 680,
            margin: "32px auto 0",
            lineHeight: 1.65,
          }}
        >
          The Five-Pillar Law Test converts the Reclaim Doctrine from rhetoric
          into a procedural gate at the legislative front door. Bills that
          don't advance a pillar &mdash; or that regress another &mdash; go
          back to committee. No exceptions for emergency, omnibus, or
          reconciliation.
        </p>

        <div
          style={{
            marginTop: 32,
            display: "flex",
            gap: 12,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/five-pillar-test"
            style={{
              padding: "13px 24px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = T.goldHi;
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = T.gold;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            See the Five-Pillar Law Test →
          </Link>
          <Link
            to={chapterPath(12)}
            style={{
              padding: "13px 24px",
              border: `1.5px solid ${T.borderStrong}`,
              color: T.text,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              textDecoration: "none",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = T.gold;
              e.currentTarget.style.color = T.gold;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = T.borderStrong;
              e.currentTarget.style.color = T.text;
            }}
          >
            Read Chapter 12
          </Link>
        </div>
      </div>
    </section>
  );
}
