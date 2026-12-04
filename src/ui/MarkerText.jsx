import React from "react";

// Wraps review markers that live inside data strings — [TO FILL], [TO FILL — …],
// [estimate], [design choice …] — in a visible dashed-gold span. The text is
// unchanged; only presentation is added. Never hides or shortens a marker.
const SPLIT_RE = /(\[(?:TO FILL|estimate|design choice)[^\]]*\])/;
const IS_MARKER_RE = /^\[(?:TO FILL|estimate|design choice)[^\]]*\]$/;

export default function MarkerText({ text }) {
  if (typeof text !== "string" || !SPLIT_RE.test(text)) return text;
  return text.split(SPLIT_RE).map((part, i) =>
    IS_MARKER_RE.test(part) ? (
      <span key={i} className="marker marker-inline">
        {part}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}
