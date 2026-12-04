import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { T } from "../../styles/theme.js";
import { ZIP_PRIVACY_NOTE, ZIP_ADDRESS_REFINE } from "../../data/accountability/config.js";
import { parseZip, parseGeoid, STATE_NAMES, districtLabel } from "../../data/accountability/zipLookup.js";
import { Btn, inputStyle, selectStyle, mono, Notice } from "./ui.jsx";

/**
 * ZIP entry box. Submitting navigates to /scorecard/my-reps with the ZIP held
 * in router state only (never in the URL, query string, storage or analytics).
 */
export default function ZipLookupBox({ compact = false, autoFocus = false, onSubmitZip }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const submit = (e) => {
    e.preventDefault();
    const zip = parseZip(value);
    if (!zip) {
      setError("Enter a 5-digit ZIP code.");
      return;
    }
    setError(null);
    if (onSubmitZip) {
      onSubmitZip(zip);
      return;
    }
    navigate("/scorecard/my-reps", {
      state: { zip },
      replace: location.pathname === "/scorecard/my-reps",
    });
  };

  return (
    <form
      onSubmit={submit}
      aria-label="Find your representatives by ZIP code"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: compact ? 6 : 10,
        maxWidth: compact ? 360 : 560,
      }}
    >
      {!compact && (
        <label htmlFor="zip-lookup" style={{ ...mono, color: T.gold, fontWeight: 800 }}>
          Find your representatives
        </label>
      )}
      <div style={{ display: "flex", gap: 8 }}>
        <input
          id="zip-lookup"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={5}
          autoComplete="postal-code"
          autoFocus={autoFocus}
          placeholder="ZIP code"
          aria-label="ZIP code"
          aria-invalid={!!error}
          value={value}
          onChange={(e) => {
            setValue(e.target.value.replace(/\D/g, "").slice(0, 5));
            if (error) setError(null);
          }}
          style={{
            ...inputStyle,
            flex: 1,
            minWidth: 0,
            padding: compact ? "10px 12px" : "12px 16px",
            fontFamily: T.fontMono,
            letterSpacing: "0.1em",
            fontSize: compact ? 14 : 16,
          }}
        />
        <Btn type="submit" variant="primary" small={compact}>
          {compact ? "Find my reps" : "Show my representatives"}
        </Btn>
      </div>
      {error && (
        <div role="alert" style={{ fontSize: 13, color: T.redText }}>
          {error}
        </div>
      )}
      <div style={{ fontSize: 13, color: T.muted, lineHeight: 1.5 }}>{ZIP_PRIVACY_NOTE}</div>
    </form>
  );
}

/**
 * Fallback when a ZIP is not a ZCTA: pick a state (2 senators), then a district
 * or the whole list. `seats` is seats.json.
 */
export function StatePicker({ seats, onPick, initialState = "" }) {
  const [st, setSt] = useState(initialState);
  const states = Object.keys(seats?.states || {}).sort();
  const districts = st ? seats?.states?.[st]?.districts || [] : [];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
      <select
        aria-label="State"
        value={st}
        onChange={(e) => {
          setSt(e.target.value);
          onPick?.(e.target.value || null, null);
        }}
        style={{ ...selectStyle, width: "auto", minWidth: 220 }}
      >
        <option value="">Choose a state…</option>
        {states.map((s) => (
          <option key={s} value={s}>
            {seats.states[s].name || STATE_NAMES[s] || s}
          </option>
        ))}
      </select>
      {st && districts.length > 1 && (
        <select
          aria-label="District"
          defaultValue=""
          onChange={(e) => onPick?.(st, e.target.value || null)}
          style={{ ...selectStyle, width: "auto", minWidth: 260 }}
        >
          <option value="">All districts in {st}</option>
          {districts.map((k) => (
            <option key={k} value={k}>
              {districtLabel(k, seats.districts[k])}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}

// --- Optional street-address refine (Census Geocoder, JSONP) -----------------
const GEOCODER = "https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress";
const CD_LAYER = "119th Congressional Districts";

function jsonp(url, timeoutMs = 10000) {
  return new Promise((resolve, reject) => {
    const cb = `__census_cb_${Date.now()}_${Math.floor(Math.random() * 1e6)}`;
    const script = document.createElement("script");
    let done = false;
    const cleanup = () => {
      done = true;
      clearTimeout(timer);
      try {
        delete window[cb];
      } catch (e) {
        window[cb] = undefined;
      }
      if (script.parentNode) script.parentNode.removeChild(script);
    };
    const timer = setTimeout(() => {
      if (done) return;
      cleanup();
      reject(new Error("timeout"));
    }, timeoutMs);
    window[cb] = (data) => {
      if (done) return;
      cleanup();
      resolve(data);
    };
    script.onerror = () => {
      if (done) return;
      cleanup();
      reject(new Error("script error"));
    };
    script.src = `${url}&callback=${cb}`;
    script.async = true;
    document.body.appendChild(script);
  });
}

/**
 * "Use my street address to find my exact district". Explicit click only. The
 * address goes to the Census Bureau's geocoder (JSONP; the service sends no
 * CORS header). It is never kept, logged or put in the URL.
 * onResolved({ key, state, district }) | onFailed(message)
 */
export function AddressRefine({ seats, onResolved }) {
  const [open, setOpen] = useState(false);
  const [address, setAddress] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const mounted = useRef(true);
  useEffect(() => () => (mounted.current = false), []);

  if (!ZIP_ADDRESS_REFINE) return null;

  const run = async (e) => {
    e.preventDefault();
    const addr = address.trim();
    if (!addr) return;
    setBusy(true);
    setMsg(null);
    try {
      const url =
        `${GEOCODER}?address=${encodeURIComponent(addr)}` +
        `&benchmark=Public_AR_Current&vintage=ACS2024_Current&layers=all&format=jsonp`;
      const data = await jsonp(url, 10000);
      const match = data?.result?.addressMatches?.[0];
      const geo = match?.geographies?.[CD_LAYER]?.[0];
      const parsed = geo?.GEOID ? parseGeoid(geo.GEOID, null) : null;
      if (!parsed) {
        setMsg("The Census service did not find a 119th-Congress district for that address; pick your district from the list.");
      } else {
        const stateDistricts = seats?.states?.[parsed.state]?.districts;
        const fixed = parseGeoid(geo.GEOID, stateDistricts) || parsed;
        onResolved?.(fixed);
        setMsg(`Matched to ${fixed.key}. The address was not kept.`);
      }
    } catch (err) {
      setMsg("The Census service did not answer; pick your district from the list.");
    } finally {
      // Never keep the address after the lookup.
      if (mounted.current) {
        setAddress("");
        setBusy(false);
      }
    }
  };

  return (
    <div style={{ marginTop: 12 }}>
      {!open ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }}>
          <Btn small onClick={() => setOpen(true)}>
            Use my street address to find my exact district
          </Btn>
          <div style={{ fontSize: 13, color: T.muted }}>
            This sends your address to the U.S. Census Bureau's geocoder (not to us).
          </div>
        </div>
      ) : (
        <form onSubmit={run} style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 560 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input
              type="text"
              autoComplete="off"
              placeholder="Street, City, State ZIP"
              aria-label="Street address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={{ ...inputStyle, flex: "1 1 260px" }}
            />
            <Btn type="submit" variant="primary" small disabled={busy || !address.trim()}>
              {busy ? "Asking the Census…" : "Find district"}
            </Btn>
            <Btn small onClick={() => { setOpen(false); setAddress(""); setMsg(null); }}>
              Cancel
            </Btn>
          </div>
          <div style={{ fontSize: 13, color: T.muted }}>
            This sends your address to the U.S. Census Bureau's geocoder (not to us). It is not kept after the lookup.
          </div>
          {msg && (
            <Notice color={T.yellow} style={{ padding: "10px 14px" }}>
              {msg}
            </Notice>
          )}
        </form>
      )}
    </div>
  );
}
