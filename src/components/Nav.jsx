import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { T } from "../styles/theme.js";
import TriBand from "./TriBand.jsx";

const links = [
  { to: "/#four-pillar-test", label: "The Test" },
  { to: "/#pillars", label: "Pillars" },
  { to: "/#platform", label: "Platform" },
  { to: "/#impact", label: "Impact" },
  { to: "/analysis", label: "Analysis", route: true },
  { to: "/favorability", label: "Favorability", route: true },
  { to: "/implementation", label: "Reality", route: true },
  { to: "/#donate", label: "Donate" },
  { to: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (e, to) => {
    if (to.startsWith("/#")) {
      const hash = to.slice(1);
      if (location.pathname === "/") {
        e.preventDefault();
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", hash);
      } else {
        e.preventDefault();
        navigate(to);
      }
    }
    setOpen(false);
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: scrolled ? "rgba(11,18,32,0.88)" : "rgba(11,18,32,0.0)",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled
          ? `1px solid ${T.border}`
          : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      <TriBand height={3} />
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontWeight: 900,
            letterSpacing: "0.04em",
            fontSize: 14,
            textTransform: "uppercase",
          }}
        >
          <Mark />
          <span style={{ color: T.text }}>The</span>
          <span style={{ color: T.gold }}>Reclaim</span>
          <span style={{ color: T.text }}>Party</span>
        </Link>

        <nav
          className="nav-links"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 26,
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "0.02em",
          }}
        >
          {links.map((l) => {
            const isActive =
              l.route &&
              l.to !== "/" &&
              location.pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                to={l.to}
                onClick={(e) => handleLinkClick(e, l.to)}
                style={{
                  color: isActive ? T.gold : T.textDim,
                  transition: "color 0.2s",
                  position: "relative",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = T.gold)}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = isActive ? T.gold : T.textDim)
                }
              >
                {l.label}
              </Link>
            );
          })}
          <Link
            to="/#donate"
            onClick={(e) => handleLinkClick(e, "/#donate")}
            style={{
              padding: "10px 18px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontWeight: 800,
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              fontSize: 13,
              transition: "all 0.2s",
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
            Reclaim Together
          </Link>
        </nav>

        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          style={{
            display: "none",
            background: "transparent",
            border: `1px solid ${T.border}`,
            color: T.text,
            padding: "8px 12px",
            borderRadius: 4,
          }}
          className="nav-burger"
        >
          ☰
        </button>
      </div>

      {open && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: T.bg,
            borderTop: `1px solid ${T.border}`,
            padding: 16,
            gap: 12,
          }}
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={(e) => handleLinkClick(e, l.to)}
              style={{
                color: T.text,
                padding: "10px 8px",
                fontWeight: 600,
                borderBottom: `1px solid ${T.border}`,
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

function Mark() {
  return (
    <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden>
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
