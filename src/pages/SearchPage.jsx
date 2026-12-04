import React, { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { T } from "../styles/theme.js";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";
import SearchBox, { PopularChips } from "../components/SearchBox.jsx";
import IssueCard from "../components/IssueCard.jsx";
import { ChapterChip, Eyebrow, Btn } from "../components/issueUi.jsx";
import { useIssues, chapterHref } from "../lib/issuesStore.js";
import { normalize } from "../lib/searchEngine.js";
import "../styles/issues.css";

const WRAP = { maxWidth: 1100, margin: "0 auto", padding: "0 24px" };
const LIMIT = 12;

// Literal (no spell-correction) fallback used by "Search instead for <typed>".
function literalSearch(issues, q) {
  const needle = normalize(q);
  if (!needle) return [];
  return issues
    .filter((it) => {
      const hay = normalize(
        [it.title, ...(it.synonyms || []), ...(it.intents || []), it.reclaim.summary, ...(it.reclaim.keyPoints || [])].join(" ")
      );
      return hay.includes(needle);
    })
    .sort((a, b) => a.rank - b.rank)
    .slice(0, LIMIT)
    .map((issue) => ({ issue, score: 1, matched: [] }));
}

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = (params.get("q") || "").trim();
  const exact = params.get("exact") === "1";
  const { store, loading, error } = useIssues(true);

  useEffect(() => {
    const prev = document.title;
    document.title = q ? `Search: ${q} — The Reclaim Initiative` : "Search issues — The Reclaim Initiative";
    return () => {
      document.title = prev;
    };
  }, [q]);

  const result = useMemo(() => {
    if (!store || !q) return null;
    if (exact) {
      return { results: literalSearch(store.searchable.issues, q), corrected: null, chapters: [] };
    }
    const r = store.engine.search(q, { limit: LIMIT });
    const chapters = store.engine.searchChapters(q).filter((c) => chapterHref(c.ch)).slice(0, 6);
    return { ...r, chapters };
  }, [store, q, exact]);

  const allChapters = useMemo(() => {
    if (!store) return [];
    const seen = new Map();
    store.searchable.issues.forEach((it) => it.chapters.forEach((c) => seen.set(c.ch, c)));
    return [...seen.values()].sort((a, b) => a.ch - b.ch);
  }, [store]);

  const count = result ? result.results.length : 0;
  const corrected = result && result.corrected ? result.corrected.map((c) => c.split("→")[1]).join(" ") : null;

  return (
    <main className="is-root" style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label="Search" />
      <div style={{ ...WRAP, paddingTop: 28, paddingBottom: 80 }}>
        <Eyebrow style={{ marginBottom: 12 }}>Issue search</Eyebrow>
        <h1 style={{ margin: "0 0 20px", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
          {q ? <>Results for “{q}”</> : "What's on your mind?"}
        </h1>

        <SearchBox size="large" initialQuery={q} hotkeyPriority={2} labelVisible />

        <div aria-live="polite" aria-atomic="true" style={{ marginTop: 18, fontSize: 14, color: T.textDim, minHeight: 22 }}>
          {loading && "Loading issues…"}
          {error && "The issue data could not be loaded. Please reload the page."}
          {result && (
            <>
              {corrected && (
                <span>
                  Showing results for <strong style={{ color: T.text }}>{corrected}</strong>. Search instead for{" "}
                  <Link to={`/search?q=${encodeURIComponent(q)}&exact=1`} className="is-link">
                    <em>{q}</em>
                  </Link>
                  .{" "}
                </span>
              )}
              {exact && (
                <span>
                  Exact match for <em>{q}</em>, no spelling correction.{" "}
                  <Link to={`/search?q=${encodeURIComponent(q)}`} className="is-link">
                    Search with correction
                  </Link>
                  .{" "}
                </span>
              )}
              <span>{count ? `${count} issue${count === 1 ? "" : "s"} found` : "No matches, showing popular issues"}</span>
            </>
          )}
        </div>

        {result && count > 0 && (
          <section aria-label="Matching issues" style={{ marginTop: 22 }}>
            <div className="is-grid-cards">
              {result.results.map((r) => (
                <IssueCard key={r.issue.id} issue={r.issue} />
              ))}
            </div>
          </section>
        )}

        {result && result.chapters && result.chapters.length > 0 && (
          <section aria-labelledby="chapters-h" style={{ marginTop: 36 }}>
            <h2 id="chapters-h" style={{ margin: "0 0 12px", fontSize: 20, fontWeight: 900 }}>
              Chapters
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {result.chapters.map((c) => (
                <ChapterChip key={c.ch} ch={c.ch} title={c.title} />
              ))}
            </div>
          </section>
        )}

        {result && count === 0 && (
          <section aria-labelledby="nomatch-h" style={{ marginTop: 28 }}>
            <h2 id="nomatch-h" style={{ margin: "0 0 10px", fontSize: 24, fontWeight: 900, letterSpacing: "-0.02em" }}>
              We don't have a page for that yet.
            </h2>
            <p style={{ margin: "0 0 18px", color: T.textDim, fontSize: 15, lineHeight: 1.6 }}>
              Try one of the popular issues, browse the A–Z list, or go straight to a chapter.
            </p>
            <PopularChips compact />
            <div style={{ marginTop: 18 }}>
              <Btn to="/issues" style={{ fontSize: 12 }}>All issues A–Z</Btn>
            </div>
            <h3 style={{ margin: "32px 0 12px", fontSize: 18, fontWeight: 900 }}>Chapters</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {allChapters.map((c) => (
                <ChapterChip key={c.ch} ch={c.ch} title={c.title} />
              ))}
            </div>
          </section>
        )}

        {!q && (
          <section aria-label="Popular issues" style={{ marginTop: 26 }}>
            <Eyebrow color={T.muted} style={{ marginBottom: 10 }}>Popular issues</Eyebrow>
            <PopularChips compact />
            <div style={{ marginTop: 18 }}>
              <Btn to="/issues" style={{ fontSize: 12 }}>All issues A–Z</Btn>
            </div>
          </section>
        )}

        {store && (
          <footer style={{ marginTop: 56, borderTop: `1px solid ${T.border}`, paddingTop: 18, fontSize: 13, lineHeight: 1.65, color: T.muted }}>
            {store.data.disclaimer}
          </footer>
        )}
      </div>
    </main>
  );
}
