import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import { chapterHref, isDraftChapter, sourceTypeLabel } from "../lib/issuesStore.js";
import "../styles/issues.css";

// Shared primitives for the issue-search feature. Party surfaces are the
// slate pair from the UI spec; they are deliberately NOT in theme.js so they
// cannot leak into the rest of the site's palette.
export const SLATE = { bg: "#1E293B", border: "#334155", rule: "#9CA3AF" };

export const COLUMN_LABELS = {
  reclaim: "Reclaim",
  republican: "Republican approach",
  democratic: "Democratic approach",
};

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------
export function useMediaQuery(query) {
  const get = () => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia(query).matches : false);
  const [matches, setMatches] = useState(get);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    setMatches(mq.matches);
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else mq.removeListener(onChange);
    };
  }, [query]);
  return matches;
}

export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
export const useIsMobile = () => useMediaQuery("(max-width: 767px)");

// ---------------------------------------------------------------------------
// Text bits
// ---------------------------------------------------------------------------
export function Eyebrow({ children, color = T.gold, style }) {
  return (
    <div
      style={{
        fontFamily: T.fontSans,
        fontSize: 13,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color,
        fontWeight: 800,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function CategoryTag({ children }) {
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: T.fontSans,
        fontSize: 13,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontWeight: 800,
        color: T.textDim,
        background: T.surface2,
        border: `1px solid ${T.border}`,
        borderRadius: 999,
        padding: "4px 9px",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

export function GapTag({ children = "Reclaim gap" }) {
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: T.fontSans,
        fontSize: 13,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontWeight: 800,
        color: T.textDim,
        border: `1px dashed ${T.borderStrong}`,
        borderRadius: 999,
        padding: "3px 8px",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

export function SourceChip({ type }) {
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: T.fontSans,
        fontSize: 13,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontWeight: 800,
        color: T.textDim,
        background: T.bg2,
        border: `1px solid ${T.border}`,
        borderRadius: 4,
        padding: "2px 7px",
        whiteSpace: "nowrap",
        verticalAlign: "middle",
      }}
    >
      {sourceTypeLabel(type)}
    </span>
  );
}

// Superscript footnote references, e.g. [1][3], linking to the source list.
export function FootnoteRefs({ nums, prefix = "src" }) {
  if (!nums || !nums.length) return null;
  return (
    <sup style={{ marginLeft: 4, lineHeight: 0, whiteSpace: "nowrap" }}>
      {nums.map((n, i) => (
        <a
          key={n}
          href={`#${prefix}-${n}`}
          className="is-link"
          aria-label={`Source ${n}`}
          style={{
            fontFamily: T.fontMono,
            fontSize: 13,
            fontWeight: 700,
            marginLeft: i ? 3 : 0,
            // Enlarge the hit area without moving the text (inline-link exception
            // to the 44 px rule, but keep it comfortably tappable).
            padding: "12px 4px",
            margin: `-12px ${i ? 0 : -4}px -12px ${i ? 0 : -4}px`,
            display: "inline-block",
          }}
        >
          [{n}]
        </a>
      ))}
    </sup>
  );
}

// ---------------------------------------------------------------------------
// Chapter chips + in-text references
// ---------------------------------------------------------------------------
export function ChapterChip({ ch, title, role }) {
  const href = chapterHref(ch);
  const draft = isDraftChapter(ch);
  const label = (
    <>
      <span style={{ fontFamily: T.fontMono, fontWeight: 800, color: T.gold, whiteSpace: "nowrap" }}>Ch {ch}</span>
      {title && <span style={{ color: T.text }}>{title}</span>}
      {role === "primary" && (
        <span style={{ fontFamily: T.fontSans, fontSize: 13, letterSpacing: "0.08em", color: T.muted, fontWeight: 600, textTransform: "uppercase" }}>
          primary
        </span>
      )}
      {draft && (
        <span style={{ fontFamily: T.fontSans, fontSize: 13, letterSpacing: "0.08em", color: T.muted, fontWeight: 600, textTransform: "uppercase" }}>
          draft · not yet published
        </span>
      )}
    </>
  );
  const style = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "8px 12px",
    minHeight: 44,
    borderRadius: 6,
    border: `1px solid ${href ? T.borderStrong : T.border}`,
    background: href ? T.surface : "transparent",
    fontSize: 13,
    lineHeight: 1.3,
    textDecoration: "none",
    color: T.text,
    transition: "border-color 0.15s",
  };
  if (!href) {
    return (
      <span style={{ ...style, borderStyle: "dashed" }} title="Draft chapter, not yet on the live site">
        {label}
      </span>
    );
  }
  return (
    <Link
      to={href}
      className="is-focusable"
      style={style}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = T.gold)}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = T.borderStrong)}
    >
      {label}
    </Link>
  );
}

const CHAPTER_RE = /\b(Chapters?|Ch)\s+(\d+(?:\s*[–-]\s*\d+)?(?:\s*,\s*\d+(?:\s*[–-]\s*\d+)?)*)\b/g;

// Turns "Ch 33" / "Ch 33, Ch 23" / "Chapters 4, 7" in plain text into links to
// /chapter/<slug> via the v3 resolver. Draft chapters (14, 43) stay plain text
// until they are published (see LINK_DRAFT_CHAPTERS in lib/issuesStore.js).
export function ChapterRefs({ text }) {
  if (typeof text !== "string" || !text) return text || null;
  const out = [];
  let last = 0;
  let m;
  CHAPTER_RE.lastIndex = 0;
  while ((m = CHAPTER_RE.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const keyword = m[1];
    const nums = m[2];
    out.push(keyword + " ");
    const parts = nums.split(/(\s*,\s*)/);
    parts.forEach((part, i) => {
      if (i % 2 === 1) {
        out.push(part);
        return;
      }
      const range = /^(\d+)\s*[–-]\s*(\d+)$/.exec(part);
      const n = range ? parseInt(range[1], 10) : parseInt(part, 10);
      const href = chapterHref(n);
      if (href) {
        out.push(
          <Link key={`${m.index}-${i}`} to={href} className="is-link" aria-label={`Chapter ${part}`}>
            {part}
          </Link>
        );
      } else {
        out.push(part);
      }
    });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

// ---------------------------------------------------------------------------
// Banners
// ---------------------------------------------------------------------------
export function NoteBanner({ children, tone = "neutral", role = "note", style }) {
  const border = tone === "yellow" ? T.yellow : T.borderStrong;
  return (
    <div
      role={role}
      style={{
        border: `1px solid ${border}`,
        borderLeft: `3px solid ${border}`,
        background: "rgba(255,255,255,0.03)",
        borderRadius: 6,
        padding: "12px 16px",
        fontSize: 14,
        lineHeight: 1.55,
        color: T.textDim,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Btn({ to, href, children, primary = false, onClick, style, ...rest }) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    minHeight: 44,
    padding: "10px 18px",
    borderRadius: 4,
    fontSize: 13,
    fontWeight: 800,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    textDecoration: "none",
    cursor: "pointer",
    border: `1px solid ${primary ? T.gold : T.borderStrong}`,
    background: primary ? T.gold : "transparent",
    color: primary ? T.bg : T.text,
    transition: "all 0.15s",
    ...style,
  };
  if (to) {
    return (
      <Link to={to} className="is-focusable" style={base} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className="is-focusable" style={base} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className="is-focusable" style={base} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
