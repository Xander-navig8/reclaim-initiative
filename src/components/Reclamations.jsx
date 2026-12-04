import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { TRI } from "../styles/theme.js";
import { RECLAMATIONS, EXECUTIVE_SPINE } from "../data/reclamations.js";
import { chapterPath } from "../data/chapter-slugs.js";

const accentFor = (i) => TRI[i % TRI.length];
// Text-safe tone for small accent text (red/blue fills fail AA under 24px).
const ACCENT_TEXT = ["var(--red-fg)", "var(--accent)", "var(--blue-fg)"];
const accentTextFor = (i) => ACCENT_TEXT[i % ACCENT_TEXT.length];

function parseChapters(str) {
  const cleaned = str.replace(/^Ch\s*/i, "").replace(/\s/g, "");
  const out = [];
  for (const part of cleaned.split(",")) {
    if (!part) continue;
    if (/[–-]/.test(part)) {
      const [a, b] = part.split(/[–-]/).map(Number);
      if (Number.isFinite(a) && Number.isFinite(b)) {
        for (let n = a; n <= b; n++) out.push(n);
      }
    } else {
      const n = Number(part);
      if (Number.isFinite(n)) out.push(n);
    }
  }
  return out;
}

export default function Reclamations({ headingAs = "h2" }) {
  return (
    <section id="reclamations" className="reclamations flow-step">
      <div className="section-wrap">
        <SectionHeader
          as={headingAs}
          eyebrow="The Twelve Reclamations"
          title="Twelve things were taken. Here's how the platform takes them back."
          intro="The Reclaim Framework organizes the initiative's platform around twelve action-oriented Reclamations. Each names something specific that was lost, who lost it, and how the platform restores it. Every chapter, every policy, and every campaign talking point maps to at least one Reclamation."
        />

        <div className="recl-grid">
          {RECLAMATIONS.map((r, i) => (
            <ReclamationCard
              key={r.n}
              reclamation={r}
              accent={accentFor(i)}
              accentText={accentTextFor(i)}
            />
          ))}
        </div>

        <div className="recl-ctas">
          <Link to="/reclamations" className="btn btn-primary btn-sm">
            Explore all twelve in depth →
          </Link>
          <Link to="/platform" className="btn btn-outline btn-sm">
            Read the full platform →
          </Link>
        </div>

        <ExecutiveSpine />
      </div>
    </section>
  );
}

function ReclamationCard({ reclamation, accent, accentText }) {
  const chapterNums = parseChapters(reclamation.chapters);
  const MAX = 6;
  return (
    <article className="recl-card" style={{ "--rc": accent, "--rc-text": accentText }}>
      {/* Row 1: Eyebrow + chapter range (stacked, no collision) */}
      <div className="recl-eyebrow">
        <div className="recl-n">— Reclamation {reclamation.n}</div>
        <div className="recl-range label">{reclamation.chapters}</div>
      </div>
      {/* Row 2: Title */}
      <h3 className="recl-title serif">{reclamation.title}</h3>
      {/* Row 3: Body */}
      <p className="recl-lost">{reclamation.lost}</p>
      {/* Row 4: Quote */}
      <div className="recl-line serif">&ldquo;{reclamation.line}&rdquo;</div>
      {/* Row 5: Chapter pills (always rendered for consistent subgrid span) */}
      <div className={`recl-pills${chapterNums.length > 0 ? " has-pills" : ""}`}>
        {chapterNums.length > 0 && (
          <>
            <span className="recl-pills-label label">Chapters</span>
            {chapterNums.slice(0, MAX).map((n) => (
              <ChapterPill key={n} ch={n} />
            ))}
            {chapterNums.length > MAX && (
              <span className="recl-more data">+{chapterNums.length - MAX} more</span>
            )}
          </>
        )}
      </div>
    </article>
  );
}

function ChapterPill({ ch }) {
  return (
    <Link to={chapterPath(ch)} className="recl-pill data tap">
      {ch}
    </Link>
  );
}

// Executive Spine — a disclosure that is open by default on desktop and closed
// on mobile. All seven points + the closing quote stay in the DOM either way.
function useDesktopDefault() {
  const [open, setOpen] = useState(() =>
    typeof window === "undefined" ? true : window.matchMedia("(min-width: 769px)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px)");
    setOpen(mq.matches);
  }, []);
  return [open, setOpen];
}

function ExecutiveSpine() {
  const [open, setOpen] = useDesktopDefault();
  return (
    <div className="spine">
      <div className="spine-head">
        <SectionHeader
          eyebrow="Executive Spine"
          title="The complete governing logic, compressed into seven points."
          intro="Every policy in the platform traces back to this spine. If a policy contradicts it, the policy goes."
        />
        <button
          type="button"
          className="spine-toggle"
          aria-label="Executive Spine"
          aria-expanded={open}
          aria-controls="spine-panel"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="spine-toggle-bar" aria-hidden="true" />
          <span className="spine-toggle-bar spine-toggle-bar-v" aria-hidden="true" />
        </button>
      </div>
      <div id="spine-panel" className="spine-grid" hidden={!open}>
        {EXECUTIVE_SPINE.map((s, i) => (
          <div
            key={s.n}
            className="spine-cell"
            style={{ "--sc": accentFor(i), "--sc-text": accentTextFor(i) }}
          >
            <div className="spine-n data">{s.n}.</div>
            <h4 className="spine-title serif">{s.title}</h4>
            <p className="spine-body">{s.body}</p>
          </div>
        ))}
        {/* 8th cell — closing quote, spans whatever is left of the row */}
        <div className="spine-cell spine-quote">
          <p className="spine-quote-text serif">
            &ldquo;Maximum freedom, maximum transparency, and if you abuse
            either one, we bury you.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

export function SectionHeader({ eyebrow, title, intro, align = "left", as: Heading = "h2" }) {
  return (
    <div
      className={`section-header${align === "center" ? " is-center" : ""}`}
      style={{
        textAlign: align,
        maxWidth: align === "center" ? 800 : 880,
        margin: align === "center" ? "0 auto" : 0,
      }}
    >
      <div className="eyebrow section-eyebrow">— {eyebrow}</div>
      <Heading className="section-title serif">{title}</Heading>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
