import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { T } from "../../styles/theme.js";
import PageBreadcrumb from "../../components/PageBreadcrumb.jsx";
import { SectionHeader } from "../../components/Reclamations.jsx";
import { SCORE_NAME, ZIP_BANNER } from "../../data/accountability/config.js";
import { loadSeats, loadZipShard, loadMethodology, loadPartyCompare, useLoaded } from "../../data/accountability/load.js";
import { useUnverifiedLeads } from "../../data/accountability/prefs.js";
import { resolveZip, formatShare, districtLabel, parseDistrictKey, STATE_NAMES } from "../../data/accountability/zipLookup.js";
import { fmtScore } from "../../data/accountability/score.js";
import ZipLookupBox, { StatePicker, AddressRefine } from "../../components/accountability/ZipLookupBox.jsx";
import RepCard from "../../components/accountability/RepCard.jsx";
import LegalNote from "../../components/accountability/LegalNote.jsx";
import SampleDataBanner from "../../components/accountability/SampleDataBanner.jsx";
import { Notice, Loading, ErrorBox, Switch, InfoTip, Pill, mono, card } from "../../components/accountability/ui.jsx";

const TERRITORIES = new Set(["DC", "PR", "GU", "VI", "AS", "MP"]);

/**
 * /scorecard/my-reps — the ZIP arrives in router state only (location.state.zip).
 * It is never put in the URL, storage, the page title or any analytics event.
 */
export default function MyReps() {
  const location = useLocation();
  const zipFromState = location.state?.zip || null;
  const [zip, setZip] = useState(zipFromState);
  const [picked, setPicked] = useState(null); // { state, district } from the state picker / address refine
  const [showLeads, setShowLeads] = useUnverifiedLeads();

  useEffect(() => {
    if (zipFromState) {
      setZip(zipFromState);
      setPicked(null);
    }
  }, [zipFromState]);

  const base = useLoaded(() => Promise.all([loadSeats(), loadMethodology(), loadPartyCompare()]), []);
  const [seats, methodology, partyCompare] = base.data || [];
  const shardState = useLoaded(() => (zip ? loadZipShard(zip) : null), [zip]);

  const result = useMemo(() => {
    if (!zip || !seats || !shardState.data) return null;
    return resolveZip(zip, shardState.data, seats);
  }, [zip, seats, shardState.data]);

  const partyMeans = partyCompare?.current_only?.revised_default || null;

  return (
    <main style={{ background: T.bg, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label="Find your representatives" />
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 64px" }}>
        <SampleDataBanner />
        <SectionHeader
          as="h1"
          eyebrow="Find your representatives"
          title="Your two senators and your House member, with their Corruption Score."
          intro="Type a ZIP code. The lookup runs in your browser from files we publish; nothing you type is sent to us."
        />

        <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 20, alignItems: "start" }}>
          <ZipLookupBox autoFocus={!zip} onSubmitZip={(z) => { setZip(z); setPicked(null); }} />
          <div style={{ ...card, padding: 14 }}>
            <Switch id="leads-reps" checked={showLeads} onChange={setShowLeads} label="Show unverified leads" hint="Grade C or unconfirmed items. Off by default; never shown as fact." />
          </div>
        </div>

        <Notice color={T.blue} style={{ marginTop: 20 }}>{ZIP_BANNER}</Notice>

        {base.loading && <Loading label="Loading the seat roster…" />}
        {base.error && <div style={{ marginTop: 20 }}><ErrorBox error={base.error} what="The seat roster" /></div>}

        {seats && zip && shardState.loading && <Loading label="Looking up the ZIP in your browser…" />}
        {seats && zip && result && (
          <Results
            result={result}
            seats={seats}
            methodology={methodology}
            partyMeans={partyMeans}
            picked={picked}
            setPicked={setPicked}
          />
        )}
        {seats && !zip && (
          <div style={{ marginTop: 28 }}>
            <div style={{ ...mono, color: T.muted, marginBottom: 10 }}>Or pick your state</div>
            <StatePicker seats={seats} onPick={(st, key) => setPicked(st ? { state: st, district: key } : null)} />
            {picked && <PickedView picked={picked} seats={seats} methodology={methodology} partyMeans={partyMeans} />}
          </div>
        )}
      </div>
      <LegalNote />
    </main>
  );
}

function Results({ result, seats, methodology, partyMeans, picked, setPicked }) {
  if (result.status === "invalid") {
    return <Notice color={T.red} style={{ marginTop: 20 }}>Enter exactly 5 digits.</Notice>;
  }
  if (result.status === "not_found") {
    return (
      <div style={{ marginTop: 24 }}>
        <Notice color={T.yellow} title="We don't have that ZIP">
          That ZIP is not a Census ZIP Code Tabulation Area (PO-box-only, unique-organization and military ZIPs are not in the file). Pick your state below: you will see its two senators and can choose a district or list them all.
        </Notice>
        <div style={{ marginTop: 14 }}>
          <StatePicker seats={seats} onPick={(st, key) => setPicked(st ? { state: st, district: key } : null)} />
          <AddressRefine seats={seats} onResolved={(r) => setPicked({ state: r.state, district: r.key })} />
        </div>
        {picked && <PickedView picked={picked} seats={seats} methodology={methodology} partyMeans={partyMeans} />}
      </div>
    );
  }

  const { districts, states, split, multiState } = result;
  const refined = picked?.district ? districts.find((d) => d.key === picked.district) || { ...parseDistrictKey(picked.district), share: null, seat: seats.districts[picked.district] } : null;
  const shownDistricts = refined ? [refined] : districts;

  return (
    <div style={{ marginTop: 28 }}>
      <ComparisonLine districts={shownDistricts} states={states} partyMeans={partyMeans} />

      {split && !refined && (
        <Notice color={T.yellow} style={{ marginTop: 16 }}>
          This ZIP is split across {districts.length} districts{multiState ? " in two states" : ""}. Every candidate district is shown with its share, largest first
          <InfoTip text="Shares are by land area of the ZIP Code Tabulation Area inside each district (that is what the Census relationship file gives), not by population or voters. We do not pick one for you." />
          . Use the street-address option to find your exact district.
          <AddressRefine seats={seats} onResolved={(r) => setPicked({ state: r.state, district: r.key })} />
        </Notice>
      )}
      {refined && (
        <Notice color={T.blue} style={{ marginTop: 16 }}>
          Showing {refined.key} from your address lookup.{" "}
          <button type="button" onClick={() => setPicked(null)} style={{ background: "none", border: "none", color: T.gold, textDecoration: "underline", cursor: "pointer", padding: 0, fontSize: 13 }}>
            Show all candidate districts for this ZIP
          </button>
        </Notice>
      )}

      <h2 style={{ margin: "28px 0 12px", fontSize: 20, fontWeight: 900, color: T.text }}>House</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 16 }}>
        {shownDistricts.map((d) => (
          <DistrictCards key={d.key} d={d} methodology={methodology} partyMeans={partyMeans} />
        ))}
      </div>

      <h2 style={{ margin: "32px 0 12px", fontSize: 20, fontWeight: 900, color: T.text }}>Senate</h2>
      <div style={{ display: "grid", gap: 20 }}>
        {states.map((s) => (
          <SenateCards key={s.code} s={s} methodology={methodology} partyMeans={partyMeans} />
        ))}
      </div>
    </div>
  );
}

function ComparisonLine({ districts, states, partyMeans }) {
  const reps = [];
  districts.forEach((d) => (d.seat?.holders || []).forEach((h) => reps.push(h)));
  states.forEach((s) => (s.seat?.senators || []).forEach((h) => reps.push(h)));
  if (reps.length === 0) return null;
  return (
    <div style={{ ...card, padding: "12px 16px", display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", fontSize: 13 }}>
      <span style={{ ...mono, color: T.muted }}>{SCORE_NAME}</span>
      {reps.map((h) => (
        <span key={h.bioguide} style={{ fontFamily: T.fontMono, color: T.text }}>
          {h.name.split(" ").slice(-1)[0]} <strong>{fmtScore(h.score)}</strong>
          {partyMeans?.[h.party] && <span style={{ color: T.muted }}> vs {h.party} mean {fmtScore(partyMeans[h.party].mean)}</span>}
        </span>
      ))}
      <span style={{ color: T.muted, fontSize: 12 }}>Same code for every member. Means are current-member means.</span>
    </div>
  );
}

function DistrictCards({ d, methodology, partyMeans }) {
  const [showPrev, setShowPrev] = useState(false);
  const seat = d.seat;
  const stName = STATE_NAMES[d.state] || d.state;
  const label = districtLabel(d.key, seat);
  const shareLine = d.share != null && d.share < 1 ? `${formatShare(d.share)} of this ZIP's land area is in ${d.key}` : null;

  if (!seat) {
    return (
      <div style={{ ...card, padding: 18 }}>
        <div style={{ ...mono, color: T.muted }}>{label}</div>
        <div style={{ fontSize: 13, color: T.textDim, marginTop: 8 }}>This district is not in the seat roster. Insufficient data.</div>
      </div>
    );
  }

  const roleLabel = d.kind === "delegate" ? `${seat.holders?.[0]?.title || "Delegate"}, non-voting, ${stName}` : d.kind === "at_large" ? `Representative, ${stName} (At-large)` : `Representative, ${d.key}`;

  return (
    <div style={{ display: "grid", gap: 10, alignContent: "start" }}>
      {shareLine && <Pill color={T.yellow} style={{ justifySelf: "start", whiteSpace: "normal" }}>{shareLine}</Pill>}
      {seat.vacant ? (
        <div style={{ ...card, padding: 18 }}>
          <div style={{ ...mono, color: T.redText, fontWeight: 800 }}>This seat is vacant</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: T.text, marginTop: 6 }}>{label}</div>
          <div style={{ fontSize: 13, color: T.textDim, marginTop: 8, lineHeight: 1.55 }}>{seat.note}</div>
          {seat.previous?.length > 0 && (
            <div style={{ marginTop: 10, fontSize: 13, color: T.textDim }}>
              Last holder: <Link to={`/scorecard/member/${seat.previous[0].bioguide}`} style={{ color: T.gold }}>{seat.previous[0].name}</Link> ({seat.previous[0].party}), until {seat.previous[0].until} — {SCORE_NAME} {fmtScore(seat.previous[0].score)}.
            </div>
          )}
          <div style={{ fontSize: 12, color: T.muted, marginTop: 8 }}>No special-election date is shown; the roster file is dated 2026-11-18.</div>
        </div>
      ) : (
        (seat.holders || []).map((h) => (
          <RepCard
            key={h.bioguide}
            holder={h}
            roleLabel={roleLabel}
            note={seat.note && !seat.delegate ? seat.note : d.kind === "delegate" ? seat.note : null}
            methodology={methodology}
            partyMeans={partyMeans}
          />
        ))
      )}
      {!seat.vacant && seat.previous?.length > 0 && (
        <div>
          <button type="button" onClick={() => setShowPrev((v) => !v)} style={{ background: "none", border: "none", color: T.gold, fontSize: 12, padding: 0, cursor: "pointer", textDecoration: "underline" }}>
            {showPrev ? "Hide" : "Who held this seat before?"}
          </button>
          {showPrev && (
            <ul style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 13, color: T.textDim }}>
              {seat.previous.map((p) => (
                <li key={p.bioguide}>
                  <Link to={`/scorecard/member/${p.bioguide}`} style={{ color: T.gold }}>{p.name}</Link> ({p.party}) served until {p.until} — {SCORE_NAME} {fmtScore(p.score)}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function SenateCards({ s, methodology, partyMeans }) {
  const [showPrev, setShowPrev] = useState(false);
  const seat = s.seat;
  const name = s.name;
  if (!seat || TERRITORIES.has(s.code) || (seat.senators || []).length === 0) {
    return (
      <div style={{ ...card, padding: 18 }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: T.text }}>{name} has no U.S. senators.</div>
        {seat?.senate_note && <div style={{ fontSize: 13, color: T.textDim, marginTop: 6 }}>{seat.senate_note}</div>}
      </div>
    );
  }
  return (
    <div>
      <div style={{ ...mono, color: T.muted, marginBottom: 10 }}>{name}</div>
      {seat.senate_note && <Notice color={T.yellow} style={{ marginBottom: 12 }}>{seat.senate_note}</Notice>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 16 }}>
        {seat.senators.map((h) => (
          <RepCard
            key={h.bioguide}
            holder={h}
            roleLabel={`Senator (${h.rank || "—"}) for ${s.code}`}
            methodology={methodology}
            partyMeans={partyMeans}
          />
        ))}
      </div>
      {seat.senate_previous?.length > 0 && (
        <div style={{ marginTop: 10 }}>
          <button type="button" onClick={() => setShowPrev((v) => !v)} style={{ background: "none", border: "none", color: T.gold, fontSize: 12, padding: 0, cursor: "pointer", textDecoration: "underline" }}>
            {showPrev ? "Hide" : "Who held this seat before?"}
          </button>
          {showPrev && (
            <ul style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 13, color: T.textDim }}>
              {seat.senate_previous.map((p) => (
                <li key={p.bioguide}>
                  <Link to={`/scorecard/member/${p.bioguide}`} style={{ color: T.gold }}>{p.name}</Link> ({p.party}) served until {p.until} — {SCORE_NAME} {fmtScore(p.score)}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

/** State / district chosen from the picker (not-found ZIP, or no ZIP). */
function PickedView({ picked, seats, methodology, partyMeans }) {
  const st = picked.state;
  const stateSeat = seats.states[st];
  if (!stateSeat) return null;
  const keys = picked.district ? [picked.district] : stateSeat.districts || [];
  const districts = keys.map((k) => ({ ...parseDistrictKey(k), share: null, seat: seats.districts[k] || null }));
  const states = [{ code: st, name: stateSeat.name || STATE_NAMES[st] || st, seat: stateSeat }];
  return (
    <div style={{ marginTop: 24 }}>
      <ComparisonLine districts={picked.district ? districts : []} states={states} partyMeans={partyMeans} />
      <h2 style={{ margin: "24px 0 12px", fontSize: 20, fontWeight: 900, color: T.text }}>Senate</h2>
      <SenateCards s={states[0]} methodology={methodology} partyMeans={partyMeans} />
      <h2 style={{ margin: "32px 0 12px", fontSize: 20, fontWeight: 900, color: T.text }}>
        House {picked.district ? "" : `— all ${districts.length} district${districts.length === 1 ? "" : "s"} in ${states[0].name}`}
      </h2>
      {picked.district ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 16 }}>
          {districts.map((d) => <DistrictCards key={d.key} d={d} methodology={methodology} partyMeans={partyMeans} />)}
        </div>
      ) : (
        <DistrictList districts={districts} />
      )}
    </div>
  );
}

function DistrictList({ districts }) {
  return (
    <div style={{ ...card, overflow: "hidden" }}>
      {districts.map((d) => {
        const h = d.seat?.holders?.[0];
        return (
          <div key={d.key} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 16px", borderBottom: `1px solid ${T.border}`, fontSize: 13 }}>
            <span style={{ fontFamily: T.fontMono, color: T.muted, minWidth: 64 }}>{d.key}</span>
            {d.seat?.vacant ? (
              <span style={{ color: T.redText }}>Vacant — {d.seat.note}</span>
            ) : h ? (
              <>
                <Link to={`/scorecard/member/${h.bioguide}`} style={{ color: T.gold, fontWeight: 700, flex: 1 }}>{h.name}</Link>
                <span style={{ color: h.party === "R" ? T.redText : h.party === "D" ? T.blueText : T.yellow, fontFamily: T.fontMono }}>{h.party}</span>
                <span style={{ fontFamily: T.fontMono, color: T.text, fontWeight: 800 }}>{fmtScore(h.score)}</span>
              </>
            ) : (
              <span style={{ color: T.muted }}>Not in the roster</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
