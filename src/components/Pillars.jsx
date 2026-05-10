import React from "react";
import { Link } from "react-router-dom";
import { T, TRI } from "../styles/theme.js";
import { PILLARS, EXECUTIVE_SPINE } from "../data/pillars.js";

// Tri-color rotation: red / yellow / blue across the 12 pillars (4 each)
const pillarAccent = (i) => TRI[i % TRI.length];

// Parse chapter strings like "Ch 4–9, 11–13, 26" or "Ch 32–33, 38" into a
// flat list of chapter numbers — used to build clickable chapter pills.
function parseChapters(str) {
  const cleaned = str.replace(/^Ch\s*/i, "").replace(/\s/g, "");
  const out = [];
  for (const part of cleaned.split(",")) {
    if (!part) continue;
    if (/[–-]/.test(part)) {
      const [a, b] = part.split(/[–-]/).map(Number);
      if (Number.isFinite(a) && Number.isFinite(b)) {
        for (let n = a; n <= b; n++) out.push(n);
      }
    } else {
      const n = Number(part);
      if (Number.isFinite(n)) out.push(n);
    }
  }
  return out;
}

export default function Pillars() {
  return (
    <section
      id="pillars"
      style={{
        padding: "120px 24px",
        background: T.bg,
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="The Twelve Pillars of Reclamation"
          title="Each pillar represents something specific that was lost, who lost it, and how this platform takes it back."
          intro="The Reclaim Framework organizes the party's platform into twelve action-oriented pillars. Every chapter, every policy, and every campaign message maps to at least one pillar."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 1,
            marginTop: 64,
            background: T.border,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {PILLARS.map((p, i) => (
            <PillarCard key={p.n} pillar={p} accent={pillarAccent(i)} />
          ))}
        </div>

        <ExecutiveSpine />
      </div>
    </section>
  );
}

function PillarCard({ pillar, accent }) {
  const chapterNums = parseChapters(pillar.chapters);
  return (
    <article
      style={{
        background: T.surface,
        padding: "32px 28px",
        position: "relative",
        transition: "background 0.25s",
        display: "flex",
        flexDirection: "column",
        borderTop: `3px solid ${accent}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = T.surface2;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = T.surface;
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <div
          style={{
            fontFamily: T.fontMono,
            color: accent,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.14em",
          }}
        >
          — {pillar.n}
        </div>
        <div
          style={{
            fontFamily: T.fontMono,
            color: T.muted,
            fontSize: 10,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {pillar.chapters}
        </div>
      </div>
      <h3
        style={{
          margin: "0 0 14px 0",
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: "-0.015em",
          color: T.text,
          lineHeight: 1.15,
        }}
      >
        {pillar.title}
      </h3>
      <p
        style={{
          margin: "0 0 20px 0",
          color: T.textDim,
          fontSize: 14,
          lineHeight: 1.6,
          flex: 1,
        }}
      >
        {pillar.lost}
      </p>
      <div
        style={{
          paddingTop: 16,
          marginBottom: 16,
          borderTop: `1px solid ${T.border}`,
          fontSize: 13,
          color: accent,
          fontStyle: "italic",
          fontWeight: 600,
          lineHeight: 1.4,
        }}
      >
        “{pillar.line}”
      </div>
      {chapterNums.length > 0 && (
        <div
          style={{
            paddingTop: 14,
            borderTop: `1px solid ${T.border}`,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span
            style={{
              fontFamily: T.fontMono,
              fontSize: 10,
              color: T.muted,
              letterSpacing: "0.14em",
              fontWeight: 700,
              textTransform: "uppercase",
              marginRight: 4,
            }}
          >
            Open:
          </span>
          {chapterNums.map((n) => (
            <ChapterPill key={n} ch={n} accent={accent} />
          ))}
        </div>
      )}
    </article>
  );
}

function ChapterPill({ ch, accent }) {
  return (
    <Link
      to={`/chapter/${ch}`}
      style={{
        display: "inline-block",
        padding: "3px 9px",
        background: "transparent",
        border: `1px solid ${T.border}`,
        color: T.textDim,
        fontSize: 11,
        fontFamily: T.fontMono,
        fontWeight: 700,
        letterSpacing: "0.04em",
        borderRadius: 3,
        textDecoration: "none",
        transition: "all 0.18s",
        lineHeight: 1.4,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `${accent}22`;
        e.currentTarget.style.borderColor = accent;
        e.currentTarget.style.color = accent;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.borderColor = T.border;
        e.currentTarget.style.color = T.textDim;
      }}
    >
      {ch}
    </Link>
  );
}

function ExecutiveSpine() {
  return (
    <div style={{ marginTop: 96 }}>
      <SectionHeader
        eyebrow="Executive Spine — Governing Logic in Brief"
        title="The complete governing logic, compressed into seven points."
        intro="The Executive Spine is the platform's elevator pitch. Every policy in the platform traces back to this spine. If a policy contradicts it, the policy goes."
      />
      <div
        style={{
          marginTop: 56,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 1,
          background: T.border,
          border: `1px solid ${T.border}`,
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        {EXECUTIVE_SPINE.map((s, i) => {
          const accent = TRI[i % TRI.length];
          return (
          <div
            key={s.n}
            style={{
              background: T.surface,
              padding: "32px 28px",
              borderTop: `2px solid ${accent}`,
            }}
          >
            <div
              style={{
                fontFamily: T.fontMono,
                color: accent,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.12em",
                marginBottom: 10,
              }}
            >
              {s.n}.
            </div>
            <h4
              style={{
                margin: "0 0 12px 0",
                fontSize: 18,
                fontWeight: 800,
                color: T.text,
                letterSpacing: "-0.01em",
              }}
            >
              {s.title}
            </h4>
            <p
              style={{
                margin: 0,
                color: T.textDim,
                fontSize: 14,
                lineHeight: 1.6,
              }}
            >
              {s.body}
            </p>
          </div>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 32,
          textAlign: "center",
          fontFamily: T.fontMono,
          fontSize: 14,
          color: T.gold,
          fontStyle: "italic",
          letterSpacing: "0.02em",
        }}
      >
        “Maximum freedom, maximum transparency, and if you abuse either one, we
        bury you.”
      </div>
    </div>
  );
}

export function SectionHeader({ eyebrow, title, intro, align = "left" }) {
  return (
    <div
      style={{
        textAlign: align,
        maxWidth: align === "center" ? 800 : 880,
        margin: align === "center" ? "0 auto" : 0,
      }}
    >
      <div
        style={{
          fontFamily: T.fontMono,
          color: T.gold,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          marginBottom: 16,
        }}
      >
        — {eyebrow}
      </div>
      <h2
        className="section-title"
        style={{
          margin: 0,
          fontSize: "clamp(36px, 5vw, 64px)",
          fontWeight: 900,
          letterSpacing: "-0.03em",
          lineHeight: 1.02,
          color: T.text,
        }}
      >
        {title}
      </h2>
      {intro && (
        <p
          style={{
            margin: "20px 0 0 0",
            fontSize: 17,
            lineHeight: 1.6,
            color: T.textDim,
            maxWidth: 720,
          }}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
