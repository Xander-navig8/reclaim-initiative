import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { T } from "../styles/theme.js";
import {
  useIssues,
  preloadIssues,
  chapterHref,
  POPULAR_ISSUES,
  PLACEHOLDER_EXAMPLES,
  PLACEHOLDER_STATIC,
} from "../lib/issuesStore.js";
import { usePrefersReducedMotion, useIsMobile, CategoryTag, Eyebrow } from "./issueUi.jsx";
import "../styles/issues.css";

// ---------------------------------------------------------------------------
// "/" hotkey — one global listener, routed to the highest-priority mounted
// search box (home hero = 2, nav = 1). Ignored while typing in another field.
// ---------------------------------------------------------------------------
const hotkeyTargets = new Map();
let hotkeyBound = false;
function bindHotkey() {
  if (hotkeyBound || typeof window === "undefined") return;
  hotkeyBound = true;
  window.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
    const el = document.activeElement;
    const tag = el && el.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (el && el.isContentEditable)) return;
    let best = null;
    for (const [fn, prio] of hotkeyTargets) if (!best || prio > best[1]) best = [fn, prio];
    if (best) {
      e.preventDefault();
      best[0]();
    }
  });
}
function useHotkey(priority, focus) {
  useEffect(() => {
    if (!priority) return undefined;
    bindHotkey();
    hotkeyTargets.set(focus, priority);
    return () => hotkeyTargets.delete(focus);
  }, [priority, focus]);
}

const SIZES = {
  large: { height: 60, font: 18, pad: "0 56px 0 52px", radius: 10, icon: 22 },
  sheet: { height: 48, font: 17, pad: "0 92px 0 46px", radius: 8, icon: 20 },
  inline: { height: 44, font: 14, pad: "0 44px 0 40px", radius: 6, icon: 16 },
};

// ---------------------------------------------------------------------------
// SearchBox — ARIA 1.2 combobox with type-ahead.
// ---------------------------------------------------------------------------
export default function SearchBox({
  size = "large",
  autoFocus = false,
  hotkeyPriority = 0,
  initialQuery = "",
  onNavigate,
  labelVisible = false,
  showClear = size === "sheet",
  style,
}) {
  const navigate = useNavigate();
  const { store } = useIssues(false);
  const engine = store ? store.engine : null;
  const reduced = usePrefersReducedMotion();
  const dims = SIZES[size] || SIZES.large;

  const uid = useId().replace(/:/g, "");
  const inputId = `is-input-${uid}`;
  const listId = `is-list-${uid}`;
  const optId = (i) => `is-opt-${uid}-${i}`;

  const inputRef = useRef(null);
  const rootRef = useRef(null);
  const [query, setQuery] = useState(initialQuery);
  const [debounced, setDebounced] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [announce, setAnnounce] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => setQuery(initialQuery), [initialQuery]);

  const focus = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, []);
  useHotkey(hotkeyPriority, focus);

  useEffect(() => {
    if (autoFocus) focus();
  }, [autoFocus, focus]);

  // Debounce 120 ms.
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 120);
    return () => clearTimeout(t);
  }, [query]);

  // Compute suggestions: up to 5 issues + up to 3 chapters.
  const result = useMemo(() => {
    const q = debounced.trim();
    if (!q || !engine) return null;
    const r = engine.search(q, { limit: 5 });
    const chapters = engine
      .searchChapters(q)
      .filter((c) => chapterHref(c.ch))
      .slice(0, 3);
    return { ...r, chapters };
  }, [debounced, engine]);

  const options = useMemo(() => {
    if (!result) return [];
    const out = result.results.map((r) => ({ kind: "issue", issue: r.issue, to: `/issues/${r.issue.id}` }));
    result.chapters.forEach((c) => out.push({ kind: "chapter", chapter: c, to: chapterHref(c.ch) }));
    return out;
  }, [result]);

  // Live-region announcements.
  useEffect(() => {
    if (!touched) return;
    const q = debounced.trim();
    if (!q) {
      setAnnounce("");
      return;
    }
    if (!engine) {
      setAnnounce("Loading issues");
      return;
    }
    if (!result) return;
    const n = result.results.length;
    const parts = [];
    if (result.corrected) {
      const fixed = result.corrected.map((c) => c.split("→")[1]).join(" ");
      parts.push(`Showing results for ${fixed}.`);
    }
    parts.push(n ? `${n} issue${n === 1 ? "" : "s"} found` : "No matches, showing popular issues");
    setAnnounce(parts.join(" "));
  }, [result, debounced, engine, touched]);

  useEffect(() => setActive(-1), [options]);

  // Close on outside click.
  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const go = (to) => {
    setOpen(false);
    if (onNavigate) onNavigate(to);
    navigate(to);
  };
  const submitSearch = (q = query) => {
    const t = q.trim();
    go(t ? `/search?q=${encodeURIComponent(t)}` : "/issues");
  };

  const onKeyDown = (e) => {
    const n = options.length;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) setOpen(true);
        if (n) setActive((a) => (a + 1) % n);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) setOpen(true);
        if (n) setActive((a) => (a <= 0 ? n - 1 : a - 1));
        break;
      case "Home":
        if (open && n) {
          e.preventDefault();
          setActive(0);
        }
        break;
      case "End":
        if (open && n) {
          e.preventDefault();
          setActive(n - 1);
        }
        break;
      case "Enter": {
        e.preventDefault();
        if (e.shiftKey) {
          submitSearch();
          return;
        }
        if (open && active >= 0 && options[active]) go(options[active].to);
        else if (options.length && options[0].kind === "issue") go(options[0].to);
        else submitSearch();
        break;
      }
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
        } else if (query) {
          setQuery("");
        }
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        break;
    }
  };

  // Placeholder: static for reduced motion / small boxes; otherwise rotates.
  const [phIdx, setPhIdx] = useState(0);
  useEffect(() => {
    if (reduced || size !== "large") return undefined;
    const t = setInterval(() => setPhIdx((i) => (i + 1) % PLACEHOLDER_EXAMPLES.length), 2800);
    return () => clearInterval(t);
  }, [reduced, size]);
  const placeholder =
    size === "large" && !reduced ? `Try: ${PLACEHOLDER_EXAMPLES[phIdx]}` : PLACEHOLDER_STATIC;

  const showList = open && query.trim().length > 0;
  const activeId = showList && active >= 0 && options[active] ? optId(active) : undefined;
  const loadingList = showList && !engine;

  return (
    <div ref={rootRef} className="is-root" style={{ position: "relative", width: "100%", ...style }}>
      <label
        htmlFor={inputId}
        className={labelVisible ? undefined : "is-sr-only"}
        style={labelVisible ? { display: "block", marginBottom: 8, fontSize: 13, color: T.textDim, fontWeight: 700 } : undefined}
      >
        Search issues
      </label>

      <div style={{ position: "relative" }}>
        <SearchGlyph
          size={dims.icon}
          style={{ position: "absolute", left: size === "inline" ? 12 : 16, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
        />
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-activedescendant={activeId}
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-describedby={`${inputId}-hint`}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="search"
          value={query}
          placeholder={placeholder}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setTouched(true);
          }}
          onFocus={() => {
            preloadIssues();
            if (query.trim()) setOpen(true);
          }}
          onKeyDown={onKeyDown}
          style={{
            width: "100%",
            height: dims.height,
            padding: dims.pad,
            fontSize: dims.font,
            fontFamily: T.fontSans,
            color: T.text,
            background: T.surface,
            border: `1px solid ${T.borderStrong}`,
            borderRadius: dims.radius,
            outline: "none",
            boxShadow: size === "large" ? T.shadowSm : "none",
          }}
        />
        <span id={`${inputId}-hint`} className="is-sr-only">
          Type to see matching issues. Use the arrow keys to move through suggestions, Enter to open one, Shift plus Enter to see all results, Escape to close.
        </span>

        {showClear && query && (
          <button
            type="button"
            className="is-focusable is-tap"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              focus();
            }}
            style={{
              position: "absolute",
              right: 48,
              top: "50%",
              transform: "translateY(-50%)",
              background: "transparent",
              border: "none",
              color: T.muted,
              fontSize: 20,
              lineHeight: 1,
            }}
          >
            ×
          </button>
        )}
        <button
          type="button"
          className="is-focusable is-tap"
          aria-label="See all results"
          title="See all results (Shift+Enter)"
          onClick={() => submitSearch()}
          style={{
            position: "absolute",
            right: 4,
            top: "50%",
            transform: "translateY(-50%)",
            height: Math.max(36, dims.height - 8),
            width: Math.max(36, dims.height - 8),
            minHeight: 44,
            minWidth: 44,
            background: T.gold,
            border: "none",
            borderRadius: Math.max(4, dims.radius - 3),
            color: T.bg,
            fontWeight: 900,
            fontSize: dims.font,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span aria-hidden>→</span>
        </button>

        <ul
          id={listId}
          role="listbox"
          aria-label="Suggestions"
          hidden={!showList}
          className={showList ? "is-animate-in" : undefined}
          style={{
            listStyle: "none",
            margin: "6px 0 0",
            padding: 6,
            position: size === "sheet" ? "static" : "absolute",
            left: 0,
            right: 0,
            top: "100%",
            zIndex: 70,
            background: T.surface,
            border: `1px solid ${T.borderStrong}`,
            borderRadius: 8,
            boxShadow: T.shadow,
            textAlign: "left",
            maxHeight: size === "sheet" ? "none" : "min(60vh, 520px)",
            overflowY: "auto",
          }}
        >
          {loadingList && (
            <li role="presentation" style={{ padding: "12px 14px", color: T.muted, fontSize: 14 }}>
              Loading issues…
            </li>
          )}

          {result && result.corrected && (
            <li role="presentation" style={{ padding: "10px 14px 6px", fontSize: 13, color: T.textDim, lineHeight: 1.5 }}>
              Showing results for{" "}
              <strong style={{ color: T.text }}>{result.corrected.map((c) => c.split("→")[1]).join(" ")}</strong>.{" "}
              Search instead for{" "}
              <Link
                to={`/search?q=${encodeURIComponent(debounced.trim())}&exact=1`}
                className="is-link"
                tabIndex={-1}
                onClick={() => setOpen(false)}
              >
                <em>{debounced.trim()}</em>
              </Link>
              .
            </li>
          )}

          {result && options.length === 0 && (
            <li role="presentation" style={{ padding: "12px 14px", fontSize: 14, color: T.textDim, lineHeight: 1.5 }}>
              We don't have a page for that yet. Try one of the popular issues below, or{" "}
              <Link to="/issues" className="is-link" tabIndex={-1}>
                browse all issues A–Z
              </Link>
              .
            </li>
          )}

          {options.map((opt, i) => {
            const isChapterStart = opt.kind === "chapter" && (i === 0 || options[i - 1].kind !== "chapter");
            const selected = i === active;
            return (
              <React.Fragment key={opt.to}>
                {isChapterStart && (
                  <li role="presentation" style={{ padding: "10px 14px 4px" }}>
                    <Eyebrow color={T.muted}>Chapters</Eyebrow>
                  </li>
                )}
                <li
                  id={optId(i)}
                  role="option"
                  aria-selected={selected}
                  className="is-option"
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(opt.to)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    padding: "10px 14px",
                    minHeight: 44,
                    borderRadius: 6,
                    cursor: "pointer",
                    background: selected ? T.surface2 : "transparent",
                    outline: selected ? `2px solid ${T.gold}` : "none",
                    outlineOffset: -2,
                  }}
                >
                  {opt.kind === "issue" ? (
                    <>
                      <span style={{ fontSize: 15, color: T.text, fontWeight: 600, lineHeight: 1.35 }}>{opt.issue.title}</span>
                      <CategoryTag>{opt.issue.category}</CategoryTag>
                    </>
                  ) : (
                    <span style={{ fontSize: 14, color: T.text, lineHeight: 1.35 }}>
                      <span style={{ fontFamily: T.fontMono, color: T.gold, fontWeight: 800, marginRight: 8 }}>Ch {opt.chapter.ch}</span>
                      {opt.chapter.title}
                    </span>
                  )}
                </li>
              </React.Fragment>
            );
          })}

          {result && result.results.length === 0 && (
            <li role="presentation" style={{ padding: "6px 10px 10px" }}>
              <PopularChips compact onNavigate={() => setOpen(false)} />
            </li>
          )}
        </ul>
      </div>

      <div aria-live="polite" aria-atomic="true" className="is-sr-only">
        {announce}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Popular issue chips (no data load needed — ids are fixed)
// ---------------------------------------------------------------------------
export function PopularChips({ compact = false, onNavigate, label = "Popular issues", style }) {
  return (
    <nav aria-label={label} style={style}>
      <ul className="is-chips" style={{ listStyle: "none", margin: 0, padding: 0, justifyContent: compact ? "flex-start" : "center" }}>
        {POPULAR_ISSUES.map((p) => (
          <li key={p.id}>
            <Link
              to={`/issues/${p.id}`}
              className="is-focusable"
              onClick={onNavigate}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = T.gold)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = T.borderStrong)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: 44,
                padding: compact ? "8px 14px" : "10px 18px",
                borderRadius: 999,
                border: `1px solid ${T.borderStrong}`,
                background: "rgba(255,255,255,0.03)",
                color: T.text,
                fontSize: compact ? 13 : 14,
                fontWeight: 700,
                textDecoration: "none",
                transition: "border-color 0.15s",
              }}
            >
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// ---------------------------------------------------------------------------
// Nav entry point: magnifier button. Desktop expands to an inline box; mobile
// opens a full-screen sheet. Focus returns to the button when the sheet closes.
// ---------------------------------------------------------------------------
export function NavSearch() {
  const [inlineOpen, setInlineOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const btnRef = useRef(null);
  const sheetBtnRef = useRef(null);
  const isMobile = useIsMobile();

  // "/" on pages without a hero box opens the nav search (priority 1; the
  // home/search/index page boxes register at 2 and win when present).
  const openFromHotkey = useCallback(() => {
    if (isMobile) setSheetOpen(true);
    else {
      setInlineOpen(true);
      const el = document.querySelector(".is-nav-inline input[role=combobox]");
      if (el) el.focus();
    }
  }, [isMobile]);
  useHotkey(1, openFromHotkey);

  const iconBtn = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 44,
    height: 44,
    background: "transparent",
    border: `1px solid ${T.border}`,
    borderRadius: 4,
    color: T.text,
    cursor: "pointer",
    transition: "all 0.2s",
  };

  return (
    <>
      <div className="is-root is-nav-inline" style={{ alignItems: "center", gap: 8 }}>
        {inlineOpen && (
          <div className="is-animate-in" style={{ width: "min(360px, 44vw)" }}>
            <SearchBox size="inline" autoFocus onNavigate={() => setInlineOpen(false)} />
          </div>
        )}
        <button
          ref={btnRef}
          type="button"
          className="is-focusable"
          aria-label={inlineOpen ? "Close search" : "Search issues"}
          aria-expanded={inlineOpen}
          onClick={() => setInlineOpen((v) => !v)}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = T.borderStrong)}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = T.border)}
          style={iconBtn}
        >
          {inlineOpen ? <span aria-hidden style={{ fontSize: 20, lineHeight: 1 }}>×</span> : <SearchGlyph size={18} />}
        </button>
      </div>

      <button
        ref={sheetBtnRef}
        type="button"
        className="is-focusable is-nav-sheet-btn"
        aria-label="Search issues"
        aria-haspopup="dialog"
        aria-expanded={sheetOpen}
        onClick={() => setSheetOpen(true)}
        style={{ ...iconBtn, display: undefined }}
      >
        <SearchGlyph size={18} />
      </button>

      <SearchSheet
        open={sheetOpen}
        onClose={() => {
          setSheetOpen(false);
          if (sheetBtnRef.current) sheetBtnRef.current.focus();
        }}
      />
    </>
  );
}

export function SearchSheet({ open, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search issues"
      className="is-root is-animate-in"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 80,
        background: T.bg,
        overflowY: "auto",
        padding: "16px 16px 40px",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <Eyebrow>Search issues</Eyebrow>
        <button
          ref={closeRef}
          type="button"
          className="is-focusable is-tap"
          aria-label="Close search"
          onClick={onClose}
          style={{
            background: "transparent",
            border: `1px solid ${T.borderStrong}`,
            borderRadius: 4,
            color: T.text,
            fontFamily: T.fontMono,
            fontSize: 12,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            fontWeight: 700,
            padding: "0 14px",
          }}
        >
          Close
        </button>
      </div>
      <SearchBox size="sheet" autoFocus onNavigate={onClose} />
      <div style={{ marginTop: 22 }}>
        <Eyebrow color={T.muted} style={{ marginBottom: 10 }}>Popular issues</Eyebrow>
        <PopularChips compact onNavigate={onClose} />
      </div>
      <div style={{ marginTop: 22 }}>
        <Link to="/issues" className="is-link is-focusable" onClick={onClose} style={{ fontSize: 14, fontWeight: 700 }}>
          Browse all issues A–Z →
        </Link>
      </div>
    </div>
  );
}

export function SearchGlyph({ size = 18, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ color: T.muted, ...style }}>
      <circle cx="11" cy="11" r="7" />
      <line x1="16.5" y1="16.5" x2="21" y2="21" />
    </svg>
  );
}
