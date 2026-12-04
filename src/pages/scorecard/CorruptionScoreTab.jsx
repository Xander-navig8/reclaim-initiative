import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../../styles/theme.js";
import { SectionHeader } from "../../components/Reclamations.jsx";
import { SCORE_NAME, SHOW_PROPOSED_METHOD } from "../../data/accountability/config.js";
import {
  loadMembers,
  loadMethodology,
  loadPartyCompare,
  loadCommittees,
  loadMeta,
  useLoaded,
} from "../../data/accountability/load.js";
import { useScope } from "../../data/accountability/prefs.js";
import RevisionNotice from "../../components/accountability/RevisionNotice.jsx";
import ComponentToggles from "../../components/accountability/ComponentToggles.jsx";
import SampleDataBanner from "../../components/accountability/SampleDataBanner.jsx";
import LegalNote from "../../components/accountability/LegalNote.jsx";
import { Segmented, Loading, ErrorBox, Notice, mono } from "../../components/accountability/ui.jsx";
import CorruptionScoreTable from "./CorruptionScoreTable.jsx";
import PartyCompare from "./PartyCompare.jsx";

/**
 * The default /scorecard tab. Loaded lazily by Scorecard.jsx so it does not
 * grow the main bundle; the data itself is fetched from /data/accountability.
 */
export default function CorruptionScoreTab() {
  const [scope, setScope] = useScope();
  const [method, setMethod] = useState("current"); // only when SHOW_PROPOSED_METHOD
  const { data, error, loading } = useLoaded(
    () => Promise.all([loadMembers(), loadMethodology(), loadPartyCompare(), loadCommittees(), loadMeta()]),
    [],
  );
  const [members, methodology, partyCompare, committees, meta] = data || [];

  const counts = useMemo(() => {
    if (!members) return { current: meta?.counts?.current ?? 539, all: meta?.counts?.members ?? 978 };
    return { current: members.filter((m) => m.status === "current").length, all: members.length };
  }, [members, meta]);

  const scoped = useMemo(() => {
    if (!members) return [];
    const list = scope === "all" ? members : members.filter((m) => m.status === "current");
    if (SHOW_PROPOSED_METHOD && method === "proposed") {
      return list.map((m) => ({
        ...m,
        score_default: m.proposed_under_review?.total ?? m.score_default,
        components: {
          O: m.proposed_under_review?.O ?? 0,
          F: m.proposed_under_review?.Fav ?? 0,
          Fam: m.proposed_under_review?.Fam ?? 0,
          S: m.proposed_under_review?.S ?? 0,
          C: m.proposed_under_review?.EXP ?? 0,
          V: m.proposed_under_review?.V ?? 0,
          L: 0,
          W: 0,
        },
      }));
    }
    return list;
  }, [members, scope, method]);

  return (
    <>
      <section id="corruption-score" style={{ padding: "48px 24px 80px", background: T.bg2, borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}` }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <SampleDataBanner />
          <SectionHeader
            eyebrow={SCORE_NAME}
            title="Documented money and conduct patterns, from public records."
            intro="Every point links to the court, DOJ, Ethics, FEC, GAO or STOCK Act record behind it. The same code scores every member. This is not an accusation of any crime: a referral is not a finding, an indictment is an allegation, and spending against a candidate is never counted."
          />

          <RevisionNotice style={{ marginTop: 28 }} />

          <div style={{ marginTop: 24, display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
            <Segmented
              value={scope}
              onChange={setScope}
              options={[
                { value: "current", label: `Current members (${counts.current})` },
                { value: "all", label: `Everyone who served since 2015 (${counts.all})` },
              ]}
            />
            <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
              {SHOW_PROPOSED_METHOD && (
                <Segmented
                  small
                  value={method}
                  onChange={setMethod}
                  options={[
                    { value: "current", label: "Current method" },
                    { value: "proposed", label: "Proposed (under review)" },
                  ]}
                />
              )}
              <Link to="/scorecard/methodology" style={{ ...mono, color: T.gold, fontWeight: 800 }}>
                Methodology & changelog →
              </Link>
            </div>
          </div>

          {loading && <Loading label="Loading the scorecard data…" />}
          {error && <div style={{ marginTop: 24 }}><ErrorBox error={error} what="The scorecard data" /></div>}

          {members && (
            <>
              <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 16, alignItems: "stretch" }}>
                <ComponentToggles methodology={methodology} />
                <PartyCompare data={partyCompare} scope={scope} compact />
              </div>

              <div style={{ marginTop: 32 }}>
                <CorruptionScoreTable members={scoped} methodology={methodology} committees={committees} />
              </div>

              <Notice color={T.muted} style={{ marginTop: 24 }}>
                Click a member to see every scored item with its record link, their money in, committees, coverage gaps and what changed on Dec 4.
                Scores are for {scope === "all" ? "everyone who served from 2015 to 2026" : "members currently serving"}; the switch above changes the scope.
                Data: {meta?.data_as_of || "see methodology"}.
              </Notice>
            </>
          )}
        </div>
      </section>
      <LegalNote compact />
    </>
  );
}
