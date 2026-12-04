import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../../styles/theme.js";
import { SCORE_NAME, COMPONENT_SHORT, REVISION_LABEL } from "../../data/accountability/config.js";
import { useComponentToggles } from "../../data/accountability/prefs.js";
import { computeScore, fmtScore, orderedComponents } from "../../data/accountability/score.js";
import LazyPhoto from "../../components/accountability/LazyPhoto.jsx";
import { COMPONENT_COLOR } from "../../components/accountability/ComponentBar.jsx";
import { PartyPill, RevisedTag, Pill, InfoTip, Btn, selectStyle, inputStyle, mono, useMediaQuery } from "../../components/accountability/ui.jsx";

const PAGE = 50;

const FLAG_LABEL = {
  REVISED_MISATTRIBUTION: "Record corrected Dec 4",
};

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC","PR","GU","VI","AS","MP",
];

/**
 * The Corruption Score table. `members` is the already scoped list
 * (current / all). Scores are recomputed client-side when the toggles change.
 */
export default function CorruptionScoreTable({ members, methodology, committees }) {
  const [enabled] = useComponentToggles();
  const [search, setSearch] = useState("");
  const [party, setParty] = useState("ALL");
  const [state, setState] = useState("ALL");
  const [chamber, setChamber] = useState("ALL");
  const [committee, setCommittee] = useState("ALL");
  const [sortKey, setSortKey] = useState("score");
  const [sortDir, setSortDir] = useState("desc");
  const [shown, setShown] = useState(PAGE);

  const compKeys = orderedComponents(enabled);
  const noteFor = (k) => methodology?.components?.find((c) => c.key === k)?.note || "";

  const scored = useMemo(
    () => (members || []).map((m) => ({ ...m, _score: computeScore(m, enabled) })),
    [members, enabled],
  );

  const committeeOptions = useMemo(() => {
    const set = new Set();
    (members || []).forEach((m) => (m.committees_current || []).forEach((c) => set.add(c)));
    return [...set].sort((a, b) => (committees?.[a] || a).localeCompare(committees?.[b] || b));
  }, [members, committees]);

  const filtered = useMemo(() => {
    let list = scored;
    if (search) {
      const q = search.trim().toLowerCase();
      list = list.filter((m) => m.name.toLowerCase().includes(q) || m.state.toLowerCase() === q || m.bioguide.toLowerCase() === q);
    }
    if (party !== "ALL") list = list.filter((m) => (party === "I" ? !["R", "D"].includes(m.party) : m.party === party));
    if (state !== "ALL") list = list.filter((m) => m.state === state);
    if (chamber !== "ALL") list = list.filter((m) => m.chamber === chamber);
    if (committee !== "ALL") list = list.filter((m) => (m.committees_current || []).includes(committee));
    const dir = sortDir === "asc" ? 1 : -1;
    const val = (m) => {
      if (sortKey === "score") return m._score;
      if (sortKey === "name") return m.name;
      if (sortKey === "party") return m.party;
      if (sortKey === "state") return m.state;
      if (sortKey === "chamber") return m.chamber;
      if (sortKey === "evidence") return (m.evidence_counts?.A || 0) + (m.evidence_counts?.B || 0);
      if (compKeys.includes(sortKey)) return Number(m.components?.[sortKey] || 0);
      return m._score;
    };
    return [...list].sort((a, b) => {
      const av = val(a);
      const bv = val(b);
      if (typeof av === "string") return av.localeCompare(bv) * dir;
      if (av === bv) return b._score - a._score || a.name.localeCompare(b.name);
      return (av - bv) * dir;
    });
  }, [scored, search, party, state, chamber, committee, sortKey, sortDir, compKeys]);

  // Rank is by the displayed score over the scoped list, independent of filters/sort.
  const rankOf = useMemo(() => {
    const sorted = [...scored].sort((a, b) => b._score - a._score);
    const map = new Map();
    let rank = 0;
    let prev = null;
    sorted.forEach((m, i) => {
      if (prev === null || m._score !== prev) rank = i + 1;
      prev = m._score;
      map.set(m.bioguide, rank);
    });
    return map;
  }, [scored]);

  useEffect(() => setShown(PAGE), [search, party, state, chamber, committee, sortKey, sortDir, members]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir(key === "name" || key === "state" || key === "party" || key === "chamber" ? "asc" : "desc");
    }
  };

  const gridCols = `48px 2.4fr 0.5fr 0.5fr 0.7fr 0.8fr repeat(${compKeys.length}, 0.65fr) 0.9fr`;
  const visible = filtered.slice(0, shown);
  // One markup variant per viewport so each row renders exactly one photo.
  const mobile = useMediaQuery("(max-width: 900px)");

  return (
    <div>
      {/* Filters */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <input
          type="search"
          placeholder="Search by name or state…"
          aria-label="Search members"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ ...inputStyle, flex: "1 1 240px" }}
        />
        <select value={party} onChange={(e) => setParty(e.target.value)} style={selectStyle} aria-label="Party">
          <option value="ALL">All parties</option>
          <option value="R">Republican</option>
          <option value="D">Democrat</option>
          <option value="I">Independent / other</option>
        </select>
        <select value={chamber} onChange={(e) => setChamber(e.target.value)} style={selectStyle} aria-label="Chamber">
          <option value="ALL">Both chambers</option>
          <option value="Senate">Senate</option>
          <option value="House">House</option>
        </select>
        <select value={state} onChange={(e) => setState(e.target.value)} style={selectStyle} aria-label="State">
          <option value="ALL">All states</option>
          {US_STATES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select value={committee} onChange={(e) => setCommittee(e.target.value)} style={{ ...selectStyle, maxWidth: 280 }} aria-label="Committee">
          <option value="ALL">All committees (current)</option>
          {committeeOptions.map((c) => (
            <option key={c} value={c}>{committees?.[c] || c}</option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: 16, ...mono, color: T.muted }}>
        {filtered.length} member{filtered.length !== 1 ? "s" : ""} · showing {Math.min(shown, filtered.length)}
      </div>

      <div style={{ marginTop: 12, border: `1px solid ${T.border}`, borderRadius: 8, overflow: "hidden" }}>
        {/* Header */}
        <div
          className="cs-table-header"
          style={{ display: "grid", gridTemplateColumns: gridCols, gap: 8, padding: "12px 16px", background: T.surface2, borderBottom: `1px solid ${T.border}`, alignItems: "center" }}
        >
          <Th label="#" />
          <Th label="Member" k="name" sortKey={sortKey} dir={sortDir} onClick={toggleSort} />
          <Th label="Party" k="party" sortKey={sortKey} dir={sortDir} onClick={toggleSort} />
          <Th label="State" k="state" sortKey={sortKey} dir={sortDir} onClick={toggleSort} />
          <Th label="Chamber" k="chamber" sortKey={sortKey} dir={sortDir} onClick={toggleSort} />
          <Th label={SCORE_NAME} k="score" sortKey={sortKey} dir={sortDir} onClick={toggleSort} tip="The published total (score_default) when the default parts are on; otherwise the sum of the parts you switched on." />
          {compKeys.map((k) => (
            <Th key={k} label={COMPONENT_SHORT[k]} k={k} sortKey={sortKey} dir={sortDir} onClick={toggleSort} tip={noteFor(k)} color={COMPONENT_COLOR[k]} />
          ))}
          <Th label="Evidence" k="evidence" sortKey={sortKey} dir={sortDir} onClick={toggleSort} tip="Counts of graded items behind the score: A = primary record, B = credible reporting citing records, C = allegation (never shown as fact; not scored)." />
        </div>

        {visible.length === 0 && (
          <div style={{ padding: "40px 20px", textAlign: "center", color: T.muted, fontSize: 14 }}>No members match your filters.</div>
        )}
        {visible.map((m) => (
          <Row key={m.bioguide} m={m} rank={rankOf.get(m.bioguide)} compKeys={compKeys} gridCols={gridCols} mobile={mobile} />
        ))}
      </div>

      {shown < filtered.length && (
        <div style={{ marginTop: 16, display: "flex", justifyContent: "center", gap: 12 }}>
          <Btn onClick={() => setShown((n) => n + PAGE)}>Show {Math.min(PAGE, filtered.length - shown)} more</Btn>
          <Btn onClick={() => setShown(filtered.length)}>Show all {filtered.length}</Btn>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .cs-table-header { display: none !important; }
          .cs-row { display: none !important; }
          .cs-card { display: block !important; }
        }
      `}</style>
    </div>
  );
}

function Th({ label, k, sortKey, dir, onClick, tip, color }) {
  const active = k && sortKey === k;
  return (
    <div style={{ display: "flex", alignItems: "center", minWidth: 0 }}>
      <button
        type="button"
        onClick={() => k && onClick(k)}
        disabled={!k}
        style={{
          background: "none",
          border: "none",
          color: active ? T.gold : color || T.muted,
          fontFamily: T.fontMono,
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          cursor: k ? "pointer" : "default",
          padding: 0,
          textAlign: "left",
          display: "flex",
          alignItems: "center",
          gap: 4,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {label}
        {active && <span style={{ fontSize: 12 }}>{dir === "asc" ? "▲" : "▼"}</span>}
      </button>
      {tip && <InfoTip text={tip} />}
    </div>
  );
}

function Row({ m, rank, compKeys, gridCols, mobile }) {
  const flags = m.flag_codes || [];
  const ev = m.evidence_counts || {};
  const to = `/scorecard/member/${m.bioguide}`;
  const sub = `${m.state} · ${m.chamber}${m.status === "former" ? ` · former (${m.first_year}–${m.last_year})` : ""}`;
  if (mobile) {
    return (
      <Link
        to={to}
        className="cs-card"
        style={{ display: "block", padding: "14px 16px", background: T.surface, borderBottom: `1px solid ${T.border}`, color: T.text, textDecoration: "none" }}
      >
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontFamily: T.fontMono, fontSize: 12, color: T.muted, width: 24 }}>{rank}</span>
          <LazyPhoto bioguide={m.bioguide} name={m.name} size={40} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>{m.name}</div>
            <div style={{ fontSize: 12, color: T.muted, fontFamily: T.fontMono, display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
              <PartyPill party={m.party} /> {sub}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: T.fontMono, fontSize: 20, fontWeight: 900 }}>{fmtScore(m._score)}</div>
            <RevisedTag status={m.score_status} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
          {compKeys.map((k) => (
            <span key={k} style={{ fontFamily: T.fontMono, fontSize: 12, padding: "3px 7px", borderRadius: 4, border: `1px solid ${T.border}`, color: COMPONENT_COLOR[k], fontWeight: 700 }}>
              {COMPONENT_SHORT[k]} {fmtScore(m.components?.[k])}
            </span>
          ))}
          {flags.map((f) => (
            <Pill key={f} color={T.yellow}>{FLAG_LABEL[f] || f}</Pill>
          ))}
        </div>
      </Link>
    );
  }
  return (
    <Link
        to={to}
        className="cs-row"
        style={{
          display: "grid",
          gridTemplateColumns: gridCols,
          gap: 8,
          padding: "10px 16px",
          background: T.surface,
          borderBottom: `1px solid ${T.border}`,
          alignItems: "center",
          color: T.text,
          textDecoration: "none",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = T.surface2)}
        onMouseLeave={(e) => (e.currentTarget.style.background = T.surface)}
      >
        <div style={{ fontFamily: T.fontMono, fontSize: 12, color: T.muted }}>{rank}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <LazyPhoto bioguide={m.bioguide} name={m.name} size={32} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              {m.name}
              {flags.map((f) => (
                <Pill key={f} color={T.yellow} title={f}>{FLAG_LABEL[f] || f.replace(/_/g, " ")}</Pill>
              ))}
            </div>
            <div style={{ fontSize: 12, color: T.muted, fontFamily: T.fontMono }}>{sub}</div>
          </div>
        </div>
        <div><PartyPill party={m.party} /></div>
        <div style={{ fontFamily: T.fontMono, fontSize: 12 }}>{m.state}</div>
        <div style={{ fontFamily: T.fontMono, fontSize: 12, color: T.textDim }}>{m.chamber}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <span style={{ fontFamily: T.fontMono, fontSize: 15, fontWeight: 800 }}>{fmtScore(m._score)}</span>
          <RevisedTag status={m.score_status} />
        </div>
        {compKeys.map((k) => (
          <div key={k} style={{ fontFamily: T.fontMono, fontSize: 12, color: Number(m.components?.[k]) > 0 ? T.text : T.muted }}>
            {fmtScore(m.components?.[k])}
          </div>
        ))}
        <div style={{ fontFamily: T.fontMono, fontSize: 12, color: T.muted }}>
          <span title="A: primary record" style={{ color: T.blueText }}>A{ev.A ?? 0}</span>{" "}
          <span title="B: credible reporting" style={{ color: T.yellow }}>B{ev.B ?? 0}</span>{" "}
          <span title="C: allegation, not scored">C{ev.C ?? 0}</span>
        </div>
      </Link>
  );
}

export { REVISION_LABEL };
