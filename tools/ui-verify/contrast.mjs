// WCAG 2.x contrast for every text/background pair the redesign introduces
// (tokens.css). Threshold 4.5:1 for normal text, 3:1 for large (≥24px or
// bold ≥18.66px). Exits non-zero if any pair fails its threshold.
const C = {
  ink900: "#0B1220", ink800: "#0F1830", ink700: "#131C2E", ink600: "#1A2540",
  paper: "#F6F1E7", paper2: "#EDE6D6", white: "#FFFFFF",
  text: "#F5F1E8", textDim: "#C8CEDB", muted: "#8B96AB",
  gold: "#F4C430", goldHi: "#FFD84D", goldInk: "#7A5C00",
  red: "#E63946", redText: "#F25762", redInk: "#B3202C",
  blue: "#3B82F6", blueText: "#5A9BFB", blueInk: "#1F4FB5",
  tier1: "#F4C430", tier2: "#C79B22", tier3: "#8A6D1E", tier4: "#52451F", tierGreen: "#4FC18B",
  pillarSlate: "#9FB0CC", paperDim: "#2A3448", paperMuted: "#5B6577",
};
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// [label, fg, bg, large?]
const PAIRS = [
  ["body text on page (dark)", C.text, C.ink900],
  ["dim text on card (dark)", C.textDim, C.ink700],
  ["muted labels on card (dark)", C.muted, C.ink700],
  ["muted labels on raised (dark)", C.muted, C.ink600],
  ["gold text on page (dark)", C.gold, C.ink900],
  ["gold text on card (dark)", C.gold, C.ink700],
  ["red-text on card (dark)", C.redText, C.ink700],
  ["red-text on page (dark)", C.redText, C.ink900],
  ["blue-text on card (dark)", C.blueText, C.ink700],
  ["ink on gold (buttons, badges, tier 1/2 number tiles)", C.ink900, C.gold],
  ["ink on tier-2", C.ink900, C.tier2],
  ["cream text in outlined tier-3/4 badge (on card)", C.text, C.ink700],
  ["red-text outlined badge (Re-Anchored) on page", C.redText, C.ink900],
  ["ink on pillar slate icon", C.ink900, C.pillarSlate],
  ["ink on pillar blue icon (large/icon only)", C.ink900, C.blue, true],
  ["ink on pillar red icon (large/icon only)", C.ink900, C.red, true],
  ["tier-green text on card", C.tierGreen, C.ink700],
  ["slate pillar text on page", C.pillarSlate, C.ink900],
  ["ink on paper (paper mode)", C.ink900, C.paper],
  ["paper dim text on paper", C.paperDim, C.paper],
  ["paper muted text on paper", C.paperMuted, C.paper],
  ["paper muted text on white card", C.paperMuted, C.white],
  ["gold-ink on paper", C.goldInk, C.paper],
  ["gold-ink on white card", C.goldInk, C.white],
  ["red-ink on paper", C.redInk, C.paper],
  ["red-ink on white card", C.redInk, C.white],
  ["blue-ink on paper", C.blueInk, C.paper],
  ["blue-ink on white card", C.blueInk, C.white],
  ["ink on gold (paper-mode novelty/tier chip)", C.ink900, C.gold],
  ["gold-ink on gold tint? n/a", C.goldInk, C.gold, true],
];
let fail = 0;
const rows = ["| pair | fg | bg | ratio | need | ok |", "|---|---|---|---|---|---|"];
for (const [label, fg, bg, large] of PAIRS) {
  const r = ratio(fg, bg);
  const need = large ? 3 : 4.5;
  const ok = r >= need;
  if (!ok) fail++;
  rows.push(`| ${label} | ${fg} | ${bg} | ${r.toFixed(2)}:1 | ${need}:1 | ${ok ? "ok" : "FAIL"} |`);
}
console.log(rows.join("\n"));
console.log(`\n${fail} failing pairs`);
process.exit(fail ? 1 : 0);
