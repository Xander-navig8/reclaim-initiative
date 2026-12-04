import React from "react";
import { HOME_COPY } from "../copy/home.js";

// [COPY OPTION — Xander to confirm] — the one visible marker for the Option R
// copy commit. Remove this component (or revert the commit) once decided.
export default function CopyOptionTag() {
  return (
    <div className="copy-option-tag">
      <span className="marker">{HOME_COPY.tag}</span>
    </div>
  );
}
