// Validates the standalone 2026 provisional addendum without altering the frozen v1 ledger.
// Run: node scripts/validate-smmc-2026-provisional.mjs
import oldLedger from "../course/smmc/ledger.mjs";
import newLedger, { SMMC_2026_PROVISIONAL_AUDIT } from "../course/smmc/ledger-2026-provisional.mjs";
import { SMMC_2026_PAPER_SOURCES, SMMC_2026_SOURCE_STATUS } from "../course/smmc/sources-2026.mjs";
const assert=(x,msg)=>{if(!x)throw new Error(msg)};
assert(oldLedger.length===88, "Historical v1 must remain 88");
assert(newLedger.length===8, "Exactly 8 new A/B questions documented");
assert(new Set(newLedger.map(x=>x.id)).size===8,"Duplicate IDs");
for(const paper of ["A","B"]){
 assert(newLedger.filter(x=>x.session===paper).length===4,"Missing 2026 paper "+paper+" questions");
 assert(SMMC_2026_PAPER_SOURCES["2026-"+paper]?.includes("simonmarais.org"),"Missing official source for "+paper);
 for(let n=1;n<=4;n++)assert(newLedger.some(x=>x.id===`SMMC-2026-${paper}${n}`),"Missing 2026 "+paper+n);
}
assert(newLedger.every(x=>x.assessmentRole==="sealed"),"2026 paper reserve must stay sealed");
assert(newLedger.every(x=>x.evidenceLevel==="official-paper-statement-only"&&x.tagsAreProvisional===true),"Provisional confidence/route labeling missing");
assert(newLedger.find(x=>x.id==="SMMC-2026-B4")?.hasOpenPart===true,"Open research component lost");
const observed={S1:0,S2:0,S3:0,S4:0,S5:0,S6:0};
for(const x of newLedger){assert(x.proposedPrimaryDomain in observed,"Invalid domain");observed[x.proposedPrimaryDomain]++}
assert(Object.keys(observed).every(k=>observed[k]===SMMC_2026_PROVISIONAL_AUDIT.primaryDomainCounts[k]),"Candidate counts differ");
assert(!SMMC_2026_SOURCE_STATUS.officialSolutionsVerified,"Do not infer official solutions");
console.log("2026 provisional A+B source audit passed: historical 88 unchanged; added 8 documented, 80 East, 96 total; solutions pending");
