// 2026 Candidate Scorecard
// Candidates running for office scored against the Five Pillars and Twelve
// Reclamations based on their stated platform positions, endorsements,
// public statements, and (where applicable) prior voting record.
//
// Scoring basis:
//   "voting"   — has a prior legislative record (former/current office holder)
//   "platform" — scored from published campaign platform & public statements
//   "survey"   — candidate completed the Reclaim Initiative policy survey
//   "mixed"    — combination of above
//
// Add candidates manually or via a pipeline extension.
// This file is maintained by editorial staff — not auto-generated.

export const CANDIDATE_META = {
  lastUpdated: "2026-05-11",
  cycle: "2026",
  totalCandidates: 0,
  scoringNote:
    "Candidates are scored on stated positions, not votes. Scores marked 'platform' are based on published campaign materials and public statements. Scores marked 'voting' incorporate prior legislative records where available.",
};

export const SCORING_BASIS_LABELS = {
  voting: "Prior Voting Record",
  platform: "Campaign Platform",
  survey: "Policy Survey",
  mixed: "Record + Platform",
};

// Same pillar system as congress-scores.js, same -5 to +5 scale.
// Candidates array — add entries as candidates are evaluated.
//
// Structure:
// {
//   id: "unique-slug",
//   first: "Jane",
//   last: "Smith",
//   party: "R" | "D" | "I" | "L" | "G",
//   state: "TX",
//   district: "14" | null (null for Senate),
//   chamber: "house" | "senate",
//   incumbent: false,
//   scoringBasis: "platform" | "voting" | "survey" | "mixed",
//   score: 2.4,
//   pillars: { freedom: 3.1, finances: 2.0, health: 1.5, transparency: 2.8, government: 2.6 },
//   reclamations: { "01": 80, "02": 65, ... },
//   website: "https://...",
//   photo: "https://...",  // or null for default silhouette
//   summary: "One-line summary of platform alignment.",
//   keyPositions: [
//     { pillar: "freedom", position: "Supports term limits and lobbying ban", impact: "+" },
//     { pillar: "finances", position: "Opposes FCT-style consumption tax", impact: "-" },
//   ],
// }

export const CANDIDATES = [
  // ──────────────────────────────────────────────────────────────
  // Example entries — replace with real candidates as evaluated.
  // Remove these once real data is populated.
  // ──────────────────────────────────────────────────────────────
];
