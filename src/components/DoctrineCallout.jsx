import React from "react";
import { Link } from "react-router-dom";
import { PILLAR_COLORS } from "../styles/theme.js";
import { chapterPath } from "../data/chapter-slugs.js";
import PillarIcon from "../ui/PillarIcon.jsx";

// The five pillars, surfaced as scannable chips. Five distinct hues
// (theme.js PILLAR_COLORS — also used on /five-pillar-test) + a decorative icon.
const PILLARS = [
  { label: "Freedom" },
  { label: "Household Finances" },
  { label: "Public Health" },
  { label: "Transparency" },
  { label: "Smaller Government" },
];

// Slim, high-contrast doctrinal anchor between the Hero and the Twelve
// Reclamations. Surfaces the binding analytical standard (the Five-Pillar
// Law Test) without duplicating the full five-card layout on /five-pillar-test.
export default function DoctrineCallout() {
  return (
    <section id="doctrine" className="doctrine flow-step">
      <div className="doctrine-wrap">
        <div className="eyebrow doctrine-eyebrow">— The Binding Standard · Chapter 12</div>

        <h2 className="doctrine-title serif">
          Every law must advance at least one of five pillars &mdash; without
          regressing the others.
        </h2>

        {/* Pillar chips — the five pillars made scannable */}
        <ul className="pillar-chips">
          {PILLARS.map((p) => (
            <li key={p.label} className="pillar-chip" style={{ "--pillar": PILLAR_COLORS[p.label] }}>
              <span className="pillar-chip-icon">
                <PillarIcon name={p.label} />
              </span>
              <span className="pillar-chip-name">{p.label}</span>
            </li>
          ))}
        </ul>

        <p className="doctrine-body">
          The Five-Pillar Law Test converts the Reclaim Doctrine from rhetoric
          into a procedural gate at the legislative front door. Bills that
          don't advance a pillar &mdash; or that regress another &mdash; go
          back to committee. No exceptions for emergency, omnibus, or
          reconciliation.
        </p>

        <div className="doctrine-ctas">
          <Link to="/five-pillar-test" className="btn btn-primary btn-sm">
            See the Five-Pillar Law Test →
          </Link>
          <Link to={chapterPath(12)} className="btn btn-outline btn-sm">
            Read Chapter 12
          </Link>
        </div>
      </div>
    </section>
  );
}
