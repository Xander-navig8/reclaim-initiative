import React from "react";

// 16px decorative icons for the five pillars (aria-hidden; the pillar name is
// always the adjacent text). Stroke follows currentColor.
const PATHS = {
  Freedom: (
    // feather / quill
    <>
      <path d="M20 4c-6 0-11 4-13 10l-3 6 6-3c6-2 10-7 10-13Z" />
      <path d="M4 20 14 10" />
    </>
  ),
  "Household Finances": (
    // house
    <>
      <path d="M3 11 12 4l9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </>
  ),
  "Public Health": (
    // heart with pulse
    <>
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />
      <path d="M6 12h3l1.5-3 2 6 1.5-3h4" />
    </>
  ),
  Transparency: (
    // eye
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  "Smaller Government": (
    // inward arrows
    <>
      <path d="M4 4l6 6M10 4v6H4" />
      <path d="M20 20l-6-6M14 20v-6h6" />
    </>
  ),
};

export default function PillarIcon({ name, size = 16 }) {
  const d = PATHS[name];
  if (!d) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0 }}
    >
      {d}
    </svg>
  );
}
