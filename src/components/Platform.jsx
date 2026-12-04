import React, { useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import { PLATFORM_PARTS } from "../data/platform.js";
import { SectionHeader } from "./Reclamations.jsx";
import { chapterPath } from "../data/chapter-slugs.js";

export default function Platform() {
  const [active, setActive] = useState(PLATFORM_PARTS[0].id);
  const part = PLATFORM_PARTS.find((p) => p.id === active);

  return (
    <section
      id="platform"
      style={{
        padding: "120px 24px",
        background: `linear-gradient(180deg, ${T.bg} 0%, ${T.bg2} 100%)`,
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          as="h1"
          eyebrow="The Complete Platform"
          title="56 Chapters · 9 Parts · The Complete Platform"
          intro="Every chapter must trace back to the doctrine. If it can't, it doesn't belong here. Each chapter is a complete policy white paper with implementation timelines, metrics & accountability, novelty classification, favorability assessment, and cross-partisan appeal."
        />

        <div
          style={{
            marginTop: 56,
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            paddingBottom: 16,
            borderBottom: `1px solid ${T.border}`,
          }}
        >
          {PLATFORM_PARTS.map((p) => {
            const isActive = p.id === active;
            return (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                style={{
                  padding: "10px 14px",
                  background: isActive ? T.gold : "transparent",
                  color: isActive ? T.bg : T.textDim,
                  border: `1px solid ${isActive ? T.gold : T.border}`,
                  borderRadius: 4,
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  transition: "all 0.2s",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = T.gold;
                    e.currentTarget.style.color = T.text;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = T.border;
                    e.currentTarget.style.color = T.textDim;
                  }
                }}
              >
                <span
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 12,
                    opacity: 0.7,
                  }}
                >
                  {p.n}
                </span>
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 48,
            display: "grid",
            gridTemplateColumns: "1fr 2.2fr",
            gap: 48,
            alignItems: "start",
          }}
          className="platform-grid"
        >
          <aside
            style={{
              position: "sticky",
              top: 100,
              padding: 28,
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderLeft: `3px solid ${T.gold}`,
              borderRadius: 6,
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontFamily: T.fontMono,
                color: T.gold,
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                marginBottom: 12,
                fontWeight: 700,
              }}
            >
              Part {part.n} · {part.range}
            </div>
            <h3
              style={{
                margin: "0 0 16px 0",
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: "-0.02em",
                color: T.text,
                lineHeight: 1.1,
              }}
            >
              {part.label}
            </h3>
            <p
              style={{
                margin: 0,
                color: T.textDim,
                fontSize: 15,
                lineHeight: 1.65,
              }}
            >
              {part.blurb}
            </p>
            <div
              style={{
                marginTop: 24,
                paddingTop: 20,
                borderTop: `1px solid ${T.border}`,
                fontSize: 12,
                color: T.muted,
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                fontWeight: 700,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>{part.chapters.length} chapters</span>
              <span style={{ color: T.gold }}>{part.range}</span>
            </div>
          </aside>

          <div style={{ display: "grid", gap: 14 }}>
            {part.chapters.map((c) => (
              <ChapterCard key={c.ch} chapter={c} />
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .platform-grid {
              grid-template-columns: 1fr !important;
            }
            .platform-grid > aside {
              position: static !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}

function ChapterCard({ chapter }) {
  return (
    <Link
      to={chapterPath(chapter.ch)}
      style={{
        display: "block",
        textAlign: "left",
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 6,
        padding: 24,
        transition: "all 0.2s",
        width: "100%",
        color: T.text,
        textDecoration: "none",
        cursor: "pointer",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = T.gold;
        e.currentTarget.style.background = T.surface2;
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = T.border;
        e.currentTarget.style.background = T.surface;
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 16,
          marginBottom: 8,
        }}
      >
        <div
          style={{
            fontFamily: T.fontMono,
            color: T.gold,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Chapter {chapter.ch}
        </div>
        <div
          style={{
            fontFamily: T.fontMono,
            color: T.muted,
            fontSize: 12,
            letterSpacing: "0.06em",
          }}
        >
          {chapter.tag}
        </div>
      </div>
      <h4
        style={{
          margin: "0 0 12px 0",
          fontSize: 20,
          fontWeight: 800,
          letterSpacing: "-0.01em",
          lineHeight: 1.25,
          color: T.text,
        }}
      >
        {chapter.title}
      </h4>
      <p
        style={{
          margin: 0,
          color: T.textDim,
          fontSize: 15,
          lineHeight: 1.65,
        }}
      >
        {chapter.body}
      </p>
      <div
        style={{
          marginTop: 14,
          fontFamily: T.fontMono,
          fontSize: 12,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: T.muted,
          fontWeight: 700,
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        Read full chapter <span aria-hidden="true">→</span>
      </div>
    </Link>
  );
}
