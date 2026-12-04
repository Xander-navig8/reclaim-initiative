import React from "react";
import MarkerText from "../ui/MarkerText.jsx";
import { Link } from "react-router-dom";
import { T } from "../styles/theme.js";
import { chapterPath } from "../data/chapter-slugs.js";

/**
 * LinkifyChapters
 *
 * Scans a body of text (or array of strings/nodes) for chapter references and
 * converts them into clickable <Link>s pointing to the chapter's canonical
 * slug URL (/chapter/<slug>, via chapterPath() in data/chapter-slugs.js).
 * The number in the text is always the CURRENT chapter number.
 *
 * Patterns recognized:
 *   "Ch 4"                    →  link to chapterPath(4)
 *   "Chapter 32"              →  link to chapterPath(32)
 *   "Chapters 4, 7, 32, 52"   →  each number after the keyword becomes its own link
 *   "Ch 9, 11"                →  ditto
 *   "Ch 4–9" or "Ch 4-9"      →  link displayed as the range, points to first chapter
 *   "(Ch 22)"                 →  parens preserved, "Ch 22" inside becomes a link
 *
 * An optional `remap` function can be passed to translate legacy chapter
 * numbers. It is NOT used for the December 2026 renumbering: all source text
 * was rewritten to the new numbers in Task 0 (do not route the renumbering
 * through this hook).
 *
 * Usage:
 *   <LinkifyChapters text={someString} accent={T.gold} />
 *   <LinkifyChapters text={someString} remap={oldToNew} />
 */

// Single regex captures BOTH single ("Ch 4") and listed ("Chapters 4, 7, 31") refs.
// The keyword group always starts with Ch/Chapter; the number group can include
// commas + ranges. We post-process the number group to break it into atoms.
//
//   Group 1: keyword (Ch|Chapter|Chapters)
//   Group 2: number string — e.g. "4", "4–9", "4, 7, 31", "9, 11"
const CHAPTER_RE = /\b(Chapters?|Ch)\s+(\d+(?:\s*[–-]\s*\d+)?(?:\s*,\s*\d+(?:\s*[–-]\s*\d+)?)*)\b/g;

// Within the number group, atomize "4, 7, 31, 9–11" → [{n:4}, {n:7}, {n:31}, {a:9,b:11}]
function parseNumberGroup(nums) {
  return nums.split(/\s*,\s*/).map((part) => {
    const m = part.match(/^(\d+)\s*[–-]\s*(\d+)$/);
    if (m) return { range: true, a: Number(m[1]), b: Number(m[2]) };
    return { range: false, n: Number(part) };
  });
}

function ChapterLink({ n, label, accent }) {
  const [hover, setHover] = React.useState(false);
  return (
    <Link
      to={chapterPath(n)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        color: hover ? (accent || T.gold) : "inherit",
        textDecoration: "none",
        borderBottom: `1px dotted ${hover ? (accent || T.gold) : T.border}`,
        transition: "all 0.15s",
        whiteSpace: "nowrap",
        cursor: "pointer",
      }}
    >
      {label}
    </Link>
  );
}

function linkifyString(str, accent, remap) {
  const map = (n) => (typeof remap === "function" ? remap(n) : n);
  const out = [];
  let lastIndex = 0;
  let key = 0;
  let m;
  CHAPTER_RE.lastIndex = 0;
  while ((m = CHAPTER_RE.exec(str)) !== null) {
    const matchStart = m.index;
    const matchEnd = matchStart + m[0].length;
    const keyword = m[1];
    const numbers = parseNumberGroup(m[2]);

    if (matchStart > lastIndex) {
      out.push(<MarkerText key={`t${lastIndex}`} text={str.slice(lastIndex, matchStart)} />);
    }

    if (numbers.length === 1) {
      const e = numbers[0];
      if (e.range) {
        const a = map(e.a);
        const b = map(e.b);
        out.push(
          <ChapterLink
            key={`c-${key++}`}
            n={a}
            accent={accent}
            label={`${keyword} ${a}–${b}`}
          />
        );
      } else {
        const target = map(e.n);
        out.push(
          <ChapterLink
            key={`c-${key++}`}
            n={target}
            accent={accent}
            label={`${keyword} ${target}`}
          />
        );
      }
    } else {
      out.push(`${keyword} `);
      numbers.forEach((e, idx) => {
        if (idx > 0) out.push(", ");
        if (e.range) {
          const a = map(e.a);
          const b = map(e.b);
          out.push(
            <ChapterLink
              key={`c-${key++}`}
              n={a}
              accent={accent}
              label={`${a}–${b}`}
            />
          );
        } else {
          const target = map(e.n);
          out.push(
            <ChapterLink
              key={`c-${key++}`}
              n={target}
              accent={accent}
              label={`${target}`}
            />
          );
        }
      });
    }

    lastIndex = matchEnd;
  }
  if (lastIndex < str.length) {
    out.push(<MarkerText key={`t${lastIndex}`} text={str.slice(lastIndex)} />);
  }
  return out;
}

export default function LinkifyChapters({ text, accent, remap, as: As = "span" }) {
  if (text == null) return null;
  if (typeof text === "string") {
    const parts = linkifyString(text, accent, remap);
    return <As>{parts}</As>;
  }
  if (Array.isArray(text)) {
    return (
      <As>
        {text.map((t, i) =>
          typeof t === "string" ? (
            <React.Fragment key={i}>{linkifyString(t, accent, remap)}</React.Fragment>
          ) : (
            <React.Fragment key={i}>{t}</React.Fragment>
          )
        )}
      </As>
    );
  }
  return <As>{text}</As>;
}

/**
 * V4.0 → V4.1 chapter remapping.
 * In V4.1 the new "Ch 12 — Five-Pillar Law Test" was inserted, so every chapter
 * with old number ≥ 12 shifted by +1.
 */
export function v4to41(n) {
  return n >= 12 ? n + 1 : n;
}
