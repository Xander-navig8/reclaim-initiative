import React, { useState } from "react";
import { T } from "../styles/theme.js";
import { SectionHeader } from "./Pillars.jsx";

const PRESET_AMOUNTS = [25, 50, 100, 250, 500, 1000];

export default function Donate() {
  const [amount, setAmount] = useState(100);
  const [custom, setCustom] = useState("");
  const [recurring, setRecurring] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const finalAmount = custom ? Number(custom) || 0 : amount;

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="donate"
      style={{
        padding: "120px 24px",
        background: T.bg,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(215,38,61,0.10), transparent 60%)",
          top: -200,
          right: -150,
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
          position: "relative",
        }}
        className="donate-grid"
      >
        <div>
          <SectionHeader
            eyebrow="Fund the Movement"
            title="Radical Transparency. Anti-Corruption by Default."
            intro="Every dollar is publicly disclosed in real time, independently audited, and tied to operational outcomes — applying the same Radical Transparency standard the platform demands of government to the party that proposes it."
          />

          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: "32px 0 0 0",
              display: "grid",
              gap: 14,
              maxWidth: 480,
            }}
          >
            {[
              "100% of donations publicly disclosed in real time",
              "No corporate, foreign, or bundled PAC contributions",
              "Annual independent audit, results published in full",
              "FEC-compliant receipts emailed instantly",
            ].map((line, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  fontSize: 15,
                  color: T.textDim,
                  lineHeight: 1.5,
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: T.gold,
                    color: T.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 900,
                    fontSize: 12,
                  }}
                >
                  ✓
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>

        {submitted ? (
          <ThankYou amount={finalAmount} recurring={recurring} />
        ) : (
          <form
            onSubmit={onSubmit}
            style={{
              padding: 36,
              background: T.surface,
              border: `1px solid ${T.borderStrong}`,
              borderRadius: 10,
              borderTop: `4px solid ${T.gold}`,
              boxShadow: T.shadow,
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontFamily: T.fontMono,
                color: T.gold,
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              — Contribute
            </div>
            <h3
              style={{
                margin: "0 0 24px 0",
                fontSize: 28,
                fontWeight: 900,
                color: T.text,
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
              }}
            >
              Transparency Replaces Trust.
            </h3>

            <label
              style={{
                fontSize: 11,
                color: T.muted,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                fontWeight: 700,
                marginBottom: 12,
                display: "block",
              }}
            >
              Choose Amount
            </label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 8,
                marginBottom: 16,
              }}
            >
              {PRESET_AMOUNTS.map((a) => {
                const isActive = !custom && a === amount;
                return (
                  <button
                    type="button"
                    key={a}
                    onClick={() => {
                      setAmount(a);
                      setCustom("");
                    }}
                    style={{
                      padding: "14px 8px",
                      background: isActive ? T.gold : "transparent",
                      color: isActive ? T.bg : T.text,
                      border: `1.5px solid ${isActive ? T.gold : T.border}`,
                      borderRadius: 6,
                      fontWeight: 800,
                      fontSize: 16,
                      transition: "all 0.15s",
                      fontFamily: T.fontMono,
                    }}
                  >
                    ${a}
                  </button>
                );
              })}
            </div>

            <input
              type="number"
              placeholder="Custom amount (USD)"
              value={custom}
              min={1}
              onChange={(e) => setCustom(e.target.value)}
              style={inputStyle}
            />

            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 16,
                fontSize: 14,
                color: T.textDim,
                cursor: "pointer",
                userSelect: "none",
              }}
            >
              <input
                type="checkbox"
                checked={recurring}
                onChange={(e) => setRecurring(e.target.checked)}
                style={{
                  width: 18,
                  height: 18,
                  accentColor: T.gold,
                }}
              />
              Make this a monthly contribution
            </label>

            <div
              style={{
                marginTop: 24,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              <input
                type="text"
                placeholder="First name"
                style={inputStyle}
                required
              />
              <input
                type="text"
                placeholder="Last name"
                style={inputStyle}
                required
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              style={{ ...inputStyle, marginTop: 8 }}
              required
            />
            <input
              type="text"
              placeholder="ZIP code"
              style={{ ...inputStyle, marginTop: 8 }}
              required
            />

            <button
              type="submit"
              style={{
                marginTop: 20,
                width: "100%",
                padding: "18px",
                background: T.gold,
                color: T.bg,
                border: "none",
                borderRadius: 6,
                fontWeight: 900,
                fontSize: 15,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                transition: "all 0.2s",
                cursor: "pointer",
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
              Contribute ${finalAmount.toLocaleString()}
              {recurring ? " / month" : ""}
            </button>

            <p
              style={{
                marginTop: 14,
                fontSize: 11,
                color: T.muted,
                textAlign: "center",
                lineHeight: 1.5,
              }}
            >
              Demo form. Not yet wired to a payment processor. Contributions
              from foreign nationals and federal contractors prohibited by
              federal law.
            </p>
          </form>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .donate-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}

function ThankYou({ amount, recurring }) {
  return (
    <div
      style={{
        padding: 48,
        background: T.surface,
        border: `1px solid ${T.borderStrong}`,
        borderTop: `4px solid ${T.gold}`,
        borderRadius: 10,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 64, marginBottom: 16 }}>★</div>
      <h3
        style={{
          margin: "0 0 16px 0",
          fontSize: 32,
          fontWeight: 900,
          color: T.gold,
          letterSpacing: "-0.02em",
        }}
      >
        Thank you.
      </h3>
      <p style={{ color: T.textDim, fontSize: 16, lineHeight: 1.6, margin: 0 }}>
        Your pledge of{" "}
        <strong style={{ color: T.text }}>
          ${amount.toLocaleString()}
          {recurring ? " / month" : ""}
        </strong>{" "}
        has been recorded in this demo. When the payment processor goes live,
        you'll receive a public, FEC-compliant receipt and an entry in the
        Reclaim Party transparency ledger.
      </p>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px 14px",
  background: T.bg,
  border: `1px solid ${T.border}`,
  borderRadius: 6,
  color: T.text,
  fontSize: 15,
  fontFamily: "inherit",
  outline: "none",
  transition: "border-color 0.15s",
};
