import React from "react";
import { Link } from "react-router-dom";
import { T, TRI } from "../styles/theme.js";
import { RECLAMATIONS, EXECUTIVE_SPINE } from "../data/reclamations.js";
import { chapterPath } from "../data/chapter-slugs.js";

const accentFor = (i) => TRI[i % TRI.length];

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

export default function Reclamations({ headingAs = "h2" }) {
  return (
    <section
      id="reclamations"
      style={{
        padding: "120px 24px",
        background: T.bg,
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          as={headingAs}
          eyebrow="The Twelve Reclamations"
          title="Twelve things were taken. Here's how the platform takes them back."
          intro="The Reclaim Framework organizes the initiative's platform around twelve action-oriented Reclamations. Each names something specific that was lost, who lost it, and how the platform restores it. Every chapter, every policy, and every campaign talking point maps to at least one Reclamation."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: 1,
            marginTop: 64,
            background: T.border,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {RECLAMATIONS.map((r, i) => (
            <ReclamationCard key={r.n} reclamation={r} accent={accentFor(i)} />
          ))}
        </div>

        <div
          style={{
            marginTop: 40,
            display: "flex",
            gap: 12,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/reclamations"
            style={{
              padding: "14px 26px",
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
            Explore all twelve in depth →
          </Link>
          <Link
            to="/platform"
            style={{
              padding: "14px 26px",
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
            Read the full platform →
          </Link>
        </div>

        <ExecutiveSpine />
      </div>
    </section>
  );
}

function ReclamationCard({ reclamation, accent }) {
  const chapterNums = parseChapters(reclamation.chapters);
  return (
    <article
      style={{
        background: T.surface,
        padding: "32px 28px",
        position: "relative",
        transition: "background 0.25s",
        display: "grid",
        gridTemplateRows: "subgrid",
        gridRow: "span 5",
        gap: 0,
        borderTop: `3px solid ${accent}`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = T.surface2;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = T.surface;
      }}
    >
      {/* Row 1: Eyebrow */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          paddingBottom: 16,
          alignSelf: "start",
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
          — Reclamation {reclamation.n}
        </div>
        <div
          style={{
            fontFamily: T.fontMono,
            color: T.muted,
            fontSize: 12,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {reclamation.chapters}
        </div>
      </div>
      {/* Row 2: Title */}
      <h3
        style={{
          margin: 0,
          paddingBottom: 14,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: "-0.015em",
          color: T.text,
          lineHeight: 1.15,
          alignSelf: "start",
        }}
      >
        {reclamation.title}
      </h3>
      {/* Row 3: Body */}
      <p
        style={{
          margin: 0,
          paddingBottom: 20,
          color: T.textDim,
          fontSize: 14,
          lineHeight: 1.6,
        }}
      >
        {reclamation.lost}
      </p>
      {/* Row 4: Quote */}
      <div
        style={{
          paddingTop: 16,
          paddingBottom: 16,
          borderTop: `1px solid ${T.border}`,
          fontSize: 13,
          color: accent,
          fontStyle: "italic",
          fontWeight: 600,
          lineHeight: 1.4,
          alignSelf: "end",
        }}
      >
        &ldquo;{reclamation.line}&rdquo;
      </div>
      {/* Row 5: Chapter pills (always rendered for consistent subgrid span) */}
      <div
        style={{
          paddingTop: chapterNums.length > 0 ? 14 : 0,
          borderTop: chapterNums.length > 0 ? `1px solid ${T.border}` : "none",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          alignSelf: "end",
          gap: 6,
        }}
      >
        {chapterNums.length > 0 && (
          <>
            <span
              style={{
                fontFamily: T.fontMono,
                fontSize: 12,
                color: T.muted,
                letterSpacing: "0.14em",
                fontWeight: 700,
                textTransform: "uppercase",
                marginRight: 4,
              }}
            >
              Chapters
            </span>
            {chapterNums.slice(0, 6).map((n) => (
              <ChapterPill key={n} ch={n} accent={accent} />
            ))}
            {chapterNums.length > 6 && (
              <span
                style={{
                  fontFamily: T.fontMono,
                  fontSize: 12,
                  color: T.muted,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                }}
              >
                +{chapterNums.length - 6} more
              </span>
            )}
          </>
        )}
      </div>
    </article>
  );
}

function ChapterPill({ ch, accent }) {
  return (
    <Link
      to={chapterPath(ch)}
      style={{
        display: "inline-block",
        padding: "3px 9px",
        background: "transparent",
        border: `1px solid ${T.border}`,
        color: T.textDim,
        fontSize: 12,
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
        eyebrow="Executive Spine"
        title="The complete governing logic, compressed into seven points."
        intro="Every policy in the platform traces back to this spine. If a policy contradicts it, the policy goes."
      />
      <div
        style={{
          marginTop: 56,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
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
                display: "grid",
                gridTemplateRows: "subgrid",
                gridRow: "span 3",
                gap: 0,
              }}
            >
              <div
                style={{
                  fontFamily: T.fontMono,
                  color: accent,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  paddingBottom: 10,
                  alignSelf: "start",
                }}
              >
                {s.n}.
              </div>
              <h4
                style={{
                  margin: 0,
                  paddingBottom: 12,
                  fontSize: 18,
                  fontWeight: 800,
                  color: T.text,
                  letterSpacing: "-0.01em",
                  alignSelf: "start",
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
        {/* 8th cell — closing quote */}
        <div
          style={{
            background: T.surface,
            padding: "32px 28px",
            borderTop: `2px solid ${T.gold}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: T.fontMono,
              fontSize: 16,
              fontWeight: 700,
              fontStyle: "italic",
              color: T.gold,
              lineHeight: 1.5,
              letterSpacing: "0.02em",
            }}
          >
            &ldquo;Maximum freedom, maximum transparency, and if you abuse
            either one, we bury you.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

export function SectionHeader({ eyebrow, title, intro, align = "left", as: Heading = "h2" }) {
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
      <Heading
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
      </Heading>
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
