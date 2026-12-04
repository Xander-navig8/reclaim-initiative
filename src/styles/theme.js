export const T = {
  bg: "#0B1220",
  bg2: "#0F1830",
  surface: "#131C2E",
  surface2: "#1A2540",
  border: "rgba(255,255,255,0.08)",
  borderStrong: "rgba(255,255,255,0.16)",

  text: "#F5F1E8",
  // Readability pass (Dec 2026): body ≥ 7:1 and muted ≥ 4.5:1 on every dark
  // surface (textDim 11.5:1, muted 7.3:1 on surface2). Mirrors tokens.css.
  textDim: "#DBE0EA",
  muted: "#AAB4C8",

  // Tri-color brand palette — Yellow / Red / Blue (incorporates all parties)
  // The Reclaim brand color is yellow; red and blue are equal-weight accents.
  yellow: "#F4C430",
  yellowHi: "#FFD84D",
  yellowDim: "#7A6526",

  red: "#E63946",
  redHi: "#F7646E",
  redDim: "#7A1F26",

  blue: "#3B82F6",
  blueHi: "#5A9BFB",
  blueDim: "#1F4480",

  // Reserved for the Favorability tier legend (source uses Green/Yellow/Red).
  // Used only for tier coloring — never in body copy or party-color charts.
  green: "#4FC18B",
  greenHi: "#6FD9A8",

  // Backwards-compatible aliases — all existing T.gold / T.crimson / T.steel
  // usages now resolve to the new tri-color palette.
  gold: "#F4C430",
  goldHi: "#FFD84D",
  goldDim: "#7A6526",

  crimson: "#E63946",
  crimsonHi: "#F7646E",

  steel: "#3B82F6",
  // sage previously meant "positive trend" — re-aliased to blue so it stays
  // semantic without breaking existing usages.
  sage: "#3B82F6",

  white: "#FFFFFF",
  black: "#000000",

  shadow: "0 24px 48px -16px rgba(0,0,0,0.5)",
  shadowSm: "0 4px 16px rgba(0,0,0,0.35)",

  // Self-hosted variable fonts (src/styles/fonts.css). Names mirror tokens.css.
  fontSans:
    "'Inter Variable', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  // Headlines: Archivo 800–900, wdth 87 (see the h1/h2/.display rules in
  // base.css + components.css). Replaced Fraunces (serif) in Dec 2026.
  fontDisplay: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif",
  fontMono:
    "'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",

  // ── December 2026 "Public Ledger" tokens (additive; mirrors tokens.css) ──
  // fontSerif (Fraunces) removed in the Dec 2026 readability pass; use
  // fontDisplay for headlines.
  ink950: "#070B15",
  ink900: "#0B1220",
  ink800: "#0F1830",
  ink700: "#131C2E",
  ink600: "#1A2540",
  paper: "#F6F1E7",
  paper2: "#EDE6D6",
  rule: "#D8CFBB",

  // Text-safe party tones: use these (not red/blue fills) for text under 24px.
  redText: "#F7646E",
  redInk: "#B3202C",
  blueText: "#5A9BFB",
  blueInk: "#1F4FB5",
  goldInk: "#7A5C00",

  // Favorability tier ramp — tiles/bars only.
  tier1: "#F4C430",
  tier2: "#C79B22",
  tier3: "#8A6D1E",
  tier4: "#52451F",
  tierGreen: "#4FC18B",

  // Five distinct pillar hues (Home chips, /five-pillar-test).
  pillarFreedom: "#E63946",
  pillarFinances: "#F4C430",
  pillarHealth: "#3B82F6",
  pillarTransparency: "#F5F1E8",
  pillarSmallerGov: "#9FB0CC",

  // Theme-aware CSS variables for components that must follow paper mode.
  vBg: "var(--bg)",
  vBg2: "var(--bg-2)",
  vSurface: "var(--surface)",
  vSurface2: "var(--surface-2)",
  vBorder: "var(--border)",
  vBorderStrong: "var(--border-strong)",
  vText: "var(--fg)",
  vTextDim: "var(--fg-dim)",
  vMuted: "var(--fg-muted)",
  vAccent: "var(--accent)",
  vAccentFg: "var(--accent-fg)",
  vRedText: "var(--red-fg)",
  vBlueText: "var(--blue-fg)",
};

// Pillar hue lookup by pillar name (names as they appear in the data/UI).
export const PILLAR_COLORS = {
  Freedom: T.pillarFreedom,
  "Household Finances": T.pillarFinances,
  "Public Health": T.pillarHealth,
  Transparency: T.pillarTransparency,
  "Smaller Government": T.pillarSmallerGov,
};

// Text-safe tone for a tri-colour fill (use for text under 24px on dark).
export const TRI_TEXT = [T.redText, T.gold, T.blueText];
export function textTone(color) {
  if (color === T.red) return T.redText;
  if (color === T.blue) return T.blueText;
  return color;
}

// Tier number → ramp colour (favorability tiles/bars only; "TBD" → null).
export function tierColor(tier) {
  const n = parseInt(tier, 10);
  return [null, T.tier1, T.tier2, T.tier3, T.tier4][n] || null;
}

// Tri-color rotation — used to assign R / Y / B accents in equal weight
// across the 12 Reclamations and other repeating elements.
export const TRI = [T.red, T.yellow, T.blue];

export const TAGLINE = "Reclaim Our Country.";
export const SLOGAN = "Reclaim Our Country.";
// Chapter 56's thesis — retained as a supporting sub-line beneath the primary
// tagline (was the primary tagline prior to Jul 2026).
export const THESIS = "A Government You Own \u2014 Not One That Owns You.";
export const INITIATIVE_NAME = "THE RECLAIM INITIATIVE";
export const PARTY_YEAR = "";
