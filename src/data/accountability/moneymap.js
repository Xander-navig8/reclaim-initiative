// Pure helpers for the money map (no React).
import { bucketFor } from "./md5.js";

export const KINDS = [
  "direct",
  "earmarked_conduit",
  "ie_for",
  "ie_against",
  "donor_gift",
  "pass_through",
  "sponsor",
  "coordinated",
  "comm_cost",
  "other",
];

export const KIND_LABEL = {
  direct: "Direct PAC contribution",
  earmarked_conduit: "Earmarked through a conduit (24T)",
  ie_for: "Independent spending FOR",
  ie_against: "Spending AGAINST",
  donor_gift: "Donor gift to committee",
  pass_through: "Committee-to-committee transfer",
  sponsor: "Company sponsors this PAC",
  coordinated: "Party-coordinated spending",
  comm_cost: "Communication cost",
  other: "Other",
};

// Kinds that are never summed into any "gave" total.
export const NOT_COUNTED_KINDS = new Set(["ie_against"]);

export const FEC_IMG = "https://docquery.fec.gov/cgi-bin/fecimg/?";

export const NODE_FIELDS_DEFAULT = [
  "id", "name", "type", "sector", "party", "state", "usd_out", "usd_in_mapped",
  "members_reached", "estimated_via_pass_through", "usd_est_reaching_members",
  "score_default", "score_current_formula", "A", "conduct_A_prime_under_review",
  "D", "R", "pct_to_D", "pct_to_R", "fec_url", "member_id", "chamber", "status",
];

export function makeFieldIndex(fields) {
  const idx = {};
  (fields || NODE_FIELDS_DEFAULT).forEach((f, i) => (idx[f] = i));
  return idx;
}

/** Decode a node row array into an object with a stable shape. */
export function decodeNode(row, fidx, index) {
  if (!row) return null;
  const g = (k) => row[fidx[k]];
  const id = g("id");
  return {
    index,
    id,
    name: g("name") || id,
    type: g("type"),
    sector: g("sector") || "",
    party: g("party"),
    state: g("state"),
    usd_out: g("usd_out"),
    usd_in_mapped: g("usd_in_mapped"),
    members_reached: g("members_reached"),
    estimated_via_pass_through: g("estimated_via_pass_through"),
    usd_est_reaching_members: g("usd_est_reaching_members"),
    score_default: g("score_default"),
    score_current_formula: g("score_current_formula"),
    A: g("A"),
    conduct_A_prime_under_review: g("conduct_A_prime_under_review"),
    pct_to_D: g("pct_to_D"),
    pct_to_R: g("pct_to_R"),
    fec_url: g("fec_url"),
    member_id: g("member_id"),
    chamber: g("chamber"),
    status: g("status"),
    column: columnFor(id),
    bioguide: id.startsWith("M:") ? id.slice(2) : null,
    fecId: id.startsWith("C:") ? id.slice(2) : null,
  };
}

/** Column placement: 0 = where money starts, 1 = committees, 2 = members. */
export function columnFor(id) {
  if (id.startsWith("M:")) return 2;
  if (id.startsWith("C:")) return 1;
  return 0; // D:I, D:O, CO
}

export function decodeEdge(row, kinds = KINDS) {
  if (!row) return null;
  const [src, dst, kindIdx, usd2024, usd2026, usdOther, filings, gradeIdx, filingLink] = row;
  return {
    src,
    dst,
    kind: kinds[kindIdx] || "other",
    usd_2024: Number(usd2024 || 0),
    usd_2026: Number(usd2026 || 0),
    usd_other: Number(usdOther || 0),
    filings: Number(filings || 0),
    grade: gradeIdx === 0 || gradeIdx == null ? "A" : ["A", "B", "C"][gradeIdx] || "A",
    filing_link: filingLink,
  };
}

/** Dollars for a cycle filter: "2024" | "2026" | "both". */
export function edgeUsd(e, cycle = "both") {
  if (cycle === "2024") return e.usd_2024;
  if (cycle === "2026") return e.usd_2026;
  return e.usd_2024 + e.usd_2026 + e.usd_other;
}

/** Build the FEC link for an edge, per schema.filing_link and fec_query_templates. */
export function filingUrl(edge, srcNode, dstNode, templates) {
  if (edge.filing_link && String(edge.filing_link).startsWith("img:")) {
    return FEC_IMG + String(edge.filing_link).slice(4);
  }
  const t = templates || {};
  const cmte = dstNode?.fecId || srcNode?.fecId;
  const fill = (tpl, vars) =>
    tpl.replace(/\{(\w+)\}/g, (_, k) => encodeURIComponent(vars[k] ?? ""));
  switch (edge.kind) {
    case "donor_gift":
      if (dstNode?.fecId && t.donor_gift) {
        return fill(t.donor_gift, { cmte: dstNode.fecId, donor: srcNode?.name || "" });
      }
      break;
    case "ie_for":
    case "ie_against":
      if (srcNode?.fecId && t.ie) return fill(t.ie, { cmte: srcNode.fecId });
      break;
    case "direct":
    case "earmarked_conduit":
    case "coordinated":
    case "comm_cost":
    case "pass_through":
      if (srcNode?.fecId && t.direct) return fill(t.direct, { cmte: srcNode.fecId });
      break;
    default:
      break;
  }
  if (cmte && t.committee) return fill(t.committee, { cmte });
  return srcNode?.fec_url || dstNode?.fec_url || null;
}

export function committeeUrl(fecId) {
  return fecId ? `https://www.fec.gov/data/committee/${fecId}/` : null;
}

export function bucketFile(nodeId) {
  return `b_${String(bucketFor(nodeId)).padStart(2, "0")}.json`;
}

export function memberEdgeFile(bioguide) {
  return `m_${bioguide}.json`;
}

/** Party lean colour key for donors/PACs from pct_to_D / pct_to_R. */
export function leanKey(node) {
  if (!node) return "grey";
  if (node.column === 2) {
    if (node.party === "R") return "red";
    if (node.party === "D") return "blue";
    return "yellow";
  }
  const d = node.pct_to_D;
  const r = node.pct_to_R;
  if (d == null && r == null) return "grey";
  if ((d ?? 0) === 0 && (r ?? 0) === 0) return "grey";
  if ((d ?? 0) >= 0.65) return "blue";
  if ((r ?? 0) >= 0.65) return "red";
  return "purple";
}

/** Radius for a node: members by score; donors/PACs by dollars or derived score. */
export function nodeRadius(node, sizeBy = "dollars") {
  const min = 4;
  const max = 18;
  if (!node) return min;
  if (node.column === 2) {
    const s = Math.max(0, Number(node.score_default || 0));
    return min + Math.min(1, s / 55) * (max - min);
  }
  if (sizeBy === "derived") {
    const s = Math.max(0, Number(node.score_current_formula || 0));
    return min + Math.min(1, s / 70) * (max - min);
  }
  const usd = Math.max(0, Number(node.usd_out || 0));
  if (usd <= 0) return min;
  return min + Math.min(1, Math.log10(usd + 1) / 9) * (max - min);
}

/** Stroke width from dollars: log scale, clamped. */
export function linkWidth(usd) {
  const v = Math.max(0, Number(usd || 0));
  if (v <= 0) return 0.6;
  return Math.min(6, 0.6 + (Math.log10(v + 1) / 8.5) * 5.4);
}

/** Top-N edges by dollars for a node (either endpoint). */
export function topEdgesFor(nodeIndex, edges, n = 25, cycle = "both") {
  return edges
    .filter((e) => e.src === nodeIndex || e.dst === nodeIndex)
    .sort((a, b) => edgeUsd(b, cycle) - edgeUsd(a, cycle))
    .slice(0, n);
}

/** Extract an FEC committee id (C########) from free text, if any. */
export function fecIdFromText(text) {
  const m = String(text || "").match(/\bC\d{8}\b/);
  return m ? m[0] : null;
}

/** Curated display classes that may be drawn on the map. */
export function curatedDrawable(link, showUnverified) {
  if (!link) return false;
  if (link.display === "fact") return true;
  if (link.display === "unverified_lead") return !!showUnverified;
  return false; // association_only and context_not_money are never drawn
}

/** Column for a curated (hand-graded) node from its free-text type. */
export function curatedColumn(type, key) {
  const t = String(type || "").toLowerCase();
  if (/politician|member of congress|texas official|agency|statute/.test(t)) return 2;
  if (/pac|committee|501|ngo|fund|hybrid|conduit/.test(t)) return 1;
  if (/person|donor|company|relative|organization|trust|corporation/.test(t)) return 0;
  if (/^\(/.test(String(key))) return 2;
  return 1;
}
