import React, { useState } from "react";
import { T } from "../styles/theme.js";
import EstimateBadge from "./EstimateBadge.jsx";
import {
  SLATE,
  COLUMN_LABELS,
  useIsMobile,
  ChapterRefs,
  ChapterChip,
  FootnoteRefs,
  SourceChip,
  Eyebrow,
  NoteBanner,
} from "./issueUi.jsx";
import { clarityLabel, EMPTY_QUANTIFIED, NO_PROJECTION, sourceTypeLabel } from "../lib/issuesStore.js";
import "../styles/issues.css";

// Three-column comparison: Reclaim | Republican approach | Democratic approach.
// Desktop: a real <table> with <caption>, <th scope="col"> and <th scope="rowgroup">.
// Below 768 px it becomes three stacked sections with h3 headings (or a
// one-column-per-screen swipe view, chosen by a segmented control).
//
// Neutrality rules (UI spec §5): both party columns use the same slate
// surface and border, equal widths, fixed order, no red/blue, no logos, no
// check or X marks. Reclaim uses the brand yellow only as a 3 px left border.

const ROWS = [
  { key: "position", label: "Stated position" },
  { key: "record", label: "Record in office / votes" },
  { key: "quantified", label: "Quantified effect (if a credible source exists)" },
  { key: "sources", label: "Sources" },
];
const COLUMNS = ["reclaim", "republican", "democratic"];

export default function ComparisonTable({ issue, footnotes, headingLevel = 2 }) {
  const isMobile = useIsMobile();
  const [mode, setMode] = useState("stacked");

  const caption = `How the approaches compare on ${issue.title}: Reclaim, Republican approach and Democratic approach, by stated position, record in office, quantified effect and sources.`;

  return (
    <div className="is-root">
      {isMobile ? (
        <>
          <SegmentedControl mode={mode} onChange={setMode} />
          <p className="is-sr-only">{caption}</p>
          {mode === "stacked" ? (
            <StackedView issue={issue} footnotes={footnotes} headingLevel={headingLevel + 1} />
          ) : (
            <SwipeView issue={issue} footnotes={footnotes} headingLevel={headingLevel + 1} />
          )}
        </>
      ) : (
        <DesktopTable issue={issue} footnotes={footnotes} caption={caption} />
      )}

      {issue.sharedRecord && issue.sharedRecord.length > 0 && (
        <SharedRecord items={issue.sharedRecord} footnotes={footnotes} />
      )}

      {issue.comparisonNotes && (
        <div style={{ marginTop: 28 }}>
          <Eyebrow style={{ marginBottom: 10 }}>What's different</Eyebrow>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: T.textDim, maxWidth: 860 }}>
            <ChapterRefs text={issue.comparisonNotes} />
          </p>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Column header content (label + clarity label + chapter note)
// ---------------------------------------------------------------------------
function ColumnHeader({ issue, col, as: Tag = "div" }) {
  const party = col !== "reclaim" ? issue[col] : null;
  const clarity = party ? clarityLabel(party.clarity) : null;
  return (
    <>
      {col === "reclaim" && issue.chapterNote && (
        <NoteBanner tone="yellow" style={{ marginBottom: 10, fontSize: 13 }}>
          {issue.chapterNote}
        </NoteBanner>
      )}
      <Tag style={{ margin: 0, fontSize: 16, fontWeight: 900, letterSpacing: "-0.01em", color: T.text, lineHeight: 1.3 }}>
        {COLUMN_LABELS[col]}
      </Tag>
      {clarity && (
        <div style={{ marginTop: 6, fontFamily: T.fontMono, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: T.textDim, fontWeight: 700 }}>
          {clarity}
        </div>
      )}
      {col === "reclaim" && (
        <div style={{ marginTop: 6, fontFamily: T.fontMono, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: T.textDim, fontWeight: 700 }}>
          Policy framework · not a party
        </div>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Cell content — shared by the table and the stacked/swipe views
// ---------------------------------------------------------------------------
function Cell({ issue, col, row, footnotes }) {
  if (col === "reclaim") return <ReclaimCell issue={issue} row={row} />;
  return <PartyCell issue={issue} col={col} row={row} footnotes={footnotes} />;
}

function ReclaimCell({ issue, row }) {
  const r = issue.reclaim;
  const noPosition = r.hasPosition === false;
  const partialPos = r.hasPosition === "partial";

  if (row === "position") {
    return (
      <>
        <p style={pStyle}>
          <ChapterRefs text={r.summary} />
        </p>
        {!noPosition && r.keyPoints && r.keyPoints.length > 0 && (
          <ul style={ulStyle}>
            {r.keyPoints.map((k, i) => (
              <li key={i} style={liStyle}>
                <ChapterRefs text={k} />
              </li>
            ))}
          </ul>
        )}
        {noPosition && r.gap && <GapLine label="Gap" text={r.gap} />}
        {partialPos && r.gap && <GapLine label="What Reclaim does not yet cover" text={r.gap} />}
      </>
    );
  }
  if (row === "record") {
    return (
      <p style={{ ...pStyle, color: T.muted }}>
        Reclaim is a policy framework, not a party; it has no record in office. Its positions are published in the chapters linked below.
      </p>
    );
  }
  if (row === "quantified") {
    const figs = noPosition ? [] : issue.reclaimImpact || [];
    if (!figs.length) {
      return (
        <p style={{ ...pStyle, color: T.muted }}>
          {noPosition ? "No figure: Reclaim has no position yet on this issue." : NO_PROJECTION}
        </p>
      );
    }
    return (
      <>
        <ul style={{ ...ulStyle, marginTop: 0 }}>
          {figs.map((f, i) => (
            <li key={i} style={{ ...liStyle, marginBottom: 12 }}>
              <div>{f.text}</div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: 6, fontSize: 12, color: T.muted }}>
                {f.projectionsAudit !== "verified" && <EstimateBadge compact />}
                <span>
                  Source: <ChapterRefs text={f.source} />
                </span>
              </div>
              {f.note && <div style={{ marginTop: 6, fontSize: 12, color: T.muted, lineHeight: 1.5 }}>Note: {f.note}</div>}
            </li>
          ))}
        </ul>
        {issue.reclaimImpactNote && (
          <p style={{ ...pStyle, fontSize: 12, color: T.muted }}>
            <ChapterRefs text={issue.reclaimImpactNote} />
          </p>
        )}
      </>
    );
  }
  if (row === "sources") {
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {issue.chapters.map((c) => (
          <ChapterChip key={c.ch} ch={c.ch} title={c.title} role={c.role} />
        ))}
      </div>
    );
  }
  return null;
}

function PartyCell({ issue, col, row, footnotes }) {
  const p = issue[col];
  if (row === "position") {
    return (
      <p style={pStyle}>
        {p.position || <span style={{ color: T.muted }}>No stated position found.</span>}
        <FootnoteRefs nums={footnotes.numbersFor(p.sources)} />
      </p>
    );
  }
  if (row === "record") {
    if (!p.record || !p.record.length) return <p style={{ ...pStyle, color: T.muted }}>No record entry found.</p>;
    return (
      <ul style={{ ...ulStyle, marginTop: 0 }}>
        {p.record.map((r, i) => (
          <li key={i} style={liStyle}>
            {r.text}
            <FootnoteRefs nums={footnotes.numbersFor(r.sources)} />
          </li>
        ))}
      </ul>
    );
  }
  if (row === "quantified") {
    const q = p.quantified || [];
    return (
      <>
        {q.length ? (
          <ul style={{ ...ulStyle, marginTop: 0 }}>
            {q.map((r, i) => (
              <li key={i} style={liStyle}>
                {r.text}
                <FootnoteRefs nums={footnotes.numbersFor(r.sources)} />
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ ...pStyle, color: T.muted }}>{EMPTY_QUANTIFIED}</p>
        )}
        {p.quantifiedNote && <p style={{ ...pStyle, fontSize: 12, color: T.muted }}>{p.quantifiedNote}</p>}
      </>
    );
  }
  if (row === "sources") {
    const own = footnotes.ownedBy(col);
    if (!own.length) return <p style={{ ...pStyle, color: T.muted }}>No sources listed.</p>;
    return (
      <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
        {own.map((s) => (
          <li key={s.n} style={{ fontSize: 13, lineHeight: 1.5, color: T.textDim, display: "flex", gap: 8, alignItems: "baseline" }}>
            <a href={`#src-${s.n}`} className="is-link" style={{ fontFamily: T.fontMono, fontWeight: 800, flexShrink: 0 }} aria-label={`Source ${s.n}`}>
              [{s.n}]
            </a>
            <span>
              <SourceChip type={s.type} /> {s.label}
            </span>
          </li>
        ))}
      </ol>
    );
  }
  return null;
}

function GapLine({ label, text }) {
  return (
    <p style={{ ...pStyle, marginTop: 12, paddingTop: 10, borderTop: `1px dashed ${T.borderStrong}`, color: T.textDim }}>
      <span style={{ fontWeight: 800, color: T.text }}>{label}: </span>
      <ChapterRefs text={text} />
    </p>
  );
}

const pStyle = { margin: "0 0 8px", fontSize: 15, lineHeight: 1.55, color: T.text };
const ulStyle = { margin: "8px 0 0", paddingLeft: 18, display: "flex", flexDirection: "column", gap: 8 };
const liStyle = { fontSize: 14, lineHeight: 1.55, color: T.text };

// ---------------------------------------------------------------------------
// Surfaces
// ---------------------------------------------------------------------------
function columnSurface(col, part) {
  if (col === "reclaim") {
    return {
      background: T.surface,
      borderLeft: `3px solid ${T.yellow}`,
      borderRight: `1px solid ${T.border}`,
      borderTop: part === "head" ? `1px solid ${T.border}` : "none",
      borderBottom: part === "last" ? `1px solid ${T.border}` : "none",
    };
  }
  return {
    background: SLATE.bg,
    borderLeft: `1px solid ${SLATE.border}`,
    borderRight: `1px solid ${SLATE.border}`,
    borderTop: part === "head" ? `2px solid ${SLATE.rule}` : "none",
    borderBottom: part === "last" ? `1px solid ${SLATE.border}` : "none",
  };
}

// ---------------------------------------------------------------------------
// Desktop table
// ---------------------------------------------------------------------------
function DesktopTable({ issue, footnotes, caption }) {
  return (
    <table className="is-compare-table">
      <caption className="is-sr-only">{caption}</caption>
      <thead>
        <tr>
          {COLUMNS.map((col) => (
            <th key={col} scope="col" style={{ padding: "16px 18px 14px", ...columnSurface(col, "head"), borderTopLeftRadius: col === "reclaim" ? 8 : 0, borderTopRightRadius: col === "democratic" ? 8 : 0 }}>
              <ColumnHeader issue={issue} col={col} />
            </th>
          ))}
        </tr>
      </thead>
      {ROWS.map((row, ri) => (
        <tbody key={row.key}>
          <tr>
            <th scope="rowgroup" colSpan={3} style={{ padding: "22px 0 8px", background: "transparent" }}>
              {row.label}
            </th>
          </tr>
          <tr>
            {COLUMNS.map((col) => (
              <td key={col} style={{ padding: "16px 18px 18px", ...columnSurface(col, ri === ROWS.length - 1 ? "last" : "body"), borderTop: `1px solid ${col === "reclaim" ? T.border : SLATE.border}` }}>
                <Cell issue={issue} col={col} row={row.key} footnotes={footnotes} />
              </td>
            ))}
          </tr>
        </tbody>
      ))}
    </table>
  );
}

// ---------------------------------------------------------------------------
// Mobile views
// ---------------------------------------------------------------------------
function SegmentedControl({ mode, onChange }) {
  const opts = [
    { id: "stacked", label: "Stacked" },
    { id: "swipe", label: "Side by side" },
  ];
  return (
    <div role="group" aria-label="Comparison layout" style={{ display: "inline-flex", gap: 4, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: 4, marginBottom: 16 }}>
      {opts.map((o) => {
        const active = mode === o.id;
        return (
          <button
            key={o.id}
            type="button"
            className="is-focusable"
            aria-pressed={active}
            onClick={() => onChange(o.id)}
            style={{
              minHeight: 44,
              padding: "0 16px",
              border: "none",
              borderRadius: 6,
              background: active ? T.gold : "transparent",
              color: active ? T.bg : T.textDim,
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: "0.04em",
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function ColumnSection({ issue, col, footnotes, headingLevel, sticky }) {
  const H = `h${Math.min(6, headingLevel)}`;
  const surface = columnSurface(col, "head");
  return (
    <section aria-label={COLUMN_LABELS[col]} style={{ borderRadius: 8, border: `1px solid ${col === "reclaim" ? T.border : SLATE.border}` }}>
      <div className={sticky ? "is-sticky-head" : undefined} style={{ padding: "14px 16px 12px", ...surface, borderRight: "none", borderTopLeftRadius: 8, borderTopRightRadius: 8 }}>
        <ColumnHeader issue={issue} col={col} as={H} />
      </div>
      <div style={{ ...columnSurface(col, "last"), borderRight: "none", padding: "4px 16px 16px" }}>
        {ROWS.map((row) => (
          <div key={row.key} style={{ paddingTop: 14 }}>
            <div style={{ fontFamily: T.fontMono, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: T.muted, fontWeight: 700, marginBottom: 6 }}>
              {row.label}
            </div>
            <Cell issue={issue} col={col} row={row.key} footnotes={footnotes} />
          </div>
        ))}
      </div>
    </section>
  );
}

function StackedView({ issue, footnotes, headingLevel }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {COLUMNS.map((col) => (
        <ColumnSection key={col} issue={issue} col={col} footnotes={footnotes} headingLevel={headingLevel} sticky />
      ))}
    </div>
  );
}

function SwipeView({ issue, footnotes, headingLevel }) {
  return (
    <>
      <p style={{ margin: "0 0 10px", fontSize: 12, color: T.muted }}>Swipe sideways to move between the three columns.</p>
      <div className="is-swipe" tabIndex={0} aria-label="Three columns, swipe to compare">
        {COLUMNS.map((col) => (
          <ColumnSection key={col} issue={issue} col={col} footnotes={footnotes} headingLevel={headingLevel} />
        ))}
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// Shared record — full-width row under the table
// ---------------------------------------------------------------------------
function SharedRecord({ items, footnotes }) {
  return (
    <section aria-labelledby="shared-record-h" style={{ marginTop: 18, border: `1px solid ${SLATE.border}`, background: SLATE.bg, borderRadius: 8, padding: "16px 18px 18px" }}>
      <h3 id="shared-record-h" style={{ margin: "0 0 10px", fontSize: 15, fontWeight: 900, color: T.text }}>
        Shared (bipartisan) record
      </h3>
      <ul style={{ ...ulStyle, marginTop: 0 }}>
        {items.map((r, i) => (
          <li key={i} style={liStyle}>
            {r.text}
            <FootnoteRefs nums={footnotes.numbersFor(r.sources)} />
            {r.sources && r.sources.length > 0 && (
              <span style={{ marginLeft: 8, display: "inline-flex", gap: 4, flexWrap: "wrap", verticalAlign: "middle" }}>
                {[...new Set(r.sources.map((s) => s.type))].map((t) => (
                  <SourceChip key={t} type={t} />
                ))}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export { sourceTypeLabel };
