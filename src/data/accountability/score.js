// Pure scoring helpers for the Corruption Score. No React.
import { DEFAULT_COMPONENTS, COMPONENT_ORDER } from "./config.js";

export function isDefaultSet(enabled) {
  const a = [...enabled].sort().join(",");
  const b = [...DEFAULT_COMPONENTS].sort().join(",");
  return a === b;
}

// The published total is score_default. When the default set is on, show it as
// is. When the default parts are all on and extra parts (V, L, W) are added,
// add them to the published total so the base number matches what is
// published (the default parts sum to within ~0.7 of score_default because of
// rounding and the 0 floor). Only when a default part is switched off do we
// fall back to the plain sum of the enabled components (0 floor, 1 decimal).
export function computeScore(row, enabled) {
  if (!row) return 0;
  if (isDefaultSet(enabled)) return Number(row.score_default ?? 0);
  const comps = row.components || {};
  const hasAllDefaults = DEFAULT_COMPONENTS.every((k) => enabled.includes(k));
  if (hasAllDefaults) {
    let extra = 0;
    for (const k of enabled) if (!DEFAULT_COMPONENTS.includes(k)) extra += Number(comps[k] || 0);
    return Math.max(0, Math.round((Number(row.score_default ?? 0) + extra) * 10) / 10);
  }
  let sum = 0;
  for (const k of enabled) sum += Number(comps[k] || 0);
  return Math.max(0, Math.round(sum * 10) / 10);
}

export function fmtScore(n) {
  if (n == null || Number.isNaN(Number(n))) return "—";
  return Number(n).toFixed(1);
}

export function fmtUsd(n) {
  if (n == null) return "—";
  const v = Number(n);
  if (!Number.isFinite(v)) return "—";
  if (Math.abs(v) >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (Math.abs(v) >= 1e6) return `$${(v / 1e6).toFixed(2)}M`;
  if (Math.abs(v) >= 1e3) return `$${Math.round(v / 1e3)}K`;
  return `$${Math.round(v).toLocaleString("en-US")}`;
}

export function fmtUsdFull(n) {
  if (n == null) return "—";
  return `$${Math.round(Number(n)).toLocaleString("en-US")}`;
}

export function orderedComponents(keys) {
  return COMPONENT_ORDER.filter((k) => keys.includes(k));
}

export function partyColorKey(party) {
  if (party === "R") return "red";
  if (party === "D") return "blue";
  return "yellow";
}

export function initials(name) {
  if (!name) return "?";
  const parts = String(name)
    .replace(/[,"]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .filter((p) => !/^(jr\.?|sr\.?|iii|ii|iv)$/i.test(p));
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Official-record rows must be shown in the record's own words: we never
// shorten the text. This helper only extracts a status word for a badge.
export function recordStatusWord(text) {
  const t = String(text || "").toLowerCase();
  if (/pleaded guilty|plea/.test(t)) return "pleaded guilty";
  if (/convicted|conviction/.test(t) && /reversed|vacated/.test(t)) return "conviction reversed";
  if (/convicted/.test(t)) return "convicted";
  if (/pardon/.test(t)) return "pardoned";
  if (/dismissed|cleared|declined/.test(t)) return "dismissed/cleared";
  if (/indict/.test(t)) return "indicted (allegation)";
  if (/reprimand|censure|fine/.test(t)) return "sanction";
  if (/finding of violation|found .* violation/.test(t)) return "ethics finding";
  if (/referral|subcommittee/.test(t)) return "referral (not a finding)";
  return "record";
}
