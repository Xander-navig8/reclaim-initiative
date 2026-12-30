import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { T } from "../../styles/theme.js";
import PageBreadcrumb from "../../components/PageBreadcrumb.jsx";
import { SectionHeader } from "../../components/Reclamations.jsx";
import { SCORE_NAME, SHOW_PROPOSED_METHOD, CONGRESS_SHOWN, CORRECTIONS_CONTACT } from "../../data/accountability/config.js";
import {
  loadMethodology,
  loadMeta,
  loadFlags,
  loadChanges,
  loadPartyCompare,
  useLoaded,
} from "../../data/accountability/load.js";
import { fmtScore } from "../../data/accountability/score.js";
import LegalNote from "../../components/accountability/LegalNote.jsx";
import SampleDataBanner from "../../components/accountability/SampleDataBanner.jsx";
import { COMPONENT_COLOR, COMPONENT_TEXT_COLOR } from "../../components/accountability/ComponentBar.jsx";
import { GradeBadge, Pill, Notice, Loading, ErrorBox, Collapsible, Segmented, ExternalLink, mono, card } from "../../components/accountability/ui.jsx";
import PartyCompare from "./PartyCompare.jsx";

const KNOWN_PROBLEMS = [
  "Pending referrals can outscore actual Ethics findings, and cleared members still get 1–2 points. Cuellar's indicted-then-pardoned-then-dismissed case scores 25 on the existing ladder (32.6 total).",
  "The graded family check still includes some reimbursements and non-family payments.",
  "Late stock-report points rise with trading volume.",
  "Industry codes were recovered from SEC EDGAR for 2,304 tickers. A few delisted tickers are still unmatched, so the committee-conflict half of the stock part can be low for some members.",
  "No-bid and committee overlap are legal, and they rise with tenure.",
  "The wealth method isn't conservative yet, so it is off.",
  "Donor scores use recipients' scores, which is partly circular. The map labels them “derived”.",
  "Checks that could not be run show a dash with the reason, never a 0. Partly run checks (the stock part when only the late-report half could be checked, or when some disclosure years list only a top-holdings chart) are marked with an asterisk, so a 0.0 there means none found, not a verified zero. The official-record sweep (confirmed Dec 30, 2026) does not cover state courts and the DOJ press-release index is incomplete, so a missed state case is still possible.",
];

const RESOLVED_DEC4 = [
  "The votes-toward-donors test (V) is off by default. The toggle stays, labeled as a one-sided test.",
  "Two members' misattributed records were fixed: Derek Schmidt (S001228; Jean Schmidt's 2011 case removed, 9.0 → 3.0) and Rob Menendez (M001226; his father's family label removed, 11.0 → 3.0).",
  "Three missing criminal cases were added from primary records: TJ Cox (40.0), Jeff Fortenberry (20.5), Aaron Schock (16.0).",
  "Surname-only and grade-C family points were dropped. Family points now need a documented A/B relationship where the payee is the named relative, or the graded family-tie check (A/B).",
  "Part H (money and contract overlap) is now in the default score, and the family check was re-run for every member with self-payments and duplicate payee rows excluded.",
  "The stock part is now “Stock trades and committee conflicts” (max 20). It adds stocks a member owned or traded while sitting on a committee that oversees the company; see “How the stock part works”.",
  "A check that could not be run is shown as a dash with the reason, not as 0.",
];

const CHANGE_CODE_LABEL = {
  VOTES_OFF_BY_DEFAULT: "Votes part off by default",
  FAMILY_SURNAME_ONLY_DROPPED: "Surname-only family points dropped",
  CASE_ADDED: "Case added from primary records",
  FAMILY_LABEL_WRONG_PERSON_REMOVED: "Family label belonged to another person — removed",
  ROW_REMOVED_WRONG_PERSON: "Record belonged to another person — removed",
  ROW_FOLDED_SAME_MATTER: "Duplicate referral folded into the same matter",
  H_CONTRACT_OVERLAP_ADDED: "Money and contract overlap (H) added",
  STOCK_PART_REBUILT: "Stock part rebuilt (late reports + committee conflicts)",
  FAMILY_RESCORED: "Family part re-run with corrected rules",
};

export default function Methodology() {
  const { hash } = useLocation();
  const { data, error, loading } = useLoaded(
    () => Promise.all([loadMethodology(), loadMeta(), loadFlags(), loadChanges(), loadPartyCompare()]),
    [],
  );
  const [methodology, meta, flags, changes, partyCompare] = data || [];

  useEffect(() => {
    if (!data || !hash) return;
    const el = document.querySelector(hash);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }, [data, hash]);

  return (
    <main style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label={`${SCORE_NAME} methodology`} />
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 64px", overflowWrap: "anywhere" }}>
        <SampleDataBanner />
        <SectionHeader
          as="h1"
          eyebrow="How the score works"
          title={`What the ${SCORE_NAME} is — and is not.`}
          intro="The score adds up documented money and conduct patterns from public records: court and DOJ records, House and Senate Ethics outcomes, FEC filings, STOCK Act reports and GAO earmark data. It is not an accusation of any crime. The same code runs for every member of both parties, and every point links to the record behind it."
        />
        <div style={{ marginTop: 20, display: "flex", gap: 14, flexWrap: "wrap", ...mono }}>
          {[
            ["#components", "Parts"],
            ["#stock", "How the stock part works"],
            ["#grades", "Evidence grades"],
            ["#fairness", "Fairness"],
            ["#changelog", "Changelog"],
            ["#known-problems", "Under review"],
            ["#coverage", "Coverage"],
            ["#sources", "Sources & data"],
            ["#zip", "ZIP lookup"],
            ["#refresh", "Refreshing the data"],
          ].map(([h, l]) => (
            <a key={h} href={h} style={{ color: T.gold }}>{l}</a>
          ))}
          <Link to="/scorecard" style={{ color: T.textDim }}>← Back to the scorecard</Link>
        </div>

        {loading && <Loading />}
        {error && <div style={{ marginTop: 24 }}><ErrorBox error={error} what="The methodology data" /></div>}

        {methodology && (
          <>
            <Block id="components" title="What each part counts" intro={methodology.status_note}>
              <div style={{ display: "grid", gap: 10 }}>
                {methodology.components.map((c) => (
                  <div key={c.key} style={{ ...card, padding: "14px 16px", display: "grid", gridTemplateColumns: "44px 1fr", gap: 14, borderLeft: `3px solid ${COMPONENT_COLOR[c.key] || T.border}` }}>
                    <div style={{ fontFamily: T.fontMono, fontWeight: 900, fontSize: 16, color: COMPONENT_TEXT_COLOR[c.key] || T.text }}>{c.key}</div>
                    <div>
                      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                        <strong style={{ color: T.text, fontSize: 15 }}>{c.label}</strong>
                        <Pill color={T.muted}>max {c.max}</Pill>
                        <Pill color={c.default ? T.blueText : T.yellow}>{c.default ? "on by default" : "off by default"}</Pill>
                      </div>
                      <p style={{ margin: "6px 0 0", fontSize: 13, lineHeight: 1.6, color: T.textDim }}>{c.note}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 13, color: T.muted, lineHeight: 1.6, marginTop: 14 }}>
                The published total adds the six default parts (O + F + H + Fam + S + C), floored at 0; the stock part's committee-conflict half is weighted by recency (see below). Switching parts on or off in the table recomputes the total client-side; the published number is the one shown when the default set is on.
                {SHOW_PROPOSED_METHOD ? " A proposed alternative method from the audit is available behind a switch; it is not adopted." : " The audit's proposed alternative method is in the data but not shown; it is not part of the Dec 4 decisions."}
              </p>
            </Block>

            {methodology.stock_method && <StockMethod sm={methodology.stock_method} />}

            <Block id="grades" title="Evidence grades" intro="Every item behind a score carries a grade. Grade C is never shown as fact and never scored.">
              <div style={{ display: "grid", gap: 8 }}>
                {Object.entries(methodology.grades || {}).map(([g, text]) => (
                  <div key={g} style={{ ...card, padding: "12px 16px", display: "flex", gap: 12, alignItems: "flex-start", fontSize: 13, color: T.textDim, lineHeight: 1.55 }}>
                    <GradeBadge letter={g} />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </Block>

            <Block id="fairness" title="Fairness rules, enforced in code">
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13, lineHeight: 1.7, color: T.textDim }}>
                <li>The same code scores every member of both parties. Means include zeros.</li>
                <li>AIPAC and other pro-Israel items are scored on money and conduct only (FEC flows, independent spending, earmarked bundles) — never on votes for or against Israel policy. The vote test that included pro-Israel roll calls is off.</li>
                <li>{methodology.ie_against_rule}</li>
                <li>A gift to a PAC is not a vote on how the PAC later spends it. Pass-through estimates are labeled as estimates and never summed into “gave”.</li>
                <li>People and their companies are separate nodes on the money map (Miriam Adelson vs. Las Vegas Sands; Richard vs. Elizabeth Uihlein). They are never merged.</li>
                <li>Official-record items are shown in the record's own words: “referral (not a finding)”, “indicted (allegation)”, “pardoned”, “dismissed/cleared”.</li>
                <li>
                  Found an error? Email{" "}
                  <a href={`mailto:${CORRECTIONS_CONTACT}?subject=${encodeURIComponent("Scorecard correction")}`} style={{ color: T.gold, textDecoration: "underline", textUnderlineOffset: 3 }}>
                    {CORRECTIONS_CONTACT}
                  </a>{" "}
                  with the subject “Scorecard correction”. We check the record and correct it; the last-corrected date is shown in the footer of every page.
                </li>
                <li>Donor and PAC scores on the map are “derived” from recipients' scores and labeled as such. {methodology.donor_node_score}</li>
              </ul>
            </Block>

            <Changelog changes={changes} partyCompare={partyCompare} meta={meta} />

            <Block id="known-problems" title="Known problems under review" intro="Open after the Dec 4 revision. Listed here so the score is read with them in mind. Not applied.">
              <ol style={{ margin: 0, paddingLeft: 20, fontSize: 13, lineHeight: 1.7, color: T.textDim }}>
                {KNOWN_PROBLEMS.map((p, i) => <li key={i}>{p}</li>)}
              </ol>
              {flags?.length > 0 && (
                <div style={{ marginTop: 14 }}>
                  <Collapsible title="Open flags from the audit file" count={flags.length}>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6, color: T.textDim, display: "grid", gap: 8 }}>
                      {flags.map((f) => (
                        <li key={f.code}>
                          <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.yellow }}>{f.code}</span> — {f.text}
                        </li>
                      ))}
                    </ul>
                  </Collapsible>
                </div>
              )}
            </Block>

            <Block id="coverage" title="Coverage gaps the site shows, not hides">
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13, lineHeight: 1.7, color: T.textDim }}>
                <li>190 members have no readable wealth filing (part W is off anyway).</li>
                <li>The graded family check covered 560 of 978 members.</li>
                <li>Lobbying data covers the 4th quarter only.</li>
                <li>Part H (contract overlap) uses a 2022-26 window for current members. Since Dec 30, 2026 former members are scored on the cycles they served, ranked on the former-member scale with the same joint no-bid cap.</li>
                <li>22 former members show a dash for the committee-conflict half of the stock part: 19 left the Senate before the eFD six-year public window, two have only expired or pre-2015 paper rows on eFD, and one has no House filings in the 2015-26 Clerk index. Their stock cell is marked as a partial check. Paper scans for everyone else were read page by page on Dec 30, 2026; two members (Fleischmann, Vela) are marked partial because some years list only a top-holdings chart.</li>
                <li>Committee assignments for the 20 members with no roster snapshot during their service were recovered from Clerk lists, roster history and press reports on Dec 30, 2026; two of them hold no committee seat and score 0.</li>
                <li>Senate paper stock reports before 2012 are OCR estimates.</li>
                <li>2026 is a partial cycle.</li>
                <li>The FEC layer keeps only the committees studied. Small donors under $200 are not in it, so totals are floors.</li>
                <li>Checks that only apply to 2024–26 (lobbyist ties, earmark totals) do not apply to former members.</li>
                <li>Each profile lists its own coverage and gaps. A missing check reads “insufficient data”, not 0.</li>
              </ul>
            </Block>

            <Block id="sources" title="Data sources and date">
              <div style={{ ...card, padding: 16, fontSize: 13, color: T.textDim, lineHeight: 1.7 }}>
                <div><span style={{ ...mono, color: T.muted }}>Generated</span> {meta?.generated_at}</div>
                <div><span style={{ ...mono, color: T.muted }}>Data as of</span> {meta?.data_as_of}</div>
                <div><span style={{ ...mono, color: T.muted }}>Method status</span> {meta?.method_status}</div>
                <div style={{ marginTop: 8, ...mono, color: T.muted }}>Counts</div>
                <div style={{ fontFamily: T.fontMono, fontSize: 13 }}>
                  {meta?.counts && Object.entries(meta.counts).map(([k, v]) => `${k}: ${typeof v === "number" ? v.toLocaleString("en-US") : v}`).join(" · ")}
                </div>
                <div style={{ marginTop: 8, ...mono, color: T.muted }}>Source files and hashes (sha256 prefix)</div>
                <div style={{ overflowX: "auto" }}><table style={{ borderCollapse: "collapse", width: "100%", fontFamily: T.fontMono, fontSize: 13, marginTop: 4 }}>
                  <tbody>
                    {meta?.sources && Object.entries(meta.sources).map(([k, s]) => (
                      <tr key={k} style={{ borderTop: `1px solid ${T.border}` }}>
                        <td style={{ padding: "4px 8px 4px 0", color: T.muted }}>{k}</td>
                        <td style={{ padding: "4px 8px", color: T.textDim }}>{s.file}</td>
                        <td style={{ padding: "4px 0", color: T.text }}>{s.sha256_16}</td>
                      </tr>
                    ))}
                  </tbody>
                </table></div>
                <p style={{ margin: "10px 0 0", color: T.muted }}>
                  Public records behind the items: FEC bulk filings (committee, receipts, disbursements, independent expenditures, 24T earmarks), federal court dockets (govinfo / PACER), DOJ press releases, House and Senate Ethics Committee reports and OCE referrals, House and Senate STOCK Act periodic transaction reports, GAO earmark tables, and USAspending non-competed award data.
                </p>
              </div>
            </Block>

            <Block id="zip" title="Find-your-representatives (ZIP) lookup" intro={`Shows the ${CONGRESS_SHOWN} Congress. Runs entirely in the browser from static files; no server, no key, no paid service.`}>
              <div style={{ ...card, padding: 16, fontSize: 13, color: T.textDim, lineHeight: 1.7 }}>
                {meta?.zip_lookup ? (
                  <>
                    <div>
                      Source: <ExternalLink href={meta.zip_lookup.source?.url}>{meta.zip_lookup.source?.file}</ExternalLink> — Census Bureau 2020 ZCTA → {meta.zip_lookup.source?.congress} Congressional District relationship file, last modified {meta.zip_lookup.source?.census_last_modified}.
                    </div>
                    <div style={{ fontFamily: T.fontMono, fontSize: 13, wordBreak: "break-all" }}>sha256 {meta.zip_lookup.source?.sha256}</div>
                    <div>Shares are by {meta.zip_lookup.source?.share_basis}; parts under 0.5% are dropped. ZCTAs are the Census approximation of ZIP codes (2020 vintage).</div>
                    <div>{meta.zip_lookup.zctas_mapped?.toLocaleString("en-US")} ZIPs mapped; 441 districts, 439 with a sitting member (2 vacant in the roster of {meta.zip_lookup.roster_file_downloaded}); 539 current members = 100 senators + 439 House members including 6 delegates; every state has 2 senators.</div>
                    <div style={{ color: T.muted }}>{meta.zip_lookup.note}</div>
                    <div style={{ color: T.muted }}>Privacy: the ZIP is looked up in files loaded into the browser (the file name carries only its first two digits). It is never sent to us, never put in the URL, never stored, and never sent to analytics. The optional street-address refine sends the address to the Census Bureau's geocoder (vintage ACS2024_Current, which returns 119th districts), not to us.</div>
                  </>
                ) : (
                  <div style={{ color: T.muted }}>ZIP metadata not available in this dataset.</div>
                )}
              </div>
            </Block>

            <Block id="refresh" title="How to refresh the data">
              <div style={{ ...card, padding: 16, fontSize: 13, color: T.textDim, lineHeight: 1.7 }}>
                <p style={{ margin: 0 }}>
                  The snapshot is rebuilt off-repo by <code>build_snapshot.py</code>, which reads the research files read-only, then <code>build_zip_lookup.py</code> (downloads the Census relationship file if not cached), then <code>validate_snapshot.py</code> checks: 978 members with default parts summing to the score within 0.7; V, W and L off by default and no C link shown by default; Schmidt (S001228) has no 2011 row and O = 0; Rob Menendez (M001226) has no family label; Cox, Fortenberry and Schock have their official-record rows with source links; no surname-only family driver counts in the default score; and the ZIP shards resolve to districts that exist with shares summing to 1 and 2 senators per state.
                </p>
                <p style={{ margin: "10px 0 0" }}>
                  <code>scripts/refresh.sh</code> runs all three. The folder <code>public/data/accountability/</code> is then replaced as a whole. Nothing in it is edited by hand; <code>meta.json</code> records the source hashes. When the 120th Congress starts (Jan 3, 2027), download the 120th relationship file, update the legislators-current file, re-run the refresh, and check the states that adopted new maps. See <code>public/data/accountability/README.md</code>.
                </p>
              </div>
            </Block>
          </>
        )}
      </div>
      <LegalNote />
    </main>
  );
}

function StockMethod({ sm }) {
  return (
    <Block id="stock" title={sm.title} intro={sm.summary}>
      <div style={{ ...card, padding: 16, fontSize: 13, color: T.textDim, lineHeight: 1.65 }}>
        <p style={{ margin: 0 }}>{sm.late}</p>
        <p style={{ margin: "10px 0 0" }}>{sm.conflicts}</p>
        <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
          {sm.paths.map((p, i) => (
            <div key={i} style={{ borderLeft: `3px solid ${COMPONENT_COLOR.S}`, paddingLeft: 12 }}>
              <strong style={{ color: T.text }}>Test {i + 1}: {p.name}.</strong> {p.text}
            </div>
          ))}
        </div>
        <div style={{ ...mono, color: T.gold, fontWeight: 800, margin: "14px 0 6px" }}>The formula, in plain words</div>
        <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 6 }}>
          {sm.formula.map((f, i) => <li key={i}>{f}</li>)}
        </ul>
        <p style={{ margin: "12px 0 0" }}>{sm.excluded}</p>
        <p style={{ margin: "8px 0 0" }}>{sm.not_checked}</p>
        <p style={{ margin: "8px 0 0", color: T.muted }}>{sm.limits}</p>
      </div>
    </Block>
  );
}

function Block({ id, title, intro, children }) {
  return (
    <section id={id} style={{ marginTop: 40, scrollMarginTop: 100 }}>
      <h2 style={{ margin: 0, fontSize: 22, fontWeight: 900, color: T.text, letterSpacing: "-0.01em" }}>{title}</h2>
      {intro && <p style={{ margin: "6px 0 0", fontSize: 13, color: T.muted, lineHeight: 1.6, maxWidth: 720 }}>{intro}</p>}
      <div style={{ marginTop: 16 }}>{children}</div>
    </section>
  );
}

function Changelog({ changes, partyCompare, meta }) {
  const [scope, setScope] = useState("all");
  const [filter, setFilter] = useState("ALL");
  const [shown, setShown] = useState(50);
  const list = useMemo(() => {
    const arr = changes?.members || [];
    const f = filter === "ALL" ? arr : arr.filter((m) => (m.codes || []).includes(filter));
    return [...f].sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta) || a.name.localeCompare(b.name));
  }, [changes, filter]);
  const codes = Object.entries(changes?.summary?.by_code || {});
  const added = Object.entries(changes?.added_cases || {});

  return (
    <Block id="changelog" title="Changelog: what changed since the Nov 27 audit" intro={`Updated ${changes?.revised_on || "2026-12-04"}. Every member whose score changed keeps the old number on their profile ("was X on Nov 27") and lists the change codes with their text and source. The recency and 2024–26 numbers from Nov 27 were not recomputed and are not shown; only the lifetime score is.`}>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 16 }}>
        <Notice color={T.yellow} title="Resolved on Dec 4, 2026">
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {RESOLVED_DEC4.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </Notice>

        {changes && (
          <div style={{ ...card, padding: 16, fontSize: 13, color: T.textDim, lineHeight: 1.7 }}>
            <div>
              <strong style={{ color: T.text }}>{changes.summary?.members_changed ?? "—"}</strong> members have a changed score or a change code ({changes.summary?.members_unchanged ?? "—"} unchanged). {changes.summary?.different_displayed_score ?? "—"} show a different number than on Nov 27.
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              {codes.map(([code, n]) => (
                <Pill key={code} color={T.textDim} title={code} style={{ whiteSpace: "normal" }}>{CHANGE_CODE_LABEL[code] || code}: {n}</Pill>
              ))}
            </div>
            {changes.decisions?.length > 0 && (
              <ul style={{ margin: "10px 0 0", paddingLeft: 18 }}>
                {changes.decisions.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            )}
          </div>
        )}

        {added.length > 0 && (
          <div>
            <div style={{ ...mono, color: T.gold, fontWeight: 800, marginBottom: 8 }}>The three added cases (official-record rows, in the record's own words)</div>
            <div style={{ display: "grid", gap: 8 }}>
              {added.map(([bg, c]) => (
                <div key={bg} style={{ ...card, padding: "12px 16px", fontSize: 13, color: T.textDim, lineHeight: 1.6 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                    <Link to={`/scorecard/member/${bg}`} style={{ color: T.gold, fontWeight: 800 }}>{c.name}</Link>
                    {c.old_score != null && <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.muted }}>was {fmtScore(c.old_score)}</span>}
                    {c.new_score != null && <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.text }}>now {fmtScore(c.new_score)}</span>}
                  </div>
                  {(c.rows || []).map((r, i) => (
                    <div key={i} style={{ marginTop: 6 }}>
                      <GradeBadge grade={r.grade} small /> <span style={{ fontFamily: T.fontMono, fontSize: 13 }}>{fmtScore(r.points)} pts · {r.year}</span> — {r.text}{" "}
                      {r.source_url && r.source_url.split(" ; ").map((u, j) => (
                        <span key={j}><ExternalLink href={u.trim()}>{j === 0 ? "View record" : "Second source"}</ExternalLink>{" "}</span>
                      ))}
                    </div>
                  ))}
                  {c.note && <div style={{ marginTop: 6, color: T.muted }}>{c.note}{c.alt_proposed_ladder_points != null ? ` (proposed ladder: ${c.alt_proposed_ladder_points})` : ""}</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {partyCompare && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 10 }}>
              <div style={{ ...mono, color: T.gold, fontWeight: 800 }}>Party comparison, before and after</div>
              <Segmented small value={scope} onChange={setScope} options={[{ value: "all", label: "All 978" }, { value: "current", label: "Current members" }]} />
            </div>
            <PartyCompare
              data={partyCompare}
              scope={scope}
              scenarios={["revised_default", "revised_plus_votes_on", "nov27_published", ...(SHOW_PROPOSED_METHOD ? ["proposed_under_review"] : [])]}
            />
            <p style={{ fontSize: 13, color: T.muted, lineHeight: 1.6, marginTop: 8 }}>
              Expected after the revision: all 978 means D 8.63 / R 9.06 (Nov 27: D 10.03 / R 9.31); current members D 8.82 / R 9.86 (Nov 27: D 10.96 / R 10.14). Top 20: all 978 = 11 D / 9 R (was 13 D / 7 R); current = 9 D / 11 R (was 15 D / 5 R). Many scores tie at the top-50 and top-100 cut-offs, so those counts can move by one with tie order.
            </p>
          </div>
        )}

        {changes?.members && (
          <Collapsible title="Every member whose score changed" count={changes.members.length} defaultOpen={false}>
            {changes._sample && (
              <Notice color={T.yellow} style={{ marginBottom: 12 }}>Sample data: only the fixture's members are listed.</Notice>
            )}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
              <select value={filter} onChange={(e) => { setFilter(e.target.value); setShown(50); }} style={{ background: T.surface, border: `1px solid ${T.border}`, color: T.text, padding: "8px 10px", borderRadius: 4, fontFamily: T.fontMono, fontSize: 13 }} aria-label="Filter by change code">
                <option value="ALL">All change codes</option>
                {codes.map(([code]) => <option key={code} value={code}>{CHANGE_CODE_LABEL[code] || code}</option>)}
              </select>
            </div>
            <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ ...mono, color: T.muted, textAlign: "left" }}>
                  <th style={{ padding: "6px 8px 6px 0", fontWeight: 700 }}>Member</th>
                  <th style={{ padding: "6px 8px", fontWeight: 700 }}>Party</th>
                  <th style={{ padding: "6px 8px", fontWeight: 700 }}>Status</th>
                  <th style={{ padding: "6px 8px", fontWeight: 700, textAlign: "right" }}>Nov 27</th>
                  <th style={{ padding: "6px 8px", fontWeight: 700, textAlign: "right" }}>Dec 4</th>
                  <th style={{ padding: "6px 8px", fontWeight: 700, textAlign: "right" }}>Δ</th>
                  <th style={{ padding: "6px 0 6px 8px", fontWeight: 700 }}>Codes</th>
                </tr>
              </thead>
              <tbody>
                {list.slice(0, shown).map((m) => (
                  <tr key={m.bioguide} style={{ borderTop: `1px solid ${T.border}` }}>
                    <td style={{ padding: "6px 8px 6px 0" }}><Link to={`/scorecard/member/${m.bioguide}`} style={{ color: T.gold }}>{m.name}</Link></td>
                    <td style={{ padding: "6px 8px", color: m.party === "R" ? T.redText : m.party === "D" ? T.blueText : T.yellow, fontFamily: T.fontMono }}>{m.party}</td>
                    <td style={{ padding: "6px 8px", color: T.muted }}>{m.status}</td>
                    <td style={{ padding: "6px 8px", textAlign: "right", fontFamily: T.fontMono, color: T.muted }}>{fmtScore(m.old)}</td>
                    <td style={{ padding: "6px 8px", textAlign: "right", fontFamily: T.fontMono, color: T.text }}>{fmtScore(m.new)}</td>
                    <td style={{ padding: "6px 8px", textAlign: "right", fontFamily: T.fontMono, color: m.delta > 0 ? T.redText : T.blue }}>{m.delta > 0 ? "+" : ""}{fmtScore(m.delta)}</td>
                    <td style={{ padding: "6px 0 6px 8px", color: T.muted, fontFamily: T.fontMono, fontSize: 13 }}>{(m.codes || []).join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table></div>
            {shown < list.length && (
              <button type="button" onClick={() => setShown((n) => n + 50)} style={{ marginTop: 10, background: "none", border: `1px solid ${T.borderStrong}`, color: T.text, padding: "8px 14px", borderRadius: 4, cursor: "pointer", fontSize: 13, fontWeight: 700 }}>
                Show {Math.min(50, list.length - shown)} more
              </button>
            )}
          </Collapsible>
        )}
        <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontSans }}>Generated {meta?.generated_at}.</div>
      </div>
    </Block>
  );
}
