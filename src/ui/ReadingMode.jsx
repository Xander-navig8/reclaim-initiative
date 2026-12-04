import React, { useEffect, useState } from "react";

// Reading mode (dark default / paper). Follows prefers-color-scheme on first
// visit; a manual choice is stored under localStorage "reclaim-theme". Scoped
// to the pages that mount <ReadingModeScope> (chapter pages first): the
// html[data-theme] attribute is set on mount and removed on unmount so the
// rest of the site stays dark.
const KEY = "reclaim-theme";

function readPreference() {
  try {
    const stored = window.localStorage.getItem(KEY);
    if (stored === "paper" || stored === "dark") return stored;
  } catch {
    /* storage unavailable */
  }
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) return "paper";
  return "dark";
}

export function useReadingMode() {
  const [mode, setMode] = useState(() => (typeof window === "undefined" ? "dark" : readPreference()));

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", mode);
    return () => root.removeAttribute("data-theme");
  }, [mode]);

  const choose = (next) => {
    setMode(next);
    try {
      window.localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
  };
  return [mode, choose];
}

export function ReadingModeToggle({ mode, onChange, className = "" }) {
  return (
    <div className={`reading-mode ${className}`} role="group" aria-label="Reading mode">
      <span className="label">Reading mode</span>
      <div className="reading-mode-switch">
        {["dark", "paper"].map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            className={`reading-mode-btn${mode === m ? " is-active" : ""}`}
            onClick={() => onChange(m)}
          >
            {m === "dark" ? "Dark" : "Paper"}
          </button>
        ))}
      </div>
    </div>
  );
}
