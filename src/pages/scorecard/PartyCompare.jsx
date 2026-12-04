import React from "react";
import { T, textTone } from "../../styles/theme.js";
import { SHOW_PROPOSED_METHOD } from "../../data/accountability/config.js";
import { fmtScore } from "../../data/accountability/score.js";

// Means and medians are published to two decimals (e.g. D 8.63 / R 9.06).
const fmt2 = (n) => (n == null || Number.isNaN(Number(n)) ? "—" : Number(n).toFixed(2));
import { mono, card } from "../../components/accountability/ui.jsx";

const SCENARIO_LABEL = {
  revised_default: "What the site shows (revised Dec 4, 2026)",
  revised_plus_votes_on: "With the old vote component switched on",
  nov27_published: "Nov 27 published (before the revision)",
  proposed_under_review: "Proposed method (under review, not adopted)",
};

/**
 * R vs D comparison from party_compare.json. `scope` is "current" | "all".
 * `scenarios` chooses which rows to show (changelog adds nov27_published).
 */
export default function PartyCompare({ data, scope = "current", scenarios, compact = false }) {
  if (!data) return null;
  const group = scope === "all" ? data.all_978 : data.current_only;
  if (!group) return null;
  const rows = scenarios || ["revised_default", "revised_plus_votes_on", ...(SHOW_PROPOSED_METHOD ? ["proposed_under_review"] : [])];
  const scopeLabel = scope === "all" ? "Everyone who served since 2015 (978)" : "Current members (539)";

  return (
    <div style={{ ...card, padding: compact ? 16 : 22, height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "baseline" }}>
        <div style={{ ...mono, color: T.gold, fontWeight: 800 }}>Republicans vs. Democrats · {scopeLabel}</div>
        <div style={{ fontSize: 13, color: T.muted }}>Independents and one Libertarian are shown as counts only.</div>
      </div>

      <div style={{ display: "grid", gap: 18, marginTop: 16 }}>
        {rows.map((key) => {
          const s = group[key];
          if (!s) return null;
          return <ScenarioRow key={key} label={SCENARIO_LABEL[key] || key} s={s} compact={compact} />;
        })}
      </div>

      <p style={{ margin: "auto 0 0", paddingTop: 16, fontSize: 13, color: T.muted, lineHeight: 1.55 }}>
        Same code for every member. Means include zeros. Ties at the top-N cut-off can move a count by one.
      </p>
    </div>
  );
}

function ScenarioRow({ label, s, compact }) {
  const R = s.R || {};
  const D = s.D || {};
  const I = s.I || null;
  return (
    <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 14 }}>
      <div style={{ fontSize: 13, fontWeight: 800, color: T.text, marginBottom: 10 }}>{label}</div>
      <div style={{ display: "grid", gridTemplateColumns: compact ? "minmax(0, 1fr)" : "minmax(0, 1.2fr) minmax(0, 1fr)", gap: 18, alignItems: "start" }}>
        <BarGroups R={R} D={D} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
          {["top20", "top50", "top100"].map((k) => (
            <div key={k} style={{ background: T.bg, border: `1px solid ${T.border}`, borderRadius: 6, padding: "10px 10px" }}>
              <div style={{ ...mono, color: T.muted, fontSize: 13 }}>{k.replace("top", "Top ")}</div>
              <div style={{ fontFamily: T.fontMono, fontSize: 14, fontWeight: 800, marginTop: 4, display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span style={{ color: textTone(T.red) }}>R {s[k]?.R ?? 0}</span>
                <span style={{ color: textTone(T.blue) }}>D {s[k]?.D ?? 0}</span>
                {s[k]?.I != null && <span style={{ color: T.yellow }}>I {s[k].I}</span>}
              </div>
            </div>
          ))}
          <div style={{ gridColumn: "1 / -1", fontSize: 13, color: T.muted, fontFamily: T.fontMono }}>
            n: R {R.n ?? "—"} · D {D.n ?? "—"}{I ? ` · I ${I.n} (mean ${fmt2(I.mean)})` : ""}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Two simple bar groups (mean, median) in SVG. */
function BarGroups({ R, D }) {
  const W = 420;
  const H = 96;
  const padL = 56;
  const padR = 48;
  const max = Math.max(1, R.mean || 0, D.mean || 0, R.median || 0, D.median || 0) * 1.15;
  const groups = [
    { label: "Mean", r: R.mean, d: D.mean },
    { label: "Median", r: R.median, d: D.median },
  ];
  const barH = 14;
  const gap = 4;
  const groupH = barH * 2 + gap + 16;
  const scale = (v) => ((Number(v) || 0) / max) * (W - padL - padR);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label={`Mean R ${fmt2(R.mean)}, D ${fmt2(D.mean)}; median R ${fmt2(R.median)}, D ${fmt2(D.median)}`} style={{ display: "block", maxWidth: W }}>
      {groups.map((g, gi) => {
        const y0 = gi * groupH + 6;
        return (
          <g key={g.label}>
            <text x={0} y={y0 + barH + 2} fill={T.muted} fontFamily={T.fontSans} fontSize={13} letterSpacing="0.06em">{g.label.toUpperCase()}</text>
            <rect x={padL} y={y0} width={scale(g.r)} height={barH} rx={2} fill={T.red} opacity={0.9} />
            <text x={padL + scale(g.r) + 6} y={y0 + barH - 3} fill={T.text} fontFamily={T.fontMono} fontSize={13} fontWeight={700}>R {fmt2(g.r)}</text>
            <rect x={padL} y={y0 + barH + gap} width={scale(g.d)} height={barH} rx={2} fill={T.blue} opacity={0.9} />
            <text x={padL + scale(g.d) + 6} y={y0 + barH * 2 + gap - 3} fill={T.text} fontFamily={T.fontMono} fontSize={13} fontWeight={700}>D {fmt2(g.d)}</text>
          </g>
        );
      })}
    </svg>
  );
}
