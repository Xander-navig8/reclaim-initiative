import React from "react";
import { Link } from "react-router-dom";
import { T } from "../../styles/theme.js";
import { LEGAL_NOTE, CORRECTIONS_CONTACT } from "../../data/accountability/config.js";
import { loadMeta, useLoaded, useSampleData } from "../../data/accountability/load.js";
import { mono } from "./ui.jsx";

function fmtDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

const isEmail = (s) => /^[^\s@[\]]+@[^\s@]+\.[^\s@]+$/.test(String(s || ""));

/** Corrections path: a real mailto when the contact is filled in, else the site contact section. */
export function correctionsHref() {
  if (isEmail(CORRECTIONS_CONTACT)) {
    return `mailto:${CORRECTIONS_CONTACT}?subject=${encodeURIComponent("Scorecard correction")}`;
  }
  if (/^https?:\/\//.test(CORRECTIONS_CONTACT)) return CORRECTIONS_CONTACT;
  return "/#contact";
}

/**
 * Legal note shown in the footer of every scorecard, profile and map page.
 * Links to the corrections path and shows the published "last corrected" date.
 */
export default function LegalNote({ compact = false }) {
  const { data: meta } = useLoaded(loadMeta, []);
  const sample = useSampleData();
  const href = correctionsHref();
  const external = /^(mailto:|https?:)/.test(href);
  const linkStyle = { color: T.gold, textDecoration: "underline", textUnderlineOffset: 3 };

  return (
    <section
      aria-label="Legal note"
      style={{
        padding: compact ? "24px 24px" : "40px 24px 48px",
        borderTop: `1px solid ${T.border}`,
        background: T.bg2,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ ...mono, color: T.muted, fontWeight: 800, marginBottom: 10 }}>Legal note</div>
        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: T.textDim, maxWidth: 720 }}>
          {LEGAL_NOTE}{" "}
          {external ? (
            <a href={href} style={linkStyle}>Report a correction</a>
          ) : (
            <Link to={href} state={{ subject: "Scorecard correction" }} style={linkStyle}>
              Report a correction
            </Link>
          )}
          <span style={{ color: T.muted }}> (subject: "Scorecard correction")</span>.
        </p>
        <div style={{ marginTop: 10, display: "flex", gap: 18, flexWrap: "wrap", fontSize: 13, color: T.muted, fontFamily: T.fontSans, letterSpacing: "0.06em" }}>
          <span>
            Corrections contact:{" "}
            {external ? (
              <a href={href} style={{ color: T.gold, textDecoration: "underline", textUnderlineOffset: 3 }}>{CORRECTIONS_CONTACT}</a>
            ) : (
              <span style={{ color: T.yellow }}>{CORRECTIONS_CONTACT}</span>
            )}
          </span>
          {meta?.generated_at && <span>Last corrected: {fmtDate(meta.generated_at)}</span>}
          {meta?.data_as_of && <span>Data as of: {meta.data_as_of}</span>}
          {sample && <span style={{ color: T.yellow }}>Sample data (fixture) in use</span>}
          <Link to="/scorecard/methodology" style={{ color: T.textDim, textDecoration: "underline", textUnderlineOffset: 3 }}>
            Methodology
          </Link>
        </div>
      </div>
    </section>
  );
}
