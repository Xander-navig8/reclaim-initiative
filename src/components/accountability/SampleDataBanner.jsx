import React from "react";
import { T } from "../../styles/theme.js";
import { useSampleData } from "../../data/accountability/load.js";

/** Small banner shown while the loader is serving the in-repo fixture (a data file 404'd). */
export default function SampleDataBanner() {
  const sample = useSampleData();
  if (!sample) return null;
  return (
    <div
      role="status"
      style={{
        maxWidth: 1280,
        margin: "0 auto 16px",
        padding: "8px 14px",
        background: "rgba(244,196,48,0.08)",
        border: `1px solid ${T.yellowDim}`,
        borderRadius: 6,
        fontFamily: T.fontMono,
        fontSize: 12,
        letterSpacing: "0.08em",
        color: T.yellow,
      }}
    >
      SAMPLE DATA — the full snapshot was not found at /data/accountability/, so a 22-member fixture is shown.
    </div>
  );
}
