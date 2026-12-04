import React, { useMemo, useState } from "react";
import { T } from "../../styles/theme.js";
import { nodeRadius, linkWidth, leanKey, edgeUsd } from "../../data/accountability/moneymap.js";
import { LEAN_COLOR } from "./ui.jsx";

const W = 1000;
const COL_X = [190, 500, 810];
const ROW_H = 24;
const TOP = 36;

export const KIND_STYLE = {
  direct: { stroke: T.yellow, dash: null, opacity: 0.55 },
  earmarked_conduit: { stroke: "#9AC4FF", dash: null, opacity: 0.5 },
  ie_for: { stroke: "#7DD3A3", dash: null, opacity: 0.5 },
  ie_against: { stroke: T.red, dash: "3 4", opacity: 0.8 },
  donor_gift: { stroke: "#F5F1E8", dash: null, opacity: 0.35 },
  pass_through: { stroke: "#C8CEDB", dash: "8 4", opacity: 0.35 },
  sponsor: { stroke: "#A78BFA", dash: "2 3", opacity: 0.45 },
  coordinated: { stroke: "#F08A4B", dash: null, opacity: 0.5 },
  comm_cost: { stroke: "#F08A4B", dash: "6 3", opacity: 0.45 },
  other: { stroke: T.muted, dash: null, opacity: 0.35 },
  curated_fact: { stroke: "#C8CEDB", dash: null, opacity: 0.5 },
  curated_lead: { stroke: T.muted, dash: "4 4", opacity: 0.6 },
};

function truncate(s, n) {
  const str = String(s || "");
  return str.length > n ? `${str.slice(0, n - 1)}…` : str;
}

function titleCase(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase())
    .replace(/\b(Pac|Llc|Inc|Dba|Afp|Nrcc|Dccc|Hmp|Seiu|Ibew|Aipac|Udp|Usa|Us)\b/g, (m) => m.toUpperCase());
}

/**
 * Three-column SVG: where money starts | PACs & committees | members.
 * `nodes` = decoded nodes to draw; `links` = [{ id, srcNode, dstNode, kind, usd, width, style, data }].
 */
export default function MoneyMapCanvas({ nodes, links, sizeBy, cycle, selectedId, onSelectNode, onSelectLink, highlightId }) {
  const [hover, setHover] = useState(null);

  const layout = useMemo(() => {
    const cols = [[], [], []];
    nodes.forEach((n) => cols[n.column].push(n));
    cols[2].sort((a, b) => (b.score_default || 0) - (a.score_default || 0) || a.name.localeCompare(b.name));
    cols[0].sort((a, b) => (b.usd_out || 0) - (a.usd_out || 0) || a.name.localeCompare(b.name));
    cols[1].sort((a, b) => (b.usd_out || 0) - (a.usd_out || 0) || a.name.localeCompare(b.name));
    const pos = new Map();
    const maxRows = Math.max(1, ...cols.map((c) => c.length));
    const height = TOP + maxRows * ROW_H + 40;
    cols.forEach((col, ci) => {
      // Centre shorter columns vertically.
      const offset = ((maxRows - col.length) * ROW_H) / 2;
      col.forEach((n, i) => pos.set(n.id, { x: COL_X[ci], y: TOP + offset + i * ROW_H + ROW_H / 2 }));
    });
    return { cols, pos, height };
  }, [nodes]);

  const { pos, height } = layout;

  return (
    <svg
      viewBox={`0 0 ${W} ${height}`}
      width="100%"
      style={{ display: "block", minHeight: 320, background: T.bg, borderRadius: 8 }}
      role="img"
      aria-label="Money map: donors on the left, PACs and committees in the middle, members of Congress on the right"
    >
      <defs>
        <filter id="mm-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Column headers */}
      {["Where money starts", "PACs, super PACs, parties, conduits", "Members of Congress"].map((label, i) => (
        <text key={label} x={COL_X[i]} y={18} textAnchor="middle" fill={T.muted} fontFamily={T.fontMono} fontSize={10} letterSpacing="0.16em">
          {label.toUpperCase()}
        </text>
      ))}

      {/* Links */}
      <g>
        {links.map((l) => {
          const a = pos.get(l.srcNode.id);
          const b = pos.get(l.dstNode.id);
          if (!a || !b) return null;
          const mx = (a.x + b.x) / 2;
          const d = `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
          const st = l.style;
          const isHot = hover === l.id || (highlightId && (l.srcNode.id === highlightId || l.dstNode.id === highlightId));
          const dim = highlightId && !isHot;
          return (
            <g key={l.id}>
              {/* wide invisible hit area */}
              <path d={d} fill="none" stroke="transparent" strokeWidth={Math.max(10, l.width + 8)} style={{ cursor: "pointer" }}
                onMouseEnter={() => setHover(l.id)} onMouseLeave={() => setHover(null)} onClick={() => onSelectLink(l)}>
                <title>{l.title}</title>
              </path>
              <path
                d={d}
                fill="none"
                stroke={st.stroke}
                strokeWidth={isHot ? l.width + 1.2 : l.width}
                strokeDasharray={st.dash || undefined}
                strokeLinecap="round"
                opacity={dim ? st.opacity * 0.25 : isHot ? Math.min(1, st.opacity + 0.35) : st.opacity}
                pointerEvents="none"
              />
              {l.kind === "ie_against" && isHot && (
                <text x={mx} y={(a.y + b.y) / 2 - 6} textAnchor="middle" fill={T.red} fontFamily={T.fontMono} fontSize={9} letterSpacing="0.1em" pointerEvents="none">
                  SPENDING AGAINST — NOT COUNTED
                </text>
              )}
              {l.kind === "curated_lead" && isHot && (
                <text x={mx} y={(a.y + b.y) / 2 - 6} textAnchor="middle" fill={T.muted} fontFamily={T.fontMono} fontSize={9} letterSpacing="0.1em" pointerEvents="none">
                  UNVERIFIED LEAD — NOT A FINDING
                </text>
              )}
            </g>
          );
        })}
      </g>

      {/* Nodes */}
      <g>
        {nodes.map((n) => {
          const p = pos.get(n.id);
          if (!p) return null;
          const r = nodeRadius(n, sizeBy);
          const color = LEAN_COLOR[leanKey(n)];
          const selected = selectedId === n.id;
          const labelRight = n.column !== 0;
          const label = n.column === 2 ? n.name : titleCase(n.name);
          const maxChars = n.column === 1 ? 40 : 28;
          const sub = n.column === 2 ? `${n.party || ""}${n.state ? `-${n.state}` : ""} · ${n.score_default != null ? n.score_default.toFixed(1) : "—"}` : null;
          return (
            <g key={n.id} style={{ cursor: "pointer" }} onClick={() => onSelectNode(n)} onMouseEnter={() => setHover(`n:${n.id}`)} onMouseLeave={() => setHover(null)}>
              <title>{n.name}{n.column === 2 && n.score_default != null ? ` — score ${n.score_default}` : ""}</title>
              <circle cx={p.x} cy={p.y} r={r + 4} fill="transparent" />
              <circle
                cx={p.x}
                cy={p.y}
                r={r}
                fill={color}
                fillOpacity={n.synthetic ? 0.35 : 0.85}
                stroke={selected ? T.gold : n.synthetic ? color : "rgba(0,0,0,0.5)"}
                strokeWidth={selected ? 2.5 : 1}
                strokeDasharray={n.synthetic ? "2 2" : undefined}
                filter={selected ? "url(#mm-glow)" : undefined}
              />
              <text
                x={labelRight ? p.x + r + 6 : p.x - r - 6}
                y={p.y + 3.5}
                textAnchor={labelRight ? "start" : "end"}
                fill={selected ? T.gold : T.text}
                fontFamily={T.fontSans}
                fontSize={n.column === 1 ? 10 : 11}
                fontWeight={n.column === 2 ? 700 : 500}
              >
                {truncate(label, maxChars)}
                {sub && (
                  <tspan fill={T.muted} fontFamily={T.fontMono} fontSize={9}>
                    {"  "}{sub}
                  </tspan>
                )}
              </text>
            </g>
          );
        })}
      </g>

      {nodes.length === 0 && (
        <text x={W / 2} y={height / 2} textAnchor="middle" fill={T.muted} fontFamily={T.fontMono} fontSize={12} letterSpacing="0.1em">
          NOTHING MATCHES THE CURRENT FILTERS
        </text>
      )}
    </svg>
  );
}

export function buildLinkTitle(l) {
  const usd = l.usd != null ? `$${Math.round(l.usd).toLocaleString("en-US")}` : "";
  return `${l.srcNode.name} → ${l.dstNode.name}: ${l.kindLabel}${usd ? ` ${usd}` : ""}`;
}

export { edgeUsd, linkWidth };
