import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { T } from "../../styles/theme.js";
import { SCORE_NAME, COMPONENT_SHORT, COMPONENT_HEADER, CELL_LEGEND } from "../../data/accountability/config.js";
import { useComponentToggles } from "../../data/accountability/prefs.js";
import { computeScore, fmtScore, orderedComponents, cellStatus } from "../../data/accountability/score.js";
import { DEFAULT_FILTERS, filterMembers, sortMembers, rankMap, defaultSortDir, isFiltered } from "../../data/accountability/table.js";
import LazyPhoto from "../../components/accountability/LazyPhoto.jsx";
import { COMPONENT_TEXT_COLOR } from "../../components/accountability/ComponentBar.jsx";
import { PartyPill, Pill, InfoTip, Btn, selectStyle, inputStyle, mono, useMediaQuery, CONTROL_HEIGHT } from "../../components/accountability/ui.jsx";

const PAGE = 50;

const FLAG_LABEL = {
  REVISED_MISATTRIBUTION: "Record corrected Dec 4",
};

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC","PR","GU","VI","AS","MP",
];

// Fixed column widths shared by the header and every row (table-layout: fixed).
// Budget at 1440 px (content width 1392 with 24 px gutters): the five default
// parts fit without horizontal scrolling; with V/L/W on the table scrolls with
// rank + member pinned.
const COL = {
  rank: 52,
  member: null, // takes the remaining width
  memberMin: 204,
  party: 68,
  state: 68,
  chamber: 104,
  score: 132,
  comp: 104, // ≤ 5 parts on; narrower when extra parts are on (then the table scrolls)
  compWide: 136, // "Committee" needs room for the label + info icon on one line
  compNarrow: 96,
  evidence: 136,
};
const compWidth = (k, narrow) => (narrow ? COL.compNarrow : k === "C" || k === "S" ? COL.compWide : COL.comp);

const SCORE_TIP = "The published total (score_default) when the default parts are on; otherwise the published total plus the extra parts you switched on, or the sum of the parts if a default part is off.";
const EVIDENCE_TIP = "Counts of graded items behind the score: A = primary record, B = credible reporting citing records, C = allegation (never shown as fact; not scored).";

/**
 * The Corruption Score table. `members` is the already scoped list
 * (current / all). Scores are recomputed client-side when the toggles change.
 * Layout: a real <table> with fixed column widths so the header and every row
 * line up; it becomes horizontally scrollable (with rank + member pinned) only
 * when it is wider than its container, and keeps a sticky header otherwise.
 * Below 900 px the rows switch to the card layout.
 */
export default function CorruptionScoreTable({ members, methodology, committees }) {
  const [enabled] = useComponentToggles();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sortKey, setSortKey] = useState("score");
  const [sortDir, setSortDir] = useState("desc");
  const [shown, setShown] = useState(PAGE);
  const navigate = useNavigate();
  const mobile = useMediaQuery("(max-width: 900px)");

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

  const filtered = useMemo(
    () => sortMembers(filterMembers(scored, filters), sortKey, sortDir, compKeys),
    [scored, filters, sortKey, sortDir, compKeys],
  );
  const rankOf = useMemo(() => rankMap(scored), [scored]);

  useEffect(() => setShown(PAGE), [filters, sortKey, sortDir, members]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir(defaultSortDir(key));
    }
  };
  const setFilter = (k, v) => setFilters((f) => ({ ...f, [k]: v }));
  const reset = () => setFilters(DEFAULT_FILTERS);
  const active = isFiltered(filters);

  // Horizontal-scroll detection: only become a scroll container when the
  // fixed-width table is wider than the wrapper (then rank + member are pinned
  // and the header stops being sticky, since sticky needs the viewport).
  const wrapRef = useRef(null);
  const tableRef = useRef(null);
  const [needsScroll, setNeedsScroll] = useState(false);
  useEffect(() => {
    if (mobile) return undefined;
    const wrap = wrapRef.current;
    const table = tableRef.current;
    if (!wrap || !table) return undefined;
    const check = () => setNeedsScroll(table.scrollWidth > wrap.clientWidth + 1);
    check();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(check) : null;
    ro?.observe(wrap);
    window.addEventListener("resize", check);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", check);
    };
  }, [mobile, compKeys.length]);

  // Sticky header sits just under the site's fixed nav.
  const [stickyTop, setStickyTop] = useState(76);
  useEffect(() => {
    const h = document.querySelector("header")?.getBoundingClientRect().height;
    if (h) setStickyTop(Math.round(h));
  }, []);

  const narrow = compKeys.length > 5;
  const minWidth =
    COL.rank + COL.memberMin + COL.party + COL.state + COL.chamber + COL.score +
    compKeys.reduce((sum, k) => sum + compWidth(k, narrow), 0) + COL.evidence;
  const visible = filtered.slice(0, shown);

  return (
    <div className="cst" style={{ "--cst-top": `${stickyTop}px`, "--cst-rank": `${COL.rank}px` }}>
      <FiltersBar
        filters={filters}
        setFilter={setFilter}
        reset={reset}
        active={active}
        committeeOptions={committeeOptions}
        committees={committees}
      />

      <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <div role="status" aria-live="polite" style={{ ...mono, color: T.muted }}>
          {filtered.length} member{filtered.length !== 1 ? "s" : ""} · showing {Math.min(shown, filtered.length)}
          {active && <span> · filtered from {scored.length}</span>}
        </div>
        <div style={{ ...mono, color: T.muted }}>
          Sorted by {headerLabel(sortKey, compKeys)} {sortDir === "asc" ? "▲" : "▼"}
        </div>
      </div>

      {visible.length === 0 ? (
        <div style={{ marginTop: 12, border: `1px solid ${T.border}`, borderRadius: 8, padding: "40px 20px", textAlign: "center", color: T.textDim, fontSize: 14, background: T.surface }}>
          <div style={{ fontWeight: 700, color: T.text }}>No members match.</div>
          <div style={{ marginTop: 6, fontSize: 14, color: T.muted }}>Try a different name or state, or clear the filters.</div>
          <div style={{ marginTop: 14 }}>
            <Btn small onClick={reset}>Reset filters</Btn>
          </div>
        </div>
      ) : mobile ? (
        <div style={{ marginTop: 12, border: `1px solid ${T.border}`, borderRadius: 8, overflow: "hidden" }}>
          {visible.map((m) => (
            <MobileCard key={m.bioguide} m={m} rank={rankOf.get(m.bioguide)} compKeys={compKeys} />
          ))}
        </div>
      ) : (
        <div
          ref={wrapRef}
          className={`cst-wrap${needsScroll ? " cst-scroll" : ""}`}
          style={{ marginTop: 12, border: `1px solid ${T.border}`, borderRadius: 8 }}
        >
          <table
            ref={tableRef}
            className="cst-table"
            style={{ tableLayout: "fixed", width: "100%", minWidth, borderCollapse: "separate", borderSpacing: 0 }}
          >
            <caption style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
              {SCORE_NAME} by member
            </caption>
            <colgroup>
              <col style={{ width: COL.rank }} />
              <col />
              <col style={{ width: COL.party }} />
              <col style={{ width: COL.state }} />
              <col style={{ width: COL.chamber }} />
              <col style={{ width: COL.score }} />
              {compKeys.map((k) => (
                <col key={k} style={{ width: compWidth(k, narrow) }} />
              ))}
              <col style={{ width: COL.evidence }} />
            </colgroup>
            <thead>
              <tr>
                <Th label="#" align="right" sortKey={sortKey} dir={sortDir} />
                <Th label="Member" k="name" align="left" sortKey={sortKey} dir={sortDir} onClick={toggleSort} />
                <Th label="Party" k="party" align="center" sortKey={sortKey} dir={sortDir} onClick={toggleSort} />
                <Th label="State" k="state" align="left" sortKey={sortKey} dir={sortDir} onClick={toggleSort} />
                <Th label="Chamber" k="chamber" align="left" sortKey={sortKey} dir={sortDir} onClick={toggleSort} />
                <Th label={SCORE_NAME} k="score" align="right" sortKey={sortKey} dir={sortDir} onClick={toggleSort} tip={SCORE_TIP} />
                {compKeys.map((k) => (
                  <Th key={k} label={COMPONENT_HEADER[k] || COMPONENT_SHORT[k]} k={k} align="right" sortKey={sortKey} dir={sortDir} onClick={toggleSort} tip={noteFor(k)} color={COMPONENT_TEXT_COLOR[k]} />
                ))}
                <Th label="Evidence" k="evidence" align="right" sortKey={sortKey} dir={sortDir} onClick={toggleSort} tip={EVIDENCE_TIP} />
              </tr>
            </thead>
            <tbody>
              {visible.map((m) => (
                <Row key={m.bioguide} m={m} rank={rankOf.get(m.bioguide)} compKeys={compKeys} navigate={navigate} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {visible.length > 0 && (
        <p style={{ margin: "10px 0 0", fontSize: 13, lineHeight: 1.5, color: T.muted, fontFamily: T.fontSans }}>{CELL_LEGEND}</p>
      )}

      {shown < filtered.length && (
        <div style={{ marginTop: 16, display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <Btn onClick={() => setShown((n) => n + PAGE)}>Show {Math.min(PAGE, filtered.length - shown)} more</Btn>
          <Btn onClick={() => setShown(filtered.length)}>Show all {filtered.length}</Btn>
        </div>
      )}

      <style>{`
        .cst-wrap { overflow: visible; }
        .cst-wrap.cst-scroll { overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch; }
        .cst-table thead th {
          position: sticky; top: var(--cst-top); z-index: 2;
          background: ${T.surface2}; color: ${T.muted};
          border-bottom: 1px solid ${T.border};
          padding: 10px 8px; vertical-align: bottom;
          font-family: ${T.fontSans}; font-size: 13px; font-weight: 700;
          letter-spacing: 0.02em; text-transform: uppercase; line-height: 1.25;
        }
        .cst-wrap.cst-scroll .cst-table thead th { position: static; }
        .cst-table thead th:first-child { border-top-left-radius: 8px; }
        .cst-table thead th:last-child { border-top-right-radius: 8px; }
        .cst-table tbody tr { background-color: ${T.surface}; transition: background-color 0.12s; cursor: pointer; }
        .cst-table tbody tr:nth-child(even) { background-color: #172138; }
        .cst-table tbody tr:hover, .cst-table tbody tr:focus-within { background-color: ${T.surface2}; }
        .cst-table tbody td {
          padding: 10px 8px; border-bottom: 1px solid ${T.border};
          vertical-align: middle; color: ${T.text}; font-size: 15px; line-height: 1.4;
          background-color: inherit; height: 64px; box-sizing: border-box;
        }
        .cst-table tbody tr:last-child td { border-bottom: none; }
        .cst-table .cst-num { text-align: right; font-family: ${T.fontMono}; font-variant-numeric: tabular-nums; }
        .cst-table .cst-center { text-align: center; }
        .cst-wrap.cst-scroll .cst-table th:nth-child(1), .cst-wrap.cst-scroll .cst-table td:nth-child(1) { position: sticky; left: 0; z-index: 1; }
        .cst-wrap.cst-scroll .cst-table th:nth-child(2), .cst-wrap.cst-scroll .cst-table td:nth-child(2) { position: sticky; left: var(--cst-rank); z-index: 1; box-shadow: 1px 0 0 ${T.border}; }
        .cst-wrap.cst-scroll .cst-table thead th:nth-child(1), .cst-wrap.cst-scroll .cst-table thead th:nth-child(2) { top: auto; z-index: 3; }
        .cst-sort {
          background: none; border: none; padding: 0; margin: 0; color: inherit; font: inherit;
          letter-spacing: inherit; text-transform: inherit; cursor: pointer; text-align: inherit;
          white-space: normal; line-height: inherit; border-radius: 2px; display: inline; vertical-align: baseline;
        }
        .cst-table thead th .cst-tip { display: inline-flex; vertical-align: -3px; margin-left: 4px; }
        .cst-sort-static { cursor: default; }
        .cst-sort:hover { color: ${T.text}; }
        .cst-sort:focus-visible, .cst-name:focus-visible, .cst-card:focus-visible, .cst-reset:focus-visible {
          outline: 2px solid ${T.gold}; outline-offset: 2px;
        }
        .cst-name { color: ${T.text}; text-decoration: none; font-weight: 700; font-size: 15px; line-height: 1.3; border-radius: 2px; }
        .cst-name:hover { color: ${T.gold}; }
        .cst-filters { display: grid; grid-template-columns: minmax(220px, 2fr) repeat(4, minmax(140px, 1fr)) auto; gap: 10px; align-items: end; }
        .cst-filters input:focus-visible, .cst-filters select:focus-visible { outline: 2px solid ${T.gold}; outline-offset: 1px; border-color: ${T.gold}; }
        @media (max-width: 1100px) {
          .cst-filters { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .cst-filters .cst-search { grid-column: 1 / -1; }
        }
        @media (max-width: 600px) {
          .cst-filters { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
      `}</style>
    </div>
  );
}

function headerLabel(key, compKeys) {
  if (key === "score") return SCORE_NAME;
  if (key === "name") return "Member";
  if (key === "party") return "Party";
  if (key === "state") return "State";
  if (key === "chamber") return "Chamber";
  if (key === "evidence") return "Evidence";
  if (compKeys.includes(key)) return COMPONENT_HEADER[key] || COMPONENT_SHORT[key];
  return key;
}

function FiltersBar({ filters, setFilter, reset, active, committeeOptions, committees }) {
  const field = (id, label, control) => (
    <label htmlFor={id} className={id === "cst-search" ? "cst-search" : undefined} style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
      <span style={{ ...mono, color: T.muted, fontSize: 13, fontWeight: 700 }}>{label}</span>
      {control}
    </label>
  );
  return (
    <div className="cst-filters" role="search" aria-label="Filter members">
      {field(
        "cst-search",
        "Search",
        <input
          id="cst-search"
          type="search"
          placeholder="Name, state code or bioguide id…"
          aria-label="Search members"
          value={filters.search}
          onChange={(e) => setFilter("search", e.target.value)}
          style={inputStyle}
        />,
      )}
      {field(
        "cst-party",
        "Party",
        <select id="cst-party" value={filters.party} onChange={(e) => setFilter("party", e.target.value)} style={selectStyle} aria-label="Party">
          <option value="ALL">All parties</option>
          <option value="R">Republican</option>
          <option value="D">Democrat</option>
          <option value="I">Independent / other</option>
        </select>,
      )}
      {field(
        "cst-chamber",
        "Chamber",
        <select id="cst-chamber" value={filters.chamber} onChange={(e) => setFilter("chamber", e.target.value)} style={selectStyle} aria-label="Chamber">
          <option value="ALL">Both chambers</option>
          <option value="Senate">Senate</option>
          <option value="House">House</option>
        </select>,
      )}
      {field(
        "cst-state",
        "State",
        <select id="cst-state" value={filters.state} onChange={(e) => setFilter("state", e.target.value)} style={selectStyle} aria-label="State">
          <option value="ALL">All states</option>
          {US_STATES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>,
      )}
      {field(
        "cst-committee",
        "Committee (current)",
        <select id="cst-committee" value={filters.committee} onChange={(e) => setFilter("committee", e.target.value)} style={selectStyle} aria-label="Committee">
          <option value="ALL">All committees</option>
          {committeeOptions.map((c) => (
            <option key={c} value={c}>{committees?.[c] || c}</option>
          ))}
        </select>,
      )}
      <button
        type="button"
        className="cst-reset"
        onClick={reset}
        disabled={!active}
        aria-label="Reset filters"
        style={{
          height: CONTROL_HEIGHT,
          padding: "0 16px",
          background: "transparent",
          color: active ? T.text : T.muted,
          border: `1px solid ${active ? T.borderStrong : T.border}`,
          borderRadius: 4,
          fontWeight: 800,
          fontSize: 13,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          cursor: active ? "pointer" : "default",
          whiteSpace: "nowrap",
          alignSelf: "end",
        }}
      >
        Reset filters
      </button>
    </div>
  );
}

function Th({ label, k, align = "left", sortKey, dir, onClick, tip, color }) {
  const active = k && sortKey === k;
  return (
    <th
      scope="col"
      aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"}
      style={{ textAlign: align, color: active ? T.gold : color || undefined }}
    >
      {/* Inline flow: the info icon follows the last word of the label, even when the label wraps. */}
      <div style={{ textAlign: align, minWidth: 0 }}>
        {/* An inline span (not a <button>, which is always inline-block) so the
            info icon can sit on the label's last line. Keyboard: Enter/Space. */}
        <span
          role={k ? "button" : undefined}
          tabIndex={k ? 0 : undefined}
          className={`cst-sort${k ? "" : " cst-sort-static"}`}
          onClick={() => k && onClick?.(k)}
          onKeyDown={(e) => {
            if (!k) return;
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onClick?.(k);
            }
          }}
          aria-label={k ? `Sort by ${label}` : undefined}
        >
          {label}
          {active && <span aria-hidden style={{ fontSize: 13, marginLeft: 3 }}>{dir === "asc" ? "▲" : "▼"}</span>}
        </span>
        {tip && <span className="cst-tip"><InfoTip text={tip} /></span>}
      </div>
    </th>
  );
}

function Row({ m, rank, compKeys, navigate }) {
  const flags = m.flag_codes || [];
  const ev = m.evidence_counts || {};
  const to = `/scorecard/member/${m.bioguide}`;
  const sub = `${m.state} · ${m.chamber}${m.status === "former" ? ` · former (${m.first_year}–${m.last_year})` : ""}`;
  const onRowClick = (e) => {
    if (e.target.closest("a, button")) return;
    navigate(to);
  };
  return (
    <tr onClick={onRowClick}>
      <td className="cst-num" style={{ color: T.muted, fontSize: 13 }}>{rank}</td>
      <td>
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <LazyPhoto bioguide={m.bioguide} name={m.name} size={32} />
          <div style={{ minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <Link to={to} className="cst-name">{m.name}</Link>
              {flags.map((f) => (
                <Pill key={f} color={T.yellow} title={f}>{FLAG_LABEL[f] || f.replace(/_/g, " ")}</Pill>
              ))}
            </div>
            <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontSans, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{sub}</div>
          </div>
        </div>
      </td>
      <td className="cst-center">
        <PartyPill party={m.party} style={{ width: 32, textAlign: "center", padding: "2px 0" }} />
      </td>
      <td style={{ fontFamily: T.fontSans, fontSize: 14 }}>{m.state}</td>
      <td style={{ fontFamily: T.fontSans, fontSize: 14, color: T.textDim }}>{m.chamber}</td>
      <td className="cst-num" style={{ fontSize: 17, fontWeight: 800 }}>{fmtScore(m._score)}</td>
      {compKeys.map((k) => {
        const c = cellStatus(m, k);
        return (
          <td
            key={k}
            className={`cst-num cst-cell-${c.status}`}
            title={c.tip}
            aria-label={cellLabel(k, c)}
            style={{ fontSize: 14, color: Number(c.value) > 0 ? T.text : T.muted, cursor: c.tip ? "help" : undefined }}
          >
            {c.text}
            {c.mark && <PartialMark />}
          </td>
        );
      })}
      <td className="cst-num" style={{ fontSize: 13, color: T.muted }}>
        <span title="A: primary record" style={{ color: T.blueText }}>A{ev.A ?? 0}</span>{" "}
        <span title="B: credible reporting" style={{ color: T.yellow }}>B{ev.B ?? 0}</span>{" "}
        <span title="C: allegation, not scored">C{ev.C ?? 0}</span>
      </td>
    </tr>
  );
}

// Component cells: not checked → dash; partial (incomplete sources, or the
// stock committee half not checked) → the number with a mark, so a stored 0
// never reads as a verified 0.0. The tooltip says what was and was not checked.
function cellLabel(k, c) {
  if (c.status === "unchecked") return `${COMPONENT_SHORT[k]} not checked`;
  if (c.status === "partial") return `${COMPONENT_SHORT[k]} ${c.text}, partial check`;
  return undefined;
}

function PartialMark({ size = 11 }) {
  return (
    <span aria-hidden className="cst-mark" style={{ color: T.yellow, fontSize: size, verticalAlign: "top", marginLeft: 1 }}>
      *
    </span>
  );
}

function MobileCard({ m, rank, compKeys }) {
  const flags = m.flag_codes || [];
  const to = `/scorecard/member/${m.bioguide}`;
  const sub = `${m.state} · ${m.chamber}${m.status === "former" ? ` · former (${m.first_year}–${m.last_year})` : ""}`;
  return (
    <Link
      to={to}
      className="cst-card"
      style={{ display: "block", padding: "14px 16px", background: T.surface, borderBottom: `1px solid ${T.border}`, color: T.text, textDecoration: "none" }}
    >
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.muted, width: 28, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{rank}</span>
        <LazyPhoto bioguide={m.bioguide} name={m.name} size={40} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{m.name}</div>
          <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontSans, display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
            <PartyPill party={m.party} /> {sub}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ ...mono, color: T.muted, fontSize: 13 }}>Score</div>
          <div style={{ fontFamily: T.fontMono, fontSize: 22, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>{fmtScore(m._score)}</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
        {compKeys.map((k) => {
          const c = cellStatus(m, k);
          return (
            <span
              key={k}
              title={c.tip}
              aria-label={cellLabel(k, c)}
              style={{ fontFamily: T.fontMono, fontSize: 13, padding: "3px 7px", borderRadius: 4, border: `1px solid ${T.border}`, color: COMPONENT_TEXT_COLOR[k], fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
            >
              {COMPONENT_SHORT[k]} {c.text}
              {c.mark && <PartialMark size={10} />}
            </span>
          );
        })}
        {flags.map((f) => (
          <Pill key={f} color={T.yellow}>{FLAG_LABEL[f] || f}</Pill>
        ))}
      </div>
    </Link>
  );
}
