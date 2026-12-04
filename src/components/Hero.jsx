import React from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import { FAVORABILITY_SUMMARY } from "../data/favorability.js";
import TriBand from "./TriBand.jsx";
import SearchBox, { PopularChips } from "./SearchBox.jsx";

const PRINCIPLES = [
  "Liberty first, accountability enforced.",
  "Compassion measured by results, not intentions.",
  "Efficiency is an obligation, not austerity.",
  "Transparency replaces trust.",
  "Sovereignty in governance, not government in people.",
];

// Redesigned Jul 2026 for readability + impact. Three clear zones:
//   1. Headline block — eyebrow, H1, thesis subhead, one descriptor, CTAs.
//      The primary actions now sit directly under the headline instead of
//      being buried below the favorability + principles content.
//   2. Favorability proof card — the self-scored stat, contained so it reads
//      as evidence rather than competing with the headline.
//   3. Operating principles — a numbered, hairline-separated list.
// Removed (Jul 2026): the bottom trust-signal stat grid (it duplicated the
// "56 chapters / 65.7%" numbers already shown) and the tiny bottom thesis line
// (the thesis is now the headline subhead).
export default function Hero() {
  const fav = FAVORABILITY_SUMMARY;

  return (
    <section
      id="home"
      style={{
        position: "relative",
        padding: "150px 24px 110px",
        overflow: "hidden",
        background: `radial-gradient(ellipse at 50% 24%, ${T.bg2} 0%, ${T.bg} 62%)`,
      }}
    >
      <BackgroundGrid />
      <Glow />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 980,
          width: "100%",
          margin: "0 auto",
        }}
      >
        {/* ── Zone 1: Headline + primary actions ───────────────────────── */}
        <div style={{ textAlign: "center", maxWidth: 860, margin: "0 auto" }}>
          <div
            className="fadeUp"
            style={{
              fontFamily: T.fontMono,
              fontSize: 13,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: T.yellow,
              fontWeight: 700,
              marginBottom: 22,
            }}
          >
            Not left. Not right. Forward &mdash; and accountable.
          </div>

          <h1
            className="hero-title fadeUp-1"
            style={{
              margin: 0,
              fontSize: "clamp(52px, 8vw, 116px)",
              lineHeight: 0.92,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              color: T.text,
            }}
          >
            Reclaim Our Country.
          </h1>

          {/* Thesis — elevated from footnote to subhead */}
          <p
            className="fadeUp-2"
            style={{
              margin: "26px auto 0",
              maxWidth: 720,
              fontSize: "clamp(19px, 2.4vw, 27px)",
              lineHeight: 1.28,
              fontWeight: 700,
              letterSpacing: "-0.01em",
              color: T.text,
            }}
          >
            A Government You Own{" "}
            <span style={{ whiteSpace: "nowrap", color: T.gold }}>
              &mdash; Not One That Owns You.
            </span>
          </p>

          {/* One descriptor line — folds in the differentiators */}
          <p
            className="fadeUp-2"
            style={{
              margin: "18px auto 0",
              maxWidth: 600,
              fontSize: 16,
              lineHeight: 1.6,
              color: T.muted,
            }}
          >
            A complete, self-scored policy framework &mdash; 56 chapters, every
            tradeoff disclosed, every bill measured against the Five-Pillar Law
            Test.
          </p>

          {/* Issue search (Dec 2026) — type-ahead box + 6 popular-issue chips.
              Data loads on first focus; see lib/issuesStore.js. */}
          <div className="fadeUp-3" style={{ margin: "30px auto 0", maxWidth: 640 }}>
            <SearchBox size="large" hotkeyPriority={2} />
            <div style={{ marginTop: 12 }}>
              <PopularChips />
            </div>
          </div>

          {/* Primary actions — high on the page */}
          <div
            className="fadeUp-3"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 14,
              marginTop: 34,
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/platform"
              style={{
                padding: "16px 30px",
                background: T.gold,
                color: T.bg,
                borderRadius: 4,
                fontWeight: 800,
                fontSize: 14,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                transition: "all 0.2s",
                animation: "pulseGlow 2.4s ease-in-out infinite",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = T.goldHi;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = T.gold;
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Read the Platform →
            </Link>
            <Link
              to="/candidates"
              style={{
                padding: "16px 30px",
                background: "transparent",
                color: T.text,
                border: `1px solid ${T.borderStrong}`,
                borderRadius: 4,
                fontWeight: 800,
                fontSize: 14,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                transition: "all 0.2s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                e.currentTarget.style.borderColor = T.gold;
                e.currentTarget.style.color = T.gold;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = T.borderStrong;
                e.currentTarget.style.color = T.text;
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Become a Candidate →
            </Link>
          </div>

          <div className="fadeUp-3" style={{ marginTop: 16 }}>
            <a
              href="mailto:press@thereclaiminitiative.org"
              style={{
                fontFamily: T.fontMono,
                fontSize: 12,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: T.muted,
                textDecoration: "none",
                fontWeight: 700,
                transition: "color 0.2s",
                borderBottom: "1px solid transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = T.gold;
                e.currentTarget.style.borderBottomColor = T.gold;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = T.muted;
                e.currentTarget.style.borderBottomColor = "transparent";
              }}
            >
              Press &amp; Organizers →
            </a>
          </div>
        </div>

        {/* ── Zone 2: Favorability proof card ──────────────────────────── */}
        <div
          className="fadeUp-4"
          style={{
            margin: "72px auto 0",
            maxWidth: 620,
            padding: "clamp(24px, 4vw, 36px)",
            background: "rgba(255,255,255,0.02)",
            border: `1px solid ${T.border}`,
            borderRadius: 12,
            backdropFilter: "blur(8px)",
          }}
        >
          <TriBand height={6} animated neutral />

          <div style={{ marginTop: 26, textAlign: "center" }}>
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: "clamp(46px, 8vw, 72px)",
                fontWeight: 900,
                color: T.yellow,
                letterSpacing: "-0.03em",
                lineHeight: 1,
              }}
            >
              {fav.avgFavorability}%
            </div>
            <div
              style={{
                fontFamily: T.fontMono,
                fontSize: 12,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: T.textDim,
                fontWeight: 700,
                marginTop: 10,
              }}
            >
              Average favorability across the {fav.scoredChapters} scored chapters ({fav.pendingPollChapters} pending poll)
            </div>
          </div>

          <div
            style={{
              height: 1,
              background: T.border,
              margin: "26px 0",
            }}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 8,
            }}
          >
            {[
              { label: "Republicans", pct: fav.avgGOP },
              { label: "Independents", pct: fav.avgIND },
              { label: "Democrats", pct: fav.avgDEM },
            ].map((g, i) => (
              <div
                key={g.label}
                style={{
                  textAlign: "center",
                  borderLeft: i > 0 ? `1px solid ${T.border}` : "none",
                }}
              >
                <div
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: "clamp(20px, 3vw, 24px)",
                    fontWeight: 800,
                    color: T.text,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {g.pct}%
                </div>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: T.muted,
                    fontWeight: 700,
                    marginTop: 4,
                  }}
                >
                  {g.label}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 22,
              fontSize: 11,
              lineHeight: 1.6,
              color: T.muted,
              textAlign: "center",
              letterSpacing: "0.04em",
            }}
          >
            Self-scored. Every chapter published with its novelty classification
            and full tradeoff disclosure.
          </div>
        </div>

        {/* ── Zone 3: Operating principles ─────────────────────────────── */}
        <div className="fadeUp-5" style={{ margin: "84px auto 0", maxWidth: 680 }}>
          <div
            style={{
              textAlign: "center",
              fontFamily: T.fontMono,
              fontSize: 12,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: T.gold,
              fontWeight: 700,
              marginBottom: 30,
            }}
          >
            — The Operating Principles
          </div>

          <div style={{ borderTop: `1px solid ${T.border}` }}>
            {PRINCIPLES.map((p, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 20,
                  alignItems: "baseline",
                  padding: "18px 4px",
                  borderBottom: `1px solid ${T.border}`,
                }}
              >
                <span
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 13,
                    fontWeight: 800,
                    color: T.gold,
                    minWidth: 26,
                    letterSpacing: "0.04em",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  style={{
                    fontSize: "clamp(16px, 1.7vw, 20px)",
                    lineHeight: 1.45,
                    color: T.text,
                    fontWeight: 600,
                  }}
                >
                  {p}
                </span>
              </div>
            ))}
          </div>

          <p
            style={{
              margin: "34px 0 0",
              textAlign: "center",
              fontFamily: T.fontMono,
              fontSize: "clamp(14px, 1.6vw, 18px)",
              fontWeight: 800,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: T.text,
              lineHeight: 1.5,
            }}
          >
            This isn't a new ideology. This is a new operating manual.
          </p>
        </div>
      </div>
    </section>
  );
}

function BackgroundGrid() {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `linear-gradient(${T.border} 1px, transparent 1px),
                          linear-gradient(90deg, ${T.border} 1px, transparent 1px)`,
        backgroundSize: "64px 64px",
        maskImage:
          "radial-gradient(ellipse at 50% 34%, black 30%, transparent 75%)",
        WebkitMaskImage:
          "radial-gradient(ellipse at 50% 34%, black 30%, transparent 75%)",
        opacity: 0.5,
      }}
    />
  );
}

function Glow() {
  return (
    <>
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(244,196,48,0.18), transparent 60%)",
          top: -200,
          left: "50%",
          transform: "translateX(-50%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(230,57,70,0.12), transparent 60%)",
          bottom: -100,
          left: -100,
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.12), transparent 60%)",
          bottom: -100,
          right: -100,
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
    </>
  );
}
