import React, { useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../../styles/theme.js";
import { PAC_GIFT_NOTE, PASS_THROUGH_NOTE } from "../../data/accountability/config.js";
import { fmtUsd, fmtUsdFull, fmtScore } from "../../data/accountability/score.js";
import { KIND_LABEL, committeeUrl, NOT_COUNTED_KINDS } from "../../data/accountability/moneymap.js";
import { GradeBadge, Pill, ExternalLink, Btn, Notice, mono, card, LEAN_COLOR } from "./ui.jsx";
import { leanKey } from "../../data/accountability/moneymap.js";

const TYPE_LABEL = {
  member: "Member of Congress",
  committee: "FEC committee",
  person: "Individual donor",
  "donor organization": "Organization donor",
  company: "Company (PAC sponsor)",
};

function Row({ k, v, title }) {
  if (v == null || v === "") return null;
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 13, padding: "6px 0", borderTop: `1px solid ${T.border}` }} title={title}>
      <span style={{ color: T.muted }}>{k}</span>
      <span style={{ color: T.text, textAlign: "right", fontFamily: T.fontSans, fontSize: 14, fontVariantNumeric: "tabular-nums" }}>{v}</span>
    </div>
  );
}

export function DrawerShell({ title, subtitle, onClose, children }) {
  return (
    <aside
      role="dialog"
      aria-label={title}
      style={{
        ...card,
        position: "sticky",
        top: 96,
        maxHeight: "calc(100vh - 120px)",
        overflow: "auto",
        padding: 18,
        boxShadow: T.shadowSm,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 900, color: T.text, lineHeight: 1.25, wordBreak: "break-word" }}>{title}</div>
          {subtitle && <div style={{ ...mono, color: T.muted, marginTop: 4 }}>{subtitle}</div>}
        </div>
        <button type="button" onClick={onClose} aria-label="Close" style={{ background: "none", border: `1px solid ${T.border}`, color: T.muted, width: 30, height: 30, borderRadius: 4, cursor: "pointer", flexShrink: 0 }}>✕</button>
      </div>
      <div style={{ marginTop: 12 }}>{children}</div>
    </aside>
  );
}

/** Node drawer: donor / PAC / member details, plus the links to it in this view. */
export function NodeDrawer({ node, links, onClose, onExpand, expanded, allEdgesTable, onLoadAll, loadingAll, cycle, sizeBy, methodology }) {
  const [showTable, setShowTable] = useState(false);
  const color = LEAN_COLOR[leanKey(node)];
  const isMember = node.column === 2;
  const inView = links.filter((l) => l.srcNode.id === node.id || l.dstNode.id === node.id);
  const counted = inView.filter((l) => !NOT_COUNTED_KINDS.has(l.kind) && !l.curated);
  const against = inView.filter((l) => l.kind === "ie_against");
  const totalCounted = counted.reduce((s, l) => s + (l.usd || 0), 0);

  return (
    <DrawerShell
      title={node.name}
      subtitle={`${TYPE_LABEL[node.type] || node.type || "Node"}${node.sector ? ` · ${node.sector}` : ""}${node.synthetic ? " · hand-graded network node" : ""}`}
      onClose={onClose}
    >
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: color, display: "inline-block" }} />
        {isMember && <Pill color={color}>{node.party}{node.state ? `-${node.state}` : ""} · {node.chamber} · {node.status}</Pill>}
        {!isMember && node.pct_to_D != null && (
          <Pill color={color}>{Math.round((node.pct_to_D || 0) * 100)}% to D · {Math.round((node.pct_to_R || 0) * 100)}% to R</Pill>
        )}
        {!isMember && node.pct_to_D == null && !node.synthetic && <Pill color={T.muted}>no mapped flows</Pill>}
      </div>

      <div style={{ marginTop: 10 }}>
        {isMember ? (
          <>
            <Row k="Corruption Score" v={fmtScore(node.score_default)} />
            <div style={{ marginTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link to={`/scorecard/member/${node.bioguide}`} style={{ color: T.gold, fontWeight: 800, fontSize: 13 }}>Full profile →</Link>
            </div>
          </>
        ) : (
          <>
            <Row k="Mapped money out" v={fmtUsdFull(node.usd_out)} title="Sum of this node's itemized flows in the FEC layer (2024 + 2026 cycles)" />
            <Row k="Mapped money in" v={node.usd_in_mapped != null ? fmtUsdFull(node.usd_in_mapped) : null} />
            <Row k="Members reached" v={node.members_reached} />
            {node.score_current_formula != null && (
              <Row
                k="Derived donor score"
                v={`${fmtScore(node.score_current_formula)} (derived)`}
                title={methodology?.donor_node_score || "Derived from recipients' scores; partly circular."}
              />
            )}
            {node.conduct_A_prime_under_review != null && (
              <Row k="Conduct-only A′ (under review)" v={fmtScore(node.conduct_A_prime_under_review)} />
            )}
            {node.estimated_via_pass_through && node.usd_est_reaching_members != null && (
              <Notice color={T.muted} style={{ marginTop: 10, padding: "10px 12px" }}>
                <div style={{ fontFamily: T.fontMono, fontSize: 13, color: T.text }}>{fmtUsdFull(node.usd_est_reaching_members)} est. reaching members</div>
                <div style={{ fontSize: 13, marginTop: 4 }}>{PASS_THROUGH_NOTE}</div>
              </Notice>
            )}
            {sizeBy === "derived" && node.score_current_formula != null && (
              <div style={{ fontSize: 13, color: T.muted, marginTop: 8 }}>Circle size uses the derived donor score. {methodology?.donor_node_score}</div>
            )}
            {node.fec_url && (
              <div style={{ marginTop: 10, display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }}>
                <ExternalLink href={node.fec_url}>FEC committee page {node.fecId ? `(${node.fecId})` : ""}</ExternalLink>
              </div>
            )}
          </>
        )}
      </div>

      <div style={{ marginTop: 14 }}>
        <div style={{ ...mono, color: T.gold, fontWeight: 800 }}>Links in this view · {inView.length}</div>
        <div style={{ fontSize: 13, color: T.textDim, marginTop: 6 }}>
          Counted flows shown: <strong style={{ color: T.text, fontFamily: T.fontMono }}>{fmtUsd(totalCounted)}</strong>
          {against.length > 0 && (
            <span style={{ color: T.redText }}> · {against.length} spending-against link{against.length === 1 ? "" : "s"} shown separately, never summed</span>
          )}
        </div>
        <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>{PAC_GIFT_NOTE} A donor's own gift and a PAC's total are always separate numbers.</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
          {!expanded && !node.synthetic && (
            <Btn small variant="primary" onClick={() => onExpand(node)}>Expand: load its top 25 links</Btn>
          )}
          {expanded && !node.synthetic && (
            <Btn small onClick={() => { setShowTable((v) => !v); if (!allEdgesTable) onLoadAll(node); }} disabled={loadingAll}>
              {loadingAll ? "Loading…" : showTable ? "Hide all links" : "Show all links (table)"}
            </Btn>
          )}
        </div>
        {showTable && allEdgesTable && (
          <div style={{ marginTop: 10, maxHeight: 320, overflow: "auto", border: `1px solid ${T.border}`, borderRadius: 6 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ ...mono, color: T.muted, fontSize: 13, textAlign: "left" }}>
                  <th style={{ padding: "6px 8px", fontWeight: 700 }}>Counterparty</th>
                  <th style={{ padding: "6px 8px", fontWeight: 700 }}>Kind</th>
                  <th style={{ padding: "6px 8px", fontWeight: 700, textAlign: "right" }}>{cycle === "both" ? "Total" : cycle}</th>
                  <th style={{ padding: "6px 8px", fontWeight: 700 }}>Record</th>
                </tr>
              </thead>
              <tbody>
                {allEdgesTable.map((l, i) => {
                  const other = l.srcNode.id === node.id ? l.dstNode : l.srcNode;
                  return (
                    <tr key={i} style={{ borderTop: `1px solid ${T.border}`, color: l.kind === "ie_against" ? T.redText : T.textDim }}>
                      <td style={{ padding: "5px 8px" }}>{other.name}</td>
                      <td style={{ padding: "5px 8px", fontFamily: T.fontSans, fontSize: 13 }}>{l.kind.replace(/_/g, " ")}{l.kind === "ie_against" ? " (not counted)" : ""}</td>
                      <td style={{ padding: "5px 8px", textAlign: "right", fontFamily: T.fontMono, color: T.text }}>{fmtUsd(l.usd)}</td>
                      <td style={{ padding: "5px 8px" }}>{l.url ? <ExternalLink href={l.url}>FEC</ExternalLink> : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DrawerShell>
  );
}

/** Link drawer: every link opens here with its FEC or filing link. */
export function LinkDrawer({ link, onClose }) {
  const e = link.data;
  if (link.curated) {
    const c = e;
    return (
      <DrawerShell title={`${c.src_name || c.src} → ${c.dst_name || c.dst}`} subtitle={`Hand-graded link · ${c.display === "unverified_lead" ? "Unverified lead — not a finding" : "Fact (A/B, confirmed, money)"}`} onClose={onClose}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <GradeBadge grade={c.grade} letter={c.grade_letter} />
          <Pill color={c.status === "confirmed" ? T.blueText : T.muted}>{c.status}</Pill>
          <Pill color={c.display === "fact" ? T.textDim : T.muted}>{c.display.replace(/_/g, " ")}</Pill>
        </div>
        <div style={{ marginTop: 10 }}>
          <Row k="Relationship" v={c.type} />
          <Row k="Amount" v={c.amount_usd != null ? fmtUsdFull(c.amount_usd) : c.amount_raw || "—"} />
          <Row k="Date / cycle" v={c.date} />
          <Row k="From" v={`${c.src_name || c.src}${c.src_type ? ` (${c.src_type})` : ""}`} />
          <Row k="To" v={`${c.dst_name || c.dst}${c.dst_type ? ` (${c.dst_type})` : ""}`} />
        </div>
        <div style={{ marginTop: 10, fontSize: 13 }}>
          <ExternalLink href={c.source_url}>View source record</ExternalLink>
        </div>
        {c.display === "unverified_lead" && (
          <Notice color={T.muted} style={{ marginTop: 10, padding: "10px 12px" }}>
            Unverified lead — not a finding. Grade C or unconfirmed. Shown only because the “Show unverified leads” switch is on. Never scored.
          </Notice>
        )}
        <div style={{ fontSize: 13, color: T.muted, marginTop: 10 }}>{PAC_GIFT_NOTE}</div>
      </DrawerShell>
    );
  }

  const src = link.srcNode;
  const dst = link.dstNode;
  const cmte = dst.fecId || src.fecId;
  const against = link.kind === "ie_against";
  return (
    <DrawerShell title={`${src.name} → ${dst.name}`} subtitle={KIND_LABEL[link.kind] || link.kind} onClose={onClose}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <GradeBadge grade={e.grade} />
        <Pill color={T.blueText}>FEC itemized · fact</Pill>
        {against && <Pill color={T.redText}>Spending AGAINST — not counted</Pill>}
      </div>
      <div style={{ marginTop: 10 }}>
        <Row k="2024 cycle" v={fmtUsdFull(e.usd_2024)} />
        <Row k="2026 cycle (partial)" v={fmtUsdFull(e.usd_2026)} />
        {e.usd_other > 0 && <Row k="Other cycles" v={fmtUsdFull(e.usd_other)} />}
        <Row k="Total" v={fmtUsdFull(e.usd_2024 + e.usd_2026 + (e.usd_other || 0))} />
        <Row k="Filings" v={e.filings} />
        <Row k="FEC committee" v={cmte || "—"} />
      </div>
      <div style={{ marginTop: 10, display: "flex", gap: 12, flexWrap: "wrap", fontSize: 13 }}>
        {link.url && <ExternalLink href={link.url}>{String(e.filing_link || "").startsWith("img:") ? "Filing image" : "FEC query"}</ExternalLink>}
        {cmte && <ExternalLink href={committeeUrl(cmte)}>Committee page</ExternalLink>}
        {src.fecId && src.fecId !== cmte && <ExternalLink href={committeeUrl(src.fecId)}>Source committee</ExternalLink>}
        {dst.bioguide && <Link to={`/scorecard/member/${dst.bioguide}`} style={{ color: T.gold }}>Member profile →</Link>}
      </div>
      <p style={{ fontSize: 13, color: T.textDim, lineHeight: 1.55, marginTop: 12, marginBottom: 0 }}>
        {relationshipText(link)}
      </p>
      <div style={{ fontSize: 13, color: T.muted, marginTop: 8 }}>{PAC_GIFT_NOTE}</div>
    </DrawerShell>
  );
}

function relationshipText(l) {
  const s = l.srcNode.name;
  const d = l.dstNode.name;
  switch (l.kind) {
    case "direct": return `${s} made direct PAC contributions to ${d}'s committee (FEC Schedule B of the giver / Schedule A of the recipient).`;
    case "earmarked_conduit": return `${s} forwarded contributions earmarked by individual donors to ${d} (FEC 24T memo entries). The conduit is not the donor; the money came from the individuals it bundled.`;
    case "ie_for": return `${s} made independent expenditures supporting ${d}. This spending is not coordinated with the candidate and is not a contribution.`;
    case "ie_against": return `${s} made independent expenditures opposing ${d}. Spending against a candidate is drawn as a dotted red line and is never added to any total or score.`;
    case "donor_gift": return `${s} gave to ${d} (FEC itemized receipt). This is the donor's own gift; it is not a vote on how ${d} later spends it.`;
    case "pass_through": return `${s} transferred money to ${d} (committee-to-committee). Downstream recipients are shown as estimates only, labeled as such.`;
    case "sponsor": return `${s} is the connected organization sponsoring ${d}. Sponsorship is a legal relationship, not a money flow.`;
    case "coordinated": return `${s} made party-coordinated expenditures on behalf of ${d}.`;
    case "comm_cost": return `${s} reported communication costs for communications about ${d}.`;
    default: return `${s} → ${d}.`;
  }
}
