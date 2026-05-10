import React from "react";
import { T, TAGLINE, SLOGAN } from "../styles/theme.js";
import TriBand from "./TriBand.jsx";

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "140px 24px 80px",
        overflow: "hidden",
        background: `radial-gradient(ellipse at 50% 30%, ${T.bg2} 0%, ${T.bg} 60%)`,
      }}
    >
      <BackgroundGrid />
      <Glow />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 1180,
          textAlign: "center",
          width: "100%",
        }}
      >
        <div
          className="fadeUp"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 14px",
            border: `1px solid ${T.borderStrong}`,
            borderRadius: 999,
            fontSize: 12,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: T.gold,
            fontWeight: 700,
            marginBottom: 32,
            background: "rgba(212,175,55,0.06)",
          }}
        >
          <Dot /> The Reclaim Party · 54 Chapters · 9 Parts · 12 Pillars
        </div>

        <h1
          className="hero-title fadeUp-1"
          style={{
            margin: 0,
            fontSize: "clamp(56px, 9vw, 128px)",
            lineHeight: 0.92,
            fontWeight: 900,
            letterSpacing: "-0.035em",
            color: T.text,
          }}
        >
          {TAGLINE}
        </h1>

        <div
          className="fadeUp-2"
          style={{
            margin: "32px auto 0",
            maxWidth: 480,
          }}
        >
          <TriBand height={5} animated />
          <div
            style={{
              marginTop: 10,
              display: "flex",
              justifyContent: "space-between",
              fontFamily: T.fontMono,
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            <span style={{ color: T.red }}>Republicans &amp; Conservatives</span>
            <span style={{ color: T.yellow }}>Independents</span>
            <span style={{ color: T.blue }}>Democrats &amp; Progressives</span>
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: T.fontMono,
              fontSize: 11,
              color: T.muted,
              textAlign: "center",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Cross-Partisan Appeal
          </div>
        </div>

        <p
          className="fadeUp-3"
          style={{
            margin: "40px auto 0",
            maxWidth: 760,
            fontSize: "clamp(20px, 1.8vw, 26px)",
            lineHeight: 1.4,
            color: T.yellow,
            fontWeight: 700,
            letterSpacing: "-0.01em",
          }}
        >
          {SLOGAN}
        </p>

        <p
          className="fadeUp-3"
          style={{
            margin: "24px auto 0",
            maxWidth: 760,
            fontSize: "clamp(17px, 1.5vw, 20px)",
            lineHeight: 1.55,
            color: T.textDim,
            fontWeight: 500,
          }}
        >
          Sovereignty in governance, not government in people. Liberty first,
          accountability enforced. Transparency replaces trust. Compassion
          measured by results, not intentions. Efficiency is an obligation, not
          austerity.
        </p>

        <p
          className="fadeUp-3"
          style={{
            margin: "20px auto 0",
            maxWidth: 760,
            fontSize: "clamp(15px, 1.3vw, 17px)",
            lineHeight: 1.55,
            color: T.gold,
            fontWeight: 700,
            letterSpacing: "0.005em",
          }}
        >
          Every law, rule, and executive order must measurably increase
          freedom, household finances, public health, or transparency — and
          not regress the others. No exceptions.
        </p>

        <div
          className="fadeUp-4"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
            marginTop: 40,
            flexWrap: "wrap",
          }}
        >
          <a
            href="#platform"
            style={{
              padding: "16px 28px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 14,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              transition: "all 0.2s",
              animation: "pulseGlow 2.4s ease-in-out infinite",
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
          </a>
          <a
            href="#donate"
            style={{
              padding: "16px 28px",
              background: "transparent",
              color: T.text,
              border: `1.5px solid ${T.borderStrong}`,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 14,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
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
            Donate
          </a>
        </div>

        <div
          className="fadeUp-5"
          style={{
            marginTop: 80,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 0,
            maxWidth: 900,
            margin: "80px auto 0",
            border: `1px solid ${T.border}`,
            borderRadius: 6,
            background: "rgba(255,255,255,0.02)",
            backdropFilter: "blur(8px)",
          }}
        >
          {[
            { v: "54", l: "Chapters", c: T.yellow },
            { v: "9", l: "Parts", c: T.red },
            { v: "12", l: "Pillars of Reclamation", c: T.blue },
            { v: "1", l: "Platform · Internally Consistent", c: T.yellow },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                padding: "24px 16px",
                textAlign: "center",
                borderRight:
                  i < 3 ? `1px solid ${T.border}` : "1px solid transparent",
              }}
            >
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 900,
                  color: s.c,
                  letterSpacing: "-0.03em",
                  fontFamily: T.fontMono,
                }}
              >
                {s.v}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: T.muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginTop: 6,
                }}
              >
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ScrollIndicator />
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
          "radial-gradient(ellipse at 50% 40%, black 30%, transparent 75%)",
        WebkitMaskImage:
          "radial-gradient(ellipse at 50% 40%, black 30%, transparent 75%)",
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

function Dot() {
  return (
    <span
      style={{
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: T.gold,
        boxShadow: `0 0 12px ${T.gold}`,
      }}
    />
  );
}

function ScrollIndicator() {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        color: T.muted,
        fontSize: 11,
        textTransform: "uppercase",
        letterSpacing: "0.2em",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
      }}
    >
      Scroll
      <div
        style={{
          width: 1,
          height: 32,
          background: `linear-gradient(${T.muted}, transparent)`,
        }}
      />
    </div>
  );
}
