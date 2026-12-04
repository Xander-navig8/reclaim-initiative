import React, { useMemo, useState } from "react";
import { T } from "../../styles/theme.js";
import { fmtUsd, fmtScore } from "../../data/accountability/score.js";
import { leanKey, NOT_COUNTED_KINDS } from "../../data/accountability/moneymap.js";
import { LEAN_COLOR, Pill, mono, card } from "./ui.jsx";

const COLS = ["Where money starts", "PACs, super PACs, parties, conduits", "Members of Congress"];

/** List view of the same nodes and links (mobile, and an accessible alternative). */
export default function MoneyMapList({ nodes, links, onSelectNode, onSelectLink, selectedId }) {
  const [open, setOpen] = useState({});
  const byCol = useMemo(() => {
    const cols = [[], [], []];
    nodes.forEach((n) => cols[n.column].push(n));
    cols[2].sort((a, b) => (b.score_default || 0) - (a.score_default || 0));
    cols[0].sort((a, b) => (b.usd_out || 0) - (a.usd_out || 0));
    cols[1].sort((a, b) => (b.usd_out || 0) - (a.usd_out || 0));
    return cols;
  }, [nodes]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 18, minWidth: 0 }}>
      {byCol.map((col, ci) => (
        <section key={ci} style={{ minWidth: 0 }}>
          <div style={{ ...mono, color: T.muted, fontWeight: 800, marginBottom: 8 }}>{COLS[ci]} · {col.length}</div>
          <div style={{ ...card, overflow: "hidden" }}>
            {col.length === 0 && <div style={{ padding: 14, fontSize: 13, color: T.muted }}>None in this view.</div>}
            {col.map((n) => {
              const mine = links.filter((l) => l.srcNode.id === n.id || l.dstNode.id === n.id).sort((a, b) => (b.usd || 0) - (a.usd || 0));
              const isOpen = !!open[n.id];
              const color = LEAN_COLOR[leanKey(n)];
              return (
                <div key={n.id} style={{ borderBottom: `1px solid ${T.border}` }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 12px", minWidth: 0 }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: color, flexShrink: 0 }} />
                    <button type="button" onClick={() => onSelectNode(n)} style={{ flex: 1, background: "none", border: "none", textAlign: "left", color: selectedId === n.id ? T.gold : T.text, fontSize: 13, fontWeight: 700, padding: 0, cursor: "pointer", minWidth: 0 }}>
                      <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{n.name}</div>
                      <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontMono, fontWeight: 500 }}>
                        {n.column === 2 ? `${n.party}-${n.state} · score ${fmtScore(n.score_default)}` : `${n.sector || n.type} · out ${fmtUsd(n.usd_out)}`}
                      </div>
                    </button>
                    <button type="button" onClick={() => setOpen((o) => ({ ...o, [n.id]: !isOpen }))} aria-expanded={isOpen} style={{ background: "none", border: `1px solid ${T.border}`, color: T.muted, borderRadius: 4, padding: "4px 8px", fontSize: 13, fontFamily: T.fontSans, cursor: "pointer" }}>
                      {mine.length} link{mine.length === 1 ? "" : "s"} {isOpen ? "▲" : "▼"}
                    </button>
                  </div>
                  {isOpen && (
                    <ul style={{ listStyle: "none", margin: 0, padding: "0 12px 10px 32px", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 6 }}>
                      {mine.map((l) => {
                        const other = l.srcNode.id === n.id ? l.dstNode : l.srcNode;
                        const dir = l.srcNode.id === n.id ? "→" : "←";
                        return (
                          <li key={l.id}>
                            <button type="button" onClick={() => onSelectLink(l)} style={{ width: "100%", background: T.bg, border: `1px ${l.kind === "ie_against" || l.kind === "curated_lead" ? "dashed" : "solid"} ${l.kind === "ie_against" ? T.redText : T.border}`, borderRadius: 4, padding: "6px 10px", textAlign: "left", color: T.textDim, fontSize: 13, cursor: "pointer", display: "flex", gap: 8, alignItems: "center" }}>
                              <span style={{ color: T.muted }}>{dir}</span>
                              <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{other.name}</span>
                              <span style={{ fontFamily: T.fontSans, fontSize: 13, color: NOT_COUNTED_KINDS.has(l.kind) ? T.redText : T.muted, flexShrink: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "40%" }}>{l.kindLabel}</span>
                              <span style={{ fontFamily: T.fontMono, fontWeight: 800, color: T.text }}>{l.usd != null ? fmtUsd(l.usd) : "—"}</span>
                            </button>
                          </li>
                        );
                      })}
                      {mine.some((l) => l.kind === "ie_against") && <li><Pill color={T.redText}>Spending against is never counted</Pill></li>}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
