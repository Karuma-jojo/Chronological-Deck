// Simon Marais 2026 OFFICIAL PAPER SOURCE LINKS, separated from frozen 2017–2025 sources-v1.mjs.
// Verified online 2026-12-04 via the official simonmarais.org paper PDFs.
// PDFs not copied into this repository; local binary hashes/visual page audits still pending.
// No official 2026 solutions or C-session URL verified in this update.
export const SMMC_2026_PAPER_SOURCES = Object.freeze({
  "2026-A": "https://www.simonmarais.org/uploads/8/2/3/5/82358688/smmc_2026_paper_a.pdf",
  "2026-B": "https://www.simonmarais.org/uploads/8/2/3/5/82358688/smmc_2026_paper_b.pdf",
});

export const SMMC_2026_SOURCE_STATUS = Object.freeze({
  officialPaperLinksVerified: true,
  textExtractAudited: true,
  visualPdfPagesAudited: false,
  originalPdfBytesArchived: false,
  sha256Computed: false,
  officialSolutionsVerified: false,
  sessionCVerified: false,
  scoreStatisticsVerified: false,
  evidenceDate: "2026-12-04",
  note: "PDF screenshot viewer and direct binary download were unavailable. Recheck symbols against actual PDF before releasing an exact problem statement to a learner."
});

export function official2026PaperUrl(problem) {
  const base = SMMC_2026_PAPER_SOURCES[`${problem.year}-${problem.session}`];
  return base ? `${base}#page=2` : null;
}
