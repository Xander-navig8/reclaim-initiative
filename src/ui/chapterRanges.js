// Tolerant parser for chapter-range strings as written in src/data
// ("Ch 4–9, 11–14, 27"). Returns an array of chapter numbers, or null when any
// piece cannot be read — callers must then omit the derived value rather than
// guess.
export function parseChapterRange(str) {
  if (typeof str !== "string") return null;
  const cleaned = str.replace(/^\s*Ch(?:apters?)?\.?\s*/i, "").replace(/\s+/g, "");
  if (!cleaned) return null;
  const out = [];
  for (const piece of cleaned.split(",")) {
    if (!piece) continue;
    const range = piece.split(/[\u2013\u2014-]/);
    if (range.length === 1) {
      const n = Number(range[0]);
      if (!Number.isInteger(n) || n <= 0) return null;
      out.push(n);
    } else if (range.length === 2) {
      const a = Number(range[0]);
      const b = Number(range[1]);
      if (!Number.isInteger(a) || !Number.isInteger(b) || a <= 0 || b < a) return null;
      for (let n = a; n <= b; n++) out.push(n);
    } else {
      return null;
    }
  }
  return out.length ? out : null;
}

// "85% • Tier 1" → 1 ; "Pending poll • Tier TBD" → null
export function tierFromTag(tag) {
  const m = /Tier\s+(\d)/.exec(tag || "");
  return m ? parseInt(m[1], 10) : null;
}
