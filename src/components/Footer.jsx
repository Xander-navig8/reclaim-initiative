import React from "react";
import { Link } from "react-router-dom";
import { T, SLOGAN } from "../styles/theme.js";
import TriBand from "./TriBand.jsx";
import { CONTACT_MAILTO } from "../data/founder.js";
import { BOOK_PDF_HREF, BOOK_PDF_LABEL } from "../ui/BookDownload.jsx";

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
                <span style={{ color: T.text }}>Initiative</span>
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
                fontSize: 13,
                lineHeight: 1.6,
                maxWidth: 360,
              }}
            >
              The Reclaim Initiative · 56 Chapters · 9 Parts · 12 Reclamations.
            </p>
          </div>

          <FooterCol
            title="Platform"
            links={[
              ["The Five-Pillar Law Test", "/five-pillar-test"],
              ["The Twelve Reclamations", "/reclamations"],
              ["Complete Platform · All 56 Chapters", "/platform"],
              [BOOK_PDF_LABEL, BOOK_PDF_HREF],
              ["IX. Implementation & Reality", "/implementation"],
            ]}
          />
          <FooterCol
            title="Impact"
            links={[
              ["Household Impact", "/impact"],
              ["Healthcare", "/healthcare"],
              ["Housing", "/housing"],
              ["Wages", "/wages"],
              ["Inflation", "/inflation"],
              ["Gov Spending & Debt", "/fiscal"],
              ["Visual Analysis", "/analysis"],
              ["Contact", "/#contact"],
            ]}
          />
          <FooterCol
            title="Engage"
            links={[
              ["About the Founder", "/about"],
              ["For Candidates", "/candidates"],
              ["Congressional Scorecard", "/scorecard"],
              ["Press Kit", CONTACT_MAILTO],
              ["Contact", "/#contact"],
              ["Annual Audit", "#"],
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
            fontSize: 13,
            color: T.muted,
          }}
        >
          <div>
            © {new Date().getFullYear()} The Reclaim Initiative. Published by
            The Reclaim Initiative. A nonpartisan policy organization. Not
            affiliated with any political party.
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {/* Placeholder targets — see PR notes; disabled until pages exist. */}
            {["Privacy", "Terms", "Accessibility"].map((label) => (
              <a
                key={label}
                href="#"
                aria-disabled="true"
                tabIndex={-1}
                onClick={(e) => e.preventDefault()}
                style={{ color: T.muted }}
              >
                {label}
              </a>
            ))}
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
          fontSize: 13,
          fontFamily: T.fontSans,
          color: T.gold,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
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
        {links.map(([label, href], i) => {
          // Anchors that aren't routable (e.g. mailto:, raw #fragments, or
          // /#donate) keep using a plain <a>; internal routes use <Link> so
          // navigation stays SPA-fast and the scroll manager fires properly.
          // Static files under public/ (e.g. the platform book PDF) are plain anchors.
          const isFile = /\.[a-z0-9]{2,4}$/i.test(href);
          const isRoute =
            href.startsWith("/") && !href.startsWith("/#") && !isFile;
          // Bare "#" targets are placeholders (no page exists yet): keep the
          // target, mark the link disabled so it does not read as live.
          const isDead = href === "#";
          return (
            <li key={i}>
              {isRoute ? (
                <Link to={href} className="footer-link">
                  {label}
                </Link>
              ) : (
                <a
                  href={href}
                  className="footer-link"
                  download={isFile ? href.split("/").pop() : undefined}
                  aria-disabled={isDead ? "true" : undefined}
                  tabIndex={isDead ? -1 : undefined}
                  onClick={isDead ? (e) => e.preventDefault() : undefined}
                >
                  {label}
                </a>
              )}
            </li>
          );
        })}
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
