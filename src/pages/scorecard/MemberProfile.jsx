import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { T } from "../../styles/theme.js";
import PageBreadcrumb from "../../components/PageBreadcrumb.jsx";
import { SCORE_NAME, PAC_GIFT_NOTE, COMPONENT_SHORT } from "../../data/accountability/config.js";
import {
  loadProfile,
  loadMethodology,
  loadCommittees,
  loadMemberEdges,
  loadNodes,
  loadSchema,
  useLoaded,
} from "../../data/accountability/load.js";
import { useComponentToggles, useUnverifiedLeads } from "../../data/accountability/prefs.js";
import { computeScore, fmtScore, fmtUsd, fmtUsdFull, recordStatusWord } from "../../data/accountability/score.js";
import { decodeEdge, decodeNode, makeFieldIndex, edgeUsd, filingUrl, KIND_LABEL, committeeUrl } from "../../data/accountability/moneymap.js";
import LazyPhoto from "../../components/accountability/LazyPhoto.jsx";
import ComponentBar, { COMPONENT_COLOR } from "../../components/accountability/ComponentBar.jsx";
import ComponentToggles from "../../components/accountability/ComponentToggles.jsx";
import RevisionNotice from "../../components/accountability/RevisionNotice.jsx";
import LegalNote from "../../components/accountability/LegalNote.jsx";
import SampleDataBanner from "../../components/accountability/SampleDataBanner.jsx";
import {
  PartyPill, RevisedTag, GradeBadge, Pill, ExternalLink, Notice, Loading, ErrorBox, Collapsible, Btn, Switch, mono, card,
} from "../../components/accountability/ui.jsx";

const MONEY_GROUPS = [
  ["direct", "Direct PAC contributions"],
  ["earmarked_conduit", "Earmarked through a conduit (24T)"],
  ["ie_for", "Independent spending FOR"],
  ["coordinated", "Party-coordinated spending"],
  ["comm_cost", "Communication costs"],
];

export default function MemberProfile() {
  const { bioguide } = useParams();
  const { data, error, loading } = useLoaded(
    () => Promise.all([loadProfile(bioguide), loadMethodology(), loadCommittees()]),
    [bioguide],
  );
  const [p, methodology, committees] = data || [];
  const [enabled] = useComponentToggles();
  const [showLeads, setShowLeads] = useUnverifiedLeads();

  return (
    <main style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label={p ? p.name : "Member profile"} />
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 64px" }}>
        <SampleDataBanner />
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", ...mono, color: T.muted }}>
          <Link to="/scorecard" style={{ color: T.gold }}>← {SCORE_NAME} table</Link>
          <Link to="/money-map" state={{ focus: `M:${bioguide}` }} style={{ color: T.textDim }}>See on Money Map →</Link>
          <Link to="/scorecard/methodology" style={{ color: T.textDim }}>Methodology →</Link>
        </div>

        {loading && <Loading label="Loading the profile…" />}
        {error && (
          <div style={{ marginTop: 24 }}>
            <ErrorBox error={error} what={`The profile for ${bioguide}`} />
            <p style={{ color: T.muted, fontSize: 13 }}>
              If the site is running on sample data, only 22 profiles are available. The full snapshot lives in <code>public/data/accountability/members/</code>.
            </p>
          </div>
        )}

        {p && (
          <>
            <Header p={p} enabled={enabled} methodology={methodology} />
            <RevisionNotice style={{ marginTop: 20 }} />

            {p.flags?.length > 0 && (
              <Notice color={T.yellow} title="Under review" style={{ marginTop: 16 }}>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {p.flags.map((f, i) => (
                    <li key={i}>
                      <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.muted }}>{f.code}</span> — {f.text}{" "}
                      {f.source_url && <ExternalLink href={f.source_url}>Source</ExternalLink>}
                    </li>
                  ))}
                </ul>
              </Notice>
            )}

            {p.revision && p.revision.status !== "unchanged" && (
              <div style={{ marginTop: 16 }}>
                <Collapsible
                  title={`What changed on Dec 4, 2026 — was ${fmtScore(p.revision.nov27_published_score)}, ${laterFill(p) ? `${fmtScore(p.revision.revised_score)} after Dec 4` : `now ${fmtScore(p.revision.revised_score)}`} (${p.revision.delta > 0 ? "+" : ""}${fmtScore(p.revision.delta)})`}
                  count={p.revision.changes?.length}
                >
                  <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 10, fontSize: 13, lineHeight: 1.55, color: T.textDim }}>
                    {(p.revision.changes || []).map((c, i) => (
                      <li key={i}>
                        <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.yellow }}>{c.code}</span>{" "}
                        <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.text }}>
                          {c.points > 0 ? "+" : ""}{fmtScore(c.points)}
                        </span>{" "}
                        — {c.text} {c.source_url && <ExternalLink href={c.source_url}>Source</ExternalLink>}
                      </li>
                    ))}
                  </ul>
                  {p.revision.nov27_components && (
                    <div style={{ marginTop: 12, fontSize: 13, color: T.muted, fontFamily: T.fontSans }}>
                      Nov 27 parts: {Object.entries(p.revision.nov27_components).map(([k, v]) => `${k} ${fmtScore(v)}`).join(" · ")}
                    </div>
                  )}
                </Collapsible>
              </div>
            )}

            {laterFill(p) && <CoverageFillBlock fill={p.coverage_fill_2026_12_30} />}

            <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 16, alignItems: "start" }}>
              <ComponentToggles methodology={methodology} compact />
              <div style={{ ...card, padding: 16 }}>
                <Switch
                  id="leads-profile"
                  checked={showLeads}
                  onChange={setShowLeads}
                  label="Show unverified leads"
                  hint="Grade C or unconfirmed items. Off by default; they are never shown as fact and never scored."
                />
              </div>
            </div>

            <Drivers p={p} enabled={enabled} showLeads={showLeads} />
            <OfficialRecord p={p} showLeads={showLeads} />
            <FamilyLabel p={p} showLeads={showLeads} />
            <MoneyIn p={p} />
            <Committees p={p} committees={committees} />
            <StockAndWealth p={p} enabled={enabled} />
            <Coverage p={p} />
          </>
        )}
      </div>
      <LegalNote />
    </main>
  );
}

function Header({ p, enabled, methodology }) {
  const score = computeScore(p, enabled);
  const years = p.status === "former" ? `${p.first_year}–${p.last_year}` : `since ${p.first_year}`;
  return (
    <header style={{ ...card, marginTop: 20, padding: 24, display: "flex", gap: 22, flexWrap: "wrap", alignItems: "flex-start" }}>
      <LazyPhoto bioguide={p.bioguide} src={p.photo} name={p.name} size={88} eager />
      <div style={{ flex: "1 1 320px", minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <h1 className="display" style={{ margin: 0, fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 800, color: T.text, letterSpacing: "-0.01em", lineHeight: 1.05 }}>{p.name}</h1>
          <PartyPill party={p.party} />
          {p.status === "former" && <Pill color={T.muted}>Former</Pill>}
          {(p.flags || []).map((f) => (
            <Pill key={f.code} color={T.yellow}>Record corrected Dec 4</Pill>
          ))}
        </div>
        <div style={{ ...mono, color: T.muted, marginTop: 8 }}>
          {p.chamber === "Senate" ? "U.S. Senator" : "U.S. Representative"} · {p.state} · {years} · {p.finding_status}
        </div>
        <div style={{ marginTop: 18 }}>
          <ComponentBar components={p.components} enabled={enabled} showLegend methodology={methodology} height={12} row={p} />
        </div>
      </div>
      <div style={{ textAlign: "right", minWidth: 160 }}>
        <div style={{ ...mono, color: T.muted }}>{SCORE_NAME}</div>
        <div style={{ fontFamily: T.fontMono, fontSize: 52, fontWeight: 900, color: T.text, lineHeight: 1 }}>{fmtScore(score)}</div>
        <div style={{ marginTop: 6, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
          <RevisedTag status={p.score_status} />
          {p.score_status !== "unchanged" && (
            <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontSans }}>was {fmtScore(p.score_nov27_published)} on Nov 27</div>
          )}
          <div style={{ fontSize: 13, color: T.muted }}>
            Evidence: <span style={{ color: T.blueText }}>A {p.evidence_counts?.A ?? 0}</span> · <span style={{ color: T.yellow }}>B {p.evidence_counts?.B ?? 0}</span> · C {p.evidence_counts?.C ?? 0}
          </div>
        </div>
      </div>
    </header>
  );
}

// The Dec 30, 2026 coverage fill changed this member's published score or one
// of its parts after the Dec 4 revision (see coverage_fill_2026_12_30).
function laterFill(p) {
  const f = p?.coverage_fill_2026_12_30;
  return Boolean(f && f.components_before_after && Object.keys(f.components_before_after).length > 0);
}

const FILL_LABEL = {
  O: "Official record: House Ethics finding added by the Dec 30, 2026 outcomes sweep (see the record below).",
  H: "Contract overlap scored for former members (former-member scale, joint no-bid cap).",
  C: "Committee capture filled from Clerk lists, roster history and press reports.",
  S: "Stock committee-conflict half filled from the member's annual financial disclosures.",
};

function CoverageFillBlock({ fill }) {
  const before = fill.score_default_before ?? 0;
  const after = fill.score_default_after ?? 0;
  const delta = Math.round((after - before) * 10) / 10;
  const rows = Object.entries(fill.components_before_after || {});
  return (
    <div style={{ marginTop: 10 }}>
      <Collapsible
        title={`What changed on Dec 30, 2026 (coverage fill) — was ${fmtScore(before)}, now ${fmtScore(after)} (${delta > 0 ? "+" : ""}${fmtScore(delta)})`}
        count={rows.length}
      >
        <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 10, fontSize: 13, lineHeight: 1.55, color: T.textDim }}>
          {rows.map(([k, [from, to]]) => (
            <li key={k}>
              <span style={{ fontFamily: T.fontMono, fontSize: 13, color: COMPONENT_COLOR[k] || T.yellow }}>{COMPONENT_SHORT[k] || k}</span>{" "}
              <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.text }}>
                {from == null ? "not checked" : fmtScore(from)} → {fmtScore(to)}
              </span>{" "}
              — {FILL_LABEL[k] || "Updated in the Dec 30, 2026 coverage fill."}
            </li>
          ))}
        </ul>
        {fill.note && <div style={{ marginTop: 12, fontSize: 13, color: T.muted, fontFamily: T.fontSans }}>{fill.note}</div>}
      </Collapsible>
    </div>
  );
}

function SectionBlock({ title, intro, children, id }) {
  return (
    <section id={id} style={{ marginTop: 32 }}>
      <h2 style={{ margin: 0, fontSize: 20, fontWeight: 900, color: T.text, letterSpacing: "-0.01em" }}>{title}</h2>
      {intro && <p style={{ margin: "6px 0 0", fontSize: 13, color: T.muted, lineHeight: 1.55 }}>{intro}</p>}
      <div style={{ marginTop: 14 }}>{children}</div>
    </section>
  );
}

function Drivers({ p, enabled, showLeads }) {
  const items = (p.drivers || [])
    .filter((d) => enabled.includes(d.component))
    .filter((d) => showLeads || !/^C\b/.test(String(d.grade_letter || "").trim()))
    .sort((a, b) => b.points - a.points);
  const hidden = (p.drivers || []).length - items.length;
  return (
    <SectionBlock
      title="Why this score"
      intro={`Every scored item with its points, grade and record link. Items in parts that are switched off are hidden${hidden > 0 ? ` (${hidden} hidden now)` : ""}.`}
    >
      {items.length === 0 ? (
        <Notice color={T.muted}>No scored items in the parts that are switched on. {p.coverage ? "See coverage below for which checks were run." : ""}</Notice>
      ) : (
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
          {items.map((d, i) => (
            <li key={i} style={{ ...card, padding: "12px 16px", display: "grid", gridTemplateColumns: "64px 1fr", gap: 14, alignItems: "start", borderLeft: `3px solid ${COMPONENT_COLOR[d.component] || T.border}` }}>
              <div>
                <div style={{ fontFamily: T.fontMono, fontSize: 18, fontWeight: 900, color: d.counts_in_default ? T.text : T.muted }}>{fmtScore(d.points)}</div>
                <div style={{ fontFamily: T.fontMono, fontSize: 13, color: COMPONENT_COLOR[d.component], letterSpacing: "0.08em" }}>{COMPONENT_SHORT[d.component] || d.component}</div>
              </div>
              <div style={{ fontSize: 13, lineHeight: 1.55, color: T.textDim }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 4 }}>
                  <GradeBadge grade={d.grade} letter={d.grade_letter} small />
                  <span style={{ fontSize: 13, color: T.muted, fontFamily: T.fontMono }}>{d.grade}</span>
                  {!d.counts_in_default && <Pill color={T.muted}>not in default score</Pill>}
                  {d.revised && <Pill color={T.yellow}>added {d.revised}</Pill>}
                </div>
                {d.text}{" "}
                {d.source_url && <ExternalLink href={d.source_url.split(" ; ")[0]}>View record</ExternalLink>}
                {d.note && <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>{d.note}</div>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </SectionBlock>
  );
}

function OfficialRecord({ p, showLeads }) {
  const rows = (p.official_rows || []).filter((r) => showLeads || !/\bC\b/.test(String(r.grade || "").replace(/\(.*?\)/g, "")));
  return (
    <SectionBlock title="Official record" intro="Shown in the record's own words. A referral is not a finding; an indictment is an allegation; a pardon or dismissal is noted as such.">
      {rows.length === 0 ? (
        <Notice color={T.muted}>No official-record items in the dataset for this member.</Notice>
      ) : (
        <div style={{ display: "grid", gap: 8 }}>
          {rows.map((r, i) => (
            <div key={i} style={{ ...card, padding: "12px 16px", fontSize: 13, lineHeight: 1.55, color: T.textDim }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 6 }}>
                <Pill color={T.text}>{recordStatusWord(r.text)}</Pill>
                <GradeBadge grade={r.grade} small />
                {r.year && <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.muted }}>{r.year}</span>}
                <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.text, fontWeight: 700 }}>{fmtScore(r.points)} pts</span>
              </div>
              {r.text}{" "}
              {r.source_url && r.source_url.split(" ; ").map((u, j) => (
                <span key={j}>
                  <ExternalLink href={u.trim()}>{j === 0 ? "View record" : "Second source"}</ExternalLink>{" "}
                </span>
              ))}
            </div>
          ))}
        </div>
      )}
    </SectionBlock>
  );
}

function FamilyLabel({ p, showLeads }) {
  const f = p.family_label;
  if (!f) return null;
  const isLead = /\[C\]|alleged/i.test(f.text || "");
  if (isLead && !showLeads) return null;
  return (
    <SectionBlock title="Documented family relationship">
      <Notice color={f.scored === false ? T.muted : T.yellow}>
        {f.text}
        {f.scored === false && <div style={{ marginTop: 6, ...mono, color: T.muted }}>Documented; not scored</div>}
        {isLead && <div style={{ marginTop: 6, ...mono, color: T.muted }}>Unverified lead — not a finding</div>}
      </Notice>
    </SectionBlock>
  );
}

function MoneyIn({ p }) {
  const [openDonors, setOpenDonors] = useState({});
  const [allLinks, setAllLinks] = useState(null);
  const [loadingAll, setLoadingAll] = useState(false);
  const rows = Array.isArray(p.top_money_in) ? p.top_money_in : [];
  const against = p.top_ie_against_not_counted || [];

  const loadAll = async () => {
    setLoadingAll(true);
    try {
      const [edges, nodes, schema] = await Promise.all([loadMemberEdges(p.bioguide), loadNodes(), loadSchema()]);
      const fidx = makeFieldIndex(nodes.fields);
      const decoded = edges.map((r) => decodeEdge(r, schema.kinds)).map((e) => ({
        ...e,
        srcNode: decodeNode(nodes.rows[e.src], fidx, e.src),
        dstNode: decodeNode(nodes.rows[e.dst], fidx, e.dst),
      }));
      decoded.forEach((e) => (e.url = filingUrl(e, e.srcNode, e.dstNode, schema.fec_query_templates)));
      setAllLinks(decoded);
    } catch (err) {
      setAllLinks({ error: err });
    } finally {
      setLoadingAll(false);
    }
  };

  const grouped = useMemo(() => {
    if (!allLinks || allLinks.error) return null;
    const g = {};
    allLinks.forEach((e) => (g[e.kind] = g[e.kind] || []).push(e));
    Object.values(g).forEach((arr) => arr.sort((a, b) => edgeUsd(b) - edgeUsd(a)));
    return g;
  }, [allLinks]);

  return (
    <SectionBlock
      title="Money in"
      intro="FEC itemized flows into this member's committees, 2024 and 2026 cycles (2026 partial). Small-dollar money is not included, so totals are floors. Spending against this member is shown separately and never counted."
    >
      {rows.length === 0 && against.length === 0 ? (
        <Notice color={T.muted}>No mapped money-in rows in the dataset for this member{p.status === "former" ? " (former member; the FEC layer covers the 2024 and 2026 cycles)" : ""}.</Notice>
      ) : (
        <div style={{ display: "grid", gap: 14 }}>
          {MONEY_GROUPS.map(([kind, label]) => {
            const items = rows.filter((r) => r.kind === kind);
            if (items.length === 0) return null;
            return (
              <div key={kind} style={{ ...card, overflow: "hidden" }}>
                <div style={{ padding: "10px 16px", background: T.surface2, ...mono, color: T.gold, fontWeight: 800 }}>{label}</div>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {items.map((m, i) => {
                    const k = `${kind}-${i}`;
                    return (
                      <li key={k} style={{ padding: "10px 16px", borderTop: `1px solid ${T.border}`, fontSize: 13 }}>
                        <div style={{ display: "flex", gap: 10, alignItems: "baseline", flexWrap: "wrap" }}>
                          <span style={{ fontFamily: T.fontMono, fontWeight: 800, color: T.text, minWidth: 72 }}>{fmtUsd(m.usd_total)}</span>
                          <span style={{ flex: "1 1 200px", color: T.textDim }}>
                            {m.name} <span style={{ color: T.muted }}>· {m.sector || "sector n/a"}</span>
                          </span>
                          <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.muted }}>
                            2024 {fmtUsd(m.usd_2024)} · 2026 {fmtUsd(m.usd_2026)} · {m.filings} filing{m.filings === 1 ? "" : "s"}
                          </span>
                          <GradeBadge grade={m.grade} small />
                          <ExternalLink href={m.link} style={{ fontSize: 13 }}>{m.fec_committee_id}</ExternalLink>
                          <Link to="/money-map" state={{ focus: m.src }} style={{ fontSize: 13, color: T.textDim }}>Map →</Link>
                        </div>
                        {m.pac_top_mapped_donors?.length > 0 && (
                          <div style={{ marginTop: 6 }}>
                            <button
                              type="button"
                              onClick={() => setOpenDonors((o) => ({ ...o, [k]: !o[k] }))}
                              style={{ background: "none", border: "none", color: T.gold, fontSize: 13, padding: 0, cursor: "pointer", textDecoration: "underline" }}
                            >
                              {openDonors[k] ? "Hide" : "Show"} this PAC's own top mapped donors
                            </button>
                            {openDonors[k] && (
                              <div style={{ marginTop: 6, fontSize: 13, color: T.textDim }}>
                                <ul style={{ margin: 0, paddingLeft: 18 }}>
                                  {m.pac_top_mapped_donors.map((d, j) => (
                                    <li key={j}>
                                      {d.name} — {fmtUsdFull(d.usd_total)} <GradeBadge grade={d.grade} small /> <ExternalLink href={d.link}>Filing</ExternalLink>
                                    </li>
                                  ))}
                                </ul>
                                <div style={{ color: T.muted, marginTop: 6 }}>{m.pac_donors_note || PAC_GIFT_NOTE}</div>
                              </div>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}

          {against.length > 0 && (
            <div style={{ border: `1px dashed ${T.red}`, borderRadius: 8, padding: "12px 16px" }}>
              <div style={{ ...mono, color: T.redText, fontWeight: 800, marginBottom: 8 }}>Spending AGAINST this member (not counted)</div>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6, fontSize: 13 }}>
                {against.map((m, i) => (
                  <li key={i} style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "baseline" }}>
                    <span style={{ fontFamily: T.fontMono, fontWeight: 800, color: T.text, minWidth: 72 }}>{fmtUsd(m.usd_total)}</span>
                    <span style={{ flex: "1 1 200px", color: T.textDim }}>{m.name} <span style={{ color: T.muted }}>· {m.sector || "—"}</span></span>
                    <GradeBadge grade={m.grade} small />
                    <ExternalLink href={m.link} style={{ fontSize: 13 }}>{m.fec_committee_id}</ExternalLink>
                  </li>
                ))}
              </ul>
              <div style={{ fontSize: 13, color: T.muted, marginTop: 8 }}>Independent spending against a candidate is drawn on the map but never added to any total or score.</div>
            </div>
          )}

          <div style={{ fontSize: 13, color: T.muted }}>{PAC_GIFT_NOTE}</div>

          <div>
            {!allLinks && (
              <Btn onClick={loadAll} disabled={loadingAll}>{loadingAll ? "Loading FEC links…" : "Load all FEC money links for this member"}</Btn>
            )}
            {allLinks?.error && <ErrorBox error={allLinks.error} what="The FEC edge file" />}
            {grouped && (
              <div style={{ display: "grid", gap: 12, marginTop: 8 }}>
                {Object.entries(grouped).map(([kind, items]) => (
                  <div key={kind} style={{ ...card, overflow: "hidden", borderStyle: kind === "ie_against" ? "dashed" : "solid", borderColor: kind === "ie_against" ? T.redText : T.border }}>
                    <div style={{ padding: "8px 14px", background: T.surface2, ...mono, color: kind === "ie_against" ? T.redText : T.textDim, fontWeight: 800 }}>
                      {KIND_LABEL[kind] || kind} · top {Math.min(15, items.length)} of {items.length}{kind === "ie_against" ? " · not counted" : ""}
                    </div>
                    <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                      {items.slice(0, 15).map((e, i) => (
                        <li key={i} style={{ padding: "8px 14px", borderTop: `1px solid ${T.border}`, fontSize: 13, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "baseline" }}>
                          <span style={{ fontFamily: T.fontMono, fontWeight: 800, color: T.text, minWidth: 64 }}>{fmtUsd(edgeUsd(e))}</span>
                          <span style={{ flex: "1 1 200px", color: T.textDim }}>{e.srcNode?.name || `node ${e.src}`}</span>
                          <span style={{ fontFamily: T.fontSans, fontSize: 13, color: T.muted }}>{e.filings} filing{e.filings === 1 ? "" : "s"}</span>
                          <GradeBadge grade={e.grade} small />
                          <ExternalLink href={e.url}>FEC record</ExternalLink>
                          {e.srcNode?.fecId && <ExternalLink href={committeeUrl(e.srcNode.fecId)} style={{ color: T.textDim }}>{e.srcNode.fecId}</ExternalLink>}
                          <Link to="/money-map" state={{ focus: e.srcNode?.id }} style={{ color: T.textDim }}>Map →</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </SectionBlock>
  );
}

function Committees({ p, committees }) {
  const name = (c) => committees?.[c] || c;
  return (
    <SectionBlock title="Committees">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 12 }}>
        <div style={{ ...card, padding: 14 }}>
          <div style={{ ...mono, color: T.muted, marginBottom: 8 }}>Current</div>
          {p.committees_current?.length ? (
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: T.textDim, lineHeight: 1.6 }}>
              {p.committees_current.map((c) => <li key={c}>{name(c)}</li>)}
            </ul>
          ) : (
            <div style={{ fontSize: 13, color: T.muted }}>{p.status === "former" ? "Former member; no current assignments." : "None in the current snapshot."}</div>
          )}
        </div>
        <div style={{ ...card, padding: 14 }}>
          <div style={{ ...mono, color: T.muted, marginBottom: 8 }}>2015–23 snapshots</div>
          {p.committees_2015_23?.length ? (
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: T.textDim, lineHeight: 1.6 }}>
              {p.committees_2015_23.map((c) => <li key={c}>{name(c)}</li>)}
            </ul>
          ) : (
            <div style={{ fontSize: 13, color: T.muted }}>No committee snapshot found — insufficient data, not a clean record.</div>
          )}
        </div>
      </div>
    </SectionBlock>
  );
}

function StockAndWealth({ p, enabled }) {
  const s = p.stock;
  const w = p.wealth;
  const showW = enabled.includes("W");
  return (
    <SectionBlock title="Stock trades, committee conflicts and wealth">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 12 }}>
        <div style={{ ...card, padding: 14, fontSize: 13, color: T.textDim, lineHeight: 1.6 }}>
          <div style={{ ...mono, color: T.muted, marginBottom: 8 }}>STOCK Act periodic transaction reports</div>
          {s ? (
            <>
              {s.late} of {s.trades} reported trades filed more than 45 days after the trade; longest {s.max_days} days
              {s.late_years?.length ? `; late in ${s.late_years.join(", ")}` : ""}.
              {s.late_ocr > 0 && ` ${s.late_ocr} of the late counts are OCR estimates from scanned paper reports.`}
              {s.doc && <> <ExternalLink href={s.doc}>Example report</ExternalLink></>}
              <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>
                Measures lateness of paperwork, not insider trading.
                {p.components?.S_parts?.late_weighted != null && (
                  <> The Stock column counts {fmtScore(p.components.S_parts.late_weighted)} for this half after recency weighting.</>
                )}
              </div>
            </>
          ) : (
            <span style={{ color: T.muted }}>No reported trades found in the parsed reports — insufficient data, not a clean record.</span>
          )}
        </div>
        <ConflictCard p={p} />
        <div style={{ ...card, padding: 14, fontSize: 13, color: T.textDim, lineHeight: 1.6 }}>
          <div style={{ ...mono, color: T.muted, marginBottom: 8 }}>Wealth growth in office (part W, off by default)</div>
          {!showW ? (
            <span style={{ color: T.muted }}>Switch the W part on to see this. The method is not yet conservative enough to score anyone.</span>
          ) : !w?.has_filing ? (
            <span style={{ color: T.muted }}>No readable financial-disclosure filing — insufficient data, not a clean record.</span>
          ) : (
            <>
              Mid-range excess over benchmark: {w.mid_excess_usd != null ? fmtUsd(w.mid_excess_usd) : "—"}; lower bound{" "}
              {typeof w.low_bound_usd === "number" ? fmtUsd(w.low_bound_usd) : w.low_bound_usd || "—"}; points if on: {fmtScore(w.points_if_on)}.
              <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>
                Caveat: disclosure ranges are wide, the benchmark is a single market index, and the method is under review. Not part of the published score.
              </div>
            </>
          )}
        </div>
      </div>
    </SectionBlock>
  );
}

const PATH_WORDS = { sic: "industry code", contract: "$10M+ federal contract", regulator: "primary regulator" };

// Committee-conflict half of the stock part: stocks owned or traded in a year the
// member sat on a committee that oversees the company (three tests: industry
// code, $10M+ federal contract, primary regulator). Top matches only.
function ConflictCard({ p }) {
  const sc = p.stock_conflict;
  const parts = p.components?.S_parts;
  // Profiles keep the not-checked reason in the coverage cell; table rows keep it in not_checked.S.
  const nc = p.not_checked?.S || (p.coverage_cells?.S_conflict?.status === "not_run" ? p.coverage_cells.S_conflict.source : null);
  return (
    <div style={{ ...card, padding: 14, fontSize: 13, color: T.textDim, lineHeight: 1.6 }}>
      <div style={{ ...mono, color: T.muted, marginBottom: 8 }}>Stocks tied to the member's committees (part S, second half)</div>
      {!sc ? (
        <span style={{ color: T.muted }}>{nc || "Not checked for this member."} Shown as a dash, not 0.</span>
      ) : (parts?.committee_conflicts || 0) <= 0 ? (
        <span>No owned or traded stock matched a committee the member sat on (0 of 10). Checked against annual financial disclosures and trade reports, 2015-26.</span>
      ) : (
        <>
          <div>
            <strong style={{ color: T.text }}>{fmtScore(parts.committee_conflicts)}</strong> of 10 points
            {sc.hold_pts != null
              ? <>: holdings {fmtScore(sc.hold_pts)} of 7, trades {fmtScore(sc.trade_pts)} of 3 ({sc.conflict_trades} trade{sc.conflict_trades === 1 ? "" : "s"} of matching stocks while on the committee).</>
              : <> from annual financial disclosures 2015-26 read page by page (Dec 30, 2026). The per-stock list for this member was not exported with that fill; the points count every matching holding and trade.</>}
          </div>
          {(sc.top || []).length > 0 && (
            <ul style={{ margin: "8px 0 0", paddingLeft: 18, display: "grid", gap: 6 }}>
              {sc.top.map((t, i) => (
                <li key={i}>
                  <strong style={{ color: T.text }}>{t.ticker}</strong> · held {Math.min(...t.years)}–{Math.max(...t.years)}{t.max_range ? ` · disclosed up to ${t.max_range}` : t.dollar_years != null ? ` · about ${fmtUsd(t.dollar_years)} in disclosed dollar-years` : ""} · {(t.committee_keys || []).join(", ").replace(/_/g, " ")} via {PATH_WORDS[t.path] || t.path} ({t.why}){" "}
                  {t.url && <ExternalLink href={t.url}>Filing</ExternalLink>}
                </li>
              ))}
            </ul>
          )}
          <div style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>
            {p.coverage_cells?.S_conflict?.status === "partial" && <><span style={{ color: T.yellow }}>Partial check:</span> some disclosure years list only a brokerage top-holdings chart, not a full holdings list, so this half may be low. </>}
            {(sc.top || []).length > 0 && <>Top matches shown; the points count all matches. </>}Owning a stock in a regulated industry is legal and common; this shows exposure, not wrongdoing.
            {p.components?.S_parts?.conflict_weighted != null && (
              <> The Stock column counts {fmtScore(p.components.S_parts.conflict_weighted)} for this half after recency weighting, for a recency-weighted stock total of {fmtScore(p.components?.S)}.</>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function Coverage({ p }) {
  const cells = p.coverage_cells ? Object.entries(p.coverage_cells).filter(([, c]) => c.status !== "off") : [];
  const STATUS = { value: "checked, points found", true_zero: "checked, none found", partial: "checked, sources incomplete", not_run: "NOT CHECKED" };
  return (
    <SectionBlock title="Coverage and gaps" intro="Which checks were run for this member. Where a check is missing, the right reading is “insufficient data”, not 0.">
      <div style={{ ...card, padding: 14, fontSize: 13, color: T.textDim, lineHeight: 1.6 }}>
        <div><span style={{ ...mono, color: T.muted }}>Coverage</span><div style={{ marginTop: 4 }}>{p.coverage || "—"}</div></div>
        {cells.length > 0 && (
          <div style={{ marginTop: 10 }}>
            <span style={{ ...mono, color: T.muted }}>Check by check{p.coverage_pct != null ? ` · ${p.coverage_pct}% of the scored parts checked` : ""}</span>
            <ul style={{ margin: "4px 0 0", paddingLeft: 18, display: "grid", gap: 4 }}>
              {cells.map(([k, c]) => (
                <li key={k} style={{ color: c.status === "not_run" ? T.yellow : T.textDim }}>
                  <strong style={{ color: T.text }}>{k === "S_conflict" ? "S (committee half)" : k}</strong>: {STATUS[c.status] || c.status}. {c.source}{c.date ? ` (${c.date})` : ""}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div style={{ marginTop: 10 }}>
          <span style={{ ...mono, color: T.muted }}>Gaps</span>
          <div style={{ marginTop: 4, color: p.gaps ? T.yellow : T.muted }}>{p.gaps || "No gaps recorded for this member."}</div>
        </div>
      </div>
    </SectionBlock>
  );
}
