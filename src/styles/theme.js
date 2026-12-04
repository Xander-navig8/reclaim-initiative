export const T = {
  bg: "#0B1220",
  bg2: "#0F1830",
  surface: "#131C2E",
  surface2: "#1A2540",
  border: "rgba(255,255,255,0.08)",
  borderStrong: "rgba(255,255,255,0.16)",

  text: "#F5F1E8",
  textDim: "#C8CEDB",
  muted: "#8B96AB",

  // Tri-color brand palette — Yellow / Red / Blue (incorporates all parties)
  // The Reclaim brand color is yellow; red and blue are equal-weight accents.
  yellow: "#F4C430",
  yellowHi: "#FFD84D",
  yellowDim: "#7A6526",

  red: "#E63946",
  redHi: "#F25762",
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
  crimsonHi: "#F25762",

  steel: "#3B82F6",
  // sage previously meant "positive trend" — re-aliased to blue so it stays
  // semantic without breaking existing usages.
  sage: "#3B82F6",

  white: "#FFFFFF",
  black: "#000000",

  shadow: "0 24px 48px -16px rgba(0,0,0,0.5)",
  shadowSm: "0 4px 16px rgba(0,0,0,0.35)",

  fontSans:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  fontDisplay:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  fontMono:
    "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
};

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
