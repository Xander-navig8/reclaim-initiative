import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Sticky "In this chapter" rail built from the chapter's own section headings,
// with scroll-spy. On narrow screens the same list renders as a <details>
// disclosure above the content (all text stays in the DOM).
export function sectionId(heading, i) {
  return `s${i + 1}-${heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
}

export function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0] || null);
  useEffect(() => {
    if (!ids.length) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = 160;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) current = id;
        else break;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [ids.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

export function TocList({ sections, active, onPick }) {
  return (
    <ol className="toc-list">
      {sections.map((s, i) => {
        const id = sectionId(s.heading, i);
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`toc-link${active === id ? " is-active" : ""}`}
              aria-current={active === id ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(id);
                if (el) {
                  el.scrollIntoView({ block: "start" });
                  el.focus({ preventScroll: true });
                  window.history.replaceState(null, "", `#${id}`);
                }
                if (onPick) onPick();
              }}
            >
              <span className="toc-text">{s.heading}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export function ChapterPosition({ chNum, total, prev, next, chapterPath }) {
  return (
    <div className="toc-position">
      <span className="label">
        Chapter {chNum} of {total}
      </span>
      <div className="toc-prevnext">
        {prev ? (
          <Link to={chapterPath(prev.ch)} className="toc-pn" rel="prev" title={prev.title}>
            ← Previous
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={chapterPath(next.ch)} className="toc-pn" rel="next" title={next.title}>
            Next →
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}

// One DOM instance: a sticky rail ≥1100px, a collapsible disclosure below
// (the toggle button is only shown on narrow screens; CSS keeps the body
// visible on wide screens regardless of state).
export default function ChapterToc({ sections, children }) {
  const ids = sections.map((s, i) => sectionId(s.heading, i));
  const active = useScrollSpy(ids);
  const [open, setOpen] = useState(false);
  return (
    <nav className={`toc${open ? " is-open" : ""}`} aria-label="In this chapter">
      <button
        type="button"
        className="toc-toggle"
        aria-expanded={open}
        aria-controls="chapter-toc-body"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="label">In this chapter</span>
        <span aria-hidden="true" className="toc-caret" />
      </button>
      <div id="chapter-toc-body" className="toc-body">
        <TocList sections={sections} active={active} onPick={() => setOpen(false)} />
        {children}
      </div>
    </nav>
  );
}
