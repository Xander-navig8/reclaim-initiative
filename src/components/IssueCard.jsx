import React from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import EstimateBadge from "./EstimateBadge.jsx";
import { CategoryTag, GapTag, ChapterRefs, ChapterChip, Btn } from "./issueUi.jsx";
import "../styles/issues.css";

// Result card (list view). Summary is clamped to 2 lines; at most one impact
// line, always with the Estimate badge and its source chapter.
export default function IssueCard({ issue, matched }) {
  const noPosition = issue.reclaim.hasPosition === false;
  const partial = issue.status === "partial";
  const impact = (issue.reclaimImpact || [])[0];
  const primary = issue.chapters.find((c) => c.role === "primary") || issue.chapters[0];
  const related = issue.chapters.filter((c) => c !== primary).slice(0, 3);

  return (
    <article
      className="is-root"
      aria-labelledby={`card-${issue.id}`}
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderLeft: `3px solid ${T.yellow}`,
        borderRadius: 8,
        padding: "18px 20px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
        <h3 id={`card-${issue.id}`} style={{ margin: 0, fontSize: 19, fontWeight: 800, lineHeight: 1.25, letterSpacing: "-0.01em" }}>
          <Link to={`/issues/${issue.id}`} className="is-focusable" style={{ color: T.text, textDecoration: "none" }}>
            {issue.title}
          </Link>
        </h3>
        <span style={{ display: "inline-flex", gap: 6, flexWrap: "wrap" }}>
          <CategoryTag>{issue.category}</CategoryTag>
          {partial && <GapTag />}
        </span>
      </div>

      <p className="is-clamp-2" style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: T.textDim }}>
        <span style={{ color: T.gold, fontWeight: 800 }}>Reclaim: </span>
        <ChapterRefs text={issue.reclaim.summary} />
      </p>

      {noPosition && issue.reclaim.gap && (
        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: T.muted }}>
          <span style={{ fontWeight: 800, color: T.textDim }}>Gap: </span>
          {issue.reclaim.gap}
        </p>
      )}

      {primary && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", fontSize: 13, color: T.muted }}>
          <span style={{ fontFamily: T.fontMono, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 800 }}>
            Chapters
          </span>
          <ChapterChip ch={primary.ch} title={primary.title} />
          {related.map((c) => (
            <ChapterChip key={c.ch} ch={c.ch} />
          ))}
        </div>
      )}

      {impact && !noPosition && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, fontSize: 13, color: T.textDim, lineHeight: 1.5 }}>
          <span>
            <span style={{ fontWeight: 800, color: T.text }}>Impact </span>
            {impact.text}
            <span style={{ color: T.muted }}> — <ChapterRefs text={impact.source} /></span>
          </span>
          {impact.projectionsAudit !== "verified" && <EstimateBadge compact />}
        </div>
      )}

      {matched && matched.length > 0 && (
        <div style={{ fontSize: 11, color: T.muted, fontFamily: T.fontMono }}>
          matched: {matched.join(" · ")}
        </div>
      )}

      <div>
        <Btn to={`/issues/${issue.id}`} style={{ fontSize: 12 }}>
          Compare with Republican &amp; Democratic →
        </Btn>
      </div>
    </article>
  );
}
