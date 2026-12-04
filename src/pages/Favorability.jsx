import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { T, textTone } from "../styles/theme.js";
import {
  FAVORABILITY_SUMMARY,
  FAVORABILITY_SELF_ESTIMATE_LABEL,
  PART_AVERAGES,
  TIER_DISTRIBUTION,
  TOP_10,
  BOTTOM_10,
  PARTISAN_GAPS,
  STRATEGIC_SEQUENCING,
  FAVORABILITY,
  TIER_LABEL,
} from "../data/favorability.js";
import { HELPS, THREATS } from "../data/implementation.js";
import LinkifyChapters from "../components/LinkifyChapters.jsx";
import MarkerText from "../ui/MarkerText.jsx";
import { chapterPath } from "../data/chapter-slugs.js";

// Tier → color (red/yellow/blue/grey) mapped to the platform's tri-color palette.
const TIER_COLORS = {
  1: T.green,   // Tier 1 (HIGH) — sage green is the platform's "winner" color
  2: T.yellow,  // Tier 2 (MEDIUM)
  3: T.crimson, // Tier 3 (LOWER)
  4: T.crimsonHi, // Tier 4 (HARDEST)
};
const TIER_NAME = {
  1: "Tier 1 — HIGH",
  2: "Tier 2 — MEDIUM",
  3: "Tier 3 — LOWER",
  4: "Tier 4 — HARDEST",
};

const PARTY_COLOR = {
  total: T.gold,
  gop: T.red,
  dem: T.blue,
  ind: T.yellow,
};

const PARTY_LABEL = {
  total: "Total",
  gop: "Republicans",
  dem: "Democrats",
  ind: "Independents",
};

export default function Favorability() {
  return (
    <main
      style={{
        background: T.bg,
        minHeight: "100vh",
        paddingTop: 96,
      }}
    >
      <Hero />
      <HeadlineStats />
      <TierDistribution />
      <PartAverages />
      <StrategicSequencing />
      <RankedTabs />
      <PartisanGapsSection />
      <StakeholderMap />
      <FullMatrix />
      <Footer />
    </main>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section
      style={{
        padding: "60px 24px 48px",
        textAlign: "center",
        position: "relative",
        background: `radial-gradient(ellipse at 50% 0%, ${T.bg2} 0%, ${T.bg} 70%)`,
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 14px",
            border: `1px solid ${T.borderStrong}`,
            borderRadius: 999,
            fontSize: 13,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: T.gold,
            fontWeight: 700,
            background: "rgba(244,196,48,0.06)",
            marginBottom: 28,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: T.gold,
              boxShadow: `0 0 12px ${T.gold}`,
            }}
          />
          Complete Platform Favorability Analysis · 56 Chapters (54 scored, 2 pending poll)
        </div>
        <SelfEstimateLabel style={{ margin: "0 auto 18px" }} />
        <h1
          style={{
            margin: 0,
            fontSize: "clamp(36px, 5.5vw, 72px)",
            fontWeight: 900,
            letterSpacing: "-0.01em",
            lineHeight: 1.05,
            color: T.text,
          }}
        >
          If nobody in power opposes a reform platform,{" "}
          <span style={{ color: T.gold }}>
            the platform isn't reforming anything.
          </span>
        </h1>
        <p
          style={{
            margin: "24px auto 0",
            maxWidth: 720,
            color: T.textDim,
            fontSize: 17,
            lineHeight: 1.55,
          }}
        >
          Estimates based on Gallup, Pew, Marist, KFF, BSG/FWD.us, Bisconti,
          Consumer Reports, and YouGov polling on comparable policies, 2023–2025.
          Novelty discount of 10–15% applied for unfamiliar proposals.
          Polling-to-ballot gap of 5–15% where ballot data exists. All estimates
          assume neutral framing — real-world favorability will be lower for
          policies drawing heavy opposition spending.
        </p>
        <div
          style={{
            marginTop: 28,
            display: "flex",
            justifyContent: "center",
            gap: 14,
            flexWrap: "wrap",
          }}
        >
          <a
            href="#full-matrix"
            style={{
              padding: "12px 22px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Skip to the full 56-chapter matrix ↓
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- HEADLINE STATS ---------- */
function HeadlineStats() {
  const stats = [
    {
      v: `${FAVORABILITY_SUMMARY.avgFavorability}%`,
      l: "Average favorability across the 54 scored chapters (2 pending poll)",
      s: "Cross-partisan support score, source-published.",
      c: T.gold,
    },
    {
      v: `${FAVORABILITY_SUMMARY.avgGOP}%`,
      l: "Average Republican favorability",
      s: "Across the full platform.",
      c: T.red,
    },
    {
      v: `${FAVORABILITY_SUMMARY.avgIND}%`,
      l: "Average Independent favorability",
      s: "Independents are the platform's strongest constituency overall.",
      c: T.yellow,
    },
    {
      v: `${FAVORABILITY_SUMMARY.avgDEM}%`,
      l: "Average Democrat favorability",
      s: "Across the full platform.",
      c: T.blue,
    },
  ];
  return (
    <section style={{ padding: "20px 24px 40px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SelfEstimateLabel style={{ marginBottom: 12 }} />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 1,
            background: T.border,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {stats.map((s, i) => (
            <div
              key={i}
              style={{
                background: T.surface,
                padding: "28px 24px",
                borderTop: `2px solid ${s.c}`,
              }}
            >
              <div
                style={{
                  fontSize: "clamp(28px, 3vw, 40px)",
                  fontWeight: 900,
                  color: textTone(s.c),
                  letterSpacing: "-0.03em",
                  fontFamily: T.fontMono,
                  lineHeight: 1,
                  marginBottom: 14,
                }}
              >
                {s.v}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: T.text,
                  marginBottom: 8,
                  lineHeight: 1.4,
                }}
              >
                {s.l}
              </div>
              <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.5 }}>
                {s.s}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TIER DISTRIBUTION ---------- */
function TierDistribution() {
  const [openTier, setOpenTier] = useState(null);

  const tierChapters = useMemo(() => {
    const grouped = { 1: [], 2: [], 3: [], 4: [] };
    FAVORABILITY.forEach((ch) => {
      if (ch.tier && grouped[ch.tier]) {
        grouped[ch.tier].push(ch);
      }
    });
    Object.values(grouped).forEach((arr) =>
      arr.sort((a, b) => b.total - a.total)
    );
    return grouped;
  }, []);

  const tiers = [
    {
      key: 1,
      label: "Tier 1 — EASIEST (70%+)",
      ...TIER_DISTRIBUTION.tier1,
      color: T.green,
      desc: "Easiest to pass. Universal-appeal chapters that opponents can't credibly attack in public.",
    },
    {
      key: 2,
      label: "Tier 2 — STRONG (60–69%)",
      ...TIER_DISTRIBUTION.tier2,
      color: T.yellow,
      desc: "Solid majority support across both parties. Significant lift but well within reach.",
    },
    {
      key: 3,
      label: "Tier 3 — DIFFICULT (50–59%)",
      ...TIER_DISTRIBUTION.tier3,
      color: T.crimson,
      desc: "Tight majorities. Require sustained public engagement and well-defended messaging.",
    },
    {
      key: 4,
      label: "Tier 4 — HARDEST (<50%)",
      ...TIER_DISTRIBUTION.tier4,
      color: T.crimsonHi,
      desc: "Structurally transformative — and the heaviest political lift. Fully written, fully disclosed.",
    },
  ];
  const totalCount = tiers.reduce((s, t) => s + t.chapters, 0);

  return (
    <section
      style={{
        padding: "40px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Tier Distribution · Source-Verbatim"
          title={`18 chapters poll easy. 25 poll strong. 10 are difficult. 1 is the hardest political fight.`}
          intro="Each chapter is bucketed by total favorability across all voters. Tier 1 is the easiest to pass — universal-appeal reforms opponents can't credibly oppose. Tier 4 is the hardest political lift — structurally transformative chapters that face the steepest climb. Every one is published, in full, with timelines and tradeoffs disclosed."
        />
        <div
          style={{
            marginTop: 32,
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 1,
            background: T.border,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
          className="tier-grid"
        >
          {tiers.map((t) => {
            const widthPct = (t.chapters / totalCount) * 100;
            const isOpen = openTier === t.key;
            const chaps = tierChapters[t.key] || [];
            return (
              <div
                key={t.key}
                style={{
                  background: T.surface,
                  padding: "24px 22px",
                  borderTop: `3px solid ${t.color}`,
                }}
              >
                <div
                  style={{
                    fontFamily: T.fontSans,
                    fontSize: 13,
                    fontWeight: 800,
                    color: textTone(t.color),
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: 12,
                  }}
                >
                  {t.label}
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 12 }}>
                  <div
                    style={{
                      fontFamily: T.fontMono,
                      fontSize: 38,
                      fontWeight: 900,
                      color: textTone(t.color),
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                    }}
                  >
                    {t.chapters}
                  </div>
                  <div
                    style={{
                      fontFamily: T.fontSans,
                      fontSize: 13,
                      color: T.muted,
                    }}
                  >
                    chapters
                  </div>
                </div>
                <div
                  style={{
                    height: 6,
                    background: T.bg,
                    borderRadius: 999,
                    overflow: "hidden",
                    marginBottom: 12,
                  }}
                >
                  <div
                    style={{
                      width: `${widthPct}%`,
                      height: "100%",
                      background: t.color,
                      transition: "width 0.4s",
                    }}
                  />
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: T.textDim,
                    lineHeight: 1.55,
                    marginBottom: 12,
                  }}
                >
                  {t.desc}
                </div>
                <button
                  onClick={() => setOpenTier(isOpen ? null : t.key)}
                  style={{
                    background: "none",
                    border: `1px solid ${T.border}`,
                    borderRadius: 6,
                    padding: "6px 12px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    width: "100%",
                    justifyContent: "center",
                    color: textTone(t.color),
                    fontFamily: T.fontSans,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    transition: "background 0.15s, border-color 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${t.color}15`;
                    e.currentTarget.style.borderColor = t.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                    e.currentTarget.style.borderColor = T.border;
                  }}
                >
                  {isOpen ? "Hide" : "View"} chapters
                  <span
                    style={{
                      display: "inline-block",
                      transition: "transform 0.2s",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      fontSize: 14,
                    }}
                  >
                    ▾
                  </span>
                </button>
                {isOpen && (
                  <div
                    style={{
                      marginTop: 12,
                      display: "flex",
                      flexDirection: "column",
                      gap: 0,
                      borderTop: `1px solid ${T.border}`,
                      paddingTop: 8,
                    }}
                  >
                    {chaps.map((ch) => (
                      <Link
                        key={ch.ch}
                        to={chapterPath(ch.ch)}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "7px 8px",
                          borderRadius: 4,
                          textDecoration: "none",
                          color: T.text,
                          fontSize: 13,
                          lineHeight: 1.4,
                          transition: "background 0.12s",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = `${t.color}12`)
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "transparent")
                        }
                      >
                        <span style={{ flex: 1, minWidth: 0 }}>
                          <span
                            style={{
                              fontFamily: T.fontMono,
                              fontWeight: 700,
                              color: T.muted,
                              fontSize: 13,
                              marginRight: 6,
                            }}
                          >
                            Ch {ch.ch}
                          </span>
                          {ch.title}
                        </span>
                        <span
                          style={{
                            fontFamily: T.fontMono,
                            fontWeight: 800,
                            fontSize: 13,
                            color: textTone(t.color),
                            marginLeft: 8,
                            flexShrink: 0,
                          }}
                        >
                          {ch.total}%
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .tier-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 560px) {
          .tier-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

/* ---------- PART AVERAGES ---------- */
function PartAverages() {
  return (
    <section style={{ padding: "60px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Platform-Wide Favorability Summary · Part Averages"
          title="Every Part of the platform polls above 64% overall."
          intro="Part-level averages from the source matrix. Republicans lead in Parts I, II, V, VI; Democrats lead in Part VII; Independents lead in Parts I, II, IX."
        />
        <div
          style={{
            marginTop: 32,
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <div
            className="part-row"
            style={{
              display: "grid",
              gridTemplateColumns: "0.5fr 2fr 1fr 1fr 1fr 1fr",
              background: T.bg2,
              borderBottom: `1px solid ${T.border}`,
            }}
          >
            {["", "Part", "Total", "GOP", "DEM", "IND"].map((h, i) => (
              <div
                key={i}
                style={{
                  padding: "14px 18px",
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  fontWeight: 800,
                  color:
                    h === "GOP"
                      ? T.redText
                      : h === "DEM"
                      ? T.blueText
                      : h === "IND"
                      ? T.yellow
                      : T.muted,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: i < 2 ? "flex-start" : "flex-end",
                }}
              >
                {h}
              </div>
            ))}
          </div>
          {PART_AVERAGES.map((p, i) => (
            <div
              key={i}
              className="part-row"
              style={{
                display: "grid",
                gridTemplateColumns: "0.5fr 2fr 1fr 1fr 1fr 1fr",
                borderBottom:
                  i < PART_AVERAGES.length - 1 ? `1px solid ${T.border}` : "none",
              }}
            >
              <div
                style={{
                  ...partCell,
                  fontFamily: T.fontMono,
                  color: T.gold,
                  fontWeight: 800,
                }}
              >
                {p.roman}
              </div>
              <div style={{ ...partCell, color: T.text, fontWeight: 700 }}>
                {p.title}
              </div>
              <PartCell value={p.total} color={T.gold} bold />
              <PartCell value={p.gop} color={T.red} />
              <PartCell value={p.dem} color={T.blue} />
              <PartCell value={p.ind} color={T.yellow} />
            </div>
          ))}
          <div
            className="part-row"
            style={{
              display: "grid",
              gridTemplateColumns: "0.5fr 2fr 1fr 1fr 1fr 1fr",
              background: T.bg2,
              borderTop: `1px solid ${T.borderStrong}`,
            }}
          >
            <div style={partCell}> </div>
            <div
              style={{
                ...partCell,
                color: T.gold,
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
                fontSize: 13,
              }}
            >
              Average across the 54 scored chapters (2 pending poll)
            </div>
            <PartCell value={FAVORABILITY_SUMMARY.avgFavorability} color={T.gold} bold />
            <PartCell value={FAVORABILITY_SUMMARY.avgGOP} color={T.red} bold />
            <PartCell value={FAVORABILITY_SUMMARY.avgDEM} color={T.blue} bold />
            <PartCell value={FAVORABILITY_SUMMARY.avgIND} color={T.yellow} bold />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 720px) {
          .part-row {
            grid-template-columns: 0.5fr 1.6fr 0.8fr 0.8fr 0.8fr 0.8fr !important;
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
}

function PartCell({ value, color, bold }) {
  return (
    <div
      style={{
        ...partCell,
        justifyContent: "flex-end",
        fontFamily: T.fontMono,
        color: textTone(color),
        fontWeight: bold ? 900 : 700,
      }}
    >
      {value}%
    </div>
  );
}

const partCell = {
  padding: "14px 18px",
  fontSize: 14,
  display: "flex",
  alignItems: "center",
};

/* ---------- STRATEGIC SEQUENCING ---------- */
function StrategicSequencing() {
  const blocks = [
    {
      key: "leadWith",
      eyebrow: "Lead With These (70%+ Support)",
      color: T.green,
      desc: "Universal-appeal Tier 1 chapters that opponents can't credibly oppose. Open with these.",
    },
    {
      key: "redMeat",
      eyebrow: "Republican Red Meat (75%+ GOP)",
      color: T.red,
      desc: "Conservative anchor chapters with overwhelming Republican support.",
    },
    {
      key: "blueMeat",
      eyebrow: "Democrat Blue Meat (75%+ DEM)",
      color: T.blue,
      desc: "Progressive anchor chapters with overwhelming Democratic support.",
    },
    {
      key: "independents",
      eyebrow: "Independent Capture (75%+ IND)",
      color: T.yellow,
      desc: "The chapters that close the deal with the politically homeless.",
    },
    {
      key: "earnedTrust",
      eyebrow: "Hardest to Pass (Below 55%)",
      color: T.crimsonHi,
      desc: "Tier 3 / Tier 4 chapters with the heaviest political lift — fully written, fully disclosed, just harder to enact.",
    },
  ];
  return (
    <section
      style={{
        padding: "60px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="What's Easy to Pass · What's Hard to Pass"
          title="Some chapters poll above 80%. Some poll below 50%. We tell you which is which — out loud."
          intro="Every chapter in the platform is published in full, with implementation timelines and tradeoffs disclosed. Nothing is hidden, watered down, or held in reserve. But honesty about politics requires admitting that not every policy starts at the same level of support. Below: the easiest chapters to pass, the chapters that win each partisan segment outright, and the chapters that face the steepest political climb. There is no separate private agenda."
        />
        <div
          style={{
            marginTop: 32,
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 12,
          }}
        >
          {blocks.map((b) => {
            const text = STRATEGIC_SEQUENCING[b.key];
            if (!text) return null;
            return (
              <div
                key={b.key}
                style={{
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderLeft: `4px solid ${b.color}`,
                  borderRadius: 6,
                  padding: "20px 24px",
                }}
              >
                <div
                  style={{
                    fontFamily: T.fontSans,
                    fontSize: 13,
                    fontWeight: 800,
                    color: textTone(b.color),
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: 8,
                  }}
                >
                  {b.eyebrow}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: T.muted,
                    lineHeight: 1.5,
                    marginBottom: 12,
                  }}
                >
                  {b.desc}
                </div>
                <div
                  style={{
                    color: T.text,
                    fontSize: 14,
                    lineHeight: 1.6,
                  }}
                >
                  <LinkifyChapters text={text} accent={b.color} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- TOP 10 / BOTTOM 10 TABS ---------- */
function RankedTabs() {
  const [tab, setTab] = useState("top");
  const data = tab === "top" ? TOP_10 : BOTTOM_10;
  return (
    <section style={{ padding: "60px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow={
            tab === "top"
              ? "Top 10 Chapters by Total Favorability"
              : "Bottom 10 Chapters (Hardest Sells)"
          }
          title={
            tab === "top"
              ? "The five highest-favorability chapters command supermajority support across every partisan segment."
              : "The hardest political fights — structurally transformative chapters that face the steepest climb."
          }
          intro={
            tab === "top"
              ? "Anti-Corruption (85%), Democratic Reform (82%), Veterans' Mental Health (82%), Healthcare Cost Control (80%), and Fiscal Accountability (78%). You don't need to convince people these are good ideas. You need to show them someone is finally willing to do it."
              : "These are the heaviest lifts: Social Security Transition, Vote of No Confidence, Population Branch, Currency Stability. They poll lower because they're unfamiliar to most voters and threaten entrenched interests — not because they're hidden. Every one is fully written and on the platform."
          }
        />
        <div
          style={{
            marginTop: 24,
            display: "flex",
            gap: 8,
            marginBottom: 20,
          }}
        >
          <Tab active={tab === "top"} onClick={() => setTab("top")}>
            Top 10 (Best Polling)
          </Tab>
          <Tab active={tab === "bottom"} onClick={() => setTab("bottom")}>
            Bottom 10 (Hardest Sells)
          </Tab>
        </div>
        <div
          style={{
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <div
            className="rank-row"
            style={{
              display: "grid",
              gridTemplateColumns: "0.5fr 0.6fr 2fr 0.8fr 0.8fr 0.8fr 0.8fr 1fr",
              background: T.bg2,
              borderBottom: `1px solid ${T.border}`,
            }}
          >
            {["#", "Ch", "Chapter", "Total", "GOP", "DEM", "IND", "Tier"].map((h, i) => (
              <div
                key={i}
                style={{
                  ...partCell,
                  padding: "12px 16px",
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  fontWeight: 800,
                  color:
                    h === "GOP"
                      ? T.redText
                      : h === "DEM"
                      ? T.blueText
                      : h === "IND"
                      ? T.yellow
                      : T.muted,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  textAlign: i > 2 && i < 7 ? "right" : "left",
                  justifyContent: i > 2 && i < 7 ? "flex-end" : "flex-start",
                }}
              >
                {h}
              </div>
            ))}
          </div>
          {data.map((r, i) => (
            <Link
              key={i}
              to={chapterPath(r.ch)}
              className="rank-row"
              style={{
                display: "grid",
                gridTemplateColumns: "0.5fr 0.6fr 2fr 0.8fr 0.8fr 0.8fr 0.8fr 1fr",
                borderBottom:
                  i < data.length - 1 ? `1px solid ${T.border}` : "none",
                transition: "background 0.2s",
                color: "inherit",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = T.surface2;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <div
                style={{
                  ...partCell,
                  padding: "14px 16px",
                  fontFamily: T.fontMono,
                  color: T.gold,
                  fontWeight: 900,
                }}
              >
                #{r.rank}
              </div>
              <div
                style={{
                  ...partCell,
                  padding: "14px 16px",
                  fontFamily: T.fontMono,
                  color: T.muted,
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                Ch {r.ch}
              </div>
              <div
                style={{
                  ...partCell,
                  padding: "14px 16px",
                  color: T.text,
                  fontWeight: 700,
                  fontSize: 14,
                  lineHeight: 1.3,
                }}
              >
                {r.title}
              </div>
              <ScoreCell value={r.total} color={T.gold} bold />
              <ScoreCell value={r.gop} color={T.red} />
              <ScoreCell value={r.dem} color={T.blue} />
              <ScoreCell value={r.ind} color={T.yellow} />
              <div
                style={{
                  ...partCell,
                  padding: "14px 16px",
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  fontWeight: 800,
                  color: textTone(TIER_COLORS[r.tier]),
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Tier {r.tier}
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .rank-row {
            grid-template-columns: 0.4fr 0.6fr 1.6fr 0.7fr 0.7fr 0.7fr 0.7fr 0.7fr !important;
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
}

// null/undefined = "Pending poll" (new chapters with no favorability data; excluded
// from every average, ranking and tier count).
function ScoreCell({ value, color, bold }) {
  const pending = value == null;
  return (
    <div
      style={{
        ...partCell,
        padding: "14px 16px",
        fontFamily: T.fontMono,
        color: pending ? T.muted : textTone(color),
        fontWeight: bold ? 900 : 700,
        fontSize: pending ? 13 : undefined,
        letterSpacing: pending ? "0.06em" : undefined,
        textTransform: pending ? "uppercase" : undefined,
        textAlign: "right",
        justifyContent: "flex-end",
      }}
      title={pending ? "Pending poll — not yet scored" : undefined}
    >
      {pending ? <span className="marker marker-muted">Pending poll</span> : `${value}%`}
    </div>
  );
}

function Tab({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "12px 22px",
        background: active ? T.gold : "transparent",
        color: active ? T.bg : T.textDim,
        border: `1px solid ${active ? T.gold : T.borderStrong}`,
        borderRadius: 4,
        fontFamily: T.fontSans,
        fontSize: 13,
        fontWeight: 800,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        cursor: "pointer",
        transition: "all 0.2s",
      }}
    >
      {children}
    </button>
  );
}

/* ---------- PARTISAN GAPS ---------- */
function PartisanGapsSection() {
  return (
    <section
      style={{
        padding: "60px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Biggest Partisan Gaps · Republican vs Democrat"
          title="These are the territory — the issues people actually fight about."
          intro="The chapters with the widest partisan spreads. Reproductive Rights leans Democrat by 45 points; Government Efficiency leans Republican by 37. The platform doesn't pretend the gaps don't exist — it routes through them with policy that draws a coalition wider than either party alone."
        />
        <div
          style={{
            marginTop: 32,
            display: "grid",
            gap: 12,
          }}
        >
          {PARTISAN_GAPS.map((g, i) => {
            const leans = g.leans === "Republican" ? "R" : "D";
            const leanColor = g.leans === "Republican" ? T.red : T.blue;
            const widerSide = leans === "R" ? "left" : "right";
            const widerSize = Math.min(g.gap, 50);
            return (
              <Link
                key={i}
                to={chapterPath(g.ch)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "0.7fr 2fr 1fr 1fr 0.7fr",
                  alignItems: "center",
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderRadius: 6,
                  padding: "16px 20px",
                  gap: 16,
                  textDecoration: "none",
                  transition: "all 0.2s",
                  color: "inherit",
                }}
                className="gap-row"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = T.surface2;
                  e.currentTarget.style.borderColor = T.borderStrong;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = T.surface;
                  e.currentTarget.style.borderColor = T.border;
                }}
              >
                <div
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 13,
                    color: T.muted,
                    fontWeight: 700,
                  }}
                >
                  Ch {g.ch}
                </div>
                <div
                  style={{
                    color: T.text,
                    fontSize: 14,
                    fontWeight: 700,
                    lineHeight: 1.3,
                  }}
                >
                  {g.title}
                </div>
                <div style={{ position: "relative", height: 20 }}>
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: T.bg,
                      borderRadius: 999,
                      border: `1px solid ${T.border}`,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 1,
                      bottom: 1,
                      [widerSide]: 1,
                      width: `${widerSize}%`,
                      background: leanColor,
                      borderRadius: 999,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      bottom: 0,
                      left: "50%",
                      width: 2,
                      background: T.borderStrong,
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 14,
                    fontFamily: T.fontMono,
                    fontSize: 13,
                    fontWeight: 800,
                    justifyContent: "flex-end",
                  }}
                >
                  <span style={{ color: T.redText }}>R {g.gop}%</span>
                  <span style={{ color: T.blueText }}>D {g.dem}%</span>
                </div>
                <div
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 14,
                    fontWeight: 900,
                    color: textTone(leanColor),
                    textAlign: "right",
                  }}
                >
                  {leans}+{g.gap}pp
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .gap-row {
            grid-template-columns: 0.6fr 1.6fr 1fr 1fr 0.7fr !important;
            gap: 10px !important;
            padding: 14px 16px !important;
          }
        }
        @media (max-width: 640px) {
          .gap-row {
            grid-template-columns: 0.6fr 1.6fr 0.8fr 0.7fr !important;
          }
          .gap-row > :nth-child(3) { display: none; }
        }
      `}</style>
    </section>
  );
}

/* ---------- STAKEHOLDER MAP — WHO LIKES US / WHO DOESN'T ---------- */
function StakeholderMap() {
  const [activeTab, setActiveTab] = useState("allies");

  const allies = HELPS;
  const opponents = THREATS;
  const list = activeTab === "allies" ? allies : opponents;
  const isAllies = activeTab === "allies";

  return (
    <section
      style={{
        padding: "80px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Stakeholder Map · Who's With Us — Who's Against Us"
          title="Every policy creates winners and losers. We name both."
          intro="Chapter 55 maps every group that benefits and every group that's threatened — and explains exactly why. No other platform publishes this list. Transparency about opposition is the strongest proof of credibility."
        />

        {/* Allies / Opponents tab toggle */}
        <div
          style={{
            display: "flex",
            gap: 4,
            marginTop: 36,
            marginBottom: 32,
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            padding: 4,
            width: "fit-content",
          }}
        >
          {[
            { id: "allies", label: "Who This Helps", count: allies.length, color: T.green },
            { id: "opponents", label: "Who This Threatens", count: opponents.length, color: T.crimson },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: "14px 24px",
                  background: active ? tab.color : "transparent",
                  color: active ? T.bg : T.textDim,
                  border: "none",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                  transition: "all 0.18s",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                {tab.label}
                <span
                  style={{
                    fontFamily: T.fontMono,
                    fontSize: 13,
                    fontWeight: 800,
                    background: active ? "rgba(0,0,0,0.2)" : T.bg2,
                    padding: "2px 8px",
                    borderRadius: 999,
                    color: active ? "rgba(255,255,255,0.85)" : T.muted,
                  }}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Summary stat row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 1,
            background: T.border,
            borderRadius: 8,
            overflow: "hidden",
            marginBottom: 32,
          }}
        >
          {isAllies
            ? [
                { v: "10", l: "Groups That Benefit", s: "Workers, families, patients, small business — the productive economy" },
                { v: "78%", l: "Share of Population", s: "Combined demographics covered by the 'Who This Helps' list" },
                { v: "45+", l: "Chapters Referenced", s: "Specific policy mechanisms, not vague promises" },
              ].map((stat, i) => (
                <div key={i} style={{ background: T.surface, padding: "24px 20px" }}>
                  <div style={{ fontSize: 28, fontWeight: 900, fontFamily: T.fontMono, color: T.green, letterSpacing: "-0.02em" }}>
                    {stat.v}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: T.text, marginTop: 8 }}>{stat.l}</div>
                  <div style={{ fontSize: 13, color: T.muted, marginTop: 4, lineHeight: 1.4 }}>{stat.s}</div>
                </div>
              ))
            : [
                { v: "10", l: "Groups That Lose", s: "Career politicians, lobbyists, defense contractors, Big Tech, Big Pharma" },
                { v: "$15B+", l: "Their Annual Lobbying Budget", s: "Combined opposition spending — media, campaign finance, institutional advocacy" },
                { v: "< 2%", l: "Share of Population", s: "A tiny fraction of Americans who profit from the system staying broken" },
              ].map((stat, i) => (
                <div key={i} style={{ background: T.surface, padding: "24px 20px" }}>
                  <div style={{ fontSize: 28, fontWeight: 900, fontFamily: T.fontMono, color: T.crimsonHi, letterSpacing: "-0.02em" }}>
                    {stat.v}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: T.text, marginTop: 8 }}>{stat.l}</div>
                  <div style={{ fontSize: 13, color: T.muted, marginTop: 4, lineHeight: 1.4 }}>{stat.s}</div>
                </div>
              ))
          }
        </div>

        {/* Stakeholder cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: 12,
          }}
        >
          {list.map((item, i) => (
            <div
              key={i}
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderLeft: `3px solid ${isAllies ? T.green : T.crimson}`,
                borderRadius: 6,
                padding: "22px 22px 18px",
                display: "grid",
                gridTemplateRows: "subgrid",
                gridRow: "span 3",
                gap: 0,
              }}
            >
              {/* Group name */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  paddingBottom: 8,
                }}
              >
                <div style={{ fontSize: 17, fontWeight: 800, color: T.text }}>
                  {item.group}
                </div>
                {item.extraction && (
                  <div
                    style={{
                      fontFamily: T.fontMono,
                      fontSize: 13,
                      fontWeight: 800,
                      color: T.crimsonHi,
                      background: "rgba(230,57,70,0.08)",
                      border: `1px solid rgba(230,57,70,0.2)`,
                      borderRadius: 999,
                      padding: "3px 10px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.extraction}
                  </div>
                )}
              </div>

              {/* Body */}
              <div
                style={{
                  fontSize: 13,
                  color: T.textDim,
                  lineHeight: 1.6,
                  paddingBottom: 12,
                }}
              >
                <LinkifyChapters text={item.body} accent={T.gold} />
              </div>

              {/* Chapter pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {item.chapters.map((ch) => (
                  <Link
                    key={ch}
                    to={chapterPath(ch)}
                    style={{
                      fontFamily: T.fontMono,
                      fontSize: 13,
                      fontWeight: 700,
                      color: T.gold,
                      letterSpacing: "0.1em",
                      padding: "3px 8px",
                      background: "rgba(244,196,48,0.06)",
                      border: `1px solid rgba(244,196,48,0.15)`,
                      borderRadius: 999,
                      textDecoration: "none",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(244,196,48,0.15)";
                      e.currentTarget.style.borderColor = "rgba(244,196,48,0.35)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "rgba(244,196,48,0.06)";
                      e.currentTarget.style.borderColor = "rgba(244,196,48,0.15)";
                    }}
                  >
                    CH {ch}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 32, textAlign: "center" }}>
          <Link
            to="/implementation"
            style={{
              display: "inline-block",
              padding: "14px 28px",
              border: `1.5px solid ${T.borderStrong}`,
              borderRadius: 4,
              color: T.text,
              fontWeight: 800,
              fontSize: 14,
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
            Full Implementation & Reality Assessment →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- FULL MATRIX (filterable) ---------- */
function FullMatrix() {
  const [filterPart, setFilterPart] = useState("ALL");
  const [filterTier, setFilterTier] = useState("ALL");
  const [sort, setSort] = useState("ch"); // 'ch' | 'total-desc' | 'total-asc'

  const filtered = useMemo(() => {
    let rows = FAVORABILITY.slice();
    if (filterPart !== "ALL") rows = rows.filter((r) => r.partRoman === filterPart);
    if (filterTier !== "ALL") rows = rows.filter((r) => r.tier === filterTier);
    // Pending-poll rows (total == null) always sort to the end.
    const byTotal = (dir) => (a, b) => {
      if (a.total == null && b.total == null) return a.ch - b.ch;
      if (a.total == null) return 1;
      if (b.total == null) return -1;
      return dir === "desc" ? b.total - a.total : a.total - b.total;
    };
    if (sort === "total-desc") rows.sort(byTotal("desc"));
    else if (sort === "total-asc") rows.sort(byTotal("asc"));
    else rows.sort((a, b) => a.ch - b.ch);
    return rows;
  }, [filterPart, filterTier, sort]);

  return (
    <section id="full-matrix" style={{ padding: "60px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHead
          eyebrow="Complete Platform Favorability Matrix"
          title="All 56 chapters (54 scored, 2 pending poll). Sortable. Filterable. Every number from the source."
          intro="Click any row to open the full chapter. Every favorability score, every tier, every cross-partisan appeal note traces back to a specific source document."
        />

        <div
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 12,
            marginBottom: 16,
          }}
          className="matrix-filters"
        >
          <FilterSelect
            label="Part"
            value={filterPart}
            onChange={setFilterPart}
            options={[
              { v: "ALL", l: "All Parts" },
              ...PART_AVERAGES.map((p) => ({
                v: p.roman,
                l: `${p.roman}. ${p.title}`,
              })),
            ]}
          />
          <FilterSelect
            label="Tier"
            value={filterTier}
            onChange={(v) =>
              setFilterTier(v === "ALL" ? "ALL" : parseInt(v, 10))
            }
            options={[
              { v: "ALL", l: "All Tiers" },
              { v: 1, l: "Tier 1 — HIGH (70%+)" },
              { v: 2, l: "Tier 2 — MEDIUM (60–69%)" },
              { v: 3, l: "Tier 3 — LOWER (50–59%)" },
              { v: 4, l: "Tier 4 — HARDEST (<50%)" },
            ]}
          />
          <FilterSelect
            label="Sort"
            value={sort}
            onChange={setSort}
            options={[
              { v: "ch", l: "Chapter Order" },
              { v: "total-desc", l: "Highest Favorability First" },
              { v: "total-asc", l: "Lowest Favorability First" },
            ]}
          />
        </div>

        <div
          style={{
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <div
            className="matrix-row"
            style={{
              display: "grid",
              gridTemplateColumns: "0.5fr 2.4fr 0.7fr 0.8fr 0.8fr 0.8fr 0.8fr 0.9fr",
              background: T.bg2,
              borderBottom: `1px solid ${T.border}`,
            }}
          >
            {["Ch", "Title", "Tag", "Total", "GOP", "DEM", "IND", "Tier"].map((h, i) => (
              <div
                key={i}
                style={{
                  ...partCell,
                  padding: "12px 14px",
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  fontWeight: 800,
                  color:
                    h === "GOP"
                      ? T.redText
                      : h === "DEM"
                      ? T.blueText
                      : h === "IND"
                      ? T.yellow
                      : T.muted,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  textAlign: i > 2 && i < 7 ? "right" : "left",
                  justifyContent: i > 2 && i < 7 ? "flex-end" : "flex-start",
                }}
              >
                {h}
              </div>
            ))}
          </div>
          {filtered.map((r, i) => (
            <MatrixRow key={r.ch} row={r} last={i === filtered.length - 1} />
          ))}
          {!filtered.length && (
            <div
              style={{
                padding: "32px 16px",
                textAlign: "center",
                color: T.muted,
                fontSize: 14,
              }}
            >
              No chapters match these filters.
            </div>
          )}
        </div>

        <div
          style={{
            marginTop: 14,
            fontSize: 13,
            color: T.muted,
            fontStyle: "italic",
          }}
        >
          Hand-authored row marker: Ch 12 (The Five-Pillar Law Test) was added
          on top of the canonical 54-chapter source matrix and is flagged with the
          "Novel" tag and the project-forecast favorability values. Ch 14
          (Undivided Allegiance) and Ch 43 (Weather Modification), added December
          2026, show "Pending poll": no favorability has been polled for them,
          and they are excluded from every average, ranking and tier count.
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .matrix-filters {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 880px) {
          .matrix-row {
            grid-template-columns: 0.4fr 1.8fr 0.6fr 0.7fr 0.7fr 0.7fr 0.7fr 0.7fr !important;
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label style={{ display: "block" }}>
      <span
        style={{
          display: "block",
          fontFamily: T.fontSans,
          fontSize: 13,
          color: T.muted,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 6,
          fontWeight: 700,
        }}
      >
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "12px 14px",
          background: T.bg,
          border: `1px solid ${T.borderStrong}`,
          borderRadius: 4,
          color: T.text,
          fontSize: 14,
          fontFamily: "inherit",
          outline: "none",
          cursor: "pointer",
        }}
      >
        {options.map((o) => (
          <option key={o.v} value={o.v}>
            {o.l}
          </option>
        ))}
      </select>
    </label>
  );
}

function MatrixRow({ row, last }) {
  const [open, setOpen] = useState(false);
  const tierColor = TIER_COLORS[row.tier] || T.muted;

  return (
    <>
      <div
        className="matrix-row"
        style={{
          display: "grid",
          gridTemplateColumns: "0.5fr 2.4fr 0.7fr 0.8fr 0.8fr 0.8fr 0.8fr 0.9fr",
          borderBottom: open || !last ? `1px solid ${T.border}` : "none",
          background: open ? T.surface2 : "transparent",
          transition: "background 0.2s",
          cursor: "pointer",
        }}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={(e) => {
          if (!open) e.currentTarget.style.background = T.surface2;
        }}
        onMouseLeave={(e) => {
          if (!open) e.currentTarget.style.background = "transparent";
        }}
      >
        <div
          style={{
            ...partCell,
            padding: "14px 14px",
            fontFamily: T.fontMono,
            color: T.gold,
            fontWeight: 800,
            fontSize: 13,
          }}
        >
          {row.ch}
        </div>
        <div
          style={{
            ...partCell,
            padding: "14px 14px",
            color: T.text,
            fontSize: 14,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          {row.title}
          {row.handAuthored && (
            <span
              style={{
                marginLeft: 8,
                fontSize: 13,
                fontFamily: T.fontSans,
                fontWeight: 700,
                color: T.gold,
                letterSpacing: "0.08em",
              }}
            >
              · NEW
            </span>
          )}
        </div>
        <div
          style={{
            ...partCell,
            padding: "14px 14px",
            fontFamily: T.fontSans,
            color: T.muted,
            fontSize: 13,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {row.tag}
        </div>
        <ScoreCell value={row.total} color={T.gold} bold />
        <ScoreCell value={row.gop} color={T.red} />
        <ScoreCell value={row.dem} color={T.blue} />
        <ScoreCell value={row.ind} color={T.yellow} />
        <div
          style={{
            ...partCell,
            padding: "14px 14px",
            fontFamily: T.fontSans,
            fontSize: 13,
            fontWeight: 800,
            color: textTone(tierColor),
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {row.tier === "TBD" || row.tier == null ? "Tier TBD" : `Tier ${row.tier}`}
        </div>
      </div>
      {open && (
        <div
          style={{
            padding: "20px 22px 24px",
            background: T.bg,
            borderBottom: !last ? `1px solid ${T.border}` : "none",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 16,
              marginBottom: row.crossPartisan ? 18 : 0,
            }}
            className="cp-grid"
          >
            {row.crossPartisan?.republicans && (
              <CPCell color={T.red} label="Republicans" body={row.crossPartisan.republicans} />
            )}
            {row.crossPartisan?.independents && (
              <CPCell color={T.yellow} label="Independents" body={row.crossPartisan.independents} />
            )}
            {row.crossPartisan?.democrats && (
              <CPCell color={T.blue} label="Democrats" body={row.crossPartisan.democrats} />
            )}
          </div>
          {!row.crossPartisan && (
            <div
              style={{
                fontSize: 13,
                color: T.muted,
                fontStyle: "italic",
                marginBottom: 18,
              }}
            >
              No structured Cross-Partisan Appeal block in source for this
              chapter — favorability scores are pulled from the Complete
              Platform Favorability Matrix (Part IX).
            </div>
          )}
          {row.opposition && (
            <div
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 6,
                padding: "16px 18px",
                fontSize: 13,
                color: T.textDim,
                lineHeight: 1.6,
              }}
            >
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  color: T.gold,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontWeight: 800,
                  marginBottom: 6,
                }}
              >
                How to Sell to Opponents
              </div>
              {row.opposition.sell || (
                <span style={{ fontStyle: "italic", color: T.muted }}>
                  No "How to Sell to Opponents" block recorded in source.
                </span>
              )}
            </div>
          )}
          <div style={{ marginTop: 14 }}>
            <Link
              to={chapterPath(row.ch)}
              style={{
                fontFamily: T.fontSans,
                fontSize: 13,
                color: T.gold,
                fontWeight: 800,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                textDecoration: "none",
              }}
            >
              Read full chapter →
            </Link>
          </div>

          <style>{`
            @media (max-width: 760px) {
              .cp-grid {
                grid-template-columns: 1fr !important;
              }
            }
          `}</style>
        </div>
      )}
    </>
  );
}

function CPCell({ color, label, body }) {
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderTop: `3px solid ${color}`,
        borderRadius: 6,
        padding: "14px 16px",
      }}
    >
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 13,
          fontWeight: 800,
          color: textTone(color),
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div style={{ color: T.textDim, fontSize: 13, lineHeight: 1.6 }}>
        <MarkerText text={body} />
      </div>
    </div>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <section
      style={{
        padding: "60px 24px 100px",
        borderTop: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 980, margin: "0 auto", textAlign: "center" }}>
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 13,
            fontWeight: 700,
            color: T.gold,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          Methodology
        </div>
        <p
          style={{
            margin: "0 auto",
            color: T.textDim,
            fontSize: 14,
            lineHeight: 1.7,
            maxWidth: 720,
          }}
        >
          Estimates based on Gallup, Pew, Marist, KFF, BSG/FWD.us, Bisconti,
          Consumer Reports, and YouGov polling on comparable policies, 2023–2025.
          Novelty discount of 10–15% applied for unfamiliar proposals.
          Polling-to-ballot gap of 5–15% where ballot data exists. All estimates
          assume neutral framing — real-world favorability will be lower for
          policies drawing heavy opposition spending.
        </p>
        <div
          style={{
            marginTop: 32,
            display: "flex",
            gap: 14,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/platform"
            style={{
              padding: "14px 24px",
              border: `1.5px solid ${T.gold}`,
              color: T.gold,
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textDecoration: "none",
            }}
          >
            Read the 56-chapter platform →
          </Link>
          <Link
            to="/analysis"
            style={{
              padding: "14px 24px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textDecoration: "none",
            }}
          >
            Open How Reclaim Delivers →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- SHARED ---------- */
// Visible label for every favorability display: these are Reclaim's own
// estimates from comparable polling, not a poll of this platform.
function SelfEstimateLabel({ style }) {
  return (
    <div
      role="note"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 12px",
        border: `1px solid ${T.gold}`,
        borderRadius: 999,
        color: T.gold,
        background: "rgba(212,175,55,0.08)",
        fontFamily: T.fontSans,
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        ...style,
      }}
    >
      {FAVORABILITY_SELF_ESTIMATE_LABEL}
    </div>
  );
}

function SectionHead({ eyebrow, title, intro }) {
  return (
    <div style={{ maxWidth: 880 }}>
      <SelfEstimateLabel style={{ marginBottom: 14 }} />
      <div
        style={{
          fontFamily: T.fontSans,
          color: T.gold,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 14,
        }}
      >
        — {eyebrow}
      </div>
      <h2
        style={{
          margin: 0,
          fontSize: "clamp(28px, 4vw, 44px)",
          fontWeight: 900,
          letterSpacing: "-0.01em",
          lineHeight: 1.08,
          color: T.text,
        }}
      >
        {title}
      </h2>
      {intro && (
        <p
          style={{
            margin: "16px 0 0 0",
            color: T.textDim,
            fontSize: 16,
            lineHeight: 1.6,
            maxWidth: 720,
          }}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
