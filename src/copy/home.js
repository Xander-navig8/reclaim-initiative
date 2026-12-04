// [COPY OPTION — Xander to confirm]
//
// Home-page copy "Option R" (UI/UX audit 2026-12-04, §3.3). Every string in
// this file is a proposal and lives only in this commit so it can be reverted
// as a unit. H1, subhead, principles, Reclamations, Spine quote and Contact
// copy are intentionally NOT here (open decisions for Xander).
import { CHAPTER_SLUGS } from "../data/chapter-slugs.js";

// Chapter count from the slug map — never typed.
const N = Object.keys(CHAPTER_SLUGS).length;

export const HOME_COPY = {
  // [COPY OPTION — Xander to confirm] replaces "Not left. Not right. Forward — and accountable."
  eyebrow: "A nonpartisan policy framework",

  // [COPY OPTION — Xander to confirm] replaces "A complete, self-scored policy
  // framework — {N} chapters, every tradeoff disclosed, every bill measured
  // against the Five-Pillar Law Test."
  descriptor: `A complete policy framework. ${N} chapters. Every tradeoff disclosed. Every bill measured against the Five-Pillar Law Test.`,

  // [COPY OPTION — Xander to confirm] secondary hero CTA replaces
  // "Become a Candidate →" (which moves to a smaller "For Candidates →" link).
  secondaryCta: { label: "See How the Test Works →", to: "/five-pillar-test" },
  candidatesLink: { label: "For Candidates →", to: "/candidates" },

  // [COPY OPTION — Xander to confirm] one-line test question under each pillar
  // chip, from Ch 12 wording.
  pillarQuestions: {
    Freedom: "Does it expand or contract individual liberty?",
    "Household Finances": "Does the median household keep more after tax and cost of living?",
    "Public Health": "Does it measurably improve health against peer nations?",
    Transparency: "Does the public see more of what government does?",
    "Smaller Government": "Does it measurably cut spending, headcount, or programs?",
  },

  // The single visible marker shown under the hero while this option is live.
  tag: "[COPY OPTION — Xander to confirm]",
};

// Used by tools/ui-verify/diff.mjs --copy-option: base-text replacements and
// the extra strings this commit adds.
export const COPY_OPTION_REPLACEMENTS = [
  ["Not left. Not right. Forward — and accountable.", HOME_COPY.eyebrow],
  [
    `A complete, self-scored policy framework — ${N} chapters, every tradeoff disclosed, every bill measured against the Five-Pillar Law Test.`,
    HOME_COPY.descriptor,
  ],
  ["Become a Candidate →", HOME_COPY.secondaryCta.label],
];

export const COPY_OPTION_ADDITIONS = [
  HOME_COPY.candidatesLink.label,
  ...Object.values(HOME_COPY.pillarQuestions),
  HOME_COPY.tag,
];
