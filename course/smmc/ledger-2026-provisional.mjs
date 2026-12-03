// UNMERGED/PROVISIONAL 2026 SMMC source-derived classification candidate.
// Separate from course/smmc/ledger.mjs: that file intentionally freezes 2017–2025 (88 records).
// NO official 2026 solutions or marking statistics verified as of 2026-12-04.
// Summaries refer to public 2026 A/B papers, but are not exact transcriptions.
// Mark as SEALED for learner assessment. Candidate topic labels are evaluator-side research metadata;
// NEVER leak them while a 2026 question/paper is an unseen [WALL] attempt.
export const SMMC_2026_PROVISIONAL_LEDGER = Object.freeze([
  { id:"SMMC-2026-A1", year:2026, session:"A", problem:1, eastRelevant:true,
    synopsis:"Optimize the total adjacent differences of positive-integer sequences with fixed sum.",
    proposedPrimaryDomain:"S2", candidateSecondaryDomains:["S4"], classificationConfidence:"medium", bridgeSignals:["Extremal reasoning","sharp bounds and constructions"] },
  { id:"SMMC-2026-A2", year:2026, session:"A", problem:2, eastRelevant:true,
    synopsis:"A sorting constraint on real-number sums and a permutation forces a structural property.",
    proposedPrimaryDomain:"S2", candidateSecondaryDomains:["S1"], classificationConfidence:"medium", bridgeSignals:["Permutation/order arguments"] },
  { id:"SMMC-2026-A3", year:2026, session:"A", problem:3, eastRelevant:true,
    synopsis:"Classify continuous real functions satisfying a determinant condition for triples of zero sum.",
    proposedPrimaryDomain:"S1", candidateSecondaryDomains:["S3"], classificationConfidence:"low", bridgeSignals:["Determinants","functional equations"] },
  { id:"SMMC-2026-A4", year:2026, session:"A", problem:4, eastRelevant:true,
    synopsis:"Find a spectral condition ensuring a polynomial planar map has an invariant differentiable curve near a fixed point.",
    proposedPrimaryDomain:"S3", candidateSecondaryDomains:["S1"], classificationConfidence:"low", bridgeSignals:["Dynamical systems and linearization","specialist analysis"] },
  { id:"SMMC-2026-B1", year:2026, session:"B", problem:1, eastRelevant:true,
    synopsis:"Characterize airport counts in a bipartite network with unique simple paths and odd degrees.",
    proposedPrimaryDomain:"S2", candidateSecondaryDomains:[], classificationConfidence:"medium", bridgeSignals:["Graph structure and parity"] },
  { id:"SMMC-2026-B2", year:2026, session:"B", problem:2, eastRelevant:true,
    synopsis:"Optimize an alternating sum of triangle areas associated with a regular hexagon.",
    proposedPrimaryDomain:"S5", candidateSecondaryDomains:["S1"], classificationConfidence:"medium", bridgeSignals:["Geometric area structure"] },
  { id:"SMMC-2026-B3", year:2026, session:"B", problem:3, eastRelevant:true,
    synopsis:"Classify differentiable binary operations on nonnegative reals satisfying associativity, identity and a distributivity-like identity.",
    proposedPrimaryDomain:"S1", candidateSecondaryDomains:["S3"], classificationConfidence:"low", bridgeSignals:["Algebraic operations","functional/differential constraints"] },
  { id:"SMMC-2026-B4", year:2026, session:"B", problem:4, eastRelevant:true,
    synopsis:"A matrix-identity theorem followed by an explicitly open universal matrix-word generation problem.",
    proposedPrimaryDomain:"S1", candidateSecondaryDomains:["S2"], classificationConfidence:"low", hasOpenPart:true, bridgeSignals:["Complex matrix identities","group-word operations"] },
].map(x=>Object.freeze({
  ...x,
  evidenceLevel:"official-paper-statement-only",
  officialSolutionStatus:"not-verified",
  assessmentRole:"sealed",
  exposureStatus:"not-shown-in-current-chat",
  tagsAreProvisional:true
})));

export const SMMC_2026_PROVISIONAL_AUDIT = Object.freeze({
  expectedProblems: 8,
  eastCore: 8,
  supplementaryVerified: 0,
  primaryDomainCounts: Object.freeze({S1:3,S2:3,S3:1,S4:0,S5:1,S6:0}),
  historic2017to2025Untouched: 88,
  allDocumentedCountIncluding2026AB: 96,
  eastDocumentedCountIncluding2026AB: 80,
  countScope: "2017–2025 full verified (88) plus 2026 A/B PDF statements (8), excluding unverified 2026 C",
  gradingStatus: "no official 2026 marking results",
  status:"RESEARCH_PROVISIONAL_NOT_FOR_PRODUCTION_OR_UNSEEN_QUESTION_SELECTION"
});
export default SMMC_2026_PROVISIONAL_LEDGER;
