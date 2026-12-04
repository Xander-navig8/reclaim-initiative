// Pure ZIP-lookup functions (no React) so they can be checked with
// scripts/check-zip.mjs and tests/accountability.test.mjs.

export const STATE_FIPS = {
  "01": "AL", "02": "AK", "04": "AZ", "05": "AR", "06": "CA", "08": "CO", "09": "CT",
  10: "DE", 11: "DC", 12: "FL", 13: "GA", 15: "HI", 16: "ID", 17: "IL", 18: "IN",
  19: "IA", 20: "KS", 21: "KY", 22: "LA", 23: "ME", 24: "MD", 25: "MA", 26: "MI",
  27: "MN", 28: "MS", 29: "MO", 30: "MT", 31: "NE", 32: "NV", 33: "NH", 34: "NJ",
  35: "NM", 36: "NY", 37: "NC", 38: "ND", 39: "OH", 40: "OK", 41: "OR", 42: "PA",
  44: "RI", 45: "SC", 46: "SD", 47: "TN", 48: "TX", 49: "UT", 50: "VT", 51: "VA",
  53: "WA", 54: "WV", 55: "WI", 56: "WY", 60: "AS", 66: "GU", 69: "MP", 72: "PR",
  78: "VI",
};

export const STATE_NAMES = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
  CO: "Colorado", CT: "Connecticut", DE: "Delaware", DC: "District of Columbia",
  FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois",
  IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana",
  ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota",
  MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada",
  NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
  NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon",
  PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota",
  TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia",
  WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
  AS: "American Samoa", GU: "Guam", MP: "Northern Mariana Islands", PR: "Puerto Rico",
  VI: "U.S. Virgin Islands",
};

/** Returns the 5-digit ZIP string, or null when the input is not exactly 5 digits. */
export function parseZip(input) {
  const s = String(input ?? "").trim();
  return /^\d{5}$/.test(s) ? s : null;
}

/** Shard file name for a ZIP (first two digits). */
export function zipShardName(zip) {
  return `z_${zip.slice(0, 2)}.json`;
}

/** Split "TX-37" → { state: "TX", code: "37", kind: "district"|"at_large"|"delegate" }. */
export function parseDistrictKey(key) {
  const [state, code] = String(key).split("-");
  let kind = "district";
  if (code === "AL") kind = "at_large";
  else if (code === "DEL") kind = "delegate";
  return { state, code, kind, key };
}

/**
 * Normalise a shard value to a sorted list of { key, share } candidates.
 * "TX-37" → [{ key:"TX-37", share:1 }]; [["MA-06",0.51],…] → sorted by share desc.
 */
export function candidatesFromShardValue(value) {
  if (value == null) return [];
  if (typeof value === "string") return [{ key: value, share: 1 }];
  if (Array.isArray(value)) {
    return value
      .map((v) => (Array.isArray(v) ? { key: v[0], share: Number(v[1]) } : null))
      .filter(Boolean)
      .sort((a, b) => b.share - a.share);
  }
  return [];
}

/**
 * Resolve a ZIP against a shard and seats.json.
 * Returns { status: "invalid"|"not_found"|"ok", zip, split, multiState,
 *           districts: [{ key, share, state, kind, seat }], states: [{ code, name, seat }] }
 */
export function resolveZip(zipInput, shard, seats) {
  const zip = parseZip(zipInput);
  if (!zip) return { status: "invalid", zip: null, districts: [], states: [] };
  const value = shard ? shard[zip] : undefined;
  const cands = candidatesFromShardValue(value);
  if (cands.length === 0) return { status: "not_found", zip, districts: [], states: [] };

  const districts = cands.map((c) => {
    const parsed = parseDistrictKey(c.key);
    const seat = seats?.districts?.[c.key] || null;
    return { ...parsed, share: c.share, seat };
  });
  const stateCodes = [...new Set(districts.map((d) => d.state))];
  const states = stateCodes.map((code) => ({
    code,
    name: seats?.states?.[code]?.name || STATE_NAMES[code] || code,
    seat: seats?.states?.[code] || null,
  }));
  return {
    status: "ok",
    zip,
    split: cands.length > 1,
    multiState: stateCodes.length > 1,
    districts,
    states,
  };
}

/**
 * Census Geocoder GEOID for a 119th Congressional District: 2-digit state FIPS
 * + 2-digit district. "00" = at-large, "98" = non-voting delegate.
 * `stateDistricts` is seats.states[ST].districts (used to pick -AL / -DEL keys).
 */
export function parseGeoid(geoid, stateDistricts) {
  const g = String(geoid ?? "").trim();
  if (!/^\d{4}$/.test(g)) return null;
  const state = STATE_FIPS[g.slice(0, 2)];
  if (!state) return null;
  const dist = g.slice(2);
  const list = Array.isArray(stateDistricts) ? stateDistricts : null;
  let key;
  if (dist === "00" || dist === "98") {
    if (list) {
      key = list.find((k) => k.endsWith("-AL")) || list.find((k) => k.endsWith("-DEL"));
    }
    if (!key) key = `${state}-${dist === "98" ? "DEL" : "AL"}`;
  } else {
    key = `${state}-${dist}`;
    if (list && !list.includes(key)) {
      // Some single-seat jurisdictions are coded 01 in older vintages.
      const alt = list.find((k) => k.endsWith("-AL")) || list.find((k) => k.endsWith("-DEL"));
      if (alt && list.length === 1) key = alt;
    }
  }
  return { state, district: dist, key };
}

export function formatShare(share) {
  return `${Math.round(Number(share) * 1000) / 10}%`;
}

export function districtLabel(key, seat) {
  if (seat?.label) return seat.label;
  const { state, code, kind } = parseDistrictKey(key);
  const name = STATE_NAMES[state] || state;
  if (kind === "at_large") return `${name} At-Large District`;
  if (kind === "delegate") return `${name} Delegate (non-voting)`;
  return `${name} District ${Number(code)}`;
}
