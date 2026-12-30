// Accountability feature flags and decided constants (Dec 4, 2026).
// All open items were confirmed by Xander on Dec 4, 2026.

export const SCORE_NAME = "Corruption Score"; // decided by Xander, Dec 4
export const SHOW_PROPOSED_METHOD = false; // audit's alternative method; not part of the Dec 4 decisions
export const DEFAULT_COMPONENTS = ["O", "F", "H", "Fam", "S", "C"]; // V, W and L are OFF (decided)
export const SHOW_UNVERIFIED_LEADS_DEFAULT = false; // grade C / unconfirmed behind a switch (decided)
export const DEFAULT_SCOPE = "current"; // decided; switch for "all since 2015"
export const DONOR_SIZE_BY = "dollars"; // decided by Xander, Dec 4: dollars by default, switch for derived score
export const CORRECTIONS_CONTACT = "xander@navig8capital.com"; // decided by Xander, Dec 4
export const CONGRESS_SHOWN = "119th"; // ZIP lookup; see brief §4A
export const ZIP_ADDRESS_REFINE = true; // the Census Geocoder button; set false to remove it

export const REVISION_DATE = "2026-12-04";
export const REVISION_LABEL = "revised 2026-12-04";

export const REVISION_NOTICE =
  "Scores were updated on Dec 4, 2026 after an independent audit: the votes-toward-donors part is off, family points need a verified relationship, two members' records were corrected, three criminal cases were added, the stock part now includes committee conflicts, and a check that could not be run shows a dash instead of 0. Some audit items are still under review.";

// Tooltip for a dash cell when no member-specific reason is on file.
export const NOT_CHECKED_TIP = "Not checked: this check could not be run for this member, so it is shown as a dash, not as 0.";
export const PARTIAL_TIP = "Partial check: the sources for this check are incomplete, so a 0.0 here means none found in the sources that could be read, not a verified zero.";
// Tooltip for the Stock cell when the committee-conflict half was scored from incomplete filings.
export const S_PARTIAL_TIP = "Partial check: the late-report half is complete; for the committee-conflict half some disclosure years list only a brokerage top-holdings chart, not a full holdings list, so the score uses the named holdings found and may be low.";
// Tooltip for the Stock cell when only the late-report half could be checked.
export const HALF_CHECKED_TIP = "Partial check: the late-report half was checked and is the number shown; the committee-conflict half was not (no annual disclosure available online), so 0.0 here means no late reports found, not no committee conflicts.";
// Footnote under the table explaining the cell marks.
export const CELL_LEGEND = "— not checked (shown as a dash, never 0) · * partial check: 0.0 means none found in the sources that could be read, not a verified zero. Hover a cell for what was and was not checked.";

export const LEGAL_NOTE =
  "Scores measure documented money and conduct patterns from public records (FEC, court, DOJ, House/Senate Ethics, STOCK Act reports, GAO). They are not accusations of crimes. A referral is not a finding; an indictment is an allegation; a gift to a PAC is not a vote on how the PAC later spends it. Found an error? Tell us and we will check the record and correct it.";

export const PAC_GIFT_NOTE = "A gift to a PAC is not a vote on how the PAC later spends it.";

export const PASS_THROUGH_NOTE =
  "Estimate (inference): share of this PAC's mapped spending, proportional to this donor's share of the PAC's mapped receipts. Not the donor's own gift.";

export const ZIP_BANNER =
  "Showing the members currently serving in the 119th Congress. ZIP codes do not follow district lines exactly. New district maps take effect for the 120th Congress on Jan 3, 2027 in some states, so check again then.";

export const ZIP_PRIVACY_NOTE =
  "Your ZIP code is looked up in files loaded into your browser. It is not sent to us or to any other service, and it is not saved. If you choose the optional street-address lookup, that address goes to the U.S. Census Bureau's geocoder, not to us.";

export const COMPONENT_ORDER = ["O", "F", "H", "Fam", "S", "C", "V", "L", "W"];

// Short labels used in table headers and component bars.
export const COMPONENT_SHORT = {
  O: "Official",
  F: "Favors",
  H: "Contracts",
  Fam: "Family",
  S: "Stock",
  C: "Committee",
  V: "Votes",
  L: "Donors",
  W: "Wealth",
};

// Full, readable table-header labels (may wrap to two lines).
export const COMPONENT_HEADER = {
  O: "Official record",
  F: "Favors",
  H: "Contract overlap",
  Fam: "Family",
  S: "Stock & committee",
  C: "Committee",
  V: "Votes",
  L: "Donors",
  W: "Wealth",
};

export const COMPONENT_TOGGLE_LABEL = {
  V: "Votes toward donors, one-sided test, off since Dec 4",
  L: "Large-donor share (describes funding, not conduct)",
  W: "Wealth growth (method not conservative yet)",
};

export const PHOTO_BASE = "https://theunitedstates.io/images/congress/225x275/";
