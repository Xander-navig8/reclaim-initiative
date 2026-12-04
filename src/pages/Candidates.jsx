import React, { useState } from "react";
import { Link } from "react-router-dom";
import { T, TRI, textTone, PILLAR_COLORS } from "../styles/theme.js";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";
import { SectionHeader } from "../components/Reclamations.jsx";
import { RECLAMATIONS } from "../data/reclamations.js";
import TriBand from "../components/TriBand.jsx";
import { chapterPath } from "../data/chapter-slugs.js";
import { CONTACT_MAILTO } from "../data/founder.js";

const PILLARS = [
  { n: "01", name: "Freedom", accent: T.red, question: "Does this expand or contract individual liberty?" },
  { n: "02", name: "Household Finances", accent: T.yellow, question: "Does this raise or lower after-tax disposable income?" },
  { n: "03", name: "Public Health", accent: T.blue, question: "Does this measurably improve population-level health?" },
  { n: "04", name: "Transparency", accent: T.gold, question: "Does this expand or contract public visibility into government?" },
  { n: "05", name: "Government Spending", accent: PILLAR_COLORS["Smaller Government"], question: "Does this increase or decrease federal spending as % of GDP?" },
];

const TIERS = [
  {
    id: "full",
    label: "Full Endorsement",
    color: T.gold,
    commitment: "Publicly adopt the full Reclaim Initiative framework. Agree to be scored against the Five Pillar Test. Allow your voting record to be tracked on this platform.",
    benefits: "Listed as \"Reclaim-Endorsed\" on the website. Access to full policy brief library. Campaign messaging support from initiative data. Featured in endorsement tracker.",
    cta: "Apply for Full Endorsement",
  },
  {
    id: "partial",
    label: "Partial Adoption",
    color: T.blue,
    commitment: "Select specific chapters or reclamations to adopt. Publicly commit to those positions. Agree to transparency on adopted positions.",
    benefits: "Listed with adopted chapters highlighted. Access to briefs for adopted chapters. Visibility in the endorsement tracker with adoption percentage shown.",
    cta: "Select Chapters to Adopt",
  },
  {
    id: "reference",
    label: "Policy Reference",
    color: T.muted,
    commitment: "Use Reclaim Initiative data, analysis, and policy language in your campaign without formal endorsement.",
    benefits: "Access to downloadable policy briefs and fiscal projections. No public listing or formal obligation. Use the math — credit optional.",
    cta: "Request Policy Briefs",
  },
];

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

export default function Candidates() {
  return (
    <main style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label="For Candidates" />
      <HeroSection />
      <ScorecardSection />
      <AdoptionSection />
      <BriefsSection />
      <EndorsementTracker />
      <ClosingCTA />
    </main>
  );
}

function HeroSection() {
  return (
    <section
      style={{
        padding: "80px 24px 96px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 14px",
            border: `1px solid ${T.borderStrong}`,
            borderRadius: 999,
            fontSize: 13,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: T.gold,
            fontWeight: 700,
            marginBottom: 32,
            background: "rgba(244,196,48,0.06)",
          }}
        >
          For Candidates & Legislators
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: "clamp(44px, 7vw, 96px)",
            lineHeight: 1.05,
            fontWeight: 900,
            letterSpacing: "-0.01em",
            color: T.text,
          }}
        >
          Run on the Math.{" "}
          <span style={{ color: T.gold }}>Not the Messaging.</span>
        </h1>

        <p
          style={{
            margin: "32px auto 0",
            maxWidth: 720,
            fontSize: "clamp(17px, 1.5vw, 20px)",
            lineHeight: 1.55,
            color: T.textDim,
            fontWeight: 500,
          }}
        >
          The Reclaim Initiative gives candidates a policy framework backed by 56
          chapters of analysis, 22 fiscal projections, and cross-partisan
          favorability data. Adopt what works. Win on substance.
        </p>

        <div style={{ marginTop: 40, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
          <Link
            to="/scorecard"
            style={{
              padding: "14px 24px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textDecoration: "none",
              transition: "all 0.2s",
            }}
          >
            See the Scorecard
          </Link>
          <a
            href="#adopt"
            style={{
              padding: "14px 24px",
              background: "transparent",
              color: T.text,
              border: `1px solid ${T.borderStrong}`,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textDecoration: "none",
              transition: "all 0.2s",
            }}
          >
            How to Adopt
          </a>
        </div>
      </div>
    </section>
  );
}

function ScorecardSection() {
  return (
    <section
      id="scorecard"
      style={{
        padding: "96px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="The Five-Pillar Scorecard"
          title="Every bill. Every vote. Five questions."
          intro="The Five-Pillar Law Test is the Reclaim Initiative's binding legislative standard. Any bill that fails all five pillars is returned to committee. Candidates who adopt the framework agree to be scored against these pillars — publicly, transparently, on the record."
        />

        <div
          style={{
            marginTop: 56,
            display: "grid",
            gap: 1,
            background: T.border,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {PILLARS.map((p) => (
            <div
              key={p.n}
              style={{
                background: T.surface,
                padding: "24px 28px",
                display: "grid",
                gridTemplateColumns: "56px 1fr 2fr 120px",
                alignItems: "center",
                gap: 20,
              }}
              className="scorecard-row"
            >
              <div
                style={{
                  fontFamily: T.fontMono,
                  fontSize: 14,
                  fontWeight: 800,
                  color: textTone(p.accent),
                  letterSpacing: "0.12em",
                }}
              >
                {p.n}
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 800, color: T.text, letterSpacing: "-0.01em" }}>
                  {p.name}
                </div>
              </div>
              <div style={{ fontSize: 14, color: T.textDim, lineHeight: 1.5 }}>
                {p.question}
              </div>
              <div style={{ textAlign: "right" }}>
                <ScoreBar accent={p.accent} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 40, textAlign: "center" }}>
          <Link
            to="/five-pillar-test"
            style={{
              padding: "14px 28px",
              background: "transparent",
              border: `1px solid ${T.borderStrong}`,
              color: T.text,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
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
            See the Full Five-Pillar Test →
          </Link>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .scorecard-row {
              grid-template-columns: 1fr !important;
              gap: 8px !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
}

function ScoreBar({ accent }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: T.fontMono, fontSize: 13, color: T.muted, fontWeight: 700 }}>
      <span>−5</span>
      <span
        style={{
          width: 60,
          height: 4,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${T.crimson}, ${T.muted}, ${accent})`,
        }}
      />
      <span style={{ color: textTone(accent), fontWeight: 800 }}>+5</span>
    </div>
  );
}

function AdoptionSection() {
  return (
    <section id="adopt" style={{ padding: "96px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="Three Ways to Engage"
          title="Adopt the framework. Use the data. Win on substance."
          intro="Whether you're running for city council or the U.S. Senate, the Reclaim Initiative offers three tiers of engagement — from full endorsement to quiet policy reference. Pick the level that fits your race."
        />

        <div
          style={{
            marginTop: 56,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            background: T.border,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
          className="adoption-grid"
        >
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              style={{
                background: T.surface,
                padding: "32px 28px",
                borderTop: `3px solid ${tier.color}`,
                display: "grid",
                gridTemplateRows: "subgrid",
                gridRow: "span 5",
                gap: 0,
              }}
            >
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: tier.color,
                  paddingBottom: 16,
                  alignSelf: "start",
                }}
              >
                {tier.label}
              </div>

              <div style={{ paddingBottom: 20, alignSelf: "start" }}>
                <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.muted, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase", marginBottom: 8 }}>
                  What You Commit To
                </div>
                <p style={{ margin: 0, fontSize: 14, color: T.textDim, lineHeight: 1.6 }}>
                  {tier.commitment}
                </p>
              </div>

              <div style={{ paddingBottom: 20, alignSelf: "start" }}>
                <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.muted, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase", marginBottom: 8 }}>
                  What You Get
                </div>
                <p style={{ margin: 0, fontSize: 14, color: T.textDim, lineHeight: 1.6 }}>
                  {tier.benefits}
                </p>
              </div>

              <TriBand height={2} />

              <div style={{ paddingTop: 20, alignSelf: "end" }}>
                <a
                  href={CONTACT_MAILTO}
                  style={{
                    display: "block",
                    textAlign: "center",
                    padding: "12px 20px",
                    background: tier.id === "full" ? T.gold : "transparent",
                    color: tier.id === "full" ? T.bg : T.text,
                    border: tier.id === "full" ? "none" : `1px solid ${T.borderStrong}`,
                    borderRadius: 4,
                    fontWeight: 800,
                    fontSize: 13,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                >
                  {tier.cta} →
                </a>
              </div>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 880px) {
            .adoption-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function BriefsSection() {
  return (
    <section
      style={{
        padding: "96px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="Policy Briefs · 12 Reclamations"
          title="Each Reclamation is a campaign message with 56 chapters of evidence behind it."
          intro="Download the brief for any Reclamation. Each one includes the core message, the driving chapters, key fiscal projections, and favorability data across all voter segments. Use them in debates, town halls, mailers, and policy statements."
        />

        <div
          style={{
            marginTop: 56,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 1,
            background: T.border,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {RECLAMATIONS.map((r, i) => {
            const accent = TRI[i % TRI.length];
            const chapterNums = parseChapters(r.chapters);
            return (
              <div
                key={r.n}
                style={{
                  background: T.surface,
                  padding: "28px 24px",
                  borderTop: `3px solid ${accent}`,
                  display: "grid",
                  gridTemplateRows: "subgrid",
                  gridRow: "span 4",
                  gap: 0,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    paddingBottom: 12,
                    alignSelf: "start",
                  }}
                >
                  <div style={{ fontFamily: T.fontSans, fontSize: 13, fontWeight: 700, letterSpacing: "0.06em", color: textTone(accent) }}>
                    Reclamation {r.n}
                  </div>
                  <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.muted, letterSpacing: "0.08em" }}>
                    {chapterNums.length} chapters
                  </div>
                </div>

                <h3
                  style={{
                    margin: 0,
                    paddingBottom: 10,
                    fontSize: 19,
                    fontWeight: 800,
                    color: T.text,
                    lineHeight: 1.15,
                    letterSpacing: "-0.01em",
                    alignSelf: "start",
                  }}
                >
                  {r.title}
                </h3>

                <p style={{ margin: 0, paddingBottom: 16, fontSize: 13, color: T.textDim, lineHeight: 1.6 }}>
                  {r.lost}
                </p>

                <div style={{ display: "flex", gap: 8, alignSelf: "end", flexWrap: "wrap" }}>
                  <Link
                    to={chapterPath(chapterNums[0] || 1)}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      padding: "10px 14px",
                      background: "transparent",
                      border: `1px solid ${T.border}`,
                      color: T.textDim,
                      borderRadius: 4,
                      fontWeight: 700,
                      fontSize: 13,
                      fontFamily: T.fontSans,
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      transition: "all 0.18s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = accent;
                      e.currentTarget.style.color = textTone(accent);
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = T.border;
                      e.currentTarget.style.color = T.textDim;
                    }}
                  >
                    Read Chapters →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function EndorsementTracker() {
  const placeholders = [
    { name: "Your Name Here", district: "Your District", adopted: 56 },
    { name: "Your Name Here", district: "Your District", adopted: 32 },
    { name: "Your Name Here", district: "Your District", adopted: 12 },
  ];

  return (
    <section style={{ padding: "96px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="Endorsement Tracker"
          title="Endorsed candidates appear here — with scores, adopted chapters, and full transparency."
          intro="As candidates adopt the framework, they'll appear in this tracker with their pillar scores and adopted chapters. Every position is public, every score is calculated, every vote is tracked."
        />

        <div
          style={{
            marginTop: 56,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
          }}
          className="endorsement-grid"
        >
          {placeholders.map((p, i) => (
            <div
              key={i}
              style={{
                background: T.surface,
                // Placeholder cards read as "empty slot" via the dashed border
                // (was opacity 0.5, which pushed the text under 4.5:1).
                border: `1px dashed ${T.borderStrong}`,
                borderTop: `3px solid ${T.borderStrong}`,
                borderRadius: 8,
                padding: "32px 24px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: T.bg2,
                  border: `2px dashed ${T.border}`,
                  margin: "0 auto 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  color: T.muted,
                }}
              >
                ?
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: T.muted, marginBottom: 4 }}>
                {p.name}
              </div>
              <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.muted, letterSpacing: "0.08em", marginBottom: 16 }}>
                {p.district}
              </div>
              <div style={{ display: "flex", gap: 4, justifyContent: "center", marginBottom: 16 }}>
                {PILLARS.map((pl) => (
                  <div
                    key={pl.n}
                    style={{
                      width: 32,
                      height: 6,
                      borderRadius: 3,
                      background: T.bg,
                    }}
                  />
                ))}
              </div>
              <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.muted, letterSpacing: "0.06em" }}>
                {p.adopted} / 56 CHAPTERS
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 40, textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <a
              href={CONTACT_MAILTO}
              style={{
                display: "inline-block",
                padding: "16px 28px",
                background: T.gold,
                color: T.bg,
                borderRadius: 4,
                fontWeight: 800,
                fontSize: 14,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
            >
              Apply for Endorsement →
            </a>
            <Link
              to="/scorecard"
              style={{
                display: "inline-block",
                padding: "16px 28px",
                background: "transparent",
                border: `1px solid ${T.borderStrong}`,
                color: T.text,
                borderRadius: 4,
                fontWeight: 800,
                fontSize: 14,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
            >
              View Congressional Scorecard →
            </Link>
          </div>
        </div>

        <style>{`
          @media (max-width: 880px) {
            .endorsement-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function ClosingCTA() {
  return (
    <section
      style={{
        padding: "80px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 13,
            color: T.gold,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          — The Framework Is Published. The Data Is Open.
        </div>
        <h2
          style={{
            margin: "0 0 24px 0",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 900,
            letterSpacing: "-0.01em",
            lineHeight: 1.05,
            color: T.text,
          }}
        >
          The only question is whether your{" "}
          <span style={{ color: T.gold }}>representative</span> has read it.
        </h2>
        <p style={{ margin: "0 0 32px 0", fontSize: 17, color: T.textDim, lineHeight: 1.6 }}>
          Share this page with any candidate running in your district. If they
          won't engage with the math, ask them what they're running on instead.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
          <Link
            to="/platform"
            style={{
              padding: "14px 24px",
              background: "transparent",
              border: `1px solid ${T.borderStrong}`,
              color: T.text,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textDecoration: "none",
            }}
          >
            Read the Full Platform
          </Link>
          <Link
            to="/analysis"
            style={{
              padding: "14px 24px",
              background: "transparent",
              border: `1px solid ${T.borderStrong}`,
              color: T.text,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textDecoration: "none",
            }}
          >
            See the Visual Analysis
          </Link>
        </div>
      </div>
    </section>
  );
}
