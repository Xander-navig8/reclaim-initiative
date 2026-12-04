import React from "react";
import { Link } from "react-router-dom";
import { SectionHeader } from "./Reclamations.jsx";
import { FOUNDER } from "../data/founder.js";

// Founder section, ported from the live site (Dec 2026) into the "Public
// Ledger" design: Archivo section header, card surface, shared .btn classes.
// variant="home"  — short bio + "Read Xander's Story" link (home page)
// variant="full"  — full biography, h1 title (the /about page)
export default function Founder({ variant = "home" }) {
  const full = variant === "full";
  const head = full ? FOUNDER.full : FOUNDER.home;
  const paragraphs = full ? FOUNDER.biography : [FOUNDER.homepageBio];

  return (
    <section id="founder" className={`founder${full ? " is-full" : ""}`}>
      <div className="founder-wrap">
        <SectionHeader
          eyebrow={head.eyebrow}
          title={head.title}
          intro={head.intro}
          as={full ? "h1" : "h2"}
        />

        <div className="founder-grid card">
          <aside className="founder-aside" aria-label="Founder">
            <div>
              <div className="eyebrow founder-kicker">Founder</div>
              <h2 className="founder-name display">{FOUNDER.name}</h2>
              <p className="founder-title">{FOUNDER.title}</p>
            </div>
            <ul className="founder-roles label" aria-label="Roles">
              {FOUNDER.roles.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </aside>

          <div className="founder-body">
            <div>
              {paragraphs.map((p) => (
                <p key={p} className="founder-para">
                  {p}
                </p>
              ))}
            </div>
            <div className="founder-actions">
              {!full && (
                <Link to="/about" className="btn btn-primary btn-sm">
                  {FOUNDER.home.cta}
                </Link>
              )}
              <a
                className="btn btn-outline btn-sm"
                href={FOUNDER.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={FOUNDER.linkedinAria}
              >
                {FOUNDER.linkedinLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
