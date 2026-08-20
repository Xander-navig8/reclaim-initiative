import React, { useState } from "react";
import { T } from "../styles/theme.js";
import { SectionHeader } from "./Reclamations.jsx";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="contact"
      style={{
        padding: "120px 24px",
        background: `linear-gradient(180deg, ${T.bg} 0%, ${T.bg2} 100%)`,
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="Get Involved"
          title="Above All — Reclaim Together."
          intro="Citizens, candidates, legislators, organizations, and skeptics with hard questions are all welcome. Tell us how you want to engage and we'll route your message to the right team."
          align="center"
        />

        <div
          style={{
            marginTop: 64,
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: 48,
            alignItems: "stretch",
          }}
          className="contact-grid"
        >
          {submitted ? (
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
              <div style={{ fontSize: 56, marginBottom: 12 }}>✓</div>
              <h3
                style={{
                  margin: "0 0 12px 0",
                  fontSize: 28,
                  fontWeight: 900,
                  color: T.gold,
                  letterSpacing: "-0.02em",
                }}
              >
                Message received.
              </h3>
              <p
                style={{
                  margin: 0,
                  color: T.textDim,
                  fontSize: 15,
                  lineHeight: 1.6,
                }}
              >
                Demo form. In production this would route to the appropriate
                Reclaim Initiative operations desk and you'd receive an
                acknowledgement within 24 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              style={{
                padding: 36,
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderTop: `3px solid ${T.gold}`,
                borderRadius: 10,
                display: "grid",
                gap: 14,
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                }}
              >
                <Input placeholder="First name" required />
                <Input placeholder="Last name" required />
              </div>
              <Input type="email" placeholder="Email" required />
              <Input placeholder="ZIP code" />
              <select required style={inputStyle} defaultValue="">
                <option value="" disabled>
                  I'm reaching out as…
                </option>
                <option>A potential volunteer</option>
                <option>A current or prospective candidate</option>
                <option>A sitting legislator or staffer</option>
                <option>A journalist or media outlet</option>
                <option>A policy partner / coalition</option>
                <option>A skeptic with hard questions</option>
                <option>Other</option>
              </select>
              <textarea
                rows={5}
                placeholder="Your message"
                required
                style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }}
              />
              <button
                type="submit"
                style={{
                  padding: "16px",
                  background: T.gold,
                  color: T.bg,
                  border: "none",
                  borderRadius: 6,
                  fontWeight: 900,
                  fontSize: 14,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = T.goldHi;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = T.gold;
                }}
              >
                Send Message →
              </button>
            </form>
          )}

          <aside
            style={{
              padding: 36,
              background: T.bg,
              border: `1px solid ${T.border}`,
              borderTop: `3px solid ${T.borderStrong}`,
              borderRadius: 10,
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            <ContactLine
              label="General"
              value="hello@thereclaiminitiative.org"
              href="mailto:hello@thereclaiminitiative.org"
            />
            <ContactLine
              label="Press"
              value="press@thereclaiminitiative.org"
              href="mailto:press@thereclaiminitiative.org"
            />
            <ContactLine
              label="Volunteer Operations"
              value="volunteer@thereclaiminitiative.org"
              href="mailto:volunteer@thereclaiminitiative.org"
            />
            <ContactLine
              label="Candidate Inquiries"
              value="candidates@thereclaiminitiative.org"
              href="mailto:candidates@thereclaiminitiative.org"
            />

            <div
              style={{
                marginTop: 8,
                paddingTop: 24,
                borderTop: `1px solid ${T.border}`,
                fontSize: 13,
                color: T.muted,
                lineHeight: 1.6,
              }}
            >
              All inquiries are logged and acknowledged within 24 hours.
              Sensitive disclosures may be sent encrypted — request a key
              from press@thereclaiminitiative.org.
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

function ContactLine({ label, value, href }) {
  return (
    <a href={href} style={{ display: "block", textDecoration: "none" }}>
      <div
        style={{
          fontSize: 11,
          fontFamily: T.fontMono,
          color: T.gold,
          textTransform: "uppercase",
          letterSpacing: "0.16em",
          fontWeight: 700,
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: T.text,
          letterSpacing: "-0.01em",
          transition: "color 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = T.gold)}
        onMouseLeave={(e) => (e.currentTarget.style.color = T.text)}
      >
        {value}
      </div>
    </a>
  );
}

function Input(props) {
  return <input {...props} style={inputStyle} />;
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  background: T.bg,
  border: `1px solid ${T.border}`,
  borderRadius: 6,
  color: T.text,
  fontSize: 15,
  fontFamily: "inherit",
  outline: "none",
  transition: "border-color 0.15s",
};
