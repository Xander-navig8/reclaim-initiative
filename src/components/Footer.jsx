import React from "react";
import { T, SLOGAN } from "../styles/theme.js";
import TriBand from "./TriBand.jsx";

export default function Footer() {
  return (
    <footer
      style={{
        background: T.black,
        padding: 0,
        color: T.textDim,
      }}
    >
      <TriBand height={3} />
      <div style={{ padding: "64px 24px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 48,
            paddingBottom: 48,
            borderBottom: `1px solid ${T.border}`,
          }}
          className="footer-grid"
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <Mark />
              <span
                style={{
                  fontWeight: 900,
                  letterSpacing: "0.04em",
                  fontSize: 14,
                  textTransform: "uppercase",
                }}
              >
                <span style={{ color: T.text }}>The </span>
                <span style={{ color: T.gold }}>Reclaim </span>
                <span style={{ color: T.text }}>Party</span>
              </span>
            </div>
            <p
              style={{
                margin: "0 0 16px 0",
                color: T.textDim,
                fontSize: 14,
                lineHeight: 1.6,
                maxWidth: 360,
              }}
            >
              {SLOGAN}
            </p>
            <p
              style={{
                margin: 0,
                color: T.muted,
                fontSize: 12,
                lineHeight: 1.6,
                maxWidth: 360,
              }}
            >
              The Reclaim Party · 54 Chapters · 9 Parts · 12 Pillars.
            </p>
          </div>

          <FooterCol
            title="Platform"
            links={[
              ["I. First Principles", "#platform"],
              ["II. Reclaiming Power", "#platform"],
              ["III. The Economic Engine", "#platform"],
              ["IV. Work, Health & Human Capital", "#platform"],
              ["V. Energy, Infrastructure & Innovation", "#platform"],
              ["VI. Borders, Rights & Security", "#platform"],
              ["VII. Justice, Rights & Accountability", "#platform"],
              ["VIII. Technology & the Future", "#platform"],
              ["IX. Implementation & Reality", "/implementation"],
            ]}
          />
          <FooterCol
            title="Engage"
            links={[
              ["Read the Platform", "#platform"],
              ["How Reclaim Delivers", "/analysis"],
              ["Favorability Analysis", "/favorability"],
              ["Implementation & Reality", "/implementation"],
              ["The Bottom Line", "#impact"],
              ["Donate", "#donate"],
              ["Contact", "#contact"],
            ]}
          />
          <FooterCol
            title="Transparency"
            links={[
              ["Donor Disclosure", "#donate"],
              ["Annual Audit", "#"],
              ["Press Kit", "mailto:press@reclaimparty.org"],
              ["FEC Filings", "#"],
            ]}
          />
        </div>

        <div
          style={{
            paddingTop: 32,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
            fontSize: 12,
            color: T.muted,
          }}
        >
          <div>
            © {new Date().getFullYear()} The Reclaim Party. Paid for by The
            Reclaim Party. Not authorized by any candidate or candidate's
            committee.
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            <a href="#" style={{ color: T.muted }}>
              Privacy
            </a>
            <a href="#" style={{ color: T.muted }}>
              Terms
            </a>
            <a href="#" style={{ color: T.muted }}>
              Accessibility
            </a>
          </div>
        </div>
      </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <div
        style={{
          fontSize: 12,
          fontFamily: T.fontMono,
          color: T.gold,
          textTransform: "uppercase",
          letterSpacing: "0.16em",
          fontWeight: 700,
          marginBottom: 16,
        }}
      >
        — {title}
      </div>
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "grid",
          gap: 10,
        }}
      >
        {links.map(([label, href], i) => (
          <li key={i}>
            <a
              href={href}
              style={{
                color: T.textDim,
                fontSize: 14,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = T.gold)}
              onMouseLeave={(e) => (e.currentTarget.style.color = T.textDim)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Mark() {
  return (
    <svg width="22" height="22" viewBox="0 0 64 64" aria-hidden>
      <path
        d="M16 16 L32 12 L48 16 L48 30 C48 42 40 50 32 53 C24 50 16 42 16 30 Z"
        fill="none"
        stroke={T.gold}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M24 30 L30 36 L42 22"
        fill="none"
        stroke={T.gold}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
