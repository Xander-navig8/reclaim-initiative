import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { T } from "../../styles/theme.js";
import PageBreadcrumb from "../../components/PageBreadcrumb.jsx";
import { DONOR_SIZE_BY, PAC_GIFT_NOTE, SCORE_NAME } from "../../data/accountability/config.js";
import {
  loadNodes, loadOverview, loadCurated, loadSchema, loadMembers, loadCommittees, loadMethodology, loadMeta,
  loadMemberEdges, loadBucket, useLoaded,
} from "../../data/accountability/load.js";
import { useUnverifiedLeads } from "../../data/accountability/prefs.js";
import {
  decodeNode, decodeEdge, makeFieldIndex, edgeUsd, filingUrl, bucketFile, KIND_LABEL, linkWidth, curatedDrawable,
  curatedColumn, fecIdFromText, NOT_COUNTED_KINDS,
} from "../../data/accountability/moneymap.js";
import { fmtUsd } from "../../data/accountability/score.js";
import MoneyMapCanvas, { KIND_STYLE } from "../../components/accountability/MoneyMapCanvas.jsx";
import MoneyMapList from "../../components/accountability/MoneyMapList.jsx";
import { NodeDrawer, LinkDrawer } from "../../components/accountability/MoneyMapDrawer.jsx";
import ZipLookupBox from "../../components/accountability/ZipLookupBox.jsx";
import LegalNote from "../../components/accountability/LegalNote.jsx";
import SampleDataBanner from "../../components/accountability/SampleDataBanner.jsx";
import { Switch, Segmented, Btn, Pill, Notice, Loading, ErrorBox, selectStyle, inputStyle, mono, card, LEAN_COLOR } from "../../components/accountability/ui.jsx";

// "Start here" networks. `ids` are exact node ids in nodes.json; `patterns`
// match node names (top 3 by dollars each); `keys` are curated_graded src/dst keys.
const CHIPS = [
  { id: "aipac", label: "AIPAC PAC / UDP / AIPAC 501(c)(4)", ids: ["C:C00797670", "C:C00799031", "D:O:UNITED DEMOCRACY PROJECT UDP"], keys: ["AIPAC_PAC", "AIPAC_INC", "UDP"] },
  { id: "adelson", label: "Miriam Adelson", ids: ["D:I:ADELSON, MIRIAM"], keys: ["MIRIAM_ADELSON"] },
  { id: "soros", label: "George Soros / Fund for Policy Reform / Democracy PAC", ids: ["D:I:SOROS, GEORGE", "D:O:FUND FOR POLICY REFORM", "D:O:DEMOCRACY PAC", "C:C00693382"], keys: ["GEORGE_SOROS", "FUND_FOR_POLICY_REFORM", "DEMOCRACY_PAC", "DEMOCRACY_PAC_II"] },
  { id: "musk", label: "Elon Musk / America PAC", ids: ["D:I:MUSK, ELON", "D:O:ELON MUSK REVOCABLE TRUST", "C:C00879510"], keys: ["ELON_MUSK", "ELON_MUSK_REVOCABLE_TRUST", "AMERICA_PAC"] },
  { id: "koch", label: "Koch / AFP Action", ids: ["D:O:KOCH INDUSTRIES", "D:O:KOCH", "D:I:KOCH, CHARLES", "C:C00687103", "C:C00236489"], keys: [] },
  { id: "uihlein-r", label: "Richard Uihlein / Restoration PAC", ids: ["D:I:UIHLEIN, RICHARD", "D:O:RESTORATION PAC", "D:O:RESTORATION OF AMERICA PAC", "C:C00571588"], keys: ["RICHARD_UIHLEIN", "RESTORATION_PAC"] },
  { id: "uihlein-l", label: "Liz Uihlein", ids: ["D:I:UIHLEIN, ELIZABETH"], keys: ["ELIZABETH_UIHLEIN"] },
  { id: "crypto", label: "Fairshake / crypto", ids: ["C:C00835959", "C:C00848440", "C:C00836221"], keys: ["FAIRSHAKE", "PROTECT_PROGRESS", "DEFEND_AMERICAN_JOBS", "COINBASE", "RIPPLE"] },
  { id: "unions", label: "Unions (SEIU, NEA, IBEW, LIUNA)", ids: ["C:C00004036", "C:C00027342", "C:C00007922"], patterns: [/^NATIONAL EDUCATION ASSOCIATION/i, /^NEA FUND/i, /^SEIU COPE/i, /^IBEW PAC/i, /LABORERS INTERNATIONAL UNION OF NORTH AMERICA/i], keys: [] },
  { id: "bloomberg", label: "Bloomberg", ids: ["D:I:BLOOMBERG, MICHAEL"], keys: [] },
];

const SECTORS = ["pro-Israel", "crypto", "defense", "pharma/health", "labor", "energy", "finance", "agriculture", "real estate", "tech/AI", "guns", "environment", "abortion", "ideological", "leadership PAC", "super PAC (other)", "party committee", "conduit platform", "corporate/trade (other)", "hybrid PAC (other)", "joint fundraising", "other PAC"];

const US_STATES = ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC","PR","GU","VI","AS","MP"];

function useMedia(q) {
  const [m, setM] = useState(() => (typeof window !== "undefined" ? window.matchMedia(q).matches : false));
  useEffect(() => {
    const mq = window.matchMedia(q);
    const fn = (e) => setM(e.matches);
    mq.addEventListener ? mq.addEventListener("change", fn) : mq.addListener(fn);
    return () => (mq.removeEventListener ? mq.removeEventListener("change", fn) : mq.removeListener(fn));
  }, [q]);
  return m;
}

const edgeKey = (e) => `${e.src}|${e.dst}|${e.kind}`;

export default function MoneyMap() {
  const location = useLocation();
  const focusId = location.state?.focus || null;
  const narrow = useMedia("(max-width: 720px)");
  const [mode, setMode] = useState(null); // null = auto
  const [showLeads, setShowLeads] = useUnverifiedLeads();
  const [sizeBy, setSizeBy] = useState(DONOR_SIZE_BY);
  const [cycle, setCycle] = useState("both");
  const [grade, setGrade] = useState("ALL");
  const [filters, setFilters] = useState({ party: "ALL", state: "ALL", chamber: "ALL", status: "ALL", committee: "ALL", sector: "ALL" });
  const [chip, setChip] = useState(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null); // { type: "node"|"link", ... }
  const [view, setView] = useState({ nodeIds: new Set(), edges: new Map(), curated: [], synthetic: new Map() });
  const [expanded, setExpanded] = useState(new Set());
  const [fullEdges, setFullEdges] = useState({});
  const [busy, setBusy] = useState(false);
  const [loadingAll, setLoadingAll] = useState(false);
  const nodeCache = useRef(new Map());

  const base = useLoaded(
    () => Promise.all([loadNodes(), loadOverview(), loadCurated(), loadSchema(), loadMembers(), loadCommittees(), loadMethodology(), loadMeta()]),
    [],
  );
  const [nodesJson, overview, curated, schema, members, committees, methodology, meta] = base.data || [];
  const fidx = useMemo(() => makeFieldIndex(nodesJson?.fields || schema?.node_fields), [nodesJson, schema]);
  const kinds = schema?.kinds || overview?.kinds;
  const templates = schema?.fec_query_templates;

  const memberByBioguide = useMemo(() => Object.fromEntries((members || []).map((m) => [m.bioguide, m])), [members]);

  const getNode = useCallback(
    (idx) => {
      if (idx == null || !nodesJson) return null;
      const c = nodeCache.current;
      if (c.has(idx)) return c.get(idx);
      const n = decodeNode(nodesJson.rows[idx], fidx, idx);
      if (n) c.set(idx, n);
      return n;
    },
    [nodesJson, fidx],
  );

  const indexById = useMemo(() => {
    if (!nodesJson) return new Map();
    const m = new Map();
    nodesJson.rows.forEach((r, i) => r && m.set(r[0], i));
    return m;
  }, [nodesJson]);

  const overviewEdges = useMemo(() => (overview?.rows || []).map((r) => decodeEdge(r, kinds)), [overview, kinds]);

  // ---------------------------------------------------------------- views
  const buildDefault = useCallback(() => {
    if (!nodesJson || !overview) return null;
    const memberIdx = [];
    nodesJson.rows.forEach((r, i) => {
      if (r && String(r[0]).startsWith("M:") && r[fidx.status] === "current") memberIdx.push(i);
    });
    const byParty = (p) =>
      memberIdx
        .filter((i) => nodesJson.rows[i][fidx.party] === p)
        .sort((a, b) => (nodesJson.rows[b][fidx.score_default] || 0) - (nodesJson.rows[a][fidx.score_default] || 0))
        .slice(0, 25);
    const mset = new Set([...byParty("R"), ...byParty("D")]);
    const cTotals = new Map();
    overviewEdges.forEach((e) => {
      if (mset.has(e.dst) && !NOT_COUNTED_KINDS.has(e.kind)) cTotals.set(e.src, (cTotals.get(e.src) || 0) + edgeUsd(e));
    });
    const cset = new Set([...cTotals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([i]) => i));
    const dTotals = new Map();
    overviewEdges.forEach((e) => {
      if (cset.has(e.dst) && !String(nodesJson.rows[e.src]?.[0] || "").startsWith("C:") && !String(nodesJson.rows[e.src]?.[0] || "").startsWith("M:")) {
        dTotals.set(e.src, (dTotals.get(e.src) || 0) + edgeUsd(e));
      }
    });
    const dset = new Set([...dTotals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([i]) => i));
    const all = new Set([...mset, ...cset, ...dset]);
    const edges = new Map();
    overviewEdges.forEach((e) => {
      if (all.has(e.src) && all.has(e.dst)) edges.set(edgeKey(e), e);
    });
    const nodeIds = new Set([...all].map((i) => nodesJson.rows[i][0]));
    return { nodeIds, edges, curated: [], synthetic: new Map() };
  }, [nodesJson, overview, overviewEdges, fidx]);

  const edgesTouching = useCallback(
    async (node) => {
      let rows = [];
      try {
        rows = node.column === 2 ? await loadMemberEdges(node.bioguide) : await loadBucket(bucketFile(node.id));
      } catch (err) {
        rows = [];
      }
      return (rows || []).map((r) => decodeEdge(r, kinds)).filter((e) => e.src === node.index || e.dst === node.index);
    },
    [kinds],
  );

  const addEdgesToView = useCallback(
    (prev, edges) => {
      const nodeIds = new Set(prev.nodeIds);
      const map = new Map(prev.edges);
      edges.forEach((e) => {
        const s = nodesJson.rows[e.src];
        const d = nodesJson.rows[e.dst];
        if (!s || !d) return;
        nodeIds.add(s[0]);
        nodeIds.add(d[0]);
        map.set(edgeKey(e), e);
      });
      return { ...prev, nodeIds, edges: map };
    },
    [nodesJson],
  );

  const expandNode = useCallback(
    async (node) => {
      if (!node || node.synthetic || node.index == null) return;
      setBusy(true);
      try {
        const all = await edgesTouching(node);
        const top = [...all].sort((a, b) => edgeUsd(b) - edgeUsd(a)).slice(0, 25);
        setView((prev) => addEdgesToView(prev, top));
        setExpanded((prev) => new Set(prev).add(node.id));
        setFullEdges((prev) => ({ ...prev, [node.id]: all }));
      } finally {
        setBusy(false);
      }
    },
    [edgesTouching, addEdgesToView],
  );

  const applyChip = useCallback(
    async (c) => {
      if (!nodesJson) return;
      setBusy(true);
      try {
        const anchorIdx = new Set();
        (c.ids || []).forEach((id) => indexById.has(id) && anchorIdx.add(indexById.get(id)));
        (c.patterns || []).forEach((re) => {
          const hits = [];
          nodesJson.rows.forEach((r, i) => r && re.test(r[1] || "") && hits.push(i));
          hits.sort((a, b) => (nodesJson.rows[b][fidx.usd_out] || 0) - (nodesJson.rows[a][fidx.usd_out] || 0)).slice(0, 3).forEach((i) => anchorIdx.add(i));
        });
        let next = { nodeIds: new Set([...anchorIdx].map((i) => nodesJson.rows[i][0])), edges: new Map(), curated: [], synthetic: new Map() };
        const newExpanded = new Set();
        const newFull = {};
        for (const i of anchorIdx) {
          const node = getNode(i);
          const all = await edgesTouching(node);
          const top = [...all].sort((a, b) => edgeUsd(b) - edgeUsd(a)).slice(0, 25);
          next = addEdgesToView(next, top);
          newExpanded.add(node.id);
          newFull[node.id] = all;
        }
        // Curated (hand-graded) links of this network.
        const keys = new Set(c.keys || []);
        const cur = (curated || []).filter((l) => keys.has(l.src) || keys.has(l.dst));
        const synthetic = new Map();
        const resolveCurNode = (key, name, type) => {
          const fec = fecIdFromText(name) || fecIdFromText(key);
          if (fec && indexById.has(`C:${fec}`)) return getNode(indexById.get(`C:${fec}`));
          const id = `CUR:${key}`;
          if (!synthetic.has(id)) synthetic.set(id, { id, index: null, name: name || key, type: type || "network", sector: "", column: curatedColumn(type, key), synthetic: true, party: null, state: null, usd_out: null });
          return synthetic.get(id);
        };
        const curatedLinks = cur.map((l, i) => ({ ...l, _i: i, srcNode: resolveCurNode(l.src, l.src_name, l.src_type), dstNode: resolveCurNode(l.dst, l.dst_name, l.dst_type) }));
        curatedLinks.forEach((l) => {
          if (!l.srcNode.synthetic) next.nodeIds.add(l.srcNode.id);
          if (!l.dstNode.synthetic) next.nodeIds.add(l.dstNode.id);
        });
        next.curated = curatedLinks;
        next.synthetic = synthetic;
        setView(next);
        setExpanded(newExpanded);
        setFullEdges(newFull);
        setSelected(null);
      } finally {
        setBusy(false);
      }
    },
    [nodesJson, indexById, fidx, getNode, edgesTouching, addEdgesToView, curated],
  );

  // Initial view, then optional focus from router state.
  const initialised = useRef(false);
  useEffect(() => {
    if (!nodesJson || !overview || initialised.current) return;
    initialised.current = true;
    const def = buildDefault();
    if (def) setView(def);
    if (focusId && indexById.has(focusId)) {
      const node = getNode(indexById.get(focusId));
      setView((prev) => ({ ...prev, nodeIds: new Set(prev.nodeIds).add(node.id) }));
      expandNode(node).then(() => setSelected({ type: "node", id: node.id }));
    }
  }, [nodesJson, overview, buildDefault, focusId, indexById, getNode, expandNode]);

  const resetDefault = () => {
    const def = buildDefault();
    if (def) setView(def);
    setChip(null);
    setExpanded(new Set());
    setFullEdges({});
    setSelected(null);
  };

  // ---------------------------------------------------------------- filtering
  const nodeOf = useCallback(
    (id) => (view.synthetic.get(id) || (indexById.has(id) ? getNode(indexById.get(id)) : null)),
    [view.synthetic, indexById, getNode],
  );

  const passesNode = useCallback(
    (n) => {
      if (!n) return false;
      if (n.column === 2) {
        const m = memberByBioguide[n.bioguide];
        if (filters.party !== "ALL" && (filters.party === "I" ? ["R", "D"].includes(n.party) : n.party !== filters.party)) return false;
        if (filters.state !== "ALL" && n.state !== filters.state) return false;
        if (filters.chamber !== "ALL" && n.chamber !== filters.chamber) return false;
        if (filters.status !== "ALL" && n.status !== filters.status) return false;
        if (filters.committee !== "ALL" && !(m?.committees_current || []).includes(filters.committee)) return false;
        return true;
      }
      if (filters.sector !== "ALL" && n.column === 1 && (n.sector || "") !== filters.sector) return false;
      return true;
    },
    [filters, memberByBioguide],
  );

  const { visibleNodes, visibleLinks } = useMemo(() => {
    const nodes = [];
    const seen = new Set();
    view.nodeIds.forEach((id) => {
      const n = nodeOf(id);
      if (n && passesNode(n)) {
        nodes.push(n);
        seen.add(id);
      }
    });
    view.synthetic.forEach((n) => {
      if (!seen.has(n.id)) {
        nodes.push(n);
        seen.add(n.id);
      }
    });
    const links = [];
    view.edges.forEach((e, key) => {
      const s = getNode(e.src);
      const d = getNode(e.dst);
      if (!s || !d || !seen.has(s.id) || !seen.has(d.id)) return;
      if (grade !== "ALL" && e.grade !== grade) return;
      const usd = edgeUsd(e, cycle);
      if (usd <= 0 && e.kind !== "sponsor") return;
      const st = KIND_STYLE[e.kind] || KIND_STYLE.other;
      links.push({
        id: key, srcNode: s, dstNode: d, kind: e.kind, kindLabel: KIND_LABEL[e.kind] || e.kind, usd, width: linkWidth(usd), style: st,
        url: filingUrl(e, s, d, templates), data: e,
        title: `${s.name} → ${d.name}: ${KIND_LABEL[e.kind] || e.kind} ${fmtUsd(usd)}${e.kind === "ie_against" ? " (spending AGAINST — not counted)" : ""}`,
      });
    });
    view.curated.forEach((l) => {
      if (!curatedDrawable(l, showLeads)) return;
      if (grade !== "ALL" && l.grade_letter !== grade) return;
      if (!seen.has(l.srcNode.id) || !seen.has(l.dstNode.id)) return;
      if (l.srcNode.id === l.dstNode.id) return;
      const lead = l.display === "unverified_lead";
      links.push({
        id: `cur:${l._i}`, srcNode: l.srcNode, dstNode: l.dstNode, kind: lead ? "curated_lead" : "curated_fact", kindLabel: l.type,
        usd: l.amount_usd, width: linkWidth(l.amount_usd || 1e4), style: lead ? KIND_STYLE.curated_lead : KIND_STYLE.curated_fact, curated: true, data: l,
        title: `${l.src_name || l.src} → ${l.dst_name || l.dst}: ${l.type}${lead ? " (unverified lead — not a finding)" : ""}`,
      });
    });
    // Hide synthetic nodes that ended up with no visible link.
    const linked = new Set();
    links.forEach((l) => { linked.add(l.srcNode.id); linked.add(l.dstNode.id); });
    const finalNodes = nodes.filter((n) => !n.synthetic || linked.has(n.id));
    return { visibleNodes: finalNodes, visibleLinks: links };
  }, [view, nodeOf, passesNode, getNode, grade, cycle, templates, showLeads]);

  // ---------------------------------------------------------------- search
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || q.length < 2 || !nodesJson) return [];
    const out = [];
    for (let i = 0; i < nodesJson.rows.length && out.length < 12; i++) {
      const r = nodesJson.rows[i];
      if (!r) continue;
      const name = String(r[1] || "").toLowerCase();
      const id = String(r[0]).toLowerCase();
      if (name.includes(q) || id.includes(q)) out.push(i);
    }
    const inGraph = new Set(out.map((i) => nodesJson.rows[i][0]));
    const extraMembers = (members || [])
      .filter((m) => m.name.toLowerCase().includes(q) && !inGraph.has(`M:${m.bioguide}`))
      .slice(0, Math.max(0, 6 - Math.min(out.length, 6)));
    return [...out.map((i) => ({ node: getNode(i) })), ...extraMembers.map((m) => ({ member: m }))];
  }, [query, nodesJson, members, getNode]);

  const pickSearch = async (r) => {
    setQuery("");
    if (r.node) {
      setView((prev) => ({ ...prev, nodeIds: new Set(prev.nodeIds).add(r.node.id) }));
      await expandNode(r.node);
      setSelected({ type: "node", id: r.node.id });
    }
  };

  const onLoadAll = async (node) => {
    if (fullEdges[node.id]) return;
    setLoadingAll(true);
    try {
      const all = await edgesTouching(node);
      setFullEdges((prev) => ({ ...prev, [node.id]: all }));
    } finally {
      setLoadingAll(false);
    }
  };

  const selectedNode = selected?.type === "node" ? nodeOf(selected.id) : null;
  const selectedLink = selected?.type === "link" ? selected.link : null;
  const allEdgesTable = selectedNode && fullEdges[selectedNode.id]
    ? [...fullEdges[selectedNode.id]]
        .sort((a, b) => edgeUsd(b, cycle) - edgeUsd(a, cycle))
        .map((e) => {
          const s = getNode(e.src);
          const d = getNode(e.dst);
          return s && d ? { srcNode: s, dstNode: d, kind: e.kind, usd: edgeUsd(e, cycle), url: filingUrl(e, s, d, templates) } : null;
        })
        .filter(Boolean)
    : null;

  const effectiveMode = mode || (narrow ? "list" : "map");
  const committeeOptions = useMemo(() => Object.entries(committees || {}).sort((a, b) => a[1].localeCompare(b[1])), [committees]);

  return (
    <main style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label="Money Map" />
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 24px 48px" }}>
        <SampleDataBanner />
        <header style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ flex: "1 1 480px" }}>
            <div style={{ ...mono, color: T.gold, fontWeight: 800, letterSpacing: "0.22em" }}>— Money Map</div>
            <h1 style={{ margin: "10px 0 0", fontSize: "clamp(30px, 5vw, 52px)", fontWeight: 900, letterSpacing: "-0.03em", color: T.text, lineHeight: 1 }}>
              Who funds whom, from FEC filings.
            </h1>
            <p style={{ margin: "14px 0 0", fontSize: 15, lineHeight: 1.6, color: T.textDim, maxWidth: 760 }}>
              Where money starts, the PACs and conduits it moves through, and the members it reaches. Every link opens its FEC record. Member circles are sized by their {SCORE_NAME}; donor and PAC circles by dollars. Spending <em>against</em> a candidate is drawn as a dotted red line and never counted.
            </p>
          </div>
          <ZipLookupBox compact />
        </header>

        {base.loading && <Loading label="Loading the money map (nodes, overview edges, hand-graded links)…" />}
        {base.error && <div style={{ marginTop: 20 }}><ErrorBox error={base.error} what="The money map data" /></div>}

        {nodesJson && (
          <>
            {/* Start-here chips */}
            <div style={{ marginTop: 28 }}>
              <div style={{ ...mono, color: T.muted, marginBottom: 8 }}>Start here</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <ChipBtn active={!chip} onClick={resetDefault} label="Top 25 R + 25 D current members and their top 40 committees" />
                {CHIPS.map((c) => (
                  <ChipBtn key={c.id} active={chip === c.id} onClick={() => { setChip(c.id); applyChip(c); }} label={c.label} />
                ))}
              </div>
            </div>

            {/* Search + toggles */}
            <div style={{ marginTop: 18, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-start" }}>
              <div style={{ position: "relative", flex: "1 1 280px", maxWidth: 480 }}>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Find a donor, PAC, FEC id or member…"
                  aria-label="Search nodes"
                  style={{ ...inputStyle, width: "100%" }}
                />
                {searchResults.length > 0 && (
                  <ul role="listbox" style={{ position: "absolute", zIndex: 30, top: "100%", left: 0, right: 0, margin: "4px 0 0", padding: 4, listStyle: "none", background: T.bg, border: `1px solid ${T.borderStrong}`, borderRadius: 6, boxShadow: T.shadow, maxHeight: 320, overflow: "auto" }}>
                    {searchResults.map((r, i) => (
                      <li key={i}>
                        {r.node ? (
                          <button type="button" onClick={() => pickSearch(r)} style={{ width: "100%", textAlign: "left", background: "none", border: "none", color: T.text, padding: "8px 10px", fontSize: 13, cursor: "pointer", display: "flex", gap: 8, alignItems: "center" }}>
                            <span style={{ width: 8, height: 8, borderRadius: "50%", background: LEAN_COLOR[r.node.column === 2 ? (r.node.party === "R" ? "red" : r.node.party === "D" ? "blue" : "yellow") : "grey"], flexShrink: 0 }} />
                            <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.node.name}</span>
                            <span style={{ fontFamily: T.fontMono, fontSize: 10, color: T.muted }}>{r.node.type}{r.node.fecId ? ` · ${r.node.fecId}` : ""}</span>
                          </button>
                        ) : (
                          <Link to={`/scorecard/member/${r.member.bioguide}`} style={{ display: "flex", gap: 8, padding: "8px 10px", fontSize: 13, color: T.textDim }}>
                            <span style={{ flex: 1 }}>{r.member.name}</span>
                            <span style={{ fontFamily: T.fontMono, fontSize: 10, color: T.muted }}>no mapped money links · profile →</span>
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <Segmented small value={effectiveMode} onChange={setMode} options={[{ value: "map", label: "Map" }, { value: "list", label: "List" }]} />
              <Segmented small value={cycle} onChange={setCycle} options={[{ value: "both", label: "2024 + 2026" }, { value: "2024", label: "2024" }, { value: "2026", label: "2026 (partial)" }]} />
              <Segmented small value={grade} onChange={setGrade} options={[{ value: "ALL", label: "All grades" }, { value: "A", label: "A" }, { value: "B", label: "B" }]} />
            </div>

            <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 12 }}>
              <div style={{ ...card, padding: 12 }}>
                <Switch
                  id="mm-size"
                  checked={sizeBy === "derived"}
                  onChange={(v) => setSizeBy(v ? "derived" : "dollars")}
                  label={<span>Size donor/PAC circles by derived donor score <Pill color={T.yellow} style={{ whiteSpace: "normal" }}>[TO FILL — Xander to confirm: dollars by default]</Pill></span>}
                  hint={sizeBy === "derived" ? methodology?.donor_node_score : "Default: circle size = mapped dollars out. The derived score uses recipients' scores and is partly circular."}
                />
              </div>
              <div style={{ ...card, padding: 12 }}>
                <Switch
                  id="mm-leads"
                  checked={showLeads}
                  onChange={setShowLeads}
                  label="Show unverified leads"
                  hint="Grade C or unconfirmed hand-graded links, drawn as grey dashed lines labeled “Unverified lead — not a finding”. Off by default. Also hides them on profiles and ZIP cards."
                />
              </div>
            </div>

            {/* Filters */}
            <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
              <select value={filters.party} onChange={(e) => setFilters({ ...filters, party: e.target.value })} style={selectStyle} aria-label="Party"><option value="ALL">All parties</option><option value="R">Republican</option><option value="D">Democrat</option><option value="I">Independent / other</option></select>
              <select value={filters.state} onChange={(e) => setFilters({ ...filters, state: e.target.value })} style={selectStyle} aria-label="State"><option value="ALL">All states</option>{US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}</select>
              <select value={filters.chamber} onChange={(e) => setFilters({ ...filters, chamber: e.target.value })} style={selectStyle} aria-label="Chamber"><option value="ALL">Both chambers</option><option value="Senate">Senate</option><option value="House">House</option></select>
              <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })} style={selectStyle} aria-label="Status"><option value="ALL">Current + former</option><option value="current">Current</option><option value="former">Former</option></select>
              <select value={filters.committee} onChange={(e) => setFilters({ ...filters, committee: e.target.value })} style={{ ...selectStyle, maxWidth: 260 }} aria-label="Committee"><option value="ALL">All committees</option>{committeeOptions.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
              <select value={filters.sector} onChange={(e) => setFilters({ ...filters, sector: e.target.value })} style={selectStyle} aria-label="Sector"><option value="ALL">All sectors</option>{SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}</select>
              <Btn small onClick={() => setFilters({ party: "ALL", state: "ALL", chamber: "ALL", status: "ALL", committee: "ALL", sector: "ALL" })}>Clear filters</Btn>
            </div>

            <div style={{ marginTop: 10, ...mono, color: T.muted, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <span>{visibleNodes.length} nodes · {visibleLinks.length} links in view</span>
              {busy && <span style={{ color: T.yellow }}>loading edges…</span>}
              <span>Tap a node to expand its top 25 links; tap a link for the filing.</span>
            </div>

            {/* Canvas + drawer */}
            <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: selected ? "minmax(0, 1fr) 360px" : "minmax(0, 1fr)", gap: 16, alignItems: "start" }} className="mm-grid">
              <div style={{ ...card, padding: effectiveMode === "map" ? 8 : 12, overflow: "hidden", minWidth: 0 }}>
                {effectiveMode === "map" ? (
                  <MoneyMapCanvas
                    nodes={visibleNodes}
                    links={visibleLinks}
                    sizeBy={sizeBy}
                    cycle={cycle}
                    selectedId={selectedNode?.id}
                    highlightId={selectedNode?.id}
                    onSelectNode={(n) => setSelected({ type: "node", id: n.id })}
                    onSelectLink={(l) => setSelected({ type: "link", link: l })}
                  />
                ) : (
                  <MoneyMapList
                    nodes={visibleNodes}
                    links={visibleLinks}
                    selectedId={selectedNode?.id}
                    onSelectNode={(n) => setSelected({ type: "node", id: n.id })}
                    onSelectLink={(l) => setSelected({ type: "link", link: l })}
                  />
                )}
              </div>
              {selectedNode && (
                <NodeDrawer
                  node={selectedNode}
                  links={visibleLinks}
                  onClose={() => setSelected(null)}
                  onExpand={expandNode}
                  expanded={expanded.has(selectedNode.id)}
                  allEdgesTable={allEdgesTable}
                  onLoadAll={onLoadAll}
                  loadingAll={loadingAll || busy}
                  cycle={cycle}
                  sizeBy={sizeBy}
                  methodology={methodology}
                />
              )}
              {selectedLink && <LinkDrawer link={selectedLink} onClose={() => setSelected(null)} />}
            </div>

            <Legend meta={meta} />
          </>
        )}
      </div>
      <LegalNote />
      <style>{`
        @media (max-width: 1000px) {
          .mm-grid { grid-template-columns: minmax(0, 1fr) !important; }
        }
      `}</style>
    </main>
  );
}

function ChipBtn({ active, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        padding: "8px 12px",
        borderRadius: 999,
        border: `1px solid ${active ? T.gold : T.borderStrong}`,
        background: active ? "rgba(244,196,48,0.12)" : "transparent",
        color: active ? T.gold : T.textDim,
        fontSize: 12,
        fontWeight: 700,
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}

function Legend({ meta }) {
  const items = [
    ["direct", "Direct PAC contribution"],
    ["earmarked_conduit", "Earmarked through a conduit (24T)"],
    ["ie_for", "Independent spending FOR"],
    ["ie_against", "Spending AGAINST — never counted"],
    ["donor_gift", "Donor gift to a committee"],
    ["pass_through", "Committee-to-committee transfer"],
    ["sponsor", "Company sponsors PAC"],
    ["coordinated", "Party-coordinated / communication cost"],
    ["curated_fact", "Hand-graded fact (A/B, confirmed)"],
    ["curated_lead", "Unverified lead — not a finding (switch)"],
  ];
  return (
    <div style={{ marginTop: 18, ...card, padding: 16 }}>
      <div style={{ ...mono, color: T.muted, fontWeight: 800, marginBottom: 10 }}>Legend</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 8 }}>
        {items.map(([k, label]) => {
          const st = KIND_STYLE[k];
          return (
            <div key={k} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 12, color: T.textDim }}>
              <svg width="44" height="10" aria-hidden><line x1="2" y1="5" x2="42" y2="5" stroke={st.stroke} strokeWidth="2.5" strokeDasharray={st.dash || undefined} opacity={Math.min(1, st.opacity + 0.3)} /></svg>
              {label}
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 12, fontSize: 12, color: T.textDim }}>
        <span><Dot c={T.red} /> R member / mostly-R donor</span>
        <span><Dot c={T.blue} /> D member / mostly-D donor</span>
        <span><Dot c="#A78BFA" /> mixed giving</span>
        <span><Dot c={T.yellow} /> independent member</span>
        <span><Dot c={T.muted} /> no mapped flows</span>
        <span>Thickness = log(dollars). Member size = {SCORE_NAME}; donor/PAC size = dollars (or derived score via the switch).</span>
      </div>
      <ul style={{ margin: "12px 0 0", paddingLeft: 18, fontSize: 12, color: T.muted, lineHeight: 1.6 }}>
        <li>Data date: {meta?.data_as_of || "see methodology"}.</li>
        <li>FEC itemized flows for the committees studied; small-dollar money not included; totals are floors.</li>
        <li>2026 cycle partial.</li>
        <li>{PAC_GIFT_NOTE} A donor's own gift and the PAC's total are always separate numbers; a donor's share is never shown as the PAC's total.</li>
        <li>People and their companies are separate nodes (e.g. Miriam Adelson vs. Las Vegas Sands; Richard vs. Elizabeth Uihlein).</li>
        <li>AIPAC / pro-Israel items are shown as money and conduct only (FEC flows, IEs, 24T bundles); no vote-alignment links are drawn.</li>
        <li>Pass-through estimates appear only in a node's drawer, labeled as estimates, and are never summed into “gave”.</li>
      </ul>
    </div>
  );
}

function Dot({ c }) {
  return <span style={{ display: "inline-block", width: 9, height: 9, borderRadius: "50%", background: c, marginRight: 6, verticalAlign: "middle" }} />;
}
