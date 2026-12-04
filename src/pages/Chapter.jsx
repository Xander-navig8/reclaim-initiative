import React, { useMemo } from "react";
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
import TriBand from "../components/TriBand.jsx";
import { BUILD_CONFIG, splitDraftMarker } from "../data/build-config.js";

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
          <div
            style={{
              color: T.muted,
              fontFamily: T.fontMono,
              fontSize: 12,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Not Found
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 900, marginBottom: 16 }}>
            Chapter {ch} doesn't exist.
          </h1>
          <p style={{ color: T.textDim, marginBottom: 32 }}>
            The platform has {TOTAL_CHAPTERS} chapters, numbered 1 through{" "}
            {TOTAL_CHAPTERS}. Try the platform index instead.
          </p>
          <Link
            to="/platform"
            style={{
              color: T.yellow,
              fontWeight: 700,
              textDecoration: "none",
              borderBottom: `1px solid ${T.yellow}`,
              paddingBottom: 2,
            }}
          >
            ← Back to the Platform
          </Link>
        </div>
      </main>
    );
  }

  const accent = TRI[(chNum - 1) % TRI.length];
  const isNew = chapter.isNew === true;
  const isReanchored = chapter.isReanchored === true;
  const isPendingPoll = summary?.pendingPoll === true || chapter.pending === true;

  return (
    <main style={{ background: T.bg, color: T.text, paddingTop: 80 }}>
      <TriBand height={3} />

      <article style={{ maxWidth: 880, margin: "0 auto", padding: "48px 24px 96px" }}>
        <Breadcrumb part={part} />

        <ChapterHeader
          chNum={chNum}
          title={chapter.title}
          tag={summary?.tag}
          accent={accent}
          isNew={isNew}
          isReanchored={isReanchored}
          isPendingPoll={isPendingPoll}
        />

        {summary?.body && (
          <p
            style={{
              fontSize: 19,
              lineHeight: 1.6,
              color: T.textDim,
              fontStyle: "italic",
              borderLeft: `3px solid ${accent}`,
              paddingLeft: 20,
              margin: "32px 0 56px",
            }}
          >
            {summary.body}
          </p>
        )}

        <div>
          {chapter.sections.map((s, i) => (
            <Section key={i} section={s} accent={accent} />
          ))}
        </div>

        <Pagination prev={prev} next={next} accent={accent} />
      </article>

      <style>{`
        @media (max-width: 720px) {
          .chapter-header h1 { font-size: 32px !important; }
          .chapter-section h2 { font-size: 17px !important; }
          .chapter-prose p, .chapter-prose li { font-size: 16px !important; }
        }
      `}</style>
    </main>
  );
}

function Breadcrumb({ part }) {
  return (
    <nav
      style={{
        fontFamily: T.fontMono,
        fontSize: 11,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: T.muted,
        marginBottom: 32,
        display: "flex",
        gap: 12,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <Link
        to="/"
        style={{ color: T.muted, textDecoration: "none" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = T.text)}
        onMouseLeave={(e) => (e.currentTarget.style.color = T.muted)}
      >
        Home
      </Link>
      <span style={{ opacity: 0.4 }}>/</span>
      <Link
        to="/platform"
        style={{ color: T.muted, textDecoration: "none" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = T.text)}
        onMouseLeave={(e) => (e.currentTarget.style.color = T.muted)}
      >
        Platform
      </Link>
      {part && (
        <>
          <span style={{ opacity: 0.4 }}>/</span>
          <span style={{ color: T.textDim }}>
            Part {part.n} · {part.label}
          </span>
        </>
      )}
    </nav>
  );
}

function ChapterHeader({ chNum, title, tag, accent, isNew, isReanchored, isPendingPoll }) {
  return (
    <header className="chapter-header" style={{ marginBottom: 24 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            fontFamily: T.fontMono,
            fontSize: 13,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontWeight: 800,
            color: accent,
            padding: "6px 12px",
            border: `1px solid ${accent}`,
            borderRadius: 4,
          }}
        >
          Chapter {chNum}
        </div>
        {tag && (
          <div
            style={{
              fontFamily: T.fontMono,
              fontSize: 12,
              color: T.muted,
              letterSpacing: "0.08em",
            }}
          >
            {tag}
          </div>
        )}
        {isNew && (
          <span
            style={{
              fontFamily: T.fontMono,
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 800,
              padding: "4px 10px",
              borderRadius: 999,
              background: T.yellow,
              color: T.bg,
            }}
          >
            New Chapter
          </span>
        )}
        {isReanchored && (
          <span
            style={{
              fontFamily: T.fontMono,
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 800,
              padding: "4px 10px",
              borderRadius: 999,
              background: T.red,
              color: T.text,
            }}
          >
            Re-Anchored
          </span>
        )}
        {isPendingPoll && (
          <span
            title="Favorability has not been polled for this chapter. It is excluded from every average, ranking and tier count."
            style={{
              fontFamily: T.fontMono,
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 800,
              padding: "4px 10px",
              borderRadius: 999,
              border: `1px solid ${T.muted}`,
              color: T.muted,
            }}
          >
            Pending poll
          </span>
        )}
      </div>

      <h1
        style={{
          margin: 0,
          fontSize: 48,
          fontWeight: 900,
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
          color: T.text,
          fontFamily: T.fontDisplay,
        }}
      >
        {title}
      </h1>
    </header>
  );
}

function Section({ section, accent }) {
  return (
    <section
      className="chapter-section"
      style={{ marginBottom: 56, scrollMarginTop: 100 }}
    >
      <h2
        style={{
          fontFamily: T.fontMono,
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: accent,
          margin: "0 0 20px 0",
          paddingBottom: 12,
          borderBottom: `1px solid ${T.border}`,
        }}
      >
        {section.heading}
      </h2>
      <div className="chapter-prose">
        {section.paragraphs.map((p, i) => (
          <Paragraph key={i} text={p} accent={accent} />
        ))}
      </div>
    </section>
  );
}

// Render a single paragraph. Bullet lines (start with •/·) get a hanging
// indent + colored marker. Numbered "I.", "II.", "1." subheadings get
// emphasised.
function Paragraph({ text: rawText, accent }) {
  // Paragraphs stitched from study text carry a DRAFT prefix (see data/build-config.js).
  const { draft, body: text } = splitDraftMarker(rawText);
  const draftBadge =
    draft && BUILD_CONFIG.showDraftMarkers ? <DraftBadge /> : null;
  const isBullet = /^[•·]\s/.test(text);
  const isRomanSubhead = /^[IVX]+\.\s+[A-Z]/.test(text);

  if (isBullet) {
    const body = text.replace(/^[•·]\s*/, "");
    return (
      <div
        style={{
          display: "flex",
          gap: 14,
          marginBottom: 14,
          alignItems: "baseline",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            display: "inline-block",
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: accent,
            flexShrink: 0,
            transform: "translateY(-3px)",
          }}
        />
        <p
          style={{
            margin: 0,
            color: T.textDim,
            fontSize: 17,
            lineHeight: 1.7,
            flex: 1,
          }}
        >
          {draftBadge}
          {body}
        </p>
      </div>
    );
  }

  if (isRomanSubhead) {
    return (
      <p
        style={{
          margin: "28px 0 14px",
          color: T.text,
          fontSize: 17,
          lineHeight: 1.6,
          fontWeight: 700,
        }}
      >
        {draftBadge}
        {text}
      </p>
    );
  }

  return (
    <p
      style={{
        margin: "0 0 18px 0",
        color: T.textDim,
        fontSize: 17,
        lineHeight: 1.75,
      }}
    >
      {draftBadge}
      {text}
    </p>
  );
}

function DraftBadge() {
  return (
    <span
      title="Stitched from the study text for Xander's review. Not final copy."
      style={{
        display: "inline-block",
        marginRight: 10,
        padding: "2px 8px",
        borderRadius: 3,
        border: `1px solid ${T.red}`,
        color: T.red,
        fontFamily: T.fontMono,
        fontSize: 10,
        fontWeight: 800,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        verticalAlign: "middle",
      }}
    >
      Draft for Xander’s review
    </span>
  );
}

function Pagination({ prev, next, accent }) {
  return (
    <nav
      style={{
        marginTop: 80,
        paddingTop: 32,
        borderTop: `1px solid ${T.border}`,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 16,
      }}
      aria-label="Chapter navigation"
    >
      {prev ? (
        <ChapterLink
          to={chapterPath(prev.ch)}
          eyebrow="← Previous"
          ch={prev.ch}
          title={prev.title}
          accent={accent}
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
          accent={accent}
          align="right"
        />
      ) : (
        <div />
      )}
      <Link
        to="/platform"
        style={{
          gridColumn: "1 / -1",
          marginTop: 16,
          textAlign: "center",
          color: T.muted,
          textDecoration: "none",
          fontFamily: T.fontMono,
          fontSize: 12,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          padding: "12px 20px",
          border: `1px solid ${T.border}`,
          borderRadius: 4,
          fontWeight: 700,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = T.text;
          e.currentTarget.style.borderColor = T.yellow;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = T.muted;
          e.currentTarget.style.borderColor = T.border;
        }}
      >
        ← Back to the {TOTAL_CHAPTERS}-Chapter Platform
      </Link>
    </nav>
  );
}

function ChapterLink({ to, eyebrow, ch, title, accent, align = "left" }) {
  return (
    <Link
      to={to}
      style={{
        display: "block",
        padding: 20,
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 6,
        textDecoration: "none",
        color: T.text,
        textAlign: align,
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = accent;
        e.currentTarget.style.background = T.surface2;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = T.border;
        e.currentTarget.style.background = T.surface;
      }}
    >
      <div
        style={{
          fontFamily: T.fontMono,
          fontSize: 11,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: accent,
          fontWeight: 800,
          marginBottom: 8,
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontFamily: T.fontMono,
          fontSize: 12,
          color: T.muted,
          marginBottom: 4,
        }}
      >
        Chapter {ch}
      </div>
      <div
        style={{
          fontSize: 17,
          fontWeight: 700,
          lineHeight: 1.3,
          color: T.text,
        }}
      >
        {title}
      </div>
    </Link>
  );
}
