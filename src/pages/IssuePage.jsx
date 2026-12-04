import React, { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { T } from "../styles/theme.js";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";
import EstimateBadge, { AUDIT_NOTE } from "../components/EstimateBadge.jsx";
import ComparisonTable from "../components/ComparisonTable.jsx";
import SearchBox, { PopularChips } from "../components/SearchBox.jsx";
import {
  CategoryTag,
  GapTag,
  ChapterRefs,
  ChapterChip,
  SourceChip,
  Eyebrow,
  NoteBanner,
  Btn,
} from "../components/issueUi.jsx";
import { useIssues, buildFootnotes, formatDate, NO_PROJECTION } from "../lib/issuesStore.js";
import "../styles/issues.css";

const WRAP = { maxWidth: 1100, margin: "0 auto", padding: "0 24px" };

export default function IssuePage() {
  const { id } = useParams();
  const { store, loading, error } = useIssues(true);
  const issue = useMemo(() => (store ? store.data.issues.find((i) => i.id === id) : null), [store, id]);
  const toFill = issue && issue.status === "TO FILL";

  useEffect(() => {
    const prev = document.title;
    if (issue) document.title = `${issue.title} — Issue search — The Reclaim Initiative`;
    return () => {
      document.title = prev;
    };
  }, [issue]);

  if (loading || (!store && !error)) return <Shell label="Issues"><p style={{ color: T.muted }}>Loading…</p></Shell>;
  if (error) return <Shell label="Issues"><p style={{ color: T.muted }}>The issue data could not be loaded. Please reload the page.</p></Shell>;
  if (!issue || toFill) return <NotFound id={id} toFill={toFill} issue={issue} />;

  const footnotes = buildFootnotes(issue);
  const r = issue.reclaim;
  const noPosition = r.hasPosition === false;
  const partialPos = r.hasPosition === "partial";
  const figures = noPosition ? [] : issue.reclaimImpact || [];
  const verified = formatDate(issue.lastVerified || store.data.generated);

  return (
    <main className="is-root" style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label={`Issues / ${issue.title}`} />

      <article style={{ ...WRAP, paddingTop: 28, paddingBottom: 80 }}>
        {issue.scopeNote && (
          <NoteBanner role="note" style={{ marginBottom: 18 }}>
            {issue.scopeNote}
          </NoteBanner>
        )}

        {issue.volatile && (
          <NoteBanner tone="yellow" role="status" style={{ marginBottom: 18 }}>
            This is moving in Congress. Status may have changed since {verified}.
          </NoteBanner>
        )}

        {/* 1. Title block */}
        <header style={{ marginBottom: 36 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 14 }}>
            <Eyebrow>Issue</Eyebrow>
            <CategoryTag>{issue.category}</CategoryTag>
            {issue.status === "partial" && <GapTag />}
          </div>
          <h1 style={{ margin: 0, fontSize: "clamp(32px, 4.6vw, 54px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.05, color: T.text }}>
            {issue.title}
          </h1>
          <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", fontSize: 13, color: T.muted, fontFamily: T.fontMono }}>
            <span>Last verified: {verified}</span>
            {issue.topicPage && (
              <Link to={issue.topicPage} className="is-link" style={{ display: "inline-flex", alignItems: "center", minHeight: 44 }}>
                See the related impact page →
              </Link>
            )}
          </div>
        </header>

        {/* 2. How Reclaim addresses it */}
        <Section id="reclaim" title="How Reclaim addresses it">
          {issue.chapterNote && (
            <NoteBanner tone="yellow" style={{ marginBottom: 16 }}>
              {issue.chapterNote}
            </NoteBanner>
          )}
          <div style={{ borderLeft: `3px solid ${T.yellow}`, paddingLeft: 20 }}>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: T.text }}>
              <ChapterRefs text={r.summary} />
            </p>
            {!noPosition && r.keyPoints && r.keyPoints.length > 0 && (
              <ul style={{ margin: "16px 0 0", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
                {r.keyPoints.map((k, i) => (
                  <li key={i} style={{ fontSize: 15, lineHeight: 1.55, color: T.textDim }}>
                    <ChapterRefs text={k} />
                  </li>
                ))}
              </ul>
            )}
            {noPosition && r.gap && (
              <p style={{ margin: "16px 0 0", fontSize: 15, lineHeight: 1.55, color: T.textDim }}>
                <span style={{ fontWeight: 800, color: T.text }}>Gap: </span>
                <ChapterRefs text={r.gap} />
              </p>
            )}
            {partialPos && r.gap && (
              <p style={{ margin: "16px 0 0", fontSize: 15, lineHeight: 1.55, color: T.textDim }}>
                <span style={{ fontWeight: 800, color: T.text }}>What Reclaim does not yet cover: </span>
                <ChapterRefs text={r.gap} />
              </p>
            )}
          </div>
          <div style={{ marginTop: 20 }}>
            <Eyebrow color={T.muted} style={{ marginBottom: 10 }}>Chapters</Eyebrow>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {issue.chapters.map((c) => (
                <ChapterChip key={c.ch} ch={c.ch} title={c.title} role={c.role} />
              ))}
            </div>
          </div>
        </Section>

        {/* 3. Projected impact */}
        <Section id="impact" title="Projected impact">
          {figures.length === 0 ? (
            <p style={{ margin: 0, fontSize: 16, color: T.textDim, lineHeight: 1.6 }}>
              {noPosition ? "Reclaim has no position yet on this issue, so there is no projection." : NO_PROJECTION}
            </p>
          ) : (
            <>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {figures.map((f, i) => (
                  <li key={i} style={{ background: T.surface, border: `1px solid ${T.border}`, borderLeft: `3px solid ${T.yellow}`, borderRadius: 8, padding: "16px 18px" }}>
                    <div style={{ fontSize: 17, lineHeight: 1.5, color: T.text, fontWeight: 600 }}>{f.text}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginTop: 10, fontSize: 13, color: T.muted }}>
                      {f.projectionsAudit !== "verified" && <EstimateBadge />}
                      <span>
                        Source: <ChapterRefs text={f.source} />
                      </span>
                      {f.label && <span style={{ fontFamily: T.fontMono, fontSize: 11 }}>{f.label}</span>}
                    </div>
                    {f.note && (
                      <p style={{ margin: "10px 0 0", fontSize: 13, lineHeight: 1.55, color: T.muted }}>
                        <span style={{ fontWeight: 800, color: T.textDim }}>Note: </span>
                        {f.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              <p style={{ margin: "14px 0 0", fontSize: 13, color: T.muted, lineHeight: 1.55 }}>{AUDIT_NOTE}</p>
            </>
          )}
          {issue.reclaimImpactNote && (
            <NoteBanner style={{ marginTop: 14, fontSize: 13 }}>
              <ChapterRefs text={issue.reclaimImpactNote} />
            </NoteBanner>
          )}
        </Section>

        {/* 4. How the approaches compare */}
        <Section id="compare" title="How the approaches compare">
          <ComparisonTable issue={issue} footnotes={footnotes} headingLevel={2} />
        </Section>

        {/* 5. Sources */}
        <Section id="sources" title="Sources">
          {footnotes.list.length === 0 ? (
            <p style={{ margin: 0, color: T.muted }}>No external sources listed for this issue.</p>
          ) : (
            <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {footnotes.list.map((s) => (
                <li key={s.n} id={`src-${s.n}`} style={{ display: "flex", gap: 12, alignItems: "flex-start", scrollMarginTop: 110, padding: "10px 12px", borderRadius: 6, border: `1px solid ${T.border}` }}>
                  <span style={{ fontFamily: T.fontMono, fontWeight: 800, color: T.gold, minWidth: 32 }}>[{s.n}]</span>
                  <span style={{ fontSize: 14, lineHeight: 1.55, color: T.textDim, display: "flex", flexDirection: "column", gap: 4 }}>
                    <span style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                      <SourceChip type={s.type} />
                      <span style={{ fontFamily: T.fontMono, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: T.muted }}>
                        {ownerLabel(s.owners)}
                      </span>
                    </span>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="is-link is-focusable" style={{ display: "inline-block", minHeight: 24 }}>
                      {s.label}
                      <span className="is-sr-only"> (opens in a new tab)</span>
                    </a>
                  </span>
                </li>
              ))}
            </ol>
          )}
          {store.data.sourcesNote && (
            <p style={{ margin: "16px 0 0", fontSize: 13, color: T.muted, lineHeight: 1.6 }}>
              Party platforms:{" "}
              <a href={store.data.sourcesNote.rncPlatform} target="_blank" rel="noopener noreferrer" className="is-link">
                2024 Republican Platform (PDF)
              </a>{" "}
              ·{" "}
              <a href={store.data.sourcesNote.dncPlatform} target="_blank" rel="noopener noreferrer" className="is-link">
                2024 Democratic Platform (PDF)
              </a>
              .
            </p>
          )}
        </Section>

        {/* 6. Disclaimer footer */}
        <footer style={{ marginTop: 40, borderTop: `1px solid ${T.border}`, paddingTop: 20, fontSize: 13, lineHeight: 1.65, color: T.muted }}>
          <p style={{ margin: 0 }}>{store.data.disclaimer}</p>
          <p style={{ margin: "8px 0 0", fontFamily: T.fontMono, fontSize: 11 }}>
            Numbering: {store.data.numbering}. Data generated {formatDate(store.data.generated)}.
          </p>
        </footer>

        <div style={{ marginTop: 44 }}>
          <Eyebrow color={T.muted} style={{ marginBottom: 10 }}>Search another issue</Eyebrow>
          <SearchBox size="large" />
          <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <PopularChips compact />
            <Btn to="/issues" style={{ fontSize: 12 }}>All issues A–Z</Btn>
          </div>
        </div>
      </article>
    </main>
  );
}

function ownerLabel(owners) {
  const o = [...owners];
  const names = { republican: "Republican column", democratic: "Democratic column", shared: "Shared record" };
  return o.map((k) => names[k] || k).join(" · ");
}

function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} style={{ marginBottom: 44 }}>
      <h2 id={`${id}-h`} style={{ margin: "0 0 16px", fontSize: "clamp(22px, 2.6vw, 30px)", fontWeight: 900, letterSpacing: "-0.02em", color: T.text, lineHeight: 1.15 }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Shell({ label, children }) {
  return (
    <main className="is-root" style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label={label} />
      <div style={{ ...WRAP, paddingTop: 40, paddingBottom: 80 }}>{children}</div>
    </main>
  );
}

function NotFound({ id, toFill, issue }) {
  return (
    <Shell label="Issues">
      <Eyebrow style={{ marginBottom: 12 }}>{toFill ? "Coming soon" : "Not found"}</Eyebrow>
      <h1 style={{ margin: 0, fontSize: 36, fontWeight: 900, letterSpacing: "-0.02em" }}>
        {toFill ? issue.title : "We don't have a page for that yet."}
      </h1>
      <p style={{ color: T.textDim, margin: "14px 0 24px", fontSize: 16, lineHeight: 1.6 }}>
        {toFill
          ? "This issue is being written. The chapters it will draw on are linked below."
          : <>No issue is filed under “{id}”. Try a search, pick a popular issue, or browse the full A–Z list.</>}
      </p>
      {toFill && issue.chapters && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
          {issue.chapters.map((c) => (
            <ChapterChip key={c.ch} ch={c.ch} title={c.title} role={c.role} />
          ))}
        </div>
      )}
      <SearchBox size="large" />
      <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <PopularChips compact />
        <Btn to="/issues" style={{ fontSize: 12 }}>All issues A–Z</Btn>
      </div>
    </Shell>
  );
}
