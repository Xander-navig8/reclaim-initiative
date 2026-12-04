import React, { useState } from "react";
import { Link } from "react-router-dom";
import { T, TRI, TRI_TEXT } from "../styles/theme.js";
import {
  HELPS,
  THREATS,
  FIGHT_FACTS,
  SEQUENCING,
  RECLAIMED,
  DELIVERS,
  SPINE,
  TEST_CONDITIONS,
  CLOSING_PARAGRAPH,
  OPENING_QUOTE,
  PART_AVERAGE,
} from "../data/implementation.js";
import LinkifyChapters from "../components/LinkifyChapters.jsx";
import MarkerText from "../ui/MarkerText.jsx";
import { chapterPath } from "../data/chapter-slugs.js";

// ─────────────────────────────────────────────────────────────────────────────
// LAYOUT PRIMITIVES
// ─────────────────────────────────────────────────────────────────────────────

const MAX = 1280;

function SectionHead({ eyebrow, title, intro, accent = T.gold }) {
  return (
    <div style={{ maxWidth: 880, margin: "0 auto 56px" }}>
      <div
        style={{
          fontSize: 12,
          fontFamily: T.fontMono,
          color: accent,
          textTransform: "uppercase",
          letterSpacing: "0.22em",
          fontWeight: 700,
          marginBottom: 16,
        }}
      >
        — {eyebrow}
      </div>
      <h2
        style={{
          fontSize: "clamp(28px, 4vw, 44px)",
          fontWeight: 900,
          lineHeight: 1.12,
          letterSpacing: "-0.01em",
          color: T.text,
          margin: 0,
          marginBottom: intro ? 20 : 0,
        }}
      >
        {title}
      </h2>
      {intro && (
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.65,
            color: T.textDim,
            margin: 0,
            maxWidth: 760,
          }}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

function Card({ children, color = T.gold, padding = 28, style }) {
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderTop: `3px solid ${color}`,
        padding,
        borderRadius: 6,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function ChapterPill({ ch }) {
  return (
    <Link
      to={chapterPath(ch)}
      className="tap-pad"
      style={{
        display: "inline-block",
        padding: "4px 10px",
        background: "rgba(244,196,48,0.08)",
        border: `1px solid rgba(244,196,48,0.28)`,
        color: T.gold,
        fontSize: 12,
        fontFamily: T.fontMono,
        fontWeight: 700,
        letterSpacing: "0.04em",
        borderRadius: 3,
        textDecoration: "none",
        transition: "all 0.18s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(244,196,48,0.18)";
        e.currentTarget.style.borderColor = T.gold;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(244,196,48,0.08)";
        e.currentTarget.style.borderColor = "rgba(244,196,48,0.28)";
      }}
    >
      Ch {ch}
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function Implementation() {
  return (
    <main style={{ background: T.bg, color: T.text }}>
      <Hero />
      <HelpsSection />
      <ThreatsSection />
      <WhyTheyFight />
      <SequencingSection />
      <ReclaimedSection />
      <DeliversSection />
      <SpineSection />
      <TestSection />
      <CTASection />
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      style={{
        padding: "168px 24px 96px",
        background: `radial-gradient(circle at 30% 20%, rgba(244,196,48,0.12), transparent 60%), radial-gradient(circle at 80% 80%, rgba(59,130,246,0.10), transparent 55%), ${T.bg}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: MAX, margin: "0 auto" }}>
        <div
          style={{
            fontSize: 12,
            fontFamily: T.fontMono,
            color: T.gold,
            textTransform: "uppercase",
            letterSpacing: "0.22em",
            fontWeight: 700,
            marginBottom: 20,
          }}
        >
          — Part IX · Implementation &amp; Reality
        </div>
        <h1
          style={{
            fontSize: "clamp(40px, 6vw, 72px)",
            fontWeight: 900,
            letterSpacing: "-0.02em",
            lineHeight: 1.04,
            margin: 0,
            marginBottom: 28,
            maxWidth: 1100,
          }}
        >
          Who this <span style={{ color: T.gold }}>helps</span>. Who it{" "}
          <span style={{ color: T.red }}>threatens</span>. And the{" "}
          <span style={{ color: T.blue }}>math</span> that still favors the
          people.
        </h1>
        <p
          style={{
            fontSize: "clamp(16px, 1.4vw, 19px)",
            lineHeight: 1.55,
            color: T.textDim,
            margin: 0,
            maxWidth: 920,
            marginBottom: 36,
          }}
        >
          {OPENING_QUOTE}
        </p>
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.7,
            color: T.muted,
            margin: 0,
            maxWidth: 920,
            marginBottom: 48,
          }}
        >
          This is the audit you do before you trust a reform platform: name —
          by category, not in vague terms — every group of Americans this
          platform is built to serve, every institution that stands to lose,
          why they will fight, and why the math still favors the people.
        </p>

        {/* Part IX averages */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 16,
            maxWidth: 720,
          }}
          className="hero-stats"
        >
          <HeroStat v={`${PART_AVERAGE.total}%`} l="Part IX Total" color={T.gold} />
          <HeroStat v={`${PART_AVERAGE.gop}%`} l="GOP" color={T.red} />
          <HeroStat v={`${PART_AVERAGE.dem}%`} l="DEM" color={T.blue} />
          <HeroStat v={`${PART_AVERAGE.ind}%`} l="IND" color={T.gold} />
        </div>

        <style>{`
          @media (max-width: 720px) {
            .hero-stats { grid-template-columns: repeat(2, 1fr) !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function HeroStat({ v, l, color }) {
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderLeft: `3px solid ${color}`,
        padding: "16px 20px",
        borderRadius: 4,
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 900, color, lineHeight: 1.1 }}>
        {v}
      </div>
      <div
        style={{
          fontSize: 12,
          color: T.muted,
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          marginTop: 4,
          fontWeight: 700,
          fontFamily: T.fontMono,
        }}
      >
        {l}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 1 — WHO THIS HELPS
// ─────────────────────────────────────────────────────────────────────────────

function HelpsSection() {
  return (
    <section style={{ padding: "112px 24px", borderBottom: `1px solid ${T.border}` }}>
      <div style={{ maxWidth: MAX, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Chapter 55 · Who This Helps"
          title="Twelve constituencies. Each gets named. Each gets a chapter list."
          intro="The Reclaim Initiative exists because something was taken from working Americans — not by foreign invasion, but by the slow, deliberate erosion of citizen power through opacity, dependency, and institutional self-interest. Every policy in this 56-chapter framework is an act of reclamation."
          accent={T.gold}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 20,
          }}
          className="grid-2"
        >
          {HELPS.map((h, i) => (
            <Card
              key={h.group}
              color={TRI[i % TRI.length]}
              padding={28}
              style={{ display: "grid", gridTemplateRows: "subgrid", gridRow: "span 3", gap: 0 }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  paddingBottom: 12,
                  gap: 12,
                  alignSelf: "start",
                }}
              >
                <h3
                  style={{
                    fontSize: 19,
                    fontWeight: 800,
                    color: T.text,
                    margin: 0,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {h.group}
                </h3>
                <div
                  style={{
                    fontSize: 12,
                    fontFamily: T.fontMono,
                    color: T.muted,
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  #{String(i + 1).padStart(2, "0")}
                </div>
              </div>
              <p
                style={{
                  fontSize: 14.5,
                  lineHeight: 1.65,
                  color: T.textDim,
                  margin: 0,
                  paddingBottom: 16,
                }}
              >
                <LinkifyChapters text={h.body} accent={T.green} />
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                  paddingTop: 12,
                  borderTop: `1px solid ${T.border}`,
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontFamily: T.fontMono,
                    color: T.muted,
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    fontWeight: 700,
                    marginRight: 8,
                    alignSelf: "center",
                  }}
                >
                  Key:
                </div>
                {h.chapters.map((c) => (
                  <ChapterPill key={c} ch={c} />
                ))}
              </div>
            </Card>
          ))}
        </div>

        <style>{`
          @media (max-width: 880px) {
            .grid-2 { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2 — WHO THIS THREATENS
// ─────────────────────────────────────────────────────────────────────────────

function ThreatsSection() {
  return (
    <section
      style={{
        padding: "112px 24px",
        background: `linear-gradient(180deg, ${T.bg} 0%, ${T.bg2} 100%)`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: MAX, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Chapter 55 · Who This Threatens"
          title="Thirteen institutions. An estimated $1–2 trillion of annual extraction."
          intro="The following institutions and industries extract value through corruption, regulatory capture, opacity, and dependency-based business models. Their resistance to this platform is not a flaw in the design — it is evidence of structural accuracy. They're fighting to keep what they took from you."
          accent={T.red}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 20,
          }}
          className="grid-2"
        >
          {THREATS.map((t, i) => (
            <Card key={t.group} color={T.red} padding={28} style={{ display: "grid", gridTemplateRows: "subgrid", gridRow: "span 3", gap: 0 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  paddingBottom: 12,
                  gap: 12,
                  alignSelf: "start",
                }}
              >
                <h3
                  style={{
                    fontSize: 19,
                    fontWeight: 800,
                    color: T.text,
                    margin: 0,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {t.group}
                </h3>
                {t.extraction && (
                  <div
                    style={{
                      fontSize: 12,
                      fontFamily: T.fontMono,
                      color: T.redText,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      fontWeight: 800,
                      background: "rgba(230,57,70,0.10)",
                      padding: "4px 10px",
                      borderRadius: 3,
                      textAlign: "right",
                    }}
                  >
                    {t.extraction}
                  </div>
                )}
              </div>
              <p
                style={{
                  fontSize: 14.5,
                  lineHeight: 1.65,
                  color: T.textDim,
                  margin: 0,
                  paddingBottom: 16,
                }}
              >
                <LinkifyChapters text={t.body} accent={T.crimson} />
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                  paddingTop: 12,
                  borderTop: `1px solid ${T.border}`,
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontFamily: T.fontMono,
                    color: T.muted,
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    fontWeight: 700,
                    marginRight: 8,
                    alignSelf: "center",
                  }}
                >
                  Threatened by:
                </div>
                {t.chapters.map((c) => (
                  <ChapterPill key={c} ch={c} />
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 3 — WHY THEY'LL FIGHT — AND WHY THE MATH FAVORS THE PEOPLE
// ─────────────────────────────────────────────────────────────────────────────

function WhyTheyFight() {
  return (
    <section style={{ padding: "112px 24px", borderBottom: `1px solid ${T.border}` }}>
      <div style={{ maxWidth: MAX, margin: "0 auto" }}>
        <SectionHead
          eyebrow="The Math"
          title="Why they'll fight — and why the math still favors the people."
          intro="The combined lobbying, campaign finance, and institutional advocacy budget of the groups threatened by this platform exceeds $15 billion annually. They control narratives. They fund opposition. They have structural advantages in every branch. But here's the math that matters."
          accent={T.blue}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 16,
          }}
          className="grid-4"
        >
          {FIGHT_FACTS.map((f, i) => (
            <Card key={i} color={TRI[i % TRI.length]} padding={28}>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 900,
                  color: T.gold,
                  lineHeight: 1.1,
                  letterSpacing: "-0.01em",
                  marginBottom: 8,
                }}
              >
                {f.v}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: T.text,
                  marginBottom: 10,
                  lineHeight: 1.4,
                }}
              >
                <MarkerText text={f.l} />
              </div>
              <p
                style={{
                  fontSize: 13,
                  lineHeight: 1.6,
                  color: T.muted,
                  margin: 0,
                }}
              >
                <LinkifyChapters text={f.s} accent={T.gold} />
              </p>
            </Card>
          ))}
        </div>

        <div
          style={{
            marginTop: 48,
            padding: "32px 36px",
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderLeft: `3px solid ${T.gold}`,
            borderRadius: 6,
            maxWidth: 1080,
          }}
        >
          <p
            style={{
              fontSize: 16.5,
              lineHeight: 1.7,
              color: T.textDim,
              margin: 0,
            }}
          >
            <span style={{ color: T.gold, fontWeight: 700 }}>
              You don't need to convince people these are good ideas.
            </span>{" "}
            You need to show them someone is finally willing to do it.
          </p>
        </div>

        <style>{`
          @media (max-width: 1100px) {
            .grid-4 { grid-template-columns: repeat(2, 1fr) !important; }
          }
          @media (max-width: 600px) {
            .grid-4 { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 4 — STRATEGIC SEQUENCING
// ─────────────────────────────────────────────────────────────────────────────

function SequencingSection() {
  const [active, setActive] = useState(0);
  const block = SEQUENCING[active];
  const colorMap = { green: T.green, red: T.red, blue: T.blue, yellow: T.gold };
  const accent = colorMap[block.color] || T.gold;

  return (
    <section
      style={{
        padding: "112px 24px",
        background: T.bg2,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: MAX, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Sequencing Strategy"
          title="Some chapters poll above 80%. Some poll below 50%. We're upfront about which is which."
          intro="Every chapter is in the platform, fully written, with implementation timelines and tradeoffs disclosed. None are hidden or held back. But honesty about politics requires admitting that not every policy starts at the same support level. The chapters below are sorted by how easy or hard each one is to pass — not by what we say in public versus private. There is no public-versus-private here."
          accent={T.gold}
        />

        {/* Tab strip */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 32,
          }}
        >
          {SEQUENCING.map((s, i) => {
            const c = colorMap[s.color] || T.gold;
            const isActive = i === active;
            return (
              <button
                key={s.label}
                onClick={() => setActive(i)}
                style={{
                  padding: "12px 20px",
                  background: isActive ? c : "transparent",
                  color: isActive ? T.bg : T.textDim,
                  border: `1px solid ${isActive ? c : T.border}`,
                  borderRadius: 4,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  cursor: "pointer",
                  transition: "all 0.18s",
                  fontFamily: T.fontSans,
                }}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Active block */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: 32,
          }}
          className="seq-grid"
        >
          <div>
            <div
              style={{
                fontSize: 12,
                fontFamily: T.fontMono,
                color: accent,
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                fontWeight: 700,
                marginBottom: 12,
              }}
            >
              {block.threshold}
            </div>
            <h3
              style={{
                fontSize: 26,
                fontWeight: 900,
                color: T.text,
                margin: "0 0 18px 0",
                letterSpacing: "-0.01em",
              }}
            >
              {block.label}
            </h3>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.7,
                color: T.textDim,
                margin: 0,
              }}
            >
              <LinkifyChapters text={block.why} accent={accent} />
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 8,
            }}
            className="seq-items"
          >
            {block.items.map(([ch, name, pct]) => {
              const num = parseInt(ch.replace(/\D/g, ""), 10);
              return (
                <Link
                  key={ch + name}
                  to={chapterPath(num)}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                    padding: "14px 16px",
                    background: T.surface,
                    border: `1px solid ${T.border}`,
                    borderLeft: `3px solid ${accent}`,
                    borderRadius: 4,
                    textDecoration: "none",
                    transition: "all 0.18s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = T.surface2;
                    e.currentTarget.style.borderLeftWidth = "5px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = T.surface;
                    e.currentTarget.style.borderLeftWidth = "3px";
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 12,
                        fontFamily: T.fontMono,
                        color: T.muted,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        fontWeight: 700,
                        marginBottom: 4,
                      }}
                    >
                      {ch}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: T.text,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {name}
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 900,
                      color: accent,
                      flexShrink: 0,
                      fontFamily: T.fontMono,
                    }}
                  >
                    {pct}%
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <style>{`
          @media (max-width: 880px) {
            .seq-grid { grid-template-columns: 1fr !important; }
            .seq-items { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 5 — RECLAIMED (intro to Chapter 56)
// ─────────────────────────────────────────────────────────────────────────────

function ReclaimedSection() {
  return (
    <section
      style={{
        padding: "112px 24px",
        background: `radial-gradient(circle at 50% 30%, rgba(244,196,48,0.06), transparent 60%), ${T.bg}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: MAX, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Chapter 56 · A Government You Own"
          title="The Reclaim Initiative exists because something was taken."
          intro="Not by foreign armies or natural disasters — but by the slow, deliberate erosion of citizen power through opacity, dependency, and institutional self-interest. Every policy in this platform is an act of reclamation. Not nostalgia. Forward-looking restoration of principles that were always supposed to be non-negotiable: sovereignty, transparency, accountability, and results."
          accent={T.gold}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 14,
            marginTop: 24,
          }}
          className="reclaimed-grid"
        >
          {RECLAIMED.map(([k, v], i) => (
            <div
              key={k}
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderTop: `2px solid ${TRI[i % TRI.length]}`,
                padding: "24px 22px",
                borderRadius: 4,
                minHeight: 120,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontFamily: T.fontMono,
                  color: T.muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.16em",
                  fontWeight: 700,
                  marginBottom: 8,
                }}
              >
                Reclaim
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 900,
                  color: T.gold,
                  letterSpacing: "-0.01em",
                  marginBottom: 6,
                  lineHeight: 1.15,
                }}
              >
                {k}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: T.textDim,
                  lineHeight: 1.5,
                }}
              >
                <LinkifyChapters text={v} accent={TRI[i % TRI.length]} />
              </div>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 1000px) {
            .reclaimed-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
          @media (max-width: 520px) {
            .reclaimed-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 6 — WHAT 56 CHAPTERS DELIVER
// ─────────────────────────────────────────────────────────────────────────────

function DeliversSection() {
  return (
    <section
      style={{
        padding: "112px 24px",
        background: T.bg2,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: MAX, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Engineering Targets"
          title="What 56 chapters deliver at full implementation."
          intro="At full 20-year implementation, this platform projects spending from 24% of GDP to the staged ceiling (at most 20% of GDP by Year 10, a ceiling of 20% and a target of 18% by Year 20, and 15% only once legacy Social Security outlays fall below 1% of GDP), healthcare costs cut 30–40% through transparency, competition, and pharmacist/NP access — a target reachable only where states adopt all-payer hospital global budgets with a published growth cap (Maryland model; Ch 33), $22.4 trillion in unfunded liabilities addressed, with recognition-bond debt still outstanding past Year 20, and a path from a $1.85 trillion annual deficit toward structural surplus, timed by the scored model [PENDING: scored fiscal model]. These aren't campaign promises. They're engineering targets with implementation timelines, accountability metrics, and honest tradeoff disclosures attached to every single one."
          accent={T.gold}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 16,
          }}
          className="grid-4"
        >
          {DELIVERS.map((d, i) => (
            <Card key={i} color={TRI[i % TRI.length]} padding={28}>
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 900,
                  color: T.gold,
                  lineHeight: 1.1,
                  letterSpacing: "-0.01em",
                  marginBottom: 10,
                }}
              >
                {d.v}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: T.text,
                  marginBottom: 10,
                  lineHeight: 1.4,
                }}
              >
                <MarkerText text={d.l} />
              </div>
              <p
                style={{
                  fontSize: 13,
                  lineHeight: 1.6,
                  color: T.muted,
                  margin: 0,
                }}
              >
                <LinkifyChapters text={d.s} accent={TRI[i % TRI.length]} />
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 7 — THE GOVERNING LOGIC (EXECUTIVE SPINE)
// ─────────────────────────────────────────────────────────────────────────────

function SpineSection() {
  return (
    <section style={{ padding: "112px 24px", borderBottom: `1px solid ${T.border}` }}>
      <div style={{ maxWidth: MAX, margin: "0 auto" }}>
        <SectionHead
          eyebrow="The Executive Spine"
          title="Every policy traces back to seven principles."
          intro="Read top-to-bottom. The chapters change. The principles don't."
          accent={T.blue}
        />

        <ol
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "grid",
            gap: 14,
          }}
        >
          {SPINE.map((s, i) => (
            <li
              key={s.n}
              style={{
                display: "grid",
                gridTemplateColumns: "80px 1fr",
                gap: 24,
                alignItems: "start",
                padding: "24px 28px",
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderLeft: `3px solid ${TRI[i % TRI.length]}`,
                borderRadius: 4,
              }}
              className="spine-row"
            >
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 900,
                  color: TRI[i % TRI.length],
                  lineHeight: 1,
                  fontFamily: T.fontMono,
                  letterSpacing: "-0.04em",
                }}
              >
                {s.n}
              </div>
              <div>
                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 900,
                    color: T.text,
                    margin: "0 0 8px 0",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: T.textDim,
                    margin: 0,
                  }}
                >
                  <LinkifyChapters text={s.body} accent={T.gold} />
                </p>
              </div>
            </li>
          ))}
        </ol>

        <style>{`
          @media (max-width: 600px) {
            .spine-row { grid-template-columns: 60px 1fr !important; gap: 16px !important; padding: 20px !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 8 — THE TEST
// ─────────────────────────────────────────────────────────────────────────────

function TestSection() {
  return (
    <section
      style={{
        padding: "112px 24px",
        background: `linear-gradient(180deg, ${T.bg} 0%, ${T.bg2} 100%)`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: MAX, margin: "0 auto" }}>
        <SectionHead
          eyebrow="The Test"
          title="This platform succeeds when —"
          accent={T.gold}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 14,
          }}
          className="grid-2"
        >
          {TEST_CONDITIONS.map((c, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "44px 1fr",
                gap: 18,
                alignItems: "center",
                padding: "22px 26px",
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderTop: `2px solid ${TRI[i % TRI.length]}`,
                borderRadius: 4,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: `${TRI[i % TRI.length]}33`,
                  border: `1px solid ${TRI[i % TRI.length]}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: TRI_TEXT[i % TRI_TEXT.length],
                  fontWeight: 900,
                  fontFamily: T.fontMono,
                  fontSize: 16,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <p
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.55,
                  color: T.text,
                  margin: 0,
                  fontWeight: 600,
                }}
              >
                <LinkifyChapters text={c} accent={TRI[i % TRI.length]} />
              </p>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 56,
            padding: "32px 36px",
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderTop: `3px solid ${T.gold}`,
            borderRadius: 6,
            maxWidth: 1080,
          }}
        >
          <p
            style={{
              fontSize: 16.5,
              lineHeight: 1.75,
              color: T.textDim,
              margin: 0,
              fontStyle: "italic",
            }}
          >
            <LinkifyChapters text={CLOSING_PARAGRAPH} accent={T.gold} />
          </p>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CTA
// ─────────────────────────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section
      style={{
        padding: "120px 24px",
        background: T.bg,
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <div
          style={{
            fontSize: 12,
            fontFamily: T.fontMono,
            color: T.gold,
            textTransform: "uppercase",
            letterSpacing: "0.22em",
            fontWeight: 700,
            marginBottom: 24,
          }}
        >
          — Reclaim Our Country
        </div>
        <h2
          style={{
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 900,
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            margin: 0,
            marginBottom: 28,
          }}
        >
          A Government You <span style={{ color: T.gold }}>Own</span> — Not One
          That Owns You.
        </h2>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.7,
            color: T.textDim,
            margin: 0,
            marginBottom: 40,
          }}
        >
          Capable people building without permission. Markets rewarding value
          creation. Institutions serving the public. Abuse impossible to hide.
          Freedom that's real. Government that earns its authority every single
          day.
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/favorability"
            style={{
              padding: "16px 32px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontWeight: 800,
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              fontSize: 13,
              textDecoration: "none",
              transition: "all 0.18s",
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
            See the Favorability Analysis
          </Link>
          <Link
            to="/analysis"
            style={{
              padding: "16px 32px",
              background: "transparent",
              color: T.text,
              border: `1px solid ${T.borderStrong}`,
              borderRadius: 4,
              fontWeight: 800,
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              fontSize: 13,
              textDecoration: "none",
              transition: "all 0.18s",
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
            Run the Numbers
          </Link>
        </div>
      </div>
    </section>
  );
}
