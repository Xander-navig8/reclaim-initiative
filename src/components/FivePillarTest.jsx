import React from "react";
import { Link } from "react-router-dom";
import { T, PILLAR_COLORS } from "../styles/theme.js";
import { chapterPath } from "../data/chapter-slugs.js";

// Five-Pillar Law Test — derived verbatim from Chapter 12.
// Every federal law, rule, executive order, or regulation must score positive
// on at least one of these five pillars and zero-or-positive on the other
// four. Anything that fails is returned to committee with a written
// deficiency report.
//
// `chapters` lists the platform chapters that directly drive each pillar.
// Chapters appear under multiple pillars when they advance more than one
// (Ch 29, Ch 32, etc.). Order: most-load-bearing first within each pillar.
const PILLARS = [
  {
    n: "01",
    name: "Freedom",
    accent: PILLAR_COLORS.Freedom,
    accentText: T.redText,
    sub: "Liberty · Bodily Autonomy · Speech · Property · Contract · Due Process",
    body:
      "Does this expand or contract individual liberty — speech, due process, property rights, freedom from surveillance? Restrictions allowed only with a demonstrable harm prevented and an automatic sunset.",
    chapters: [
      { n: 10, label: "Digital Privacy & Surveillance" },
      { n: 49, label: "Bodily Sovereignty" },
      { n: 45, label: "Gun Rights with Responsibility" },
      { n: 48, label: "Criminal Justice Reform" },
      { n: 32, label: "Unified Retirement Architecture" },
      { n: 29, label: "Family Sovereignty" },
      { n: 52, label: "AI & Automation Accountability" },
    ],
  },
  {
    n: "02",
    name: "Household Finances",
    accent: PILLAR_COLORS["Household Finances"],
    sub: "Average American · After-Tax · After-Cost-of-Living · Disposable Income",
    body:
      "Does this raise or lower the after-tax, after-cost-of-living disposable income of the median household? Modeled across five household brackets — low-income, average, family-of-four, professional, top-1–2%.",
    chapters: [
      { n: 17, label: "Structural Wage Growth" },
      { n: 26, label: "Tax-Free Necessities & FCT" },
      { n: 16, label: "Sovereignty Revenue Model" },
      { n: 23, label: "Seller-Blind Financing" },
      { n: 24, label: "Housing & Credit Stabilization" },
      { n: 32, label: "Unified Retirement Architecture" },
      { n: 29, label: "Single-Income Viability" },
      { n: 18, label: "Inflation Suppression" },
    ],
  },
  {
    n: "03",
    name: "Public Health",
    accent: PILLAR_COLORS["Public Health"],
    accentText: T.blueText,
    sub: "Life Expectancy · Mortality · Chronic Disease · Mental Health · Access",
    body:
      "Does this measurably improve or harm population-level health outcomes? Scored against peer-nation comparators — life expectancy, all-cause mortality, chronic disease incidence, mental-health prevalence, environmental exposure.",
    chapters: [
      { n: 33, label: "Healthcare Cost Control" },
      { n: 34, label: "FDA Accountability" },
      { n: 39, label: "Food Sovereignty & Standards" },
      { n: 40, label: "Energy & Clean Air" },
      { n: 51, label: "Consumer Protection" },
      { n: 53, label: "Veterans' Mental Health" },
    ],
  },
  {
    n: "04",
    name: "Transparency",
    accent: PILLAR_COLORS.Transparency,
    sub: "Spending · Decisions · Conduct · Algorithms · Donor Activity",
    body:
      "Does this expand or contract public visibility into government? Adds points for sunshine. Subtracts points for new exemptions, classification expansions, or non-disclosure requirements.",
    chapters: [
      { n: 4, label: "Anti-Corruption & Radical Transparency" },
      { n: 5, label: "The Population Branch" },
      { n: 7, label: "Democratic Reform" },
      { n: 8, label: "Media Accountability" },
      { n: 13, label: "Politician Pay & Isolation" },
      { n: 20, label: "Federal Reserve Reform" },
      { n: 27, label: "Legislative Impact Standards" },
      { n: 50, label: "Qualified Immunity Abolition" },
    ],
  },
  {
    n: "05",
    name: "Smaller Government",
    accent: PILLAR_COLORS["Smaller Government"],
    sub: "Federal Spending · Headcount · Programs · Footprint · Duplication",
    body:
      "Does this measurably reduce federal spending, agency headcount, program count, or government's footprint? Adds points for cuts, sunsets, consolidation, and elimination of redundancy. Subtracts points for new permanent appropriations, agency expansion, or duplicative bureaucracy.",
    chapters: [
      { n: 11, label: "Government Efficiency Doctrine" },
      { n: 15, label: "Path to Surplus" },
      { n: 28, label: "National Debt & Fiscal Honesty" },
      { n: 54, label: "Agency Decentralization" },
      { n: 46, label: "Military Restraint" },
      { n: 47, label: "Foreign Aid Reform" },
      { n: 41, label: "Infrastructure That Pays for Itself" },
      { n: 27, label: "Mandatory Spending Offsets" },
    ],
  },
];

export default function FivePillarTest() {
  return (
    <section
      id="five-pillar-test"
      style={{
        position: "relative",
        padding: "120px 24px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
        overflow: "hidden",
      }}
    >
      <BackgroundGlow />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        <Header />

        <Standard />

        <PillarGrid />

        <Test />

        <Footer />
      </div>
    </section>
  );
}

function Header() {
  return (
    <div style={{ maxWidth: 980, margin: "0 auto 56px", textAlign: "center" }}>
      <div
        style={{
          fontFamily: T.fontSans,
          color: T.gold,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 18,
        }}
      >
        — The Standard For Every Law
      </div>
      <h1 className="section-title display">
        Every law, rule, and executive order must advance at least one of
        five pillars —{" "}
        <span style={{ color: T.redText }}>freedom</span>,{" "}
        <span style={{ color: PILLAR_COLORS["Household Finances"] }}>household finances</span>,{" "}
        <span style={{ color: T.blueText }}>public health</span>,{" "}
        <span style={{ color: PILLAR_COLORS.Transparency, fontStyle: "italic" }}>transparency</span>, or{" "}
        <span style={{ color: PILLAR_COLORS["Smaller Government"] }}>smaller government</span> — without
        regressing the others.
      </h1>
      <p
        style={{
          margin: "24px auto 0",
          maxWidth: 720,
          fontSize: 17,
          lineHeight: 1.6,
          color: T.textDim,
        }}
      >
        The Five-Pillar Law Test is the binding analytical standard at the
        front door of the federal government. Bills that fail it are returned
        to committee with a written deficiency report. No exemptions for
        omnibus, reconciliation, emergency authorizations, or executive orders.
      </p>
    </div>
  );
}

function Standard() {
  return (
    <div
      style={{
        maxWidth: 1080,
        margin: "0 auto 56px",
        padding: "20px 24px",
        background: T.surface,
        border: `1px solid ${T.borderStrong}`,
        borderLeft: `4px solid ${T.gold}`,
        borderRadius: 6,
        display: "flex",
        gap: 18,
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: T.gold,
          textTransform: "uppercase",
          flexShrink: 0,
        }}
      >
        The Reclaim Doctrine
      </div>
      <div
        style={{
          fontSize: 16,
          color: T.text,
          fontWeight: 600,
          lineHeight: 1.5,
          flex: 1,
          minWidth: 280,
        }}
      >
        If a federal action does not advance at least one test pillar — and
        does not regress the rest — it does not pass. That is the whole rule.
      </div>
    </div>
  );
}

function PillarGrid() {
  // Layout: Row 1 = 3 cards each 1/3 of width. Row 2 = 2 cards each 1/3 of
  // width, centered (1/6 empty on each side). Below 768px every card stacks
  // full-width so the page is mobile-legible.
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .pillar-grid-row1,
          .pillar-grid-row2-inner {
            grid-template-columns: 1fr !important;
          }
          .pillar-grid-row2-outer {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          border: `1px solid ${T.border}`,
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div
          className="pillar-grid-row1"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            background: T.border,
          }}
        >
          {PILLARS.slice(0, 3).map((p) => (
            <PillarCard key={p.n} pillar={p} />
          ))}
        </div>

        <div style={{ height: 1, background: T.border }} />

        <div
          className="pillar-grid-row2-outer"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 4fr 1fr",
            background: T.bg2,
          }}
        >
          <div />
          <div
            className="pillar-grid-row2-inner"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 1,
              background: T.border,
            }}
          >
            {PILLARS.slice(3, 5).map((p) => (
              <PillarCard key={p.n} pillar={p} />
            ))}
          </div>
          <div />
        </div>
      </div>
    </>
  );
}

function PillarCard({ pillar }) {
  const [hover, setHover] = React.useState(false);
  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? T.surface2 : T.surface,
        padding: "32px 26px",
        borderTop: `3px solid ${pillar.accent}`,
        transition: "background 0.25s",
        display: "grid",
        gridTemplateRows: "subgrid",
        gridRow: "span 5",
        gap: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          paddingBottom: 16,
          gap: 8,
          alignSelf: "start",
        }}
      >
        <div
          style={{
            fontFamily: T.fontSans,
            color: pillar.accentText || pillar.accent,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.06em",
          }}
        >
          — Pillar {pillar.n}
        </div>
        <Score accent={pillar.accent} accentText={pillar.accentText || pillar.accent} />
      </div>
      <h3
        style={{
          margin: "0 0 10px 0",
          fontSize: 24,
          fontWeight: 900,
          letterSpacing: "-0.02em",
          color: T.text,
          lineHeight: 1.05,
        }}
      >
        {pillar.name}
      </h3>
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 13,
          color: T.muted,
          letterSpacing: "0.08em",
          fontWeight: 600,
          textTransform: "uppercase",
          paddingBottom: 16,
          lineHeight: 1.5,
          alignSelf: "start",
        }}
      >
        {pillar.sub}
      </div>
      <p
        style={{
          margin: 0,
          color: T.textDim,
          fontSize: 14,
          lineHeight: 1.6,
        }}
      >
        {pillar.body}
      </p>

      <ChapterList pillar={pillar} />
    </article>
  );
}

function ChapterList({ pillar }) {
  if (!pillar.chapters || pillar.chapters.length === 0) return null;
  return (
    <div
      style={{
        marginTop: 20,
        paddingTop: 16,
        borderTop: `1px dashed ${T.border}`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 13,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: pillar.accentText || pillar.accent,
          fontWeight: 800,
          marginBottom: 12,
        }}
      >
        — Driving Chapters
      </div>
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {pillar.chapters.map((c) => (
          <li key={`${pillar.n}-${c.n}`}>
            <Link
              to={chapterPath(c.n)}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 10,
                padding: "6px 10px 6px 8px",
                marginLeft: -8,
                borderRadius: 4,
                color: T.text,
                textDecoration: "none",
                fontSize: 13,
                lineHeight: 1.3,
                transition: "background 0.15s, color 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                e.currentTarget.style.color = pillar.accentText || pillar.accent;
                const num = e.currentTarget.querySelector("[data-num]");
                if (num) num.style.color = pillar.accentText || pillar.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = T.text;
                const num = e.currentTarget.querySelector("[data-num]");
                if (num) num.style.color = pillar.accentText || pillar.accent;
              }}
            >
              <span
                data-num
                style={{
                  fontFamily: T.fontMono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: pillar.accentText || pillar.accent,
                  minWidth: 32,
                  letterSpacing: "0.04em",
                }}
              >
                Ch {String(c.n).padStart(2, "0")}
              </span>
              <span style={{ flex: 1, fontWeight: 600 }}>{c.label}</span>
              <span
                aria-hidden
                style={{
                  fontFamily: T.fontMono,
                  fontSize: 13,
                  color: T.muted,
                }}
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Score({ accent, accentText }) {
  return (
    <div
      style={{
        fontFamily: T.fontSans,
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: "0.08em",
        color: T.muted,
        textTransform: "uppercase",
        display: "flex",
        gap: 6,
        alignItems: "center",
      }}
    >
      <span>−5</span>
      <span
        style={{
          width: 50,
          height: 4,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${T.crimson}, ${T.muted}, ${accent})`,
        }}
      />
      <span style={{ color: accentText || accent, fontWeight: 800 }}>+5</span>
    </div>
  );
}

function Test() {
  const items = [
    {
      tag: "Pass Condition",
      color: T.green,
      body:
        "Score positive on at least one pillar. Score zero or positive on the remaining four. Carry no concealed regressions in unscored downstream effects identified by the Legislative Impact Office.",
    },
    {
      tag: "Fail Condition",
      color: T.redText,
      body:
        "Negative on any pillar without an offsetting positive. Returned to committee with a written deficiency report identifying the failed pillar, the negative delta, and the regression.",
    },
    {
      tag: "No Exemptions",
      color: T.gold,
      body:
        "Applies to omnibus bills, emergency authorizations, reconciliation packages, continuing resolutions, executive orders, and agency rules. Each title and section scored independently — bills cannot 'wash' regressions by combining them with benefits.",
    },
  ];
  return (
    <div
      style={{
        marginTop: 56,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 16,
      }}
    >
      {items.map((it) => (
        <div
          key={it.tag}
          style={{
            padding: "24px 24px",
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderLeft: `3px solid ${it.color}`,
            borderRadius: 6,
            display: "grid",
            gridTemplateRows: "subgrid",
            gridRow: "span 2",
            gap: 0,
          }}
        >
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: it.color,
              textTransform: "uppercase",
              paddingBottom: 10,
              alignSelf: "start",
            }}
          >
            {it.tag}
          </div>
          <div
            style={{
              fontSize: 14,
              color: T.text,
              lineHeight: 1.55,
              fontWeight: 500,
            }}
          >
            {it.body}
          </div>
        </div>
      ))}
    </div>
  );
}

function Footer() {
  return (
    <div
      style={{
        marginTop: 56,
        padding: "28px 32px",
        background: "rgba(244,196,48,0.06)",
        border: `1px solid ${T.borderStrong}`,
        borderRadius: 6,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      <div style={{ flex: "1 1 360px" }}>
        <div
          style={{
            fontFamily: T.fontSans,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: T.gold,
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          The Legislative Impact Office (LIO)
        </div>
        <div
          style={{
            fontSize: 14,
            color: T.textDim,
            lineHeight: 1.6,
          }}
        >
          An independent, non-partisan body — modeled on CBO independence, with
          explicit cross-pillar scope. Produces the Five-Pillar Score before
          every floor vote. Findings are public, machine-readable, and
          published within 72 hours. Every signed law publishes a one-page
          Citizen-Benefit Statement at an 8th-grade reading level.
        </div>
      </div>
      <Link
        to={chapterPath(12)}
        style={{
          padding: "14px 24px",
          background: T.gold,
          color: T.bg,
          borderRadius: 4,
          fontWeight: 800,
          fontSize: 13,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          textDecoration: "none",
          transition: "all 0.18s",
          flexShrink: 0,
          whiteSpace: "nowrap",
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
        Read Chapter 12 →
      </Link>
    </div>
  );
}

function BackgroundGlow() {
  return (
    <>
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(244,196,48,0.10), transparent 60%)",
          top: -200,
          right: -100,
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
            "radial-gradient(circle, rgba(230,57,70,0.08), transparent 60%)",
          bottom: -150,
          left: -100,
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
    </>
  );
}
