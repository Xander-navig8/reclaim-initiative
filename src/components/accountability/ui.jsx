import React, { useEffect, useState } from "react";
import { T } from "../../styles/theme.js";

/** True when the media query matches; updates on change. SSR-safe default false. */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" && window.matchMedia ? window.matchMedia(query).matches : false,
  );
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia(query);
    const fn = (e) => setMatches(e.matches);
    setMatches(mq.matches);
    if (mq.addEventListener) mq.addEventListener("change", fn);
    else mq.addListener(fn);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", fn);
      else mq.removeListener(fn);
    };
  }, [query]);
  return matches;
}

// Small shared primitives for the accountability pages. Inline styles with T,
// matching the rest of the site. Nothing here touches the global theme.

export const PARTY_COLOR = (party) =>
  party === "R" ? T.redText : party === "D" ? T.blueText : T.yellow;

export const LEAN_COLOR = {
  red: T.red,
  blue: T.blue,
  yellow: T.yellow,
  purple: "#A78BFA",
  grey: T.muted,
};

export const mono = {
  fontFamily: T.fontSans,
  fontSize: 13,
  letterSpacing: "0.08em",
  fontWeight: 600,
  textTransform: "uppercase",
};

export const card = {
  background: T.surface,
  border: `1px solid ${T.border}`,
  borderRadius: 8,
};

export const selectStyle = {
  background: T.surface,
  border: `1px solid ${T.border}`,
  color: T.text,
  padding: "10px 12px",
  borderRadius: 4,
  fontFamily: T.fontSans,
  fontSize: 13,
  letterSpacing: "0.06em",
  cursor: "pointer",
  minWidth: 100,
};

export const inputStyle = {
  background: T.surface,
  border: `1px solid ${T.border}`,
  color: T.text,
  padding: "12px 16px",
  borderRadius: 4,
  fontSize: 14,
  fontFamily: T.fontSans,
  outline: "none",
};

export function Eyebrow({ children, color = T.gold, style }) {
  return (
    <div style={{ ...mono, color, fontWeight: 800, letterSpacing: "0.22em", ...style }}>
      — {children}
    </div>
  );
}

export function Pill({ children, color = T.muted, bg, title, style }) {
  return (
    <span
      title={title}
      style={{
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: 4,
        fontSize: 13,
        fontWeight: 800,
        fontFamily: T.fontSans,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color,
        border: `1px solid ${color}`,
        background: bg || "transparent",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
}

export function PartyPill({ party }) {
  return <Pill color={PARTY_COLOR(party)}>{party}</Pill>;
}

export function RevisedTag({ status, style }) {
  if (!status || status === "unchanged") return null;
  return (
    <Pill color={T.yellow} bg="rgba(244,196,48,0.08)" title="Score changed in the Dec 4, 2026 revision" style={style}>
      {status}
    </Pill>
  );
}

/** A/B/C evidence grade badge. C is never shown as fact. */
export function GradeBadge({ grade, letter, small }) {
  const l = (letter || String(grade || "").trim()[0] || "?").toUpperCase();
  const color = l === "A" ? T.blueText : l === "B" ? T.yellow : l === "C" ? T.muted : T.muted;
  const label = l === "A" ? "Primary record" : l === "B" ? "Credible reporting citing records" : l === "C" ? "Allegation — not a finding" : "Ungraded";
  return (
    <span
      title={`Grade ${l}: ${label}${grade && grade !== l ? ` (${grade})` : ""}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: small ? 18 : 22,
        height: small ? 18 : 22,
        padding: "0 5px",
        borderRadius: 4,
        background: color,
        color: T.bg,
        fontFamily: T.fontMono,
        fontWeight: 900,
        fontSize: 13,
        flexShrink: 0,
      }}
    >
      {l}
    </span>
  );
}

/** Accessible switch. */
export function Switch({ checked, onChange, label, hint, disabled, id }) {
  return (
    <label
      htmlFor={id}
      style={{
        display: "inline-flex",
        alignItems: "flex-start",
        gap: 10,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        userSelect: "none",
      }}
    >
      <span
        role="switch"
        aria-checked={checked}
        aria-labelledby={id ? `${id}-label` : undefined}
        id={id}
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && onChange(!checked)}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            onChange(!checked);
          }
        }}
        style={{
          width: 36,
          height: 20,
          borderRadius: 999,
          background: checked ? T.gold : T.surface2,
          border: `1px solid ${checked ? T.gold : T.borderStrong}`,
          position: "relative",
          flexShrink: 0,
          marginTop: 1,
          transition: "background 0.15s",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 2,
            left: checked ? 17 : 2,
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: checked ? T.bg : T.textDim,
            transition: "left 0.15s",
          }}
        />
      </span>
      <span style={{ fontSize: 13, color: T.text, lineHeight: 1.4, minWidth: 0 }}>
        <span id={id ? `${id}-label` : undefined}>{label}</span>
        {hint && <div style={{ fontSize: 13, color: T.muted, marginTop: 2, lineHeight: 1.45 }}>{hint}</div>}
      </span>
    </label>
  );
}

/** Segmented control. */
export function Segmented({ value, onChange, options, small }) {
  return (
    <div
      style={{
        display: "inline-flex",
        gap: 2,
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 6,
        padding: 3,
        flexWrap: "wrap",
      }}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            aria-pressed={active}
            title={o.title}
            style={{
              padding: small ? "6px 10px" : "8px 14px",
              background: active ? T.gold : "transparent",
              color: active ? T.bg : T.textDim,
              border: "none",
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.04em",
              cursor: "pointer",
              fontFamily: small ? T.fontSans : T.fontSans,
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** Info tooltip: hover/focus/tap reveals the note. */
export function InfoTip({ text, label = "i" }) {
  const [open, setOpen] = useState(false);
  return (
    <span style={{ position: "relative", display: "inline-flex", marginLeft: 4 }}>
      <button
        type="button"
        aria-label="More information"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        style={{
          width: 16,
          height: 16,
          borderRadius: "50%",
          border: `1px solid ${T.borderStrong}`,
          background: "transparent",
          color: T.muted,
          fontSize: 13,
          fontFamily: T.fontMono,
          fontWeight: 700,
          lineHeight: 1,
          padding: 0,
          cursor: "help",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {label}
      </button>
      {open && (
        <span
          role="tooltip"
          style={{
            position: "absolute",
            zIndex: 20,
            top: "calc(100% + 6px)",
            left: "50%",
            transform: "translateX(-50%)",
            width: 260,
            maxWidth: "80vw",
            padding: "10px 12px",
            background: T.bg,
            border: `1px solid ${T.borderStrong}`,
            borderRadius: 6,
            boxShadow: T.shadowSm,
            fontSize: 13,
            lineHeight: 1.5,
            color: T.textDim,
            textTransform: "none",
            letterSpacing: 0,
            fontFamily: T.fontSans,
            fontWeight: 500,
            textAlign: "left",
            whiteSpace: "normal",
          }}
        >
          {text}
        </span>
      )}
    </span>
  );
}

export function Notice({ color = T.yellow, title, children, style }) {
  return (
    <div
      style={{
        padding: "14px 18px",
        borderLeft: `3px solid ${color}`,
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderLeftWidth: 3,
        borderLeftColor: color,
        borderRadius: 6,
        fontSize: 13,
        lineHeight: 1.6,
        color: T.textDim,
        ...style,
      }}
    >
      {title && (
        <div style={{ ...mono, color, fontWeight: 800, marginBottom: 6 }}>{title}</div>
      )}
      {children}
    </div>
  );
}

export function ExternalLink({ href, children, style }) {
  if (!href) return <span style={{ color: T.muted, ...style }}>{children}</span>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: T.gold, textDecoration: "underline", textUnderlineOffset: 3, ...style }}
    >
      {children}
    </a>
  );
}

export function Btn({ children, onClick, variant = "outline", small, type = "button", disabled, style, title }) {
  const primary = variant === "primary";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        padding: small ? "7px 12px" : "11px 18px",
        background: primary ? T.gold : "transparent",
        color: primary ? T.bg : T.text,
        border: `1px solid ${primary ? T.gold : T.borderStrong}`,
        borderRadius: 4,
        fontWeight: 800,
        fontSize: 13,
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        fontFamily: T.fontSans,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function Loading({ label = "Loading data…" }) {
  return (
    <div style={{ padding: "48px 24px", textAlign: "center", color: T.muted, fontFamily: T.fontSans, fontSize: 13, letterSpacing: "0.06em" }}>
      {label}
    </div>
  );
}

export function ErrorBox({ error, what = "this data" }) {
  return (
    <Notice color={T.red} title="Could not load">
      {what} is not available right now{error?.message ? ` (${error.message})` : ""}. Try again later.
    </Notice>
  );
}

export function Collapsible({ title, children, defaultOpen = false, count }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ ...card, overflow: "hidden" }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "14px 18px",
          background: T.surface2,
          border: "none",
          color: T.text,
          fontSize: 13,
          fontWeight: 800,
          textAlign: "left",
          cursor: "pointer",
        }}
      >
        <span>
          {title}
          {count != null && (
            <span style={{ ...mono, color: T.muted, marginLeft: 10, fontWeight: 700 }}>{count}</span>
          )}
        </span>
        <span style={{ color: T.muted, fontSize: 13 }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && <div style={{ padding: 18 }}>{children}</div>}
    </div>
  );
}
