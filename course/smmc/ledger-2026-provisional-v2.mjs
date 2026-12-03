// Evaluator-only statement-based sidecar. Does not replace frozen 2017–2025 ledger or v1 A/B sidecar.
// Never expose individual tags during WALL. Learner exposure must be checked from real records.
import { SMMC_2026_PROVISIONAL_LEDGER as AB } from "./ledger-2026-provisional.mjs";
const C = [
  { id:"SMMC-2026-C1", session:"C", problem:1, proposedPrimaryDomain:"S1", candidateSecondaryDomains:["S4"], classificationConfidence:"low" },
  { id:"SMMC-2026-C2", session:"C", problem:2, proposedPrimaryDomain:"S1", candidateSecondaryDomains:["S2"], classificationConfidence:"medium" },
  { id:"SMMC-2026-C3", session:"C", problem:3, proposedPrimaryDomain:"S6", candidateSecondaryDomains:["S2","S3"], classificationConfidence:"medium" },
  { id:"SMMC-2026-C4", session:"C", problem:4, proposedPrimaryDomain:"S1", candidateSecondaryDomains:["S3"], classificationConfidence:"low" }
].map(x=>({...x,year:2026,eastRelevant:false,evidenceLevel:"user-supplied-paper-statement-only",officialSolutionStatus:"not-verified",assessmentRole:"reserve-pending-exposure-audit",tagsAreProvisional:true}));
export const SMMC_2026_PROVISIONAL_LEDGER_V2=Object.freeze([...AB.map(x=>({...x,assessmentRole:"reserve-pending-exposure-audit"})),...C].map(x=>Object.freeze(x)));
export const SMMC_2026_ARCHIVE_V2=Object.freeze({
 A:Object.freeze({driveId:"1t9OUGzyFCbgrVS3R331QJj7zIAg0RvPy",bytes:195861,sha256:"aa770a84a5df818c393fcc3f4ca92079b9c7bdb6c078b8d395e0ea025e537303"}),
 B:Object.freeze({driveId:"1cvIaBOqdyhnZ6GR_hTtIjBjPuZO9_505",bytes:189051,sha256:"f704c6015bf9a924a333a925a40dec571e80bf05dd321ee995c3357095257f8d"}),
 C:Object.freeze({driveId:"1rOp72iUxX5yq6qRUDpCmcNu3uD2w76SJ",bytes:183601,sha256:"86a139362949e9e836ab03a04cc49326ae9b62f996849dec97f1e9345c417d7d"})
});
const domains=["S1","S2","S3","S4","S5","S6"];
const count=rows=>Object.freeze(Object.fromEntries(domains.map(d=>[d,rows.filter(x=>x.proposedPrimaryDomain===d).length])));
export const SMMC_2026_PROVISIONAL_AUDIT_V2=Object.freeze({
 status:"RESEARCH_ONLY_NOT_PRODUCTION",
 expectedProblems:12,eastCore:8,supplementary:4,
 primaryDomainCounts:count(SMMC_2026_PROVISIONAL_LEDGER_V2),
 eastPrimaryDomainCounts:count(SMMC_2026_PROVISIONAL_LEDGER_V2.filter(x=>x.eastRelevant)),
 historic2017to2025Untouched:88,allDocumented:100,eastDocumented:80,
 sourceStatus:"Original supplied PDFs archived; Drive size readback matched; SHA256 on supplied bytes; official solutions and marking stats unverified.",
 domainStudyPercent:Object.freeze({S1:30,S2:25,S3:18,S4:9,S5:12,S6:6})
});
export default SMMC_2026_PROVISIONAL_LEDGER_V2;
