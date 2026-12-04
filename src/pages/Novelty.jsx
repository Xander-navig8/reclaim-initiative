import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import { CHAPTERS } from "../data/chapter-content.js";
import { chapterPath } from "../data/chapter-slugs.js";

// ---------------------------------------------------------------------------
// Novelty tier system
// ---------------------------------------------------------------------------
// Each chapter's "Novelty Classification" section opens with a label like
// "Genuinely Novel.", "Rare/Novel combination.", "Proven mechanism, novel
// recycling.", "Framework.", etc. We map those raw labels into 5 tiers so the
// distribution is legible at a glance. Order matters — tested top-down.
// ---------------------------------------------------------------------------
const TIERS = [
  {
    key: "genuinely-novel",
    name: "Genuinely Novel",
    short: "No precedent",
    blurb:
      "No published precedent in any U.S. or international platform. The structure, integration, or specific mechanism is new in the world.",
    color: T.red,
    matchers: [
      /\bgenuinely\s+novel\b/i,
      /\bpredominantly\s+genuinely\s+novel\b/i,
    ],
  },
  {
    key: "novel-synthesis",
    name: "Novel Synthesis",
    short: "New integration of proven parts",
    blurb:
      "Individual components are proven, but their integration into a unified framework has no direct precedent in any published political platform.",
    color: T.yellow,
    matchers: [/\bnovel\s+synthesis\b/i, /\bnovel\s+framing\b/i],
  },
  {
    key: "rare-novel",
    name: "Rare + Novel Combination",
    short: "Partial precedent · new architecture",
    blurb:
      "Some elements exist in literature, state laws, or international practice — paired with components that are structurally new in U.S. policy.",
    color: T.blue,
    matchers: [
      /\brare\/novel\b/i,
      /\bproven\/novel\b/i,
      /\bproven\/rare\b/i,
      /\bproven\s+mechanism\b/i,
      /\bnovel\b/i, // "Novel." standalone (catches "Novel" tier just below "Genuinely Novel")
    ],
  },
  {
    key: "rare",
    name: "Rare",
    short: "Exists in pockets · not unified federally",
    blurb:
      "Trending in state legislation, international practice, or academic literature — but no federal U.S. precedent and no comparable unified platform proposal.",
    color: T.blueHi,
    matchers: [/\brare\b/i],
  },
  {
    key: "proposed",
    name: "Proposed",
    short: "Proposed before · never enacted",
    blurb:
      "Introduced in Congress, a state legislature, a think tank or a party platform, but never enacted anywhere.",
    color: T.blue,
    matchers: [/^proposed\b/i],
  },
  {
    key: "proven",
    name: "Proven",
    short: "Established · adapted from precedent",
    blurb:
      "Well-documented in U.S. or international practice. Reclaim adapts the proven mechanism without claiming structural invention.",
    color: T.muted,
    matchers: [/\bproven\b/i],
  },
  {
    key: "framework",
    name: "Framework / Meta",
    short: "Doctrinal scaffolding",
    blurb:
      "Meta-chapters that classify or scaffold the rest of the platform. Not a policy proposal — the operating system itself.",
    color: T.gold,
    matchers: [/\bframework\b/i, /\bstandalone\s+philosophy\b/i],
  },
];

// Pull the Novelty Classification text out of a chapter, return null if absent.
function getNoveltyText(chapter) {
  const section = chapter.sections.find(
    (s) => s.heading === "Novelty Classification"
  );
  if (!section) return null;
  return section.paragraphs.join(" ").trim();
}

// Extract the leading classification phrase ("Genuinely Novel", "Rare/Novel
// combination", etc.) for display. Falls back to the first sentence.
function getClassificationLabel(text) {
  // Strip a leading "Classification:" prefix if present.
  const cleaned = text.replace(/^Classification:\s*/i, "");
  const m = cleaned.match(/^([^.!\u2014\u2013\n]{3,80})[.!\u2014\u2013]/);
  return m ? m[1].trim() : cleaned.slice(0, 60).trim();
}

// One-paragraph rationale for the tier — pulls the first sentence after the
// label and trims it to a readable size.
function getNoveltyBlurb(text) {
  const cleaned = text.replace(/^Classification:\s*/i, "");
  return cleaned;
}

// Only match against the LEAD classification phrase (first ~200 chars after
// stripping the "Classification:" prefix). Body copy may legitimately use
// words like "proven" or "novel" rhetorically; the tier label lives only in
// the lead.
function classifyTier(text) {
  const lead = getClassificationLabel(text);
  for (const tier of TIERS) {
    if (tier.matchers.some((re) => re.test(lead))) return tier.key;
  }
  return null;
}

// Build the dataset once.
function buildNoveltyDataset() {
  const items = [];
  const unclassified = [];
  for (const c of CHAPTERS) {
    const text = getNoveltyText(c);
    if (!text) {
      unclassified.push(c);
      continue;
    }
    const tierKey = classifyTier(text);
    items.push({
      ch: c.ch,
      title: c.title,
      label: getClassificationLabel(text),
      blurb: getNoveltyBlurb(text),
      tierKey: tierKey || "rare",
    });
  }
  // Group by tier, preserving chapter order.
  const byTier = {};
  for (const tier of TIERS) byTier[tier.key] = [];
  for (const it of items) byTier[it.tierKey].push(it);
  return { items, byTier, unclassified };
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function Novelty() {
  const data = useMemo(() => buildNoveltyDataset(), []);
  return (
    <main
      style={{
        background: T.bg,
        minHeight: "100vh",
        paddingTop: 96,
      }}
    >
      <Hero count={data.items.length} unclassified={data.unclassified.length} />
      <DistributionBar data={data} />
      <TierSections data={data} />
      <Methodology unclassified={data.unclassified} />
    </main>
  );
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
function Hero({ count, unclassified }) {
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
            }}
          />
          The Innovation Audit
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: "clamp(36px, 5vw, 60px)",
            fontWeight: 900,
            letterSpacing: "-0.01em",
            lineHeight: 1.05,
            color: T.text,
          }}
        >
          What's Actually <span style={{ color: T.gold }}>New</span> About
          This Platform?
        </h1>
        <p
          style={{
            margin: "20px auto 0",
            maxWidth: 720,
            fontSize: "clamp(15px, 1.3vw, 17px)",
            lineHeight: 1.6,
            color: T.textDim,
          }}
        >
          Most party platforms repackage proven ideas as if they invented them.
          The Reclaim Initiative publishes its own innovation audit — chapter by
          chapter — disclosing what is genuinely new, what is a synthesis of
          proven mechanisms, and what is adapted from established precedent.
          Intellectual honesty is the foundation of trust.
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
          <Stat label="Chapters Audited" value={count} />
          <Stat label="Novelty Tiers" value={TIERS.length} />
          <Stat
            label="Source Coverage"
            value={`${count} of ${count + unclassified} chapters`}
            note={
              unclassified
                ? `${unclassified} closing essays without a per-chapter classification`
                : "Every chapter classified — no gaps."
            }
          />
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, note }) {
  return (
    <div
      style={{
        padding: "16px 22px",
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 8,
        textAlign: "left",
        minWidth: 180,
      }}
    >
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 13,
          letterSpacing: "0.08em",
          color: T.muted,
          fontWeight: 600,
          textTransform: "uppercase",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 900,
          color: T.text,
          letterSpacing: "-0.01em",
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
      {note && (
        <div
          style={{
            fontSize: 13,
            color: T.muted,
            marginTop: 6,
            lineHeight: 1.4,
          }}
        >
          {note}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Distribution bar
// ---------------------------------------------------------------------------
function DistributionBar({ data }) {
  const total = data.items.length;
  const segments = TIERS.map((t) => ({
    ...t,
    count: data.byTier[t.key].length,
    pct: total ? (data.byTier[t.key].length / total) * 100 : 0,
  }));

  return (
    <section style={{ padding: "0 24px 56px" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <SectionEyebrow text="Novelty Distribution" />
        <h2 style={sectionTitleStyle}>How innovative is each chapter?</h2>
        <p style={sectionIntroStyle}>
          Every chapter with an explicit Novelty Classification in the source
          platform is mapped to one of seven tiers. The taller the bar, the more
          chapters fall into that category. Click any tier to jump to its
          chapter list.
        </p>

        <div
          style={{
            display: "flex",
            height: 22,
            borderRadius: 4,
            overflow: "hidden",
            border: `1px solid ${T.border}`,
            marginTop: 24,
          }}
        >
          {segments.map(
            (s) =>
              s.count > 0 && (
                <a
                  key={s.key}
                  href={`#tier-${s.key}`}
                  title={`${s.name} · ${s.count} chapters (${s.pct.toFixed(0)}%)`}
                  style={{
                    flex: s.count,
                    background: s.color,
                    transition: "filter 0.18s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.2)")}
                  onMouseLeave={(e) => (e.currentTarget.style.filter = "brightness(1)")}
                />
              )
          )}
        </div>

        <div
          style={{
            marginTop: 18,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 10,
          }}
        >
          {segments.map((s) => (
            <a
              key={s.key}
              href={`#tier-${s.key}`}
              style={{
                padding: "12px 14px",
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderLeft: `3px solid ${s.color}`,
                borderRadius: 4,
                transition: "background 0.18s",
                display: "block",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = T.surface2)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = T.surface)
              }
            >
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  letterSpacing: "0.08em",
                  color: s.color,
                  textTransform: "uppercase",
                  fontWeight: 700,
                  marginBottom: 4,
                }}
              >
                {s.name}
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 900,
                  color: T.text,
                  letterSpacing: "-0.01em",
                }}
              >
                {s.count}
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: T.muted,
                    marginLeft: 6,
                  }}
                >
                  chapters
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Tier sections
// ---------------------------------------------------------------------------
function TierSections({ data }) {
  return (
    <section style={{ padding: "32px 24px 80px" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        {TIERS.map((tier) => {
          const items = data.byTier[tier.key];
          if (!items.length) return null;
          return <TierBlock key={tier.key} tier={tier} items={items} />;
        })}
      </div>
    </section>
  );
}

function TierBlock({ tier, items }) {
  return (
    <article
      id={`tier-${tier.key}`}
      style={{
        marginBottom: 48,
        scrollMarginTop: 96,
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 12,
        overflow: "hidden",
      }}
    >
      <header
        style={{
          padding: "26px 30px",
          background: T.bg2,
          borderBottom: `1px solid ${T.border}`,
          borderLeft: `4px solid ${tier.color}`,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              letterSpacing: "0.08em",
              color: tier.color,
              textTransform: "uppercase",
              fontWeight: 800,
              marginBottom: 6,
            }}
          >
            — {tier.short}
          </div>
          <h3
            style={{
              margin: 0,
              fontSize: "clamp(22px, 2.4vw, 30px)",
              fontWeight: 900,
              color: T.text,
              letterSpacing: "-0.02em",
            }}
          >
            {tier.name}
          </h3>
          <p
            style={{
              margin: "8px 0 0",
              maxWidth: 720,
              color: T.textDim,
              fontSize: 14,
              lineHeight: 1.55,
            }}
          >
            {tier.blurb}
          </p>
        </div>
        <div
          style={{
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 999,
            padding: "8px 16px",
            color: T.text,
            fontFamily: T.fontSans,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.05em",
            whiteSpace: "nowrap",
          }}
        >
          {items.length} {items.length === 1 ? "chapter" : "chapters"}
        </div>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
          gap: 1,
          background: T.border,
        }}
      >
        {items.map((it) => (
          <ChapterCard key={it.ch} item={it} accent={tier.color} />
        ))}
      </div>
    </article>
  );
}

function ChapterCard({ item, accent }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        background: T.surface,
        padding: "22px 26px",
        display: "grid",
        gridTemplateRows: "subgrid",
        gridRow: "span 4",
        gap: 10,
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
        <div
          style={{
            fontFamily: T.fontMono,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: accent,
            minWidth: 52,
          }}
        >
          Ch {String(item.ch).padStart(2, "0")}
        </div>
        <Link
          to={chapterPath(item.ch)}
          style={{
            color: T.text,
            fontWeight: 800,
            fontSize: 16,
            letterSpacing: "-0.005em",
            lineHeight: 1.3,
            textDecoration: "none",
            flex: 1,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = T.gold)}
          onMouseLeave={(e) => (e.currentTarget.style.color = T.text)}
        >
          {item.title}
        </Link>
      </div>

      <div
        style={{
          fontSize: 13,
          fontFamily: T.fontSans,
          color: T.muted,
          letterSpacing: "0.04em",
          fontWeight: 600,
          textTransform: "uppercase",
        }}
      >
        Classification · <span style={{ color: accent }}>{item.label}</span>
      </div>

      <p
        style={{
          margin: 0,
          color: T.textDim,
          fontSize: 13.5,
          lineHeight: 1.6,
          display: "-webkit-box",
          WebkitLineClamp: open ? "unset" : 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {item.blurb}
      </p>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <button
          onClick={() => setOpen((v) => !v)}
          style={{
            background: "transparent",
            border: `1px solid ${T.border}`,
            color: T.muted,
            padding: "6px 10px",
            borderRadius: 4,
            fontFamily: T.fontSans,
            fontSize: 13,
            letterSpacing: "0.06em",
            fontWeight: 600,
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.18s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = T.text;
            e.currentTarget.style.borderColor = T.borderStrong;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = T.muted;
            e.currentTarget.style.borderColor = T.border;
          }}
        >
          {open ? "Show Less" : "Read Full Classification"}
        </button>
        <Link
          to={chapterPath(item.ch)}
          style={{
            color: accent,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          Open Chapter →
        </Link>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Methodology footer
// ---------------------------------------------------------------------------
function Methodology({ unclassified }) {
  return (
    <section
      style={{
        padding: "0 24px 96px",
      }}
    >
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <div
          style={{
            padding: "28px 32px",
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
          }}
        >
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              letterSpacing: "0.08em",
              color: T.gold,
              textTransform: "uppercase",
              fontWeight: 800,
              marginBottom: 12,
            }}
          >
            — Methodology
          </div>
          <p
            style={{
              margin: "0 0 14px",
              color: T.textDim,
              fontSize: 14,
              lineHeight: 1.65,
            }}
          >
            Each chapter's Novelty Classification is authored directly inside
            the source platform document and reproduced here verbatim. The tier
            assignment is derived from the opening classification phrase
            ("Genuinely Novel", "Novel synthesis", "Rare", "Proven", etc.) and
            mapped to one of seven tiers. No editorial reweighting is applied —
            if a chapter's source text says "Proven", it shows up under
            Proven, even if Reclaim is the only U.S. platform proposing it.
          </p>
          <p
            style={{
              margin: 0,
              color: T.muted,
              fontSize: 13,
              lineHeight: 1.6,
            }}
          >
            All {CHAPTERS.length} chapters are classified. 35 carry the
            classification verbatim from the source platform documents; 19
            (Parts IV/V/VIII policy chapters and the Part IX closing essays)
            were classified after the fact in the same voice and against the
            same precedent standard; the two chapters added in December 2026
            (Ch 14 and Ch 43) carry the classification written with their
            draft. Every classification names the U.S. or
            international precedent (or its absence) that justifies the tier.
            {unclassified.length > 0
              ? ` ${unclassified.length} chapter${
                  unclassified.length === 1 ? "" : "s"
                } currently lack an explicit Novelty Classification section.`
              : ""}
          </p>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Shared bits
// ---------------------------------------------------------------------------
const sectionTitleStyle = {
  margin: "8px 0 14px",
  fontSize: "clamp(28px, 3.4vw, 42px)",
  fontWeight: 900,
  color: T.text,
  letterSpacing: "-0.01em",
  lineHeight: 1.1,
};
const sectionIntroStyle = {
  margin: 0,
  maxWidth: 720,
  color: T.textDim,
  fontSize: 15,
  lineHeight: 1.6,
};

function SectionEyebrow({ text }) {
  return (
    <div
      style={{
        fontFamily: T.fontSans,
        fontSize: 13,
        letterSpacing: "0.08em",
        color: T.gold,
        textTransform: "uppercase",
        fontWeight: 700,
      }}
    >
      — {text}
    </div>
  );
}
