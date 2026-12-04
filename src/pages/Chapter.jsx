import React, { useEffect, useMemo } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { T, TRI } from "../styles/theme.js";
import {
  getChapter,
  getAdjacentChapters,
} from "../data/chapter-content.js";
import { PLATFORM_PARTS } from "../data/platform.js";
import {
  chapterPath,
  resolveChapterParam,
  TOTAL_CHAPTERS,
} from "../data/chapter-slugs.js";
import { BUILD_CONFIG, splitDraftMarker } from "../data/build-config.js";
import { FAVORABILITY_SELF_ESTIMATE_LABEL } from "../data/favorability.js";
import ChapterGlance from "../ui/ChapterGlance.jsx";
import ChapterToc, { ChapterPosition, sectionId } from "../ui/ChapterToc.jsx";
import { useReadingMode, ReadingModeToggle } from "../ui/ReadingMode.jsx";
import SourceNote from "../ui/SourceNote.jsx";
import MarkerText from "../ui/MarkerText.jsx";

// Map a chapter number to its parent Part for breadcrumb display.
function findPart(chNum) {
  for (const p of PLATFORM_PARTS) {
    if (p.chapters.some((c) => parseInt(c.ch, 10) === chNum)) return p;
  }
  return null;
}

// Pull the short summary card (body + tag) from the platform data file.
function findSummary(chNum) {
  for (const p of PLATFORM_PARTS) {
    const found = p.chapters.find((c) => parseInt(c.ch, 10) === chNum);
    if (found) return found;
  }
  return null;
}

// Per-chapter accent: fill colour (TriBand rotation, unchanged) plus the
// theme-aware text-safe tone used for small text.
const ACCENT_TEXT_VAR = ["var(--red-fg)", "var(--accent)", "var(--blue-fg)"];
const ACCENT_FILL_VAR = ["var(--red)", "var(--gold)", "var(--blue)"];

export default function Chapter() {
  const { ch } = useParams();
  // Canonical URL is /chapter/<slug>. Legacy numeric URLs (/chapter/N, N = 1..54)
  // keep their pre-December-2026 meaning and are redirected to the slug of the
  // chapter that had that number (Task 0, step 0h, option R1).
  const resolved = useMemo(() => resolveChapterParam(ch), [ch]);
  const chNum = resolved.kind === "chapter" ? resolved.ch : NaN;

  const chapter = useMemo(() => getChapter(chNum), [chNum]);
  const { prev, next } = useMemo(
    () => getAdjacentChapters(chNum),
    [chNum]
  );
  const part = useMemo(() => findPart(chNum), [chNum]);
  const summary = useMemo(() => findSummary(chNum), [chNum]);
  const [mode, setMode] = useReadingMode();

  useEffect(() => {
    if (chapter) {
      document.title = `${chapter.title} — Chapter ${chNum} — The Reclaim Initiative`;
    }
  }, [chapter, chNum]);

  if (resolved.kind === "redirect") return <Navigate to={resolved.to} replace />;
  if (resolved.kind === "index") return <Navigate to="/platform" replace />;

  if (!chapter) {
    return (
      <main style={{ padding: "180px 24px 120px", background: T.bg }}>
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            color: T.text,
            textAlign: "center",
          }}
        >
          <div className="label" style={{ marginBottom: 16 }}>
            Not Found
          </div>
          <h1 className="display" style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>
            Chapter {ch} doesn't exist.
          </h1>
          <p style={{ color: T.textDim, marginBottom: 32 }}>
            The platform has {TOTAL_CHAPTERS} chapters, numbered 1 through{" "}
            {TOTAL_CHAPTERS}. Try the platform index instead.
          </p>
          <Link to="/platform" className="btn btn-outline">
            ← Back to the Platform
          </Link>
        </div>
      </main>
    );
  }

  const accentIdx = (chNum - 1) % TRI.length;
  const accentText = ACCENT_TEXT_VAR[accentIdx];
  const accentFill = ACCENT_FILL_VAR[accentIdx];
  const isNew = chapter.isNew === true;
  const isReanchored = chapter.isReanchored === true;
  const isPendingPoll = summary?.pendingPoll === true || chapter.pending === true;

  return (
    <main
      className="chapter-page"
      style={{ "--ch-accent": accentFill, "--ch-accent-text": accentText }}
    >
      <div className="chapter-layout">
        <aside className="chapter-rail">
          <ReadingModeToggle mode={mode} onChange={setMode} />
          <ChapterToc sections={chapter.sections}>
            <ChapterPosition
              chNum={chNum}
              total={TOTAL_CHAPTERS}
              prev={prev}
              next={next}
              chapterPath={chapterPath}
            />
          </ChapterToc>
        </aside>

        <article className="chapter-col">
          <Breadcrumb part={part} />

          <ChapterHeader
            chNum={chNum}
            title={chapter.title}
            tag={summary?.tag}
            isNew={isNew}
            isReanchored={isReanchored}
            isPendingPoll={isPendingPoll}
          />

          {summary?.body && (
            <p className="chapter-deck">
              <MarkerText text={summary.body} />
            </p>
          )}

          <ChapterGlance chapter={chapter} chNum={chNum} accentVar={accentFill} />

          <div className="chapter-sections prose">
            {chapter.sections.map((s, i) => (
              <Section key={i} section={s} index={i} />
            ))}
          </div>

          <SourceNote sources={chapter.sources} />

          <Pagination prev={prev} next={next} />
        </article>
      </div>
    </main>
  );
}

function Breadcrumb({ part }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <span className="crumbs-sep" aria-hidden="true">/</span>
      <Link to="/platform">Platform</Link>
      {part && (
        <>
          <span className="crumbs-sep" aria-hidden="true">/</span>
          <span className="crumbs-current">
            Part {part.n} · {part.label}
          </span>
        </>
      )}
    </nav>
  );
}

// Headlines never break inside a hyphenated compound ("Five-Pillar"): each
// such word is wrapped in a no-wrap span so `text-wrap: balance` breaks between
// words instead ("The Five-Pillar / Law Test" at 390px). Text is unchanged.
function keepHyphenatedWords(text) {
  return String(text)
    .split(/(\S+-\S+)/)
    .map((part, i) => (i % 2 === 1 ? <span key={i} className="nobr">{part}</span> : part));
}

function ChapterHeader({ chNum, title, tag, isNew, isReanchored, isPendingPoll }) {
  return (
    <header className="chapter-header">
      <div className="chapter-meta">
        <span className="chapter-kicker">Chapter {chNum}</span>
        {tag && <span className="chapter-tag data">{tag}</span>}
        {isNew && <span className="badge badge-gold">New Chapter</span>}
        {isReanchored && <span className="badge badge-red">Re-Anchored</span>}
        {isPendingPoll && (
          <span
            className="marker"
            title="Favorability has not been polled for this chapter. It is excluded from every average, ranking and tier count."
          >
            Pending poll
          </span>
        )}
      </div>
      <div className={`chapter-numeral display${chNum < 10 ? " is-padded" : ""}`} aria-hidden="true">
        {chNum}
      </div>
      <h1 className="chapter-title display">{keepHyphenatedWords(title)}</h1>
    </header>
  );
}

// Cross-Partisan Appeal → three cards when the paragraph follows the
// "Republicans: … Democrats: … Independents: …" pattern. Card labels are the
// words already in the text; the body of each card is the captured text.
const CROSS_RE = /^Republicans:\s*(.*?)\s*Democrats:\s*(.*?)\s*Independents:\s*(.*)$/s;

function CrossPartisanCards({ match }) {
  const groups = [
    ["Republicans", match[1], "red"],
    ["Democrats", match[2], "blue"],
    ["Independents", match[3], "gold"],
  ];
  return (
    <div className="xp-cards">
      {groups.map(([label, body, tone]) => (
        <div key={label} className={`xp-card xp-${tone}`}>
          <div className="xp-label label">{label}</div>
          <p className="xp-body">
            <MarkerText text={body} />
          </p>
        </div>
      ))}
    </div>
  );
}

// Favorability Assessment → table when the flattened paragraph carries the
// "Component Total GOP DEM IND Tier …" header. Tokens are rendered in the same
// order; anything that does not parse falls back to the plain paragraph.
const FAV_HEADER = ["Component", "Total", "GOP", "DEM", "IND", "Tier"];
const FAV_ROW_RE = /^(.+?)\s+(\d+%)\s+(\d+%)\s+(\d+%)\s+(\d+%)\s+(Tier\s+\d+\s*\([^)]*\))\s*/;

function parseFavorabilityTable(text) {
  const header = FAV_HEADER.join(" ") + " ";
  if (!text.startsWith(header)) return null;
  let rest = text.slice(header.length);
  const rows = [];
  while (rest.length) {
    const m = FAV_ROW_RE.exec(rest);
    if (!m) return null;
    rows.push(m.slice(1, 7));
    rest = rest.slice(m[0].length);
  }
  return rows.length ? rows : null;
}

function FavorabilitySelfEstimate() {
  return <div className="fav-self-estimate" role="note">{FAVORABILITY_SELF_ESTIMATE_LABEL}</div>;
}

function FavorabilityTable({ rows }) {
  return (
    <div className="fav-table-wrap" tabIndex={0} role="region" aria-label="Favorability Assessment">
      <FavorabilitySelfEstimate />
      <table className="fav-table data">
        <thead>
          <tr>
            {FAV_HEADER.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td key={j} className={j === 0 ? "fav-component" : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({ section, index }) {
  const id = sectionId(section.heading, index);
  return (
    <section className="chapter-section" id={id} tabIndex={-1}>
      <h2 className="section-heading display">{section.heading}</h2>
      <div className="chapter-prose">
        {section.paragraphs.map((p, i) => (
          <Paragraph key={i} text={p} heading={section.heading} />
        ))}
      </div>
    </section>
  );
}

// Render a single paragraph. Bullet lines (start with •/·) get a hanging
// indent + colored marker. Numbered "I.", "II.", "1." subheadings get
// emphasised.
function Paragraph({ text: rawText, heading }) {
  // Paragraphs stitched from study text carry a DRAFT prefix (see data/build-config.js).
  const { draft, body: text } = splitDraftMarker(rawText);
  const draftBadge =
    draft && BUILD_CONFIG.showDraftMarkers ? <DraftBadge /> : null;
  const isBullet = /^[•·]\s/.test(text);
  const isRomanSubhead = /^[IVX]+\.\s+[A-Z]/.test(text);

  if (!draft && heading === "Cross-Partisan Appeal") {
    const m = CROSS_RE.exec(text);
    if (m) return <CrossPartisanCards match={m} />;
  }
  if (!draft && heading === "Favorability Assessment") {
    const rows = parseFavorabilityTable(text);
    if (rows) return <FavorabilityTable rows={rows} />;
    if (/^Component Total GOP DEM IND Tier |\d+%/.test(text)) {
      return (
        <>
          <FavorabilitySelfEstimate />
          <p>
            {draftBadge}
            <MarkerText text={text} />
          </p>
        </>
      );
    }
  }

  if (isBullet) {
    const body = text.replace(/^[•·]\s*/, "");
    return (
      <div className="bullet">
        <span aria-hidden="true" className="bullet-dot" />
        <p className="bullet-text">
          {draftBadge}
          <MarkerText text={body} />
        </p>
      </div>
    );
  }

  if (isRomanSubhead) {
    return (
      <p className="subhead">
        {draftBadge}
        <MarkerText text={text} />
      </p>
    );
  }

  return (
    <p>
      {draftBadge}
      <MarkerText text={text} />
    </p>
  );
}

function DraftBadge() {
  return (
    <span
      className="badge badge-draft"
      title="Stitched from the study text for Xander's review. Not final copy."
    >
      Draft for Xander’s review
    </span>
  );
}

function Pagination({ prev, next }) {
  return (
    <nav className="chapter-pagination" aria-label="Chapter navigation">
      {prev ? (
        <ChapterLink
          to={chapterPath(prev.ch)}
          eyebrow="← Previous"
          ch={prev.ch}
          title={prev.title}
        />
      ) : (
        <div />
      )}
      {next ? (
        <ChapterLink
          to={chapterPath(next.ch)}
          eyebrow="Next →"
          ch={next.ch}
          title={next.title}
          align="right"
        />
      ) : (
        <div />
      )}
      <Link to="/platform" className="chapter-back btn-link">
        ← Back to the {TOTAL_CHAPTERS}-Chapter Platform
      </Link>
    </nav>
  );
}

function ChapterLink({ to, eyebrow, ch, title, align = "left" }) {
  return (
    <Link to={to} className={`card card-link pn-card pn-${align}`}>
      <div className="pn-eyebrow">{eyebrow}</div>
      <div className="pn-ch data">Chapter {ch}</div>
      <div className="pn-title display">{title}</div>
    </Link>
  );
}
