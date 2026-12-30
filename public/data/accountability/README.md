# Accountability data snapshot (Corruption Score, Money Map, ZIP lookup)

Static JSON served at `/data/accountability/…`. The front end fetches these files
lazily; nothing in this folder is bundled into the JavaScript.

**Do not edit the JSON by hand.** The folder is rebuilt off-repo and replaced as a
whole. `meta.json` records the source hashes and the build time.

Snapshot in this folder: generated `2026-12-04T11:07:23-06:00`,
`method_status = revised_2026-12-04`, FEC bulk of 2026-11-18, scores verified
byte-identical to the live Money Tree Page data of 2026-11-27.

Coverage fill of 2026-12-30 (`method_status = updated_2026-12-30_coverage_fills`,
before/after counts in `meta.json → coverage_fill_2026_12_30`): every official-record
(O) zero was confirmed by an outcomes sweep and is no longer marked partial (McKinley
and Cawthorn gained House Ethics findings); the 20 unchecked committee-capture cells
(C) were filled; the stock committee-conflict half (S) was filled for 124 of the 146
members who lacked it (16 from electronic Senate reports, 108 from filings read page
by page), leaving 22 former members with no disclosure online as a dash with the
reason in `not_checked.S`; all 439 former members got a contract-overlap score (H,
former-member percentile scale, same joint no-bid cap). F, Fam, V, L and W are
unchanged. `members.json` is the staged live-schema file (it carries two extra
per-row fields, `staging_applied` and `coverage_notes`); every
`members/<bioguide>.json` (with a `coverage_fill_2026_12_30` before/after block),
`moneymap/nodes.json` member scores, `party_compare.json`, `methodology.json` and
`meta.json` were regenerated together; `moneymap/curated_graded.json` was not
touched.

## Layout

```
meta.json                 generated_at, data_as_of, method_status, counts, source hashes, zip_lookup{…}
methodology.json          score_name, components[] {key,label,max,default,note}, default_on, grades, legal
members.json              978 table rows (the only file the scorecard table needs)
members/<bioguide>.json   full profile per member (drivers, official_rows, revision, top_money_in, …)
party_compare.json        R vs D: all_978 / current_only × revised_default / revised_plus_votes_on / nov27_published / proposed_under_review
changes_since_nov27.json  revised_on, summary, decisions[], added_cases{}, members[]
committees.json           thomas_id -> committee name
flags_for_xander.json     open audit items (shown on the methodology page as "under review")
seats.json                ZIP lookup: districts{"TX-37":{holders[],previous[],vacant,note}} and states{"TX":{senators[],senate_previous[],senate_note,districts[]}}
zip/z_00..z_99.json       ZIP lookup shards by the first two digits; value = "TX-37" or [["MA-06",0.51],…]
zip_validation_report.json coverage report from the build (not used by the UI)
moneymap/schema.json      field lists, kind codes, grade codes, URL templates, bucket rule
moneymap/nodes.json       {fields, rows}; edges refer to the row index
moneymap/overview.json    {fields, kinds, grades, rows} — the edges the map can draw without loading buckets
moneymap/edges/m_<bioguide>.json   every money edge INTO that member
moneymap/edges/b_00..b_63.json     every other edge, bucketed by md5(node_id) % 64
moneymap/curated_graded.json       hand-graded links (A/B/C) with a display class
```

## Refresh process

The data is rebuilt off-repo by `build_snapshot.py`, which reads the research
files read-only. `validate_snapshot.py` then checks the result:

- 978 members, and the default components (O, F, Fam, S, C) sum to `score_default` within 0.7
- V, W and L are off by default; no grade-C link is shown by default
- Derek Schmidt (S001228) has no 2011 row and O = 0; Rob Menendez (M001226) has no family label
- TJ Cox, Jeff Fortenberry and Aaron Schock have their official-record rows with source links
- no surname-only family driver counts in the default score
- ZIP shards: every ZIP maps to districts that exist, shares sum to 1, every district has a
  member in the roster (or is listed as vacant), 2 senators per state

`scripts/refresh.sh` (off-repo) runs the snapshot build, then `build_zip_lookup.py`
(it downloads the Census relationship file if it is not cached), then the validator.
Copy the resulting `data/` folder over this one as a whole, then regenerate the
in-repo fixture with `node scripts/make-accountability-fixture.mjs` and run
`node scripts/check-zip.mjs` and `npm test`.

## When the 120th Congress starts (Jan 3, 2027)

The ZIP lookup is a 119th Congress snapshot (roster downloaded 2026-11-18). Refresh
it then:

1. Download the 120th Congressional District relationship file when the Census
   publishes it (the Census Geocoder already returns 120th districts under its
   default vintage).
2. Update the `legislators-current` file.
3. Re-run `refresh.sh`, then check the states that adopted new maps.
4. Change `CONGRESS_SHOWN` in `src/data/accountability/config.js`.

Until then the UI shows the 119th-Congress banner on the "Find your representatives" page.

## Sources recorded in meta.json

See `meta.json → sources` (sha256 prefixes) and `meta.json → zip_lookup.source`
(Census Bureau 2020 ZCTA → 119th CD relationship file, sha256
`57fad59f65af5179ddd18dcfb8f72482dc0cf04fe26e2b9b2b34c51c04405f77`,
last modified 2024-10-24).
