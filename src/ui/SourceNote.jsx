import React from "react";

// Source footnotes. Renders nothing unless the data carries at least one source
// with a URL — today no chapter does, so this is a slot for the content team,
// not a visible element. Expected shape: [{ n, label, url }].
export function SourceRef({ n }) {
  if (!n) return null;
  return (
    <sup className="source-ref">
      <a href={`#src-${n}`}>[{n}]</a>
    </sup>
  );
}

export default function SourceNote({ sources }) {
  const list = Array.isArray(sources) ? sources.filter((s) => s && s.url) : [];
  if (!list.length) return null;
  return (
    <aside className="source-note" aria-label="Sources">
      <ol>
        {list.map((s, i) => (
          <li key={s.url} id={`src-${s.n || i + 1}`}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.label || s.url}
            </a>
          </li>
        ))}
      </ol>
    </aside>
  );
}
