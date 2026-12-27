import React, { useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../../styles/theme.js";
import { PAC_GIFT_NOTE, SCORE_NAME } from "../../data/accountability/config.js";
import { loadProfile, useLoaded } from "../../data/accountability/load.js";
import { useComponentToggles, useUnverifiedLeads } from "../../data/accountability/prefs.js";
import { computeScore, fmtScore, fmtUsd, recordStatusWord } from "../../data/accountability/score.js";
import LazyPhoto from "./LazyPhoto.jsx";
import ComponentBar from "./ComponentBar.jsx";
import { PartyPill, RevisedTag, GradeBadge, ExternalLink, Pill, mono, card } from "./ui.jsx";

/**
 * One representative card for the ZIP lookup. `holder` comes from seats.json;
 * the full profile (members/<bioguide>.json) is fetched lazily for this card only.
 */
export default function RepCard({ holder, roleLabel, note, methodology, partyMeans }) {
  const bioguide = holder?.bioguide;
  const { data: profile, error, loading } = useLoaded(() => (bioguide ? loadProfile(bioguide) : null), [bioguide]);
  const [enabled] = useComponentToggles();
  const [showLeads] = useUnverifiedLeads();
  const [showAllRecord, setShowAllRecord] = useState(false);

  const row = profile || holder;
  const score = profile ? computeScore(profile, enabled) : holder?.score;
  const status = profile?.score_status || holder?.score_status;
  const partyMean = partyMeans?.[holder?.party]?.mean;

  const moneyIn = Array.isArray(profile?.top_money_in) ? profile.top_money_in : [];
  const direct = moneyIn.filter((m) => m.kind === "direct");
  const donors = (direct.length ? direct : moneyIn.filter((m) => m.kind !== "ie_against")).slice(0, 5);
  const donorsLabel = direct.length ? "Top direct PAC contributors" : "Top mapped money in (no direct PAC rows in the top set)";

  const officialRows = (profile?.official_rows || []).filter((r) => showLeads || !/\[C\]|grade C/i.test(r.grade || ""));

  return (
    <article
      style={{ ...card, overflow: "hidden", display: "flex", flexDirection: "column" }}
      aria-label={`${holder?.name}, ${roleLabel}`}
    >
      <div style={{ padding: 18, display: "flex", gap: 14, alignItems: "flex-start" }}>
        <LazyPhoto bioguide={bioguide} src={profile?.photo} name={holder?.name} size={56} eager />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 900, color: T.text, letterSpacing: "-0.01em" }}>{holder?.name}</h3>
            <PartyPill party={holder?.party} />
          </div>
          <div style={{ ...mono, color: T.muted, marginTop: 4 }}>{roleLabel}</div>
          {note && <div style={{ fontSize: 13, color: T.textDim, marginTop: 6, lineHeight: 1.5 }}>{note}</div>}
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ ...mono, color: T.muted }}>{SCORE_NAME}</div>
          <div style={{ fontFamily: T.fontMono, fontSize: 30, fontWeight: 900, color: T.text, lineHeight: 1 }}>{fmtScore(score)}</div>
          <div style={{ marginTop: 4 }}>
            <RevisedTag status={status} />
          </div>
          {partyMean != null && (
            <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>
              {holder?.party === "R" ? "R" : holder?.party === "D" ? "D" : "Party"} current-member mean {fmtScore(partyMean)}
            </div>
          )}
        </div>
      </div>

      <div style={{ padding: "0 18px 14px" }}>
        {profile ? (
          <ComponentBar components={profile.components} enabled={enabled} showLegend methodology={methodology} row={profile} />
        ) : loading ? (
          <div style={{ fontSize: 13, color: T.muted, fontFamily: T.fontSans }}>Loading profile…</div>
        ) : (
          <div style={{ fontSize: 13, color: T.muted }}>
            Score shown from the seat roster; the full profile is not available{error ? "" : ""}.
          </div>
        )}
      </div>

      {profile && (
        <>
          <Section title={donorsLabel}>
            {donors.length === 0 ? (
              <div style={{ fontSize: 13, color: T.muted }}>No mapped money-in rows in the dataset for this member.</div>
            ) : (
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6 }}>
                {donors.map((d, i) => (
                  <li key={`${d.src}-${d.kind}-${i}`} style={{ display: "flex", gap: 8, alignItems: "baseline", fontSize: 13, lineHeight: 1.4 }}>
                    <span style={{ fontFamily: T.fontMono, color: T.text, fontWeight: 700, minWidth: 64 }}>{fmtUsd(d.usd_total)}</span>
                    <span style={{ flex: 1, color: T.textDim }}>
                      {d.name}
                      <span style={{ color: T.muted }}> · {d.kind.replace(/_/g, " ")}</span>
                    </span>
                    <GradeBadge grade={d.grade} small />
                    <ExternalLink href={d.link} style={{ fontSize: 13, whiteSpace: "nowrap" }}>Filing</ExternalLink>
                  </li>
                ))}
              </ul>
            )}
            <div style={{ fontSize: 13, color: T.muted, marginTop: 8 }}>{PAC_GIFT_NOTE}</div>
          </Section>

          <Section title="Official record (in the record's own words)">
            {officialRows.length === 0 ? (
              <div style={{ fontSize: 13, color: T.muted }}>No official-record items in the dataset.</div>
            ) : (
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10 }}>
                {(showAllRecord ? officialRows : officialRows.slice(0, 2)).map((r, i) => (
                  <li key={i} style={{ fontSize: 13, lineHeight: 1.55, color: T.textDim }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4, flexWrap: "wrap" }}>
                      <Pill color={T.muted}>{recordStatusWord(r.text)}</Pill>
                      <GradeBadge grade={r.grade} small />
                      {r.year && <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.muted }}>{r.year}</span>}
                      <span style={{ fontFamily: T.fontMono, fontSize: 13, color: T.muted }}>{fmtScore(r.points)} pts</span>
                    </div>
                    {r.text}{" "}
                    {r.source_url && <ExternalLink href={r.source_url.split(" ; ")[0]}>View record</ExternalLink>}
                  </li>
                ))}
              </ul>
            )}
            {officialRows.length > 2 && (
              <button
                type="button"
                onClick={() => setShowAllRecord((v) => !v)}
                style={{ marginTop: 8, background: "none", border: "none", color: T.gold, fontSize: 13, padding: 0, cursor: "pointer", textDecoration: "underline" }}
              >
                {showAllRecord ? "Show fewer" : `Show all ${officialRows.length} items`}
              </button>
            )}
          </Section>

          {(profile.gaps || /no committee snapshot|not available|n\/a/i.test(profile.coverage || "")) && (
            <Section title="Coverage gaps (insufficient data, not a clean record)">
              <div style={{ fontSize: 13, color: T.textDim, lineHeight: 1.5 }}>
                {profile.gaps || "Some checks could not be run for this member; see the full profile for coverage."}
              </div>
            </Section>
          )}
        </>
      )}

      <div style={{ marginTop: "auto", padding: "12px 18px", borderTop: `1px solid ${T.border}`, display: "flex", gap: 14, flexWrap: "wrap", fontSize: 13 }}>
        <Link to={`/scorecard/member/${bioguide}`} style={{ color: T.gold, fontWeight: 700 }}>
          Full profile →
        </Link>
        <Link to="/money-map" state={{ focus: `M:${bioguide}` }} style={{ color: T.textDim, fontWeight: 700 }}>
          See on Money Map →
        </Link>
      </div>
    </article>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ padding: "12px 18px", borderTop: `1px solid ${T.border}` }}>
      <div style={{ ...mono, color: T.muted, fontWeight: 800, marginBottom: 8 }}>{title}</div>
      {children}
    </div>
  );
}
