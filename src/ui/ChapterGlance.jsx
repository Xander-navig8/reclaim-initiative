import React from "react";
import { Link } from "react-router-dom";
import { PLATFORM_PARTS } from "../data/platform.js";
import { getChapterFav, FAVORABILITY_SELF_ESTIMATE_LABEL } from "../data/favorability.js";

// At-a-glance strip for a chapter. Every value is read from existing data:
//   (a) favorability — src/data/favorability.js (omitted when the chapter is
//       Pending poll: no bars, no tier colour; the masthead keeps the chip);
//   (b) novelty classification — the word after "Classification:" in the
//       chapter's own Novelty Classification paragraph (omitted if absent);
//   (c) part position — PLATFORM_PARTS (Part roman · label, range, position).
const NOVELTY_RE = /Classification:\s*([A-Za-z\- ]+?)\./;

export function noveltyWord(chapter) {
  const sec = (chapter.sections || []).find((s) => s.heading === "Novelty Classification");
  if (!sec) return null;
  const m = NOVELTY_RE.exec(sec.paragraphs.join(" "));
  return m ? m[1].trim() : null;
}

export function partPosition(chNum) {
  for (const p of PLATFORM_PARTS) {
    const idx = p.chapters.findIndex((c) => parseInt(c.ch, 10) === chNum);
    if (idx !== -1) return { part: p, index: idx, count: p.chapters.length };
  }
  return null;
}

export default function ChapterGlance({ chapter, chNum, accentVar }) {
  const fav = getChapterFav(chNum);
  const scored = fav && fav.total != null && fav.tier !== "TBD";
  const novelty = noveltyWord(chapter);
  const pos = partPosition(chNum);
  if (!scored && !novelty && !pos) return null;

  return (
    <div className="glance" style={{ "--ch-accent": accentVar }}>
      {scored && (
        <div className="glance-cell">
          <div className="glance-head">
            <span className="label">Favorability</span>
            <span className="label glance-self" title={FAVORABILITY_SELF_ESTIMATE_LABEL}>{FAVORABILITY_SELF_ESTIMATE_LABEL}</span>
          </div>
          <div className="glance-total">
            <span className="glance-pct display data">{`${fav.total}%`}</span>
            <span className={`glance-tier tier-${fav.tier}`}>Tier {fav.tier}</span>
          </div>
          <div className="glance-bars" role="img" aria-label={`${fav.gop}% GOP, ${fav.dem}% DEM, ${fav.ind}% IND`}>
            {[
              ["GOP", fav.gop, "var(--red)"],
              ["DEM", fav.dem, "var(--blue)"],
              ["IND", fav.ind, "var(--gold)"],
            ].map(([k, v, c]) => (
              <div key={k} className="glance-bar">
                <span className="glance-bar-k data">{k}</span>
                <span className="glance-bar-track">
                  <span className="glance-bar-fill" style={{ width: `${v}%`, background: c }} />
                </span>
                <span className="glance-bar-v data">{`${v}%`}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {novelty && (
        <div className="glance-cell">
          <div className="glance-head">
            <span className="label">Novelty classification</span>
          </div>
          <span className="glance-novelty">{novelty}</span>
        </div>
      )}
      {pos && (
        <div className="glance-cell">
          <div className="glance-head">
            <span className="label">{pos.part.range}</span>
          </div>
          <Link to={`/platform#${pos.part.id}`} className="glance-part display">
            Part {pos.part.n} <span className="glance-part-label">· {pos.part.label}</span>
          </Link>
          <div
            className="glance-dots"
            role="img"
            aria-label={`Chapter ${chNum} is number ${pos.index + 1} of ${pos.count} in this part`}
          >
            {Array.from({ length: pos.count }, (_, i) => (
              <span key={i} className={`glance-dot${i === pos.index ? " is-current" : ""}`} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
