import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { T } from "../styles/theme.js";
import TriBand from "./TriBand.jsx";
import { NavSearch } from "./SearchBox.jsx";

// ---------------------------------------------------------------------------
// Nav model
// ---------------------------------------------------------------------------
// Single hamburger menu — the prior inline desktop nav had grown to 9 links
// and was visually noisy. The menu is grouped so it reads like a sitemap
// rather than a flat list.
// ---------------------------------------------------------------------------
const MENU_GROUPS = [
  {
    label: "Start Here",
    items: [
      { to: "/", label: "Home", route: true },
      { to: "/about", label: "About the Founder", route: true },
      { to: "/five-pillar-test", label: "The Five-Pillar Law Test", route: true },
      { to: "/reclamations", label: "The Twelve Reclamations", route: true },
      { to: "/platform", label: "Complete Platform", route: true },
      { to: "/issues", label: "Issues A–Z", route: true },
    ],
  },
  {
    label: "Impact",
    items: [
      { to: "/impact", label: "Household Impact", route: true },
      { to: "/healthcare", label: "Healthcare", route: true },
      { to: "/housing", label: "Housing", route: true },
      { to: "/wages", label: "Wages", route: true },
      { to: "/fiscal", label: "Gov Spending, Debt & Inflation", route: true },
      { to: "/economy", label: "Economy & Markets", route: true },
      { to: "/employment", label: "AI & Job Security", route: true },
      { to: "/government-trust", label: "Government Trust", route: true },
      { to: "/taxation", label: "Taxation", route: true },
    ],
  },
  {
    label: "Evidence",
    items: [
      { to: "/analysis", label: "Visual Analysis", route: true },
      { to: "/favorability", label: "Favorability", route: true },
      { to: "/novelty", label: "Novelty", route: true },
      { to: "/implementation", label: "Implementation & Reality", route: true },
    ],
  },
  {
    label: "Engage",
    items: [
      { to: "/candidates", label: "For Candidates", route: true },
      { to: "/scorecard", label: "Congressional Scorecard", route: true },
      { to: "/money-map", label: "Money Map", route: true },
      { to: "/#contact", label: "Contact" },
    ],
  },
];

// Desktop top-bar picks — must be items that already exist in MENU_GROUPS.
const TOPBAR = ["/platform", "/five-pillar-test", "/analysis", "/candidates"].map((to) =>
  MENU_GROUPS.flatMap((g) => g.items).find((i) => i.to === to)
);

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the menu is open so the page behind doesn't drift.
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
    return undefined;
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the menu whenever the route or hash changes.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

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
    <>
      <header
        className={`site-header${scrolled || open ? " is-solid" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 60,
          background: scrolled || open ? "var(--header-bg)" : "transparent",
          backdropFilter: scrolled || open ? "blur(14px)" : "none",
          borderBottom:
            scrolled || open
              ? "1px solid var(--border)"
              : "1px solid transparent",
          transition: "background 0.3s ease, border-color 0.3s ease",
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
              minHeight: 44,
              fontWeight: 900,
              letterSpacing: "0.04em",
              fontSize: 14,
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            <Mark />
            <span style={{ color: "var(--fg)" }}>The</span>
            <span style={{ color: "var(--accent)" }}>Reclaim</span>
            <span style={{ color: "var(--fg)" }}>Initiative</span>
          </Link>

          <div className="nav-actions" style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* Desktop top bar (≥1000px): the four most-used menu destinations,
                labels exactly as in the menu. Hidden on mobile via CSS. */}
            <nav className="topbar" aria-label="Primary">
              {TOPBAR.map((item) => {
                const isActive = location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`topbar-link${isActive ? " is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <NavSearch />
            <button
              ref={menuButtonRef}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: open ? "var(--surface-2)" : "transparent",
                border: `1px solid ${open ? "var(--border-strong)" : "var(--border)"}`,
                color: "var(--fg)",
                padding: "10px 14px 10px 12px",
                borderRadius: 4,
                cursor: "pointer",
                fontFamily: T.fontSans,
                fontSize: 13,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontWeight: 700,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--border-strong)";
                e.currentTarget.style.background = "var(--surface-2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = open
                  ? "var(--border-strong)"
                  : "var(--border)";
                e.currentTarget.style.background = open
                  ? "var(--surface-2)"
                  : "transparent";
              }}
            >
              <BurgerIcon open={open} />
              <span className="menu-label">{open ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Overlay menu */}
      <MenuOverlay
        open={open}
        onClose={() => setOpen(false)}
        location={location}
        onLinkClick={handleLinkClick}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}

// ---------------------------------------------------------------------------
// Overlay
// ---------------------------------------------------------------------------
function MenuOverlay({ open, onClose, location, onLinkClick, returnFocusRef }) {
  const ref = useRef(null);

  // Focus management: on open move focus to the first link and trap Tab /
  // Shift+Tab inside the dialog; on close return focus to the Menu button.
  // While closed the overlay is `inert` so its links are not tabbable.
  useEffect(() => {
    const root = ref.current;
    if (!open || !root) return undefined;
    const focusables = () =>
      Array.from(root.querySelectorAll('a[href], button:not([disabled])')).filter(
        (el) => el.offsetParent !== null
      );
    const first = focusables()[0];
    if (first) first.focus();
    const onKey = (e) => {
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === firstEl || !root.contains(document.activeElement))) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && (document.activeElement === lastEl || !root.contains(document.activeElement))) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      const btn = returnFocusRef && returnFocusRef.current;
      if (btn && (document.activeElement === document.body || root.contains(document.activeElement))) {
        btn.focus();
      }
    };
  }, [open, returnFocusRef]);

  return (
    <div
      id="site-menu"
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={open ? undefined : ""}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 55,
        background: "rgba(7,11,21,0.88)",
        backdropFilter: "blur(18px)",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transition: "opacity 0.28s ease",
        overflow: "auto",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          minHeight: "100vh",
          padding: "120px 24px 64px",
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 48,
        }}
      >
        <div
          className="site-menu-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: 36,
          }}
        >
          {MENU_GROUPS.map((group) => (
            <MenuGroup
              key={group.label}
              group={group}
              location={location}
              onLinkClick={onLinkClick}
            />
          ))}
        </div>

        <div
          style={{
            borderTop: `1px solid ${T.border}`,
            paddingTop: 28,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              fontFamily: T.fontSans,
              fontSize: 13,
              letterSpacing: "0.08em",
              fontWeight: 600,
              textTransform: "uppercase",
              color: T.muted,
            }}
          >
            — The Reclaim Initiative · 56 Chapters · 12 Reclamations
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuGroup({ group, location, onLinkClick }) {
  return (
    <div>
      <div
        style={{
          fontFamily: T.fontSans,
          fontSize: 13,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: T.gold,
          fontWeight: 800,
          marginBottom: 18,
        }}
      >
        — {group.label}
      </div>
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        {group.items.map((item) => {
          const isActive =
            item.route && location.pathname.startsWith(item.to);
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={(e) => onLinkClick(e, item.to)}
                style={{
                  display: "block",
                  padding: "10px 0",
                  color: isActive ? T.gold : T.text,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  textDecoration: "none",
                  borderBottom: `1px solid transparent`,
                  transition: "color 0.18s, border-color 0.18s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = T.gold;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = isActive ? T.gold : T.text;
                }}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Glyphs
// ---------------------------------------------------------------------------
function BurgerIcon({ open }) {
  return (
    <svg
      width="18"
      height="14"
      viewBox="0 0 18 14"
      aria-hidden
      style={{ display: "block" }}
    >
      <line
        x1="1"
        y1={open ? "7" : "2"}
        x2="17"
        y2={open ? "7" : "2"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        transform={open ? "rotate(45 9 7)" : undefined}
        style={{ transition: "transform 0.22s ease" }}
      />
      <line
        x1="1"
        y1="7"
        x2="17"
        y2="7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity={open ? 0 : 1}
        style={{ transition: "opacity 0.15s ease" }}
      />
      <line
        x1="1"
        y1={open ? "7" : "12"}
        x2="17"
        y2={open ? "7" : "12"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        transform={open ? "rotate(-45 9 7)" : undefined}
        style={{ transition: "transform 0.22s ease" }}
      />
    </svg>
  );
}

function Mark() {
  return (
    <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden>
      <path
        d="M16 16 L32 12 L48 16 L48 30 C48 42 40 50 32 53 C24 50 16 42 16 30 Z"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M24 30 L30 36 L42 22"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
