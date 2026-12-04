import React from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import { FAVORABILITY_SUMMARY, FAVORABILITY_SELF_ESTIMATE_LABEL } from "../data/favorability.js";
import { CHAPTER_SLUGS } from "../data/chapter-slugs.js";
import { PLATFORM_PARTS } from "../data/platform.js";
import { RECLAMATIONS } from "../data/reclamations.js";
import PartBand from "../ui/PartBand.jsx";
import CopyOptionTag from "../ui/CopyOptionTag.jsx";
import { HOME_COPY } from "../copy/home.js"; // [COPY OPTION — Xander to confirm]
import SearchBox, { PopularChips } from "./SearchBox.jsx";
import { CONTACT_MAILTO } from "../data/founder.js";
import BookDownload from "../ui/BookDownload.jsx";

// Chapter count from the slug map (one entry per chapter) so Home does not
// import the 500 KB chapter text module.
const CHAPTER_COUNT = Object.keys(CHAPTER_SLUGS).length;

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
// Dec 2026 ("Public Ledger" redesign): two-column hero ≥1000px — copy left,
// "At a glance" card right (counts from data + the same favorability numbers),
// Part band underneath. Copy unchanged.
export default function Hero() {
  const fav = FAVORABILITY_SUMMARY;

  return (
    <section id="home" className="hero">
      <BackgroundGrid />
      <Glow />

      <div className="hero-wrap">
        <div className="hero-grid">
          {/* ── Zone 1: Headline + primary actions ─────────────────────── */}
          <div className="hero-copy">
            {/* [COPY OPTION — Xander to confirm] was: "Not left. Not right. Forward — and accountable." */}
            <div className="eyebrow fadeUp hero-eyebrow">{HOME_COPY.eyebrow}</div>

            <h1 className="hero-title display fadeUp-1">
              Reclaim Our <em className="hero-title-em">Country.</em>
            </h1>

            {/* Thesis — elevated from footnote to subhead */}
            <p className="hero-sub display fadeUp-2">
              A Government You Own{" "}
              <span className="hero-sub-em">
                &mdash; Not One That Owns You.
              </span>
            </p>

            {/* One descriptor line — folds in the differentiators */}
            {/* [COPY OPTION — Xander to confirm] was: "A complete, self-scored policy
                framework — 56 chapters, every tradeoff disclosed, every bill measured
                against the Five-Pillar Law Test." */}
            <p className="hero-desc fadeUp-2">{HOME_COPY.descriptor}</p>

            {/* Issue search (Dec 2026) — type-ahead box + 6 popular-issue chips.
                Data loads on first focus; see lib/issuesStore.js. */}
            <div className="hero-search fadeUp-3">
              <SearchBox size="large" hotkeyPriority={2} />
              <div className="hero-search-chips">
                <PopularChips />
              </div>
            </div>

            {/* Primary actions — high on the page */}
            <div className="hero-ctas fadeUp-3">
              <Link to="/platform" className="btn btn-primary">
                Read the Platform →
              </Link>
              {/* [COPY OPTION — Xander to confirm] was: "Become a Candidate →" → /candidates */}
              <Link to={HOME_COPY.secondaryCta.to} className="btn btn-outline">
                {HOME_COPY.secondaryCta.label}
              </Link>
            </div>

            <div className="hero-links fadeUp-3">
              <BookDownload />
              <Link to={HOME_COPY.candidatesLink.to} className="btn-link">
                {HOME_COPY.candidatesLink.label}
              </Link>
              <a href={CONTACT_MAILTO} className="btn-link">
                Press &amp; Organizers →
              </a>
            </div>
          </div>

          {/* ── Zone 2: At-a-glance / favorability proof card ──────────── */}
          <aside className="glance-card fadeUp-4" aria-label="At a glance">
            <div className="glance-card-head">
              <span className="label">At a glance</span>
            </div>

            <div className="glance-counts">
              <Count n={CHAPTER_COUNT} label="Chapters" />
              <Count n={PLATFORM_PARTS.length} label="Parts" />
              <Count n={RECLAMATIONS.length} label="Reclamations" />
            </div>

            <div className="glance-fav">
              <div className="glance-fav-pct display data">{fav.avgFavorability}%</div>
              <div className="glance-fav-caption">
                Average favorability across the {fav.scoredChapters} scored chapters ({fav.pendingPollChapters} pending poll)
              </div>
              <div className="glance-fav-caption fav-self-estimate" role="note">{FAVORABILITY_SELF_ESTIMATE_LABEL}</div>
            </div>

            <div className="glance-party">
              {[
                { label: "Republicans", pct: fav.avgGOP, color: "var(--red)" },
                { label: "Independents", pct: fav.avgIND, color: "var(--gold)" },
                { label: "Democrats", pct: fav.avgDEM, color: "var(--blue)" },
              ].map((g) => (
                <div key={g.label} className="glance-party-row">
                  <span className="glance-party-pct data">{g.pct}%</span>
                  <span className="glance-party-label">{g.label}</span>
                  <span className="glance-party-track">
                    <span className="glance-party-fill" style={{ width: `${g.pct}%`, background: g.color }} />
                  </span>
                </div>
              ))}
            </div>

            {/* Shown at the top of the card via CSS order; DOM order unchanged. */}
            <div className="glance-selfscored">
              Self-scored. Every chapter published with its novelty classification
              and full tradeoff disclosure.
            </div>
          </aside>
        </div>

        <CopyOptionTag />
        <PartBand className="hero-band" />

        {/* ── Zone 3: Operating principles ───────────────────────────── */}
        <div className="principles fadeUp-5">
          <div className="eyebrow principles-eyebrow">— The Operating Principles</div>

          <ol className="principles-list">
            {PRINCIPLES.map((p, i) => (
              <li key={i} className="principles-item">
                <span className="principles-n data">{String(i + 1).padStart(2, "0")}</span>
                <span className="principles-text">{p}</span>
              </li>
            ))}
          </ol>

          <p className="principles-close">
            This isn't a new ideology. This is a new operating manual.
          </p>
        </div>
      </div>
    </section>
  );
}

function Count({ n, label }) {
  return (
    <div className="glance-count">
      <span className="glance-count-n display data">{n}</span>
      <span className="glance-count-label label">{label}</span>
    </div>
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
        opacity: 0.4,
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
            "radial-gradient(circle, rgba(244,196,48,0.14), transparent 60%)",
          top: -260,
          left: "30%",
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
            "radial-gradient(circle, rgba(230,57,70,0.10), transparent 60%)",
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
            "radial-gradient(circle, rgba(59,130,246,0.10), transparent 60%)",
          bottom: -100,
          right: -100,
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
    </>
  );
}
