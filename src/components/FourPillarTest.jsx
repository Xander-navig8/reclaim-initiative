import React from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";

// Four-Pillar Law Test — derived verbatim from Chapter 12.
// Every federal law, rule, executive order, or regulation must score positive
// on at least one of these and zero-or-positive on the other three. Anything
// that fails is returned to committee with a written deficiency report.
const PILLARS = [
  {
    n: "01",
    name: "Freedom",
    accent: T.red,
    sub: "Liberty · Bodily Autonomy · Speech · Property · Contract · Due Process",
    body:
      "Does this expand or contract individual liberty — speech, due process, property rights, freedom from surveillance? Restrictions allowed only with a demonstrable harm prevented and an automatic sunset.",
  },
  {
    n: "02",
    name: "Household Finances",
    accent: T.yellow,
    sub: "Average American · After-Tax · After-Cost-of-Living · Disposable Income",
    body:
      "Does this raise or lower the after-tax, after-cost-of-living disposable income of the median household? Modeled across five household brackets — low-income, average, family-of-four, professional, top-1–2%.",
  },
  {
    n: "03",
    name: "Public Health",
    accent: T.blue,
    sub: "Life Expectancy · Mortality · Chronic Disease · Mental Health · Access",
    body:
      "Does this measurably improve or harm population-level health outcomes? Scored against peer-nation comparators — life expectancy, all-cause mortality, chronic disease incidence, mental-health prevalence, environmental exposure.",
  },
  {
    n: "04",
    name: "Transparency",
    accent: T.gold,
    sub: "Spending · Decisions · Conduct · Algorithms · Donor Activity",
    body:
      "Does this expand or contract public visibility into government? Adds points for sunshine. Subtracts points for new exemptions, classification expansions, or non-disclosure requirements.",
  },
];

export default function FourPillarTest() {
  return (
    <section
      id="four-pillar-test"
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
    <div style={{ maxWidth: 920, margin: "0 auto 56px", textAlign: "center" }}>
      <div
        style={{
          fontFamily: T.fontMono,
          color: T.gold,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          marginBottom: 18,
        }}
      >
        — The Standard For Every Law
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
        Every law, rule, and executive order must measurably increase{" "}
        <span style={{ color: T.red }}>freedom</span>,{" "}
        <span style={{ color: T.yellow }}>household finances</span>,{" "}
        <span style={{ color: T.blue }}>health</span>, or{" "}
        <span style={{ color: T.gold }}>transparency</span> — and not regress
        the others.
      </h2>
      <p
        style={{
          margin: "24px auto 0",
          maxWidth: 760,
          fontSize: 17,
          lineHeight: 1.6,
          color: T.textDim,
        }}
      >
        The Four-Pillar Law Test is the binding analytical standard at the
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
        maxWidth: 980,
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
          fontFamily: T.fontMono,
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "0.2em",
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
        If a federal action does not advance at least one citizen pillar — and
        does not regress the rest — it does not pass. That is the whole rule.
      </div>
    </div>
  );
}

function PillarGrid() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 1,
        background: T.border,
        border: `1px solid ${T.border}`,
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      {PILLARS.map((p) => (
        <PillarCard key={p.n} pillar={p} />
      ))}
    </div>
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
        padding: "32px 28px",
        borderTop: `3px solid ${pillar.accent}`,
        transition: "background 0.25s",
        display: "flex",
        flexDirection: "column",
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
            color: pillar.accent,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.14em",
          }}
        >
          — Pillar {pillar.n}
        </div>
        <Score accent={pillar.accent} />
      </div>
      <h3
        style={{
          margin: "0 0 10px 0",
          fontSize: 26,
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
          fontFamily: T.fontMono,
          fontSize: 10,
          color: T.muted,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 16,
          lineHeight: 1.5,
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
          flex: 1,
        }}
      >
        {pillar.body}
      </p>
    </article>
  );
}

function Score({ accent }) {
  return (
    <div
      style={{
        fontFamily: T.fontMono,
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: "0.1em",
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
          width: 60,
          height: 4,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${T.crimson}, ${T.muted}, ${accent})`,
        }}
      />
      <span style={{ color: accent, fontWeight: 800 }}>+5</span>
    </div>
  );
}

function Test() {
  const items = [
    {
      tag: "Pass Condition",
      color: T.green,
      body:
        "Score positive on at least one pillar. Score zero or positive on the remaining three. Carry no concealed regressions in unscored downstream effects identified by the Legislative Impact Office.",
    },
    {
      tag: "Fail Condition",
      color: T.crimson,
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
          }}
        >
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: it.color,
              textTransform: "uppercase",
              marginBottom: 10,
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
            fontFamily: T.fontMono,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.2em",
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
          explicit cross-pillar scope. Produces the Four-Pillar Score before
          every floor vote. Findings are public, machine-readable, and
          published within 72 hours. Every signed law publishes a one-page
          Citizen-Benefit Statement at an 8th-grade reading level.
        </div>
      </div>
      <Link
        to="/chapter/12"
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
