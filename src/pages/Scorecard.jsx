import React, { useState, useMemo, useRef, useEffect, Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { T, TRI } from "../styles/theme.js";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";
import { SectionHeader } from "../components/Reclamations.jsx";
import TriBand from "../components/TriBand.jsx";
import ZipLookupBox from "../components/accountability/ZipLookupBox.jsx";
import { useMediaQuery } from "../components/accountability/ui.jsx";
import { SCORE_NAME } from "../data/accountability/config.js";
// The Corruption Score tab (Dec 4, 2026) is lazy: its code and data load only
// when the tab is shown, so the main bundle does not grow with it.
const CorruptionScoreTab = lazy(() => import("./scorecard/CorruptionScoreTab.jsx"));

const TABLE_PAGE = 50; // rows rendered before "Show more" (keeps first paint ≤ ~60 photos)
import {
  MEMBERS,
  CONGRESS_META,
  PILLAR_KEYS,
  PILLAR_META,
  scoreToGrade,
  GRADE_SCALE,
} from "../data/congress-scores.js";
import {
  CANDIDATES,
  CANDIDATE_META,
  SCORING_BASIS_LABELS,
} from "../data/candidates-2026.js";

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY",
];

const PHOTO_BASE = "https://theunitedstates.io/images/congress/225x275/";

// Platform Alignment is "in progress" until enough bills are mapped; its zero
// averages are hidden below this threshold.
const ALIGNMENT_READY = CONGRESS_META.billsMapped >= 10;

export default function Scorecard() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [view, setView] = useState("corruption"); // "corruption" | "members" | "candidates"

  const hasCandidates = CANDIDATES.length > 0;

  return (
    <main style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label="Congressional Scorecard" />
      <HeroSection hasCandidates={hasCandidates} view={view} />

      {/* Find your representatives (ZIP) — the lookup runs in the browser; see /scorecard/my-reps */}
      <section style={{ padding: "0 24px 40px" }}>
        <div style={{ maxWidth: 1600, margin: "0 auto" }}>
          <ZipLookupBox compact />
        </div>
      </section>

      {view === "members" && <SummaryStats />}

      {/* View toggle */}
      <section style={{ padding: "0 24px 8px" }}>
        <div
          style={{
            margin: "0 auto",
            display: "flex",
            gap: 4,
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            padding: 4,
            width: "fit-content",
            maxWidth: "100%",
            flexWrap: "wrap",
          }}
        >
          {[
            { id: "corruption", label: SCORE_NAME, count: null },
            { id: "members", label: "Platform Alignment (in progress)", count: MEMBERS.length },
            { id: "candidates", label: "2026 Candidates", count: CANDIDATES.length },
          ].map((tab) => {
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setView(tab.id)}
                style={{
                  padding: "12px 22px",
                  background: active ? T.gold : "transparent",
                  color: active ? T.bg : T.textDim,
                  border: "none",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                  transition: "all 0.18s",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                {tab.label}
                {tab.count != null && (
                  <span
                    style={{
                      fontFamily: T.fontMono,
                      fontSize: 13,
                      fontWeight: 800,
                      background: active ? "rgba(0,0,0,0.2)" : T.bg2,
                      padding: "2px 8px",
                      borderRadius: 999,
                      color: active ? "rgba(255,255,255,0.85)" : T.muted,
                    }}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {view === "corruption" ? (
        <Suspense
          fallback={
            <div style={{ padding: "64px 24px", textAlign: "center", color: T.muted, fontFamily: T.fontSans, fontSize: 13, letterSpacing: "0.06em" }}>
              LOADING THE {SCORE_NAME.toUpperCase()} VIEW…
            </div>
          }
        >
          <CorruptionScoreTab />
        </Suspense>
      ) : view === "members" ? (
        <>
          <AlignmentNotice />
          <MemberTable onSelect={setSelectedMember} />
          {selectedMember && (
            <MemberDetail
              member={selectedMember}
              onClose={() => setSelectedMember(null)}
            />
          )}
          <StateView onSelect={setSelectedMember} />
        </>
      ) : (
        <>
          <CandidateTable onSelect={setSelectedCandidate} />
          {selectedCandidate && (
            <CandidateDetail
              candidate={selectedCandidate}
              onClose={() => setSelectedCandidate(null)}
            />
          )}
        </>
      )}

      {view !== "corruption" && <Methodology />}
    </main>
  );
}

/* ─── Platform Alignment notice (bill mapping in progress) ─────────── */

function AlignmentNotice() {
  return (
    <section style={{ padding: "16px 24px 0" }}>
      <div
        role="status"
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "14px 18px",
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderLeft: `3px solid ${T.gold}`,
          borderRadius: 6,
          fontSize: 13,
          lineHeight: 1.6,
          color: T.textDim,
        }}
      >
        <strong style={{ color: T.gold }}>Bill mapping is not finished yet.</strong>{" "}
        This view grades votes against the Five Pillars. {CONGRESS_META.billsMapped} of the 119th Congress's bills
        {CONGRESS_META.billsMapped === 1 ? " has" : " have"} been mapped so far, so the alignment scores and averages
        are placeholders until the mapping is complete. For documented money and conduct records, use the{" "}
        <strong style={{ color: T.text }}>{SCORE_NAME}</strong> tab.
      </div>
    </section>
  );
}

/* ─── Hero ─────────────────────────────────────────────────────────── */

function HeroSection({ hasCandidates, view }) {
  const corruption = view === "corruption";
  return (
    <section
      style={{
        padding: "80px 24px 96px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 14px",
            border: `1px solid ${T.borderStrong}`,
            borderRadius: 999,
            fontSize: 13,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: T.gold,
            fontWeight: 700,
            marginBottom: 32,
            background: "rgba(244,196,48,0.06)",
          }}
        >
          {corruption ? "119th Congress · 539 current members · 978 since 2015" : `119th Congress · ${MEMBERS.length} Members Scored`}
        </div>

        <h1
          className="display"
          style={{
            margin: 0,
            fontSize: "clamp(40px, 7vw, 84px)",
            lineHeight: 1.05,
            fontWeight: 800,
            letterSpacing: "-0.01em",
            color: T.text,
          }}
        >
          Congressional{" "}
          <span style={{ color: T.gold }}>Scorecard</span>
        </h1>

        <p
          style={{
            margin: "32px auto 0",
            maxWidth: 720,
            fontSize: "clamp(17px, 1.5vw, 20px)",
            lineHeight: 1.55,
            color: T.textDim,
            fontWeight: 500,
          }}
        >
          Two views of Congress{hasCandidates ? ", plus 2026 candidates" : ""}. The {SCORE_NAME} adds up documented money and
          conduct records (FEC, court, DOJ, Ethics, STOCK Act, GAO), with every point linked to its source. Platform Alignment
          grades votes against the Five Pillars and Twelve Reclamations{hasCandidates ? "; candidates are scored on stated platforms and prior records" : ""} —
          never on party affiliation or rhetoric.
        </p>

        <div style={{ marginTop: 40, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
          <a
            href={corruption ? "#corruption-score" : "#members"}
            style={{
              padding: "14px 24px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textDecoration: "none",
            }}
          >
            Search Members
          </a>
          <a
            href={corruption ? "/scorecard/methodology" : "#methodology"}
            style={{
              padding: "14px 24px",
              background: "transparent",
              color: T.text,
              border: `1px solid ${T.borderStrong}`,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textDecoration: "none",
            }}
          >
            Methodology
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Summary Stats ────────────────────────────────────────────────── */

function SummaryStats() {
  const gradeDistro = useMemo(() => {
    const bins = { A: 0, B: 0, C: 0, D: 0, F: 0 };
    MEMBERS.forEach((m) => {
      const letter = scoreToGrade(m.score).grade[0];
      bins[letter] = (bins[letter] || 0) + 1;
    });
    return bins;
  }, []);

  const avgScore = useMemo(
    () => (MEMBERS.reduce((s, m) => s + m.score, 0) / MEMBERS.length).toFixed(1),
    [],
  );

  const byParty = useMemo(() => {
    const r = MEMBERS.filter((m) => m.party === "R");
    const d = MEMBERS.filter((m) => m.party === "D");
    return {
      R: r.length ? (r.reduce((s, m) => s + m.score, 0) / r.length).toFixed(1) : "—",
      D: d.length ? (d.reduce((s, m) => s + m.score, 0) / d.length).toFixed(1) : "—",
    };
  }, []);

  // While bill mapping is unfinished (billsMapped < 10) the averages are all
  // zero and would mislead; show the mapping progress instead of "0.0".
  const stats = ALIGNMENT_READY
    ? [
        { value: MEMBERS.length, label: "Members Scored", color: T.gold },
        { value: scoreToGrade(Number(avgScore)).grade, label: "Average Grade", sub: `Score: ${avgScore}`, color: T.text },
        { value: byParty.R, label: "Avg Republican", color: T.redText },
        { value: byParty.D, label: "Avg Democrat", color: T.blueText },
        { value: gradeDistro.A + gradeDistro.B, label: "A or B Grade", sub: `${gradeDistro.D + gradeDistro.F} D or F`, color: T.green },
      ]
    : [
        { value: MEMBERS.length, label: "Members Listed", color: T.gold },
        { value: CONGRESS_META.billsMapped, label: "Bills Mapped", sub: "mapping in progress", color: T.text },
        { value: "—", label: "Avg Republican", sub: "available once mapping is complete", color: T.redText },
        { value: "—", label: "Avg Democrat", sub: "available once mapping is complete", color: T.blueText },
      ];

  return (
    <section
      style={{
        padding: "0 24px 64px",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 1,
          background: T.border,
          border: `1px solid ${T.border}`,
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        {stats.map((s, i) => (
          <div
            key={i}
            style={{
              background: T.surface,
              padding: "28px 24px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 36,
                fontWeight: 900,
                letterSpacing: "-0.02em",
                color: s.color,
                fontFamily: T.fontMono,
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontSize: 13,
                fontFamily: T.fontSans,
                letterSpacing: "0.08em",
                fontWeight: 600,
                textTransform: "uppercase",
                color: T.muted,
                marginTop: 6,
              }}
            >
              {s.label}
            </div>
            {s.sub && (
              <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>
                {s.sub}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Member Table ─────────────────────────────────────────────────── */

function MemberTable({ onSelect }) {
  const [search, setSearch] = useState("");
  const [filterParty, setFilterParty] = useState("ALL");
  const [filterChamber, setFilterChamber] = useState("ALL");
  const [filterState, setFilterState] = useState("ALL");
  const [filterGrade, setFilterGrade] = useState("ALL");
  const [sortKey, setSortKey] = useState("score");
  const [sortDir, setSortDir] = useState("desc");
  const [shown, setShown] = useState(TABLE_PAGE);

  useEffect(() => setShown(TABLE_PAGE), [search, filterParty, filterChamber, filterState, filterGrade, sortKey, sortDir]);

  const filtered = useMemo(() => {
    let list = [...MEMBERS];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (m) =>
          `${m.first} ${m.last}`.toLowerCase().includes(q) ||
          m.state.toLowerCase().includes(q),
      );
    }
    if (filterParty !== "ALL") list = list.filter((m) => m.party === filterParty);
    if (filterChamber !== "ALL") list = list.filter((m) => m.chamber === filterChamber);
    if (filterState !== "ALL") list = list.filter((m) => m.state === filterState);
    if (filterGrade !== "ALL") {
      list = list.filter((m) => scoreToGrade(m.score).grade[0] === filterGrade);
    }

    list.sort((a, b) => {
      let av, bv;
      if (sortKey === "score") { av = a.score; bv = b.score; }
      else if (sortKey === "name") { av = a.last; bv = b.last; }
      else if (sortKey === "state") { av = a.state; bv = b.state; }
      else if (PILLAR_KEYS.includes(sortKey)) { av = a.pillars[sortKey]; bv = b.pillars[sortKey]; }
      else { av = a.score; bv = b.score; }

      if (typeof av === "string") {
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortDir === "asc" ? av - bv : bv - av;
    });

    return list;
  }, [search, filterParty, filterChamber, filterState, filterGrade, sortKey, sortDir]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
  };

  const selectStyle = {
    background: T.surface,
    border: `1px solid ${T.border}`,
    color: T.text,
    padding: "10px 12px",
    borderRadius: 4,
    fontFamily: T.fontSans,
    fontSize: 13,
    letterSpacing: "0.06em",
    cursor: "pointer",
    minWidth: 100,
  };

  return (
    <section
      id="members"
      style={{
        padding: "64px 24px 96px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="Interactive Scorecard"
          title="Search, sort, and compare every member of Congress."
          intro={`${MEMBERS.length} members scored across ${PILLAR_KEYS.length} pillars and 12 reclamations. Click any row to see pillar-by-pillar breakdown and reclamation alignment.`}
        />

        {/* Filters */}
        <div
          style={{
            marginTop: 40,
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Search by name or state..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: "1 1 260px",
              background: T.surface,
              border: `1px solid ${T.border}`,
              color: T.text,
              padding: "12px 16px",
              borderRadius: 4,
              fontSize: 14,
              fontFamily: T.fontSans,
              outline: "none",
            }}
          />

          <select value={filterParty} onChange={(e) => setFilterParty(e.target.value)} style={selectStyle}>
            <option value="ALL">All Parties</option>
            <option value="R">Republican</option>
            <option value="D">Democrat</option>
            <option value="I">Independent</option>
          </select>

          <select value={filterChamber} onChange={(e) => setFilterChamber(e.target.value)} style={selectStyle}>
            <option value="ALL">Both Chambers</option>
            <option value="senate">Senate</option>
            <option value="house">House</option>
          </select>

          <select value={filterState} onChange={(e) => setFilterState(e.target.value)} style={selectStyle}>
            <option value="ALL">All States</option>
            {US_STATES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select value={filterGrade} onChange={(e) => setFilterGrade(e.target.value)} style={selectStyle}>
            <option value="ALL">All Grades</option>
            {["A", "B", "C", "D", "F"].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>

        {/* Results count */}
        <div
          style={{
            marginTop: 20,
            fontFamily: T.fontSans,
            fontSize: 13,
            color: T.muted,
            letterSpacing: "0.06em",
          }}
        >
          {filtered.length} MEMBER{filtered.length !== 1 ? "S" : ""} FOUND
        </div>

        {/* Table */}
        <div
          style={{
            marginTop: 16,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2.5fr 0.6fr 0.8fr 0.8fr repeat(5, 1fr)",
              background: T.surface2,
              padding: "14px 20px",
              gap: 8,
              borderBottom: `1px solid ${T.border}`,
            }}
            className="score-table-header"
          >
            <SortHeader label="Member" sortKey="name" current={sortKey} dir={sortDir} onClick={toggleSort} />
            <SortHeader label="Party" sortKey="party" current={sortKey} dir={sortDir} onClick={toggleSort} />
            <SortHeader label="Grade" sortKey="score" current={sortKey} dir={sortDir} onClick={toggleSort} />
            <SortHeader label="Score" sortKey="score" current={sortKey} dir={sortDir} onClick={toggleSort} />
            {PILLAR_KEYS.map((pk) => (
              <SortHeader
                key={pk}
                label={PILLAR_META[pk].short}
                sortKey={pk}
                current={sortKey}
                dir={sortDir}
                onClick={toggleSort}
              />
            ))}
          </div>

          {/* Rows */}
          {filtered.length === 0 && (
            <div style={{ padding: "40px 20px", textAlign: "center", color: T.muted, fontSize: 14 }}>
              No members match your filters.
            </div>
          )}
          {filtered.slice(0, shown).map((m) => (
            <MemberRow key={m.bioguide} member={m} onClick={() => onSelect(m)} />
          ))}
        </div>

        {shown < filtered.length && (
          <ShowMore shown={shown} total={filtered.length} onMore={() => setShown((n) => n + TABLE_PAGE)} onAll={() => setShown(filtered.length)} />
        )}

        <style>{`
          @media (max-width: 900px) {
            .score-table-header { display: none !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function SortHeader({ label, sortKey: sk, current, dir, onClick }) {
  const active = current === sk;
  return (
    <button
      onClick={() => onClick(sk)}
      style={{
        background: "none",
        border: "none",
        color: active ? T.gold : T.muted,
        fontFamily: T.fontSans,
        fontSize: 13,
        fontWeight: 800,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        cursor: "pointer",
        padding: 0,
        textAlign: "left",
        display: "flex",
        alignItems: "center",
        gap: 4,
      }}
    >
      {label}
      {active && <span style={{ fontSize: 13 }}>{dir === "asc" ? "▲" : "▼"}</span>}
    </button>
  );
}

function MemberRow({ member: m, onClick }) {
  const grade = scoreToGrade(m.score);
  const partyColor = m.party === "R" ? T.redText : m.party === "D" ? T.blueText : T.muted;
  // Render one variant per viewport so each row carries exactly one photo.
  const mobile = useMediaQuery("(max-width: 900px)");

  return (
    <>
      {/* Desktop row */}
      {!mobile && <div
        onClick={onClick}
        style={{
          display: "grid",
          gridTemplateColumns: "2.5fr 0.6fr 0.8fr 0.8fr repeat(5, 1fr)",
          background: T.surface,
          padding: "14px 20px",
          gap: 8,
          borderBottom: `1px solid ${T.border}`,
          cursor: "pointer",
          transition: "background 0.15s",
          alignItems: "center",
        }}
        className="score-table-row"
        onMouseEnter={(e) => (e.currentTarget.style.background = T.surface2)}
        onMouseLeave={(e) => (e.currentTarget.style.background = T.surface)}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <MemberPhoto bioguide={m.bioguide} size={36} name={`${m.first} ${m.last}`} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: T.text }}>
              {m.first} {m.last}
            </div>
            <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontMono }}>
              {m.state}{m.district ? `-${m.district}` : ""} · {m.chamber === "senate" ? "Senate" : "House"}
            </div>
          </div>
        </div>

        <div>
          <span
            style={{
              display: "inline-block",
              padding: "3px 10px",
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 800,
              fontFamily: T.fontMono,
              letterSpacing: "0.06em",
              color: partyColor,
              border: `1px solid ${partyColor}`,
              background: "transparent",
            }}
          >
            {m.party}
          </span>
        </div>

        <div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 36,
              height: 36,
              borderRadius: 6,
              background: grade.color,
              color: T.bg,
              fontWeight: 900,
              fontSize: 14,
              fontFamily: T.fontMono,
            }}
          >
            {grade.grade}
          </span>
        </div>

        <div style={{ fontFamily: T.fontMono, fontSize: 14, fontWeight: 700, color: T.text }}>
          {m.score > 0 ? "+" : ""}{m.score.toFixed(1)}
        </div>

        {PILLAR_KEYS.map((pk) => {
          const val = m.pillars[pk];
          const pillarGrade = scoreToGrade(val);
          return (
            <div key={pk} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <PillarBar value={val} color={PILLAR_META[pk].color} />
              <span
                style={{
                  fontFamily: T.fontMono,
                  fontSize: 13,
                  color: pillarGrade.color,
                  fontWeight: 700,
                }}
              >
                {val > 0 ? "+" : ""}{val.toFixed(1)}
              </span>
            </div>
          );
        })}
      </div>}

      {/* Mobile card */}
      {mobile && <div
        onClick={onClick}
        style={{
          display: "block",
          background: T.surface,
          padding: "16px 20px",
          borderBottom: `1px solid ${T.border}`,
          cursor: "pointer",
        }}
        className="score-table-card"
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <MemberPhoto bioguide={m.bioguide} size={40} name={`${m.first} ${m.last}`} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: T.text }}>
              {m.first} {m.last}
            </div>
            <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontMono }}>
              {m.party} · {m.state}{m.district ? `-${m.district}` : ""} · {m.chamber === "senate" ? "Senate" : "House"}
            </div>
          </div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 40,
              height: 40,
              borderRadius: 6,
              background: grade.color,
              color: T.bg,
              fontWeight: 900,
              fontSize: 16,
              fontFamily: T.fontMono,
            }}
          >
            {grade.grade}
          </span>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {PILLAR_KEYS.map((pk) => (
            <span
              key={pk}
              style={{
                fontFamily: T.fontMono,
                fontSize: 13,
                padding: "4px 8px",
                borderRadius: 4,
                border: `1px solid ${T.border}`,
                color: PILLAR_META[pk].color,
                fontWeight: 700,
              }}
            >
              {PILLAR_META[pk].short} {m.pillars[pk] > 0 ? "+" : ""}{m.pillars[pk].toFixed(1)}
            </span>
          ))}
        </div>
      </div>}
    </>
  );
}

function PillarBar({ value, color }) {
  const pct = Math.min(Math.abs(value) / 5, 1) * 100;
  const isPositive = value >= 0;
  return (
    <div
      style={{
        width: 48,
        height: 6,
        borderRadius: 3,
        background: T.bg,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          [isPositive ? "left" : "right"]: "50%",
          width: `${pct / 2}%`,
          background: color,
          borderRadius: 3,
          opacity: 0.85,
        }}
      />
    </div>
  );
}

function ShowMore({ shown, total, onMore, onAll }) {
  const btn = {
    padding: "11px 18px",
    background: "transparent",
    color: T.text,
    border: `1px solid ${T.borderStrong}`,
    borderRadius: 4,
    fontWeight: 800,
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    cursor: "pointer",
  };
  return (
    <div style={{ marginTop: 16, display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
      <button type="button" onClick={onMore} style={btn}>
        Show {Math.min(TABLE_PAGE, total - shown)} more
      </button>
      <button type="button" onClick={onAll} style={btn}>
        Show all {total}
      </button>
    </div>
  );
}

// Lazy photo with an initials placeholder. Rows are paginated (TABLE_PAGE) so
// first paint renders ≤ ~60 images; the browser defers the rest until scroll.
function MemberPhoto({ bioguide, size, name }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    const initials = String(name || "")
      .split(/\s+/)
      .filter(Boolean)
      .map((p) => p[0])
      .filter((c, i, a) => i === 0 || i === a.length - 1)
      .join("")
      .toUpperCase();
    return (
      <div
        aria-hidden
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: T.surface2,
          border: `1px solid ${T.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: Math.max(13, size * 0.34),
          fontFamily: T.fontMono,
          fontWeight: 800,
          color: T.muted,
          flexShrink: 0,
        }}
      >
        {initials || "?"}
      </div>
    );
  }
  return (
    <img
      src={`${PHOTO_BASE}${bioguide}.jpg`}
      alt=""
      loading="lazy"
      decoding="async"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        objectFit: "cover",
        objectPosition: "top",
        border: `2px solid ${T.border}`,
        flexShrink: 0,
        background: T.surface2,
      }}
      onError={() => setFailed(true)}
    />
  );
}

/* ─── Member Detail Modal ──────────────────────────────────────────── */

function MemberDetail({ member: m, onClose }) {
  const grade = scoreToGrade(m.score);
  const partyColor = m.party === "R" ? T.redText : m.party === "D" ? T.blueText : T.muted;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(7,11,21,0.88)",
        backdropFilter: "blur(18px)",
        overflow: "auto",
        display: "flex",
        justifyContent: "center",
        paddingTop: 80,
        paddingBottom: 80,
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 720,
          margin: "0 24px",
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 12,
          overflow: "hidden",
          alignSelf: "flex-start",
        }}
      >
        <TriBand height={3} />

        {/* Header */}
        <div style={{ padding: "32px 32px 24px", display: "flex", gap: 20, alignItems: "flex-start" }}>
          <MemberPhoto bioguide={m.bioguide} size={80} name={`${m.first} ${m.last}`} />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
              <h2 style={{ margin: 0, fontSize: 28, fontWeight: 900, color: T.text, letterSpacing: "-0.01em" }}>
                {m.first} {m.last}
              </h2>
              <span
                style={{
                  padding: "3px 10px",
                  borderRadius: 4,
                  fontSize: 13,
                  fontWeight: 800,
                  fontFamily: T.fontMono,
                  color: partyColor,
                  border: `1px solid ${partyColor}`,
                }}
              >
                {m.party}
              </span>
            </div>
            <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.muted, letterSpacing: "0.06em" }}>
              {m.chamber === "senate" ? "U.S. SENATOR" : "U.S. REPRESENTATIVE"} · {m.state}{m.district ? `-${m.district}` : ""} · {m.votesScored} VOTES SCORED
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: "none",
              border: `1px solid ${T.border}`,
              color: T.muted,
              width: 36,
              height: 36,
              borderRadius: 4,
              cursor: "pointer",
              fontSize: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* Overall Grade */}
        <div
          style={{
            margin: "0 32px",
            padding: 24,
            background: T.bg2,
            borderRadius: 8,
            border: `1px solid ${T.border}`,
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 10,
              background: grade.color,
              color: T.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 28,
              fontFamily: T.fontMono,
              flexShrink: 0,
            }}
          >
            {grade.grade}
          </div>
          <div>
            <div style={{ fontSize: 13, fontFamily: T.fontSans, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase", color: T.muted, marginBottom: 4 }}>
              Overall Reclaim Score
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, fontFamily: T.fontMono, color: T.text }}>
              {m.score > 0 ? "+" : ""}{m.score.toFixed(1)}
            </div>
          </div>
        </div>

        {/* Pillar Breakdown */}
        <div style={{ padding: "28px 32px 0" }}>
          <div style={{ fontSize: 13, fontFamily: T.fontSans, letterSpacing: "0.08em", textTransform: "uppercase", color: T.gold, fontWeight: 700, marginBottom: 16 }}>
            Five-Pillar Breakdown
          </div>
          <div style={{ display: "grid", gap: 1, background: T.border, borderRadius: 6, overflow: "hidden" }}>
            {PILLAR_KEYS.map((pk) => {
              const val = m.pillars[pk];
              const pg = scoreToGrade(val);
              const meta = PILLAR_META[pk];
              return (
                <div
                  key={pk}
                  style={{
                    background: T.bg2,
                    padding: "14px 16px",
                    display: "grid",
                    gridTemplateColumns: "1fr 80px 48px",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: meta.color }}>{meta.label}</div>
                  </div>
                  <div>
                    <DetailBar value={val} color={meta.color} />
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 32,
                        height: 24,
                        borderRadius: 4,
                        background: pg.color,
                        color: T.bg,
                        fontWeight: 800,
                        fontSize: 13,
                        fontFamily: T.fontMono,
                      }}
                    >
                      {pg.grade}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reclamation Alignment */}
        <div style={{ padding: "28px 32px 32px" }}>
          <div style={{ fontSize: 13, fontFamily: T.fontSans, letterSpacing: "0.08em", textTransform: "uppercase", color: T.gold, fontWeight: 700, marginBottom: 16 }}>
            Reclamation Alignment (% agreement)
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
              gap: 8,
            }}
          >
            {Object.entries(m.reclamations).map(([key, pct], i) => {
              const color = TRI[i % TRI.length];
              return (
                <div
                  key={key}
                  style={{
                    background: T.bg2,
                    border: `1px solid ${T.border}`,
                    borderRadius: 6,
                    padding: "12px 10px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: T.fontMono, fontSize: 13, color: T.muted, letterSpacing: "0.12em", marginBottom: 6 }}>
                    R-{key}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 900, fontFamily: T.fontMono, color }}>
                    {pct}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailBar({ value, color }) {
  const pct = Math.min(Math.abs(value) / 5, 1) * 100;
  const isPositive = value >= 0;
  return (
    <div style={{ position: "relative", height: 8, borderRadius: 4, background: T.surface }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          bottom: 0,
          width: 1,
          background: T.border,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          [isPositive ? "left" : "right"]: "50%",
          width: `${pct / 2}%`,
          background: color,
          borderRadius: 4,
        }}
      />
    </div>
  );
}

/* ─── State View ───────────────────────────────────────────────────── */

function StateView({ onSelect }) {
  const [selectedState, setSelectedState] = useState(null);

  const stateMap = useMemo(() => {
    const map = {};
    MEMBERS.forEach((m) => {
      if (!map[m.state]) map[m.state] = [];
      map[m.state].push(m);
    });
    Object.values(map).forEach((arr) => arr.sort((a, b) => b.score - a.score));
    return map;
  }, []);

  const statesRepresented = Object.keys(stateMap).sort();

  return (
    <section
      id="states"
      style={{ padding: "96px 24px" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="Browse by State"
          title="Find your representatives."
          intro="Select a state to see how its delegation scores against the Five Pillars."
        />

        <div
          style={{
            marginTop: 40,
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          {statesRepresented.map((st) => {
            const active = selectedState === st;
            const avg = stateMap[st].reduce((s, m) => s + m.score, 0) / stateMap[st].length;
            const grd = scoreToGrade(avg);
            return (
              <button
                key={st}
                onClick={() => setSelectedState(active ? null : st)}
                style={{
                  padding: "10px 14px",
                  background: active ? grd.color : T.surface,
                  color: active ? T.bg : T.text,
                  border: `1px solid ${active ? grd.color : T.border}`,
                  borderRadius: 4,
                  fontFamily: T.fontMono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {st}
              </button>
            );
          })}
        </div>

        {selectedState && stateMap[selectedState] && (
          <div
            style={{
              marginTop: 32,
              border: `1px solid ${T.border}`,
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                background: T.surface2,
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: `1px solid ${T.border}`,
              }}
            >
              <div style={{ fontFamily: T.fontSans, fontSize: 13, fontWeight: 700, color: T.text, letterSpacing: "0.08em" }}>
                {selectedState} DELEGATION
              </div>
              <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.muted }}>
                {stateMap[selectedState].length} member{stateMap[selectedState].length !== 1 ? "s" : ""}
              </div>
            </div>

            {stateMap[selectedState].map((m) => {
              const g = scoreToGrade(m.score);
              const pc = m.party === "R" ? T.redText : m.party === "D" ? T.blueText : T.muted;
              return (
                <div
                  key={m.bioguide}
                  onClick={() => onSelect(m)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 20px",
                    background: T.surface,
                    borderBottom: `1px solid ${T.border}`,
                    cursor: "pointer",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = T.surface2)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = T.surface)}
                >
                  <MemberPhoto bioguide={m.bioguide} size={40} name={`${m.first} ${m.last}`} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: T.text }}>
                      {m.first} {m.last}
                    </div>
                    <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.muted }}>
                      {m.chamber === "senate" ? "Senator" : `District ${m.district}`} · <span style={{ color: pc }}>{m.party}</span>
                    </div>
                  </div>
                  <div style={{ fontFamily: T.fontMono, fontSize: 14, fontWeight: 700, color: T.text, marginRight: 8 }}>
                    {m.score > 0 ? "+" : ""}{m.score.toFixed(1)}
                  </div>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 36,
                      height: 36,
                      borderRadius: 6,
                      background: g.color,
                      color: T.bg,
                      fontWeight: 900,
                      fontSize: 14,
                      fontFamily: T.fontMono,
                    }}
                  >
                    {g.grade}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Methodology ──────────────────────────────────────────────────── */

/* ─── Candidate Table ──────────────────────────────────────────────── */

function CandidateTable({ onSelect }) {
  const [search, setSearch] = useState("");
  const [filterParty, setFilterParty] = useState("ALL");
  const [filterChamber, setFilterChamber] = useState("ALL");
  const [filterState, setFilterState] = useState("ALL");
  const [sortKey, setSortKey] = useState("score");
  const [sortDir, setSortDir] = useState("desc");
  const [shown, setShown] = useState(TABLE_PAGE);

  useEffect(() => setShown(TABLE_PAGE), [search, filterParty, filterChamber, filterState, sortKey, sortDir]);

  const filtered = useMemo(() => {
    let list = [...CANDIDATES];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          `${c.first} ${c.last}`.toLowerCase().includes(q) ||
          c.state.toLowerCase().includes(q),
      );
    }
    if (filterParty !== "ALL") list = list.filter((c) => c.party === filterParty);
    if (filterChamber !== "ALL") list = list.filter((c) => c.chamber === filterChamber);
    if (filterState !== "ALL") list = list.filter((c) => c.state === filterState);

    list.sort((a, b) => {
      let av, bv;
      if (sortKey === "score") { av = a.score; bv = b.score; }
      else if (sortKey === "name") { av = a.last; bv = b.last; }
      else if (sortKey === "state") { av = a.state; bv = b.state; }
      else if (PILLAR_KEYS.includes(sortKey)) { av = a.pillars[sortKey]; bv = b.pillars[sortKey]; }
      else { av = a.score; bv = b.score; }

      if (typeof av === "string") return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      return sortDir === "asc" ? av - bv : bv - av;
    });

    return list;
  }, [search, filterParty, filterChamber, filterState, sortKey, sortDir]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
  };

  const selectStyle = {
    background: T.surface,
    border: `1px solid ${T.border}`,
    color: T.text,
    padding: "10px 12px",
    borderRadius: 4,
    fontFamily: T.fontSans,
    fontSize: 13,
    letterSpacing: "0.06em",
    cursor: "pointer",
    minWidth: 100,
  };

  if (CANDIDATES.length === 0) {
    return (
      <section
        style={{
          padding: "64px 24px 96px",
          background: T.bg2,
          borderTop: `1px solid ${T.border}`,
          borderBottom: `1px solid ${T.border}`,
        }}
      >
        <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
          <div
            style={{
              fontFamily: T.fontSans,
              color: T.gold,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            — 2026 Candidate Scorecard · Coming Soon
          </div>
          <h3
            style={{
              margin: "0 0 16px 0",
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: T.text,
            }}
          >
            Candidates will be scored as they declare and publish platforms.
          </h3>
          <p style={{ color: T.textDim, fontSize: 15, lineHeight: 1.6, maxWidth: 640, margin: "0 auto" }}>
            Every candidate running for the U.S. House or Senate in 2026 will be
            evaluated against the Five Pillars and Twelve Reclamations. Scores are
            based on stated campaign platforms, policy surveys, endorsements, and
            prior voting records where available.
          </p>
          <div
            style={{
              marginTop: 32,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 1,
              background: T.border,
              borderRadius: 8,
              overflow: "hidden",
              maxWidth: 600,
              margin: "32px auto 0",
            }}
          >
            {[
              { icon: "1", label: "Published Platform", desc: "Campaign website and policy docs scored against pillars" },
              { icon: "2", label: "Prior Record", desc: "Past votes, sponsorships, and co-sponsorships where available" },
              { icon: "3", label: "Policy Survey", desc: "Candidates invited to complete the Reclaim Initiative questionnaire" },
            ].map((step) => (
              <div key={step.icon} style={{ background: T.surface, padding: "24px 20px" }}>
                <div style={{ fontSize: 24, fontWeight: 900, fontFamily: T.fontMono, color: T.gold, marginBottom: 8 }}>{step.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: T.text, marginBottom: 4 }}>{step.label}</div>
                <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.4 }}>{step.desc}</div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32, fontSize: 13, color: T.muted, fontStyle: "italic" }}>
            Know a candidate who should be evaluated?{" "}
            <Link to="/#contact" style={{ color: T.gold, textDecoration: "none", fontWeight: 700 }}>
              Submit their name →
            </Link>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="candidates"
      style={{
        padding: "64px 24px 96px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="2026 Candidate Scorecard"
          title="How candidates stack up against the Five Pillars — before they take office."
          intro={`${CANDIDATES.length} candidates evaluated. Scored on published platforms, policy positions, and prior records. Click any row to see the full breakdown.`}
        />

        {/* Filters */}
        <div style={{ marginTop: 40, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <input
            type="text"
            placeholder="Search by name or state..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: "1 1 260px",
              background: T.surface,
              border: `1px solid ${T.border}`,
              color: T.text,
              padding: "12px 16px",
              borderRadius: 4,
              fontSize: 14,
              fontFamily: T.fontSans,
              outline: "none",
            }}
          />
          <select value={filterParty} onChange={(e) => setFilterParty(e.target.value)} style={selectStyle}>
            <option value="ALL">All Parties</option>
            <option value="R">Republican</option>
            <option value="D">Democrat</option>
            <option value="I">Independent</option>
            <option value="L">Libertarian</option>
            <option value="G">Green</option>
          </select>
          <select value={filterChamber} onChange={(e) => setFilterChamber(e.target.value)} style={selectStyle}>
            <option value="ALL">Both Chambers</option>
            <option value="senate">Senate</option>
            <option value="house">House</option>
          </select>
          <select value={filterState} onChange={(e) => setFilterState(e.target.value)} style={selectStyle}>
            <option value="ALL">All States</option>
            {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div style={{ marginTop: 20, fontFamily: T.fontSans, fontSize: 13, color: T.muted, letterSpacing: "0.06em" }}>
          {filtered.length} CANDIDATE{filtered.length !== 1 ? "S" : ""} FOUND
        </div>

        {/* Table */}
        <div style={{ marginTop: 16, border: `1px solid ${T.border}`, borderRadius: 8, overflow: "hidden" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2.5fr 0.6fr 0.8fr 0.8fr 1.2fr repeat(5, 1fr)",
              background: T.surface2,
              padding: "14px 20px",
              gap: 8,
              borderBottom: `1px solid ${T.border}`,
            }}
            className="cand-table-header"
          >
            <SortHeader label="Candidate" sortKey="name" current={sortKey} dir={sortDir} onClick={toggleSort} />
            <SortHeader label="Party" sortKey="party" current={sortKey} dir={sortDir} onClick={toggleSort} />
            <SortHeader label="Grade" sortKey="score" current={sortKey} dir={sortDir} onClick={toggleSort} />
            <SortHeader label="Score" sortKey="score" current={sortKey} dir={sortDir} onClick={toggleSort} />
            <div style={{ fontFamily: T.fontSans, fontSize: 13, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: T.muted }}>
              Basis
            </div>
            {PILLAR_KEYS.map((pk) => (
              <SortHeader key={pk} label={PILLAR_META[pk].short} sortKey={pk} current={sortKey} dir={sortDir} onClick={toggleSort} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ padding: "40px 20px", textAlign: "center", color: T.muted, fontSize: 14 }}>
              No candidates match your filters.
            </div>
          )}
          {filtered.slice(0, shown).map((c) => (
            <CandidateRow key={c.id} candidate={c} onClick={() => onSelect(c)} />
          ))}
        </div>

        {shown < filtered.length && (
          <ShowMore shown={shown} total={filtered.length} onMore={() => setShown((n) => n + TABLE_PAGE)} onAll={() => setShown(filtered.length)} />
        )}

        <style>{`
          @media (max-width: 900px) {
            .cand-table-header { display: none !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function CandidateRow({ candidate: c, onClick }) {
  const grade = scoreToGrade(c.score);
  const partyColor = c.party === "R" ? T.redText : c.party === "D" ? T.blueText : c.party === "L" ? "#A78BFA" : c.party === "G" ? T.green : T.muted;
  const basisLabel = SCORING_BASIS_LABELS[c.scoringBasis] || c.scoringBasis;
  const mobile = useMediaQuery("(max-width: 900px)");

  return (
    <>
      {/* Desktop row */}
      {!mobile && <div
        onClick={onClick}
        style={{
          display: "grid",
          gridTemplateColumns: "2.5fr 0.6fr 0.8fr 0.8fr 1.2fr repeat(5, 1fr)",
          background: T.surface,
          padding: "14px 20px",
          gap: 8,
          borderBottom: `1px solid ${T.border}`,
          cursor: "pointer",
          transition: "background 0.15s",
          alignItems: "center",
        }}
        className="cand-table-row"
        onMouseEnter={(e) => (e.currentTarget.style.background = T.surface2)}
        onMouseLeave={(e) => (e.currentTarget.style.background = T.surface)}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <CandidatePhoto photo={c.photo} size={36} name={`${c.first} ${c.last}`} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: T.text }}>
              {c.first} {c.last}
              {c.incumbent && (
                <span style={{ fontFamily: T.fontSans, fontSize: 13, color: T.gold, marginLeft: 8, letterSpacing: "0.06em", fontWeight: 800, background: "rgba(244,196,48,0.1)", padding: "2px 6px", borderRadius: 3, verticalAlign: "middle" }}>
                  INCUMBENT
                </span>
              )}
            </div>
            <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontMono }}>
              {c.state}{c.district ? `-${c.district}` : ""} · {c.chamber === "senate" ? "Senate" : "House"}
            </div>
          </div>
        </div>

        <div>
          <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 4, fontSize: 13, fontWeight: 800, fontFamily: T.fontMono, letterSpacing: "0.06em", color: partyColor, border: `1px solid ${partyColor}`, background: "transparent" }}>
            {c.party}
          </span>
        </div>

        <div>
          <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 36, height: 36, borderRadius: 6, background: grade.color, color: T.bg, fontWeight: 900, fontSize: 14, fontFamily: T.fontMono }}>
            {grade.grade}
          </span>
        </div>

        <div style={{ fontFamily: T.fontMono, fontSize: 14, fontWeight: 700, color: T.text }}>
          {c.score > 0 ? "+" : ""}{c.score.toFixed(1)}
        </div>

        <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.muted, letterSpacing: "0.08em" }}>
          {basisLabel}
        </div>

        {PILLAR_KEYS.map((pk) => {
          const val = c.pillars[pk];
          const pillarGrade = scoreToGrade(val);
          return (
            <div key={pk} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <PillarBar value={val} color={PILLAR_META[pk].color} />
              <span style={{ fontFamily: T.fontMono, fontSize: 13, color: pillarGrade.color, fontWeight: 700 }}>
                {val > 0 ? "+" : ""}{val.toFixed(1)}
              </span>
            </div>
          );
        })}
      </div>}

      {/* Mobile card */}
      {mobile && <div
        onClick={onClick}
        style={{ display: "block", background: T.surface, padding: "16px 20px", borderBottom: `1px solid ${T.border}`, cursor: "pointer" }}
        className="cand-table-card"
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <CandidatePhoto photo={c.photo} size={40} name={`${c.first} ${c.last}`} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: T.text }}>{c.first} {c.last}</div>
            <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontMono }}>
              {c.party} · {c.state}{c.district ? `-${c.district}` : ""} · {basisLabel}
            </div>
          </div>
          <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 6, background: grade.color, color: T.bg, fontWeight: 900, fontSize: 16, fontFamily: T.fontMono }}>
            {grade.grade}
          </span>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {PILLAR_KEYS.map((pk) => (
            <span key={pk} style={{ fontFamily: T.fontMono, fontSize: 13, padding: "4px 8px", borderRadius: 4, border: `1px solid ${T.border}`, color: PILLAR_META[pk].color, fontWeight: 700 }}>
              {PILLAR_META[pk].short} {c.pillars[pk] > 0 ? "+" : ""}{c.pillars[pk].toFixed(1)}
            </span>
          ))}
        </div>
      </div>}
    </>
  );
}

function CandidatePhoto({ photo, size, name }) {
  const [failed, setFailed] = useState(false);
  if (!photo || failed) {
    const initials = String(name || "")
      .split(/\s+/)
      .filter(Boolean)
      .map((p) => p[0])
      .filter((c, i, a) => i === 0 || i === a.length - 1)
      .join("")
      .toUpperCase();
    return (
      <div
        aria-hidden
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: T.surface2,
          border: `1px solid ${T.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: Math.max(13, size * 0.34),
          fontFamily: T.fontMono,
          fontWeight: 800,
          color: T.muted,
          flexShrink: 0,
        }}
      >
        {initials || "?"}
      </div>
    );
  }
  return (
    <img
      src={photo}
      alt=""
      loading="lazy"
      decoding="async"
      width={size}
      height={size}
      style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover", border: `2px solid ${T.border}`, flexShrink: 0, background: T.surface2 }}
      onError={() => setFailed(true)}
    />
  );
}

/* ─── Candidate Detail Modal ──────────────────────────────────────── */

function CandidateDetail({ candidate: c, onClose }) {
  const grade = scoreToGrade(c.score);
  const partyColor = c.party === "R" ? T.redText : c.party === "D" ? T.blueText : c.party === "L" ? "#A78BFA" : c.party === "G" ? T.green : T.muted;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: T.bg,
          border: `1px solid ${T.border}`,
          borderRadius: 12,
          maxWidth: 680,
          width: "100%",
          maxHeight: "85vh",
          overflow: "auto",
          padding: 0,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "28px 28px 24px",
            borderBottom: `1px solid ${T.border}`,
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <CandidatePhoto photo={c.photo} size={72} name={`${c.first} ${c.last}`} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: T.text }}>
              {c.first} {c.last}
              {c.incumbent && (
                <span style={{ fontFamily: T.fontSans, fontSize: 13, color: T.gold, marginLeft: 10, letterSpacing: "0.06em", fontWeight: 800 }}>
                  INCUMBENT
                </span>
              )}
            </div>
            <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontMono, marginTop: 4, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: partyColor, fontWeight: 800 }}>{c.party}</span>
              · {c.state}{c.district ? `-${c.district}` : ""} · {c.chamber === "senate" ? "Senate" : "House"}
            </div>
            <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontSans, marginTop: 4 }}>
              Scored via: {SCORING_BASIS_LABELS[c.scoringBasis] || c.scoringBasis}
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 10,
                background: grade.color,
                color: T.bg,
                fontSize: 24,
                fontWeight: 900,
                fontFamily: T.fontMono,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {grade.grade}
            </div>
            <div style={{ fontFamily: T.fontMono, fontSize: 13, fontWeight: 800, color: T.text, marginTop: 6 }}>
              {c.score > 0 ? "+" : ""}{c.score.toFixed(1)}
            </div>
          </div>
        </div>

        {/* Summary */}
        {c.summary && (
          <div style={{ padding: "16px 28px", borderBottom: `1px solid ${T.border}`, fontSize: 14, color: T.textDim, lineHeight: 1.6 }}>
            {c.summary}
          </div>
        )}

        {/* Pillar breakdown */}
        <div style={{ padding: "24px 28px" }}>
          <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.gold, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
            Five-Pillar Breakdown
          </div>
          {PILLAR_KEYS.map((pk) => {
            const val = c.pillars[pk];
            const pGrade = scoreToGrade(val);
            const pct = Math.min(Math.abs(val) / 5, 1) * 100;
            const isPositive = val >= 0;
            return (
              <div key={pk} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: T.text }}>{PILLAR_META[pk].label}</span>
                  <span style={{ fontFamily: T.fontMono, fontSize: 13, fontWeight: 800, color: pGrade.color }}>
                    {val > 0 ? "+" : ""}{val.toFixed(1)}
                  </span>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: T.surface, position: "relative", overflow: "hidden" }}>
                  <div style={{
                    position: "absolute",
                    top: 0, bottom: 0,
                    left: isPositive ? "50%" : undefined,
                    right: isPositive ? undefined : "50%",
                    width: `${pct / 2}%`,
                    background: PILLAR_META[pk].color,
                    borderRadius: 4,
                  }} />
                  <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: 1, background: T.borderStrong }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Key positions */}
        {c.keyPositions && c.keyPositions.length > 0 && (
          <div style={{ padding: "0 28px 24px" }}>
            <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.gold, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
              Key Positions
            </div>
            {c.keyPositions.map((kp, i) => (
              <div
                key={i}
                style={{
                  padding: "12px 16px",
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderLeft: `3px solid ${kp.impact === "+" ? T.green : T.crimson}`,
                  borderRadius: 4,
                  marginBottom: 6,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: T.text, fontWeight: 600, lineHeight: 1.4 }}>{kp.position}</div>
                  <div style={{ fontSize: 13, fontFamily: T.fontSans, color: T.muted, marginTop: 4, letterSpacing: "0.08em", fontWeight: 600, textTransform: "uppercase" }}>
                    {PILLAR_META[kp.pillar]?.label || kp.pillar}
                  </div>
                </div>
                <div style={{ fontFamily: T.fontMono, fontSize: 18, fontWeight: 900, color: kp.impact === "+" ? T.green : T.crimson, flexShrink: 0 }}>
                  {kp.impact === "+" ? "+" : "-"}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reclamation alignment */}
        {c.reclamations && (
          <div style={{ padding: "0 28px 24px" }}>
            <div style={{ fontFamily: T.fontSans, fontSize: 13, color: T.gold, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>
              Reclamation Alignment
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 6 }}>
              {Array.from({ length: 12 }, (_, i) => {
                const key = String(i + 1).padStart(2, "0");
                const pct = c.reclamations[key] || 0;
                return (
                  <div key={key} style={{ background: T.surface, borderRadius: 4, padding: "10px 12px", border: `1px solid ${T.border}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.muted, fontWeight: 700 }}>R-{key}</span>
                      <span style={{ fontFamily: T.fontMono, fontSize: 13, color: pct >= 50 ? T.green : T.muted, fontWeight: 800 }}>{pct}%</span>
                    </div>
                    <div style={{ height: 4, borderRadius: 2, background: T.bg2 }}>
                      <div style={{ width: `${pct}%`, height: "100%", borderRadius: 2, background: pct >= 50 ? T.green : T.muted, transition: "width 0.3s" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Website + close */}
        <div style={{ padding: "16px 28px 24px", borderTop: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {c.website ? (
            <a href={c.website} target="_blank" rel="noopener noreferrer" style={{ color: T.gold, fontSize: 13, fontWeight: 700, textDecoration: "none" }}>
              Campaign Website →
            </a>
          ) : <span />}
          <button
            onClick={onClose}
            style={{
              padding: "10px 20px",
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 4,
              color: T.text,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Methodology ─────────────────────────────────────────────────── */

function Methodology() {
  const steps = [
    {
      n: "01",
      title: "Bill Collection",
      body: "Every bill introduced in the 119th Congress is collected from Congress.gov. We focus on bills that received floor votes, cosponsorship activity, or committee action — not resolutions naming post offices.",
    },
    {
      n: "02",
      title: "Five-Pillar Classification",
      body: "Each bill is classified against the Five Pillars: Freedom, Household Finances, Public Health, Transparency, and Government Spending. A bill can impact multiple pillars. Classification uses the bill text, CBO scores, and committee reports.",
    },
    {
      n: "03",
      title: "Vote Impact Scoring",
      body: "For each pillar a bill touches, we determine whether a YEA or NAY vote aligns with the Reclaim Initiative's position. Members receive positive or negative marks based on their vote relative to the pillar impact.",
    },
    {
      n: "04",
      title: "Reclamation Mapping",
      body: "Bills are additionally mapped to the 12 Reclamations. Each member's voting pattern produces a percentage alignment with each Reclamation — showing which parts of the framework they naturally support or oppose.",
    },
    {
      n: "05",
      title: "Composite Scoring",
      body: "Pillar scores are aggregated into a composite score on a −5 to +5 scale. The composite weights all five pillars equally. Letter grades are assigned from A+ (4.5+) through F (below −2.5).",
    },
  ];

  return (
    <section
      id="methodology"
      style={{
        padding: "96px 24px 80px",
        background: T.bg2,
        borderTop: `1px solid ${T.border}`,
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="How We Score"
          title="Transparent. Nonpartisan. Math-based."
          intro={`The Platform Alignment view uses votes only; the ${SCORE_NAME} view uses documented money and conduct records. Alignment scores are calculated from public voting records and bill text — not editorial judgment or party loyalty — and every score is reproducible.`}
        />

        <div
          style={{
            marginTop: 56,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 1,
            background: T.border,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {steps.map((step) => (
            <div
              key={step.n}
              style={{
                background: T.surface,
                padding: "28px 24px",
                display: "grid",
                gridTemplateRows: "subgrid",
                gridRow: "span 3",
                gap: 0,
              }}
            >
              <div
                style={{
                  fontFamily: T.fontSans,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: T.gold,
                  paddingBottom: 10,
                }}
              >
                STEP {step.n}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: T.text,
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                  paddingBottom: 10,
                }}
              >
                {step.title}
              </div>
              <p style={{ margin: 0, fontSize: 13, color: T.textDim, lineHeight: 1.6 }}>
                {step.body}
              </p>
            </div>
          ))}
        </div>

        {/* Grade Scale Legend */}
        <div style={{ marginTop: 48 }}>
          <div
            style={{
              fontSize: 13,
              fontFamily: T.fontSans,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: T.muted,
              fontWeight: 700,
              marginBottom: 16,
              textAlign: "center",
            }}
          >
            Grade Scale
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
            {GRADE_SCALE.map((g) => (
              <div
                key={g.grade}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 12px",
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderRadius: 4,
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 24,
                    height: 24,
                    borderRadius: 4,
                    background: g.color,
                    color: T.bg,
                    fontWeight: 900,
                    fontSize: 13,
                    fontFamily: T.fontMono,
                  }}
                >
                  {g.grade}
                </span>
                <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.muted, letterSpacing: "0.06em" }}>
                  ≥ {g.min}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 48, textAlign: "center" }}>
          <Link
            to="/candidates"
            style={{
              display: "inline-block",
              padding: "14px 28px",
              background: T.gold,
              color: T.bg,
              borderRadius: 4,
              fontWeight: 800,
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              textDecoration: "none",
            }}
          >
            For Candidates — Adopt the Framework →
          </Link>
        </div>
      </div>
    </section>
  );
}
