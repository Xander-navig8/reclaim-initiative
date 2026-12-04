import React, { useEffect, useMemo, useRef, useState } from "react";
import BookDownload from "../ui/BookDownload.jsx";
import { Link, useLocation } from "react-router-dom";
import { T, tierColor } from "../styles/theme.js";
import { PLATFORM_PARTS } from "../data/platform.js";
import { RECLAMATIONS } from "../data/reclamations.js";
import { SectionHeader } from "./Reclamations.jsx";
import { chapterPath } from "../data/chapter-slugs.js";
import { parseChapterRange, tierFromTag } from "../ui/chapterRanges.js";

// Platform browser. The Part tabs are kept (default view = first Part, as
// before) and are now a real tablist; an "All parts" tab renders every chapter
// as tiles grouped by Part. Search and the Tier / Reclamation filter chips
// switch to the filtered overview. Every count, range and label is read from
// src/data — nothing is typed here.
const ALL = "all";

// Reclamation → chapter numbers (omitted when the range string cannot be parsed).
const RECLAMATION_FILTERS = RECLAMATIONS.map((r) => ({
  n: r.n,
  title: r.title,
  chapters: parseChapterRange(r.chapters),
})).filter((r) => Array.isArray(r.chapters));

const TIERS = [...new Set(PLATFORM_PARTS.flatMap((p) => p.chapters.map((c) => tierFromTag(c.tag))))]
  .filter((t) => t != null)
  .sort((a, b) => a - b);

export default function Platform() {
  const location = useLocation();
  const [active, setActive] = useState(PLATFORM_PARTS[0].id);
  const [query, setQuery] = useState("");
  const [tiers, setTiers] = useState(() => new Set());
  const [reclamation, setReclamation] = useState(null);

  // /platform#p3 (from chapter glance strips) selects that Part's tab.
  useEffect(() => {
    const id = location.hash.replace(/^#/, "");
    if (id && PLATFORM_PARTS.some((p) => p.id === id)) setActive(id);
  }, [location.hash]);

  const filtering = query.trim().length > 0 || tiers.size > 0 || reclamation != null;
  const showOverview = active === ALL || filtering;

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const recl = reclamation != null ? RECLAMATION_FILTERS.find((r) => r.n === reclamation) : null;
    const parts = active === ALL ? PLATFORM_PARTS : PLATFORM_PARTS.filter((p) => p.id === active);
    return parts
      .map((p) => ({
        part: p,
        chapters: p.chapters.filter((c) => {
          if (q && !(`${c.title} ${c.body || ""}`.toLowerCase().includes(q))) return false;
          if (tiers.size && !tiers.has(tierFromTag(c.tag))) return false;
          if (recl && !recl.chapters.includes(parseInt(c.ch, 10))) return false;
          return true;
        }),
      }))
      .filter((g) => g.chapters.length > 0);
  }, [active, query, tiers, reclamation]);

  const clear = () => {
    setQuery("");
    setTiers(new Set());
    setReclamation(null);
  };
  // Searching or filtering widens the scope to every Part.
  const startFiltering = () => setActive(ALL);

  const part = PLATFORM_PARTS.find((p) => p.id === active);

  return (
    <section id="platform" className="platform">
      <div className="platform-wrap">
        <SectionHeader
          as="h1"
          eyebrow="The Complete Platform"
          title="56 Chapters · 9 Parts · The Complete Platform"
          intro="Every chapter must trace back to the doctrine. If it can't, it doesn't belong here. Each chapter is a complete policy white paper with implementation timelines, metrics & accountability, novelty classification, favorability assessment, and cross-partisan appeal."
        />

        <div className="platform-book">
          <BookDownload variant="outline" />
        </div>

        <PartTabs active={active} onChange={setActive} />

        <div className="platform-toolbar">
          <div className="platform-search">
            <SearchIcon />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value.trim()) startFiltering();
              }}
              placeholder="Search chapters"
              aria-label="Search chapters"
              className="platform-search-input"
            />
          </div>
          <div className="platform-filters" role="group" aria-label="Filter">
            <span className="label platform-filter-label">Filter</span>
            {TIERS.map((t) => {
              const on = tiers.has(t);
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={on}
                  className={`chip chip-btn${on ? " is-on" : ""}`}
                  style={{ "--chip-accent": tierColor(t) }}
                  onClick={() => {
                    startFiltering();
                    setTiers((prev) => {
                      const next = new Set(prev);
                      if (next.has(t)) next.delete(t);
                      else next.add(t);
                      return next;
                    });
                  }}
                >
                  <span className="chip-dot" aria-hidden="true" />
                  Tier {t}
                </button>
              );
            })}
            {RECLAMATION_FILTERS.map((r) => {
              const on = reclamation === r.n;
              return (
                <button
                  key={r.n}
                  type="button"
                  aria-pressed={on}
                  className={`chip chip-btn chip-recl${on ? " is-on" : ""}`}
                  onClick={() => {
                    startFiltering();
                    setReclamation(on ? null : r.n);
                  }}
                >
                  {r.title}
                </button>
              );
            })}
            {filtering && (
              <button type="button" className="chip chip-btn chip-clear" onClick={clear}>
                Clear filters
              </button>
            )}
          </div>
        </div>

        {showOverview ? (
          <div
            role="tabpanel"
            id={active === ALL ? "panel-all" : `panel-${active}`}
            aria-labelledby={active === ALL ? "tab-all" : `tab-${active}`}
            className="platform-overview"
          >
            {matches.length === 0 ? (
              <p className="platform-empty">No chapters match.</p>
            ) : (
              matches.map(({ part: p, chapters }) => (
                <PartRow key={p.id} part={p} chapters={chapters} />
              ))
            )}
          </div>
        ) : (
          <div
            role="tabpanel"
            id={`panel-${part.id}`}
            aria-labelledby={`tab-${part.id}`}
            className="platform-grid"
          >
            <aside className="platform-aside card">
              <div className="eyebrow">
                Part {part.n} · {part.range}
              </div>
              <h2 className="platform-aside-title display">{part.label}</h2>
              <p className="platform-aside-blurb">{part.blurb}</p>
              <div className="platform-aside-foot label">
                <span>{part.chapters.length} chapters</span>
                <span style={{ color: "var(--accent)" }}>{part.range}</span>
              </div>
            </aside>

            <div className="platform-cards">
              {part.chapters.map((c) => (
                <ChapterCard key={c.ch} chapter={c} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ── Tabs ───────────────────────────────────────────────────────────────────
function PartTabs({ active, onChange }) {
  const refs = useRef([]);
  const ids = [ALL, ...PLATFORM_PARTS.map((p) => p.id)];

  const onKeyDown = (e, idx) => {
    let next = null;
    if (e.key === "ArrowRight") next = (idx + 1) % ids.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + ids.length) % ids.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = ids.length - 1;
    if (next == null) return;
    e.preventDefault();
    onChange(ids[next]);
    const el = refs.current[next];
    if (el) el.focus();
  };

  const tab = (id, idx, children, extraClass = "") => {
    const selected = id === active;
    return (
      <button
        key={id}
        ref={(el) => (refs.current[idx] = el)}
        type="button"
        role="tab"
        id={`tab-${id}`}
        aria-selected={selected}
        aria-controls={`panel-${id}`}
        tabIndex={selected ? 0 : -1}
        className={`ptab${selected ? " is-selected" : ""} ${extraClass}`}
        onClick={() => onChange(id)}
        onKeyDown={(e) => onKeyDown(e, idx)}
      >
        {children}
      </button>
    );
  };

  return (
    <div role="tablist" aria-label="Platform parts" className="ptabs">
      {tab(ALL, 0, <span>All parts</span>, "ptab-all")}
      {PLATFORM_PARTS.map((p, i) =>
        tab(
          p.id,
          i + 1,
          <>
            <span className="ptab-n display">{p.n}</span>
            <span>{p.label}</span>
          </>
        )
      )}
    </div>
  );
}

// ── Overview rows + tiles ──────────────────────────────────────────────────
function PartRow({ part, chapters }) {
  return (
    <section className="prow" id={part.id} aria-labelledby={`prow-${part.id}`}>
      <header className="prow-head">
        <div className="prow-numeral display" aria-hidden="true">
          {part.n}
        </div>
        <h2 className="prow-title display" id={`prow-${part.id}`}>
          {part.label}
        </h2>
        <div className="prow-meta label">
          {part.range} · {part.chapters.length} chapters
        </div>
      </header>
      <div className="ptiles">
        {chapters.map((c) => (
          <ChapterTile key={c.ch} chapter={c} />
        ))}
      </div>
    </section>
  );
}

function ChapterTile({ chapter }) {
  const tier = tierFromTag(chapter.tag);
  const pending = chapter.pendingPoll === true;
  const color = tierColor(tier);
  return (
    <Link
      to={chapterPath(chapter.ch)}
      className={`ptile card card-link${pending ? " is-pending" : ""}`}
      title={chapter.body}
    >
      <span
        className={`ptile-n data${pending ? " is-pending" : ""}`}
        style={
          color
            ? tier >= 3
              ? { border: `2px solid ${color}`, color: T.text }
              : { background: color, color: T.ink900 }
            : undefined
        }
      >
        {chapter.ch}
      </span>
      <span className="ptile-body">
        <span className="ptile-title">{chapter.title}</span>
        <TagText tag={chapter.tag} pending={pending} />
      </span>
    </Link>
  );
}

// Tag text as written in the data ("85% • Tier 1" / "Pending poll • Tier TBD");
// the "Pending poll" prefix is wrapped in the shared marker chip style.
function TagText({ tag, pending, className = "ptile-tag" }) {
  if (!tag) return null;
  if (pending && tag.startsWith("Pending poll")) {
    return (
      <span className={`${className} data`}>
        <span className="marker">Pending poll</span>
        {tag.slice("Pending poll".length)}
      </span>
    );
  }
  return <span className={`${className} data`}>{tag}</span>;
}

// ── Single-Part card (text unchanged from the previous layout) ─────────────
function ChapterCard({ chapter }) {
  const pending = chapter.pendingPoll === true;
  return (
    <Link to={chapterPath(chapter.ch)} className={`pcard card card-link${pending ? " is-pending" : ""}`}>
      <div className="pcard-head">
        <div className="pcard-ch">Chapter {chapter.ch}</div>
        <TagText tag={chapter.tag} pending={pending} className="pcard-tag" />
      </div>
      <h3 className="pcard-title display">{chapter.title}</h3>
      <p className="pcard-body">{chapter.body}</p>
      <div className="pcard-more label">
        Read full chapter <span aria-hidden="true">→</span>
      </div>
    </Link>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" className="platform-search-icon">
      <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
