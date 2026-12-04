import React from "react";
import { Link } from "react-router-dom";
import { PLATFORM_PARTS } from "../data/platform.js";

// Horizontal band of the platform's Parts; each segment's width is proportional
// to the Part's chapter count and links to that Part on /platform.
export default function PartBand({ className = "" }) {
  const total = PLATFORM_PARTS.reduce((n, p) => n + p.chapters.length, 0);
  return (
    <nav className={`part-band ${className}`} aria-label="Platform parts">
      {PLATFORM_PARTS.map((p) => (
        <Link
          key={p.id}
          to={`/platform#${p.id}`}
          className="part-band-seg"
          style={{ flexGrow: p.chapters.length, flexBasis: `${(p.chapters.length / total) * 100}%` }}
          title={`Part ${p.n} · ${p.label}`}
        >
          <span className="part-band-n display"><span className="part-band-word">Part </span>{p.n}</span>
          <span className="part-band-label"> · {p.label}</span>
        </Link>
      ))}
    </nav>
  );
}
