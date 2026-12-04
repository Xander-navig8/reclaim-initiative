import React, { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";
import SearchBox, { PopularChips } from "../components/SearchBox.jsx";
import { CategoryTag, GapTag, ChapterRefs, Eyebrow } from "../components/issueUi.jsx";
import { useIssues, groupByCategory, chapterHref, formatDate } from "../lib/issuesStore.js";
import "../styles/issues.css";

const WRAP = { maxWidth: 1100, margin: "0 auto", padding: "0 24px" };

// /issues — every issue, A–Z by category, with a "Where Reclaim has no position
// yet" section built from the top-level reclaimGaps list.
export default function IssuesIndex() {
  const { store, loading, error } = useIssues(true);

  useEffect(() => {
    const prev = document.title;
    document.title = "Issues A–Z — The Reclaim Initiative";
    return () => {
      document.title = prev;
    };
  }, []);

  const groups = useMemo(() => (store ? groupByCategory(store.data.issues) : []), [store]);
  const counts = store ? store.data.counts : null;

  return (
    <main className="is-root" style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label="Issues A–Z" />
      <div style={{ ...WRAP, paddingTop: 28, paddingBottom: 80 }}>
        <Eyebrow style={{ marginBottom: 12 }}>Issue search</Eyebrow>
        <h1 style={{ margin: "0 0 14px", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
          Issues A–Z
        </h1>
        <p style={{ margin: "0 0 22px", color: T.textDim, fontSize: 16, lineHeight: 1.6, maxWidth: 760 }}>
          {counts
            ? <>{counts.total} issues, grouped by category. {counts.complete} have a sourced Reclaim position; {counts.partial} are marked <GapTag /> because Reclaim has no position yet or only an indirect one. Every issue shows the Republican and Democratic approach alongside Reclaim's, with sources.</>
            : "Every issue, grouped by category, with the Republican and Democratic approach alongside Reclaim's."}
        </p>

        <SearchBox size="large" hotkeyPriority={2} />
        <div style={{ marginTop: 14 }}>
          <PopularChips compact />
        </div>

        {loading && <p style={{ color: T.muted, marginTop: 30 }}>Loading issues…</p>}
        {error && <p style={{ color: T.muted, marginTop: 30 }}>The issue data could not be loaded. Please reload the page.</p>}

        {store && (
          <>
            <nav aria-label="Categories" style={{ marginTop: 34, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {groups.map((g) => (
                <a
                  key={g.category}
                  href={`#cat-${slug(g.category)}`}
                  className="is-focusable"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: 44,
                    padding: "6px 14px",
                    borderRadius: 999,
                    border: `1px solid ${T.border}`,
                    color: T.textDim,
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  {g.category} <span style={{ color: T.muted, marginLeft: 6, fontFamily: T.fontMono, fontSize: 11 }}>{g.items.length}</span>
                </a>
              ))}
              <a href="#reclaim-gaps" className="is-focusable" style={{ display: "inline-flex", alignItems: "center", minHeight: 44, padding: "6px 14px", borderRadius: 999, border: `1px dashed ${T.borderStrong}`, color: T.textDim, fontSize: 13, fontWeight: 700 }}>
                Where Reclaim has no position yet
              </a>
            </nav>

            {groups.map((g) => (
              <section key={g.category} id={`cat-${slug(g.category)}`} aria-labelledby={`cat-${slug(g.category)}-h`} style={{ marginTop: 40, scrollMarginTop: 110 }}>
                <h2 id={`cat-${slug(g.category)}-h`} style={{ margin: "0 0 14px", fontSize: 24, fontWeight: 900, letterSpacing: "-0.02em", display: "flex", alignItems: "baseline", gap: 12 }}>
                  {g.category}
                  <span style={{ fontFamily: T.fontMono, fontSize: 12, color: T.muted, fontWeight: 700 }}>{g.items.length}</span>
                </h2>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, borderTop: `1px solid ${T.border}` }}>
                  {g.items.map((it) => (
                    <li key={it.id} style={{ borderBottom: `1px solid ${T.border}` }}>
                      <Link
                        to={`/issues/${it.id}`}
                        className="is-focusable"
                        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, padding: "14px 4px", minHeight: 52, color: T.text, textDecoration: "none" }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = T.gold)}
                        onMouseLeave={(e) => (e.currentTarget.style.color = T.text)}
                      >
                        <span style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>
                          {it.title}
                          {it.status === "TO FILL" && <span style={{ marginLeft: 8, color: T.muted, fontWeight: 500 }}>Coming soon</span>}
                        </span>
                        <span style={{ display: "inline-flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
                          {it.status === "partial" && <GapTag />}
                          <span style={{ fontFamily: T.fontMono, fontSize: 11, color: T.muted, whiteSpace: "nowrap" }}>
                            Ch {it.chapters.map((c) => c.ch).join(", ")}
                          </span>
                          <span aria-hidden style={{ color: T.muted }}>→</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <section id="reclaim-gaps" aria-labelledby="reclaim-gaps-h" style={{ marginTop: 56, scrollMarginTop: 110, border: `1px dashed ${T.borderStrong}`, borderRadius: 10, padding: "clamp(18px, 3vw, 28px)" }}>
              <Eyebrow style={{ marginBottom: 10 }}>Candid gaps</Eyebrow>
              <h2 id="reclaim-gaps-h" style={{ margin: "0 0 10px", fontSize: 26, fontWeight: 900, letterSpacing: "-0.02em" }}>
                Where Reclaim has no position yet
              </h2>
              <p style={{ margin: "0 0 18px", color: T.textDim, fontSize: 15, lineHeight: 1.6, maxWidth: 760 }}>
                {store.data.reclaimGaps.length} issues where the platform has no position ({counts.reclaimNoPosition}) or only an indirect one ({counts.reclaimPartial}).
                They stay in search and still show both parties' positions in full. Listed so the gap is visible, not hidden.
              </p>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", gap: 12 }}>
                {store.data.reclaimGaps.map((g) => (
                  <li key={g.id} style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
                      <Link to={`/issues/${g.id}`} className="is-link is-focusable" style={{ fontSize: 16, fontWeight: 800, color: T.text, textDecoration: "none", minHeight: 24 }}>
                        {g.title}
                      </Link>
                      <CategoryTag>{g.type === "no-position" ? "No position" : "Indirect position"}</CategoryTag>
                    </div>
                    <p style={{ margin: "8px 0 0", fontSize: 13, lineHeight: 1.55, color: T.textDim }}>
                      <span style={{ fontWeight: 800, color: T.text }}>Gap: </span>
                      <ChapterRefs text={g.gap} />
                    </p>
                    {g.chapters && g.chapters.length > 0 && (
                      <p style={{ margin: "8px 0 0", fontSize: 12, color: T.muted, fontFamily: T.fontMono }}>
                        Nearest chapters:{" "}
                        {g.chapters.map((ch, i) => {
                          const href = chapterHref(ch);
                          return (
                            <span key={ch}>
                              {i > 0 && ", "}
                              {href ? (
                                <Link to={href} className="is-link">Ch {ch}</Link>
                              ) : (
                                <span>Ch {ch} (draft)</span>
                              )}
                            </span>
                          );
                        })}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <footer style={{ marginTop: 48, borderTop: `1px solid ${T.border}`, paddingTop: 18, fontSize: 13, lineHeight: 1.65, color: T.muted }}>
              <p style={{ margin: 0 }}>{store.data.disclaimer}</p>
              <p style={{ margin: "8px 0 0", fontFamily: T.fontMono, fontSize: 11 }}>
                Numbering: {store.data.numbering}. Data generated {formatDate(store.data.generated)}.
              </p>
            </footer>
          </>
        )}
      </div>
    </main>
  );
}

function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
