import React from "react";
import { Link } from "react-router-dom";
import { T } from "../../styles/theme.js";
import { REVISION_NOTICE } from "../../data/accountability/config.js";
import { Notice } from "./ui.jsx";

/** Shown on the Corruption Score tab and on every profile; links to the changelog. */
export default function RevisionNotice({ style }) {
  return (
    <Notice color={T.yellow} title="Revised Dec 4, 2026" style={style}>
      {REVISION_NOTICE}{" "}
      <Link
        to="/scorecard/methodology#changelog"
        style={{ color: T.gold, textDecoration: "underline", textUnderlineOffset: 3 }}
      >
        See what changed
      </Link>
      .
    </Notice>
  );
}
