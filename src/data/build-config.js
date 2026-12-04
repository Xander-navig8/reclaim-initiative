// Build-time switches for the review copy (December 2026 v3 build).
//
// showDraftMarkers: chapter paragraphs that begin with DRAFT_MARKER were stitched
// from the study text for Xander's review and are not final copy. While this is
// true the marker is rendered as a visible badge; set it to false to hide the
// badges (the text itself is unchanged either way). The marker prefix must stay
// in the data until Xander approves or rewrites each paragraph.
export const BUILD_CONFIG = {
  showDraftMarkers: true,
};

export const DRAFT_MARKER = "[DRAFT FOR XANDER'S REVIEW] ";

export function splitDraftMarker(text) {
  if (typeof text === "string" && text.startsWith(DRAFT_MARKER)) {
    return { draft: true, body: text.slice(DRAFT_MARKER.length) };
  }
  return { draft: false, body: text };
}
