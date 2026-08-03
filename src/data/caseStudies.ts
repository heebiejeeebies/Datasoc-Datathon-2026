export type CaseStudy = {
  company: string
  whatTheyDid: string
  result: string
  source: string
  supports: 'fast-track' | 'acquisition' | 'shared'
  role: 'benchmark' | 'context'
}

export const caseStudies: CaseStudy[] = [
  {
    company: 'Adobe (~25,000 employees, software)',
    whatTheyDid: "Replaced annual reviews with 'Check-In': quarterly goals, ongoing manager feedback, compensation decoupled into a separate annual step.",
    result: '30% reduction in voluntary attrition since 2012; saved ~80,000 manager-hours/year (~40 FTE equivalent).',
    source: 'Fast Company; CMI case study (2020); What Matters (Check-In case study)',
    supports: 'fast-track',
    role: 'benchmark',
  },
  {
    company: 'Deloitte (~90,000+ employees, professional services)',
    whatTheyDid: "Replaced annual ratings/rankings with frequent 'performance snapshots' and informal check-ins.",
    result: 'Prior annual-ratings process consumed an estimated ~2 million hours/year firm-wide in preparation and calibration time.',
    source: 'Deloitte Global Human Capital Trends (2015); Harvard Business Review, Buckingham & Goodall',
    supports: 'fast-track',
    role: 'benchmark',
  },
  {
    company: 'GE (industrial conglomerate)',
    whatTheyDid: "Removed forced ranking; introduced 'PD@GE' app for real-time feedback and ongoing touchpoints.",
    result: 'Reported improvements in employee engagement, speed of innovation and time-to-market (no $ figure disclosed).',
    source: 'Deloitte Global Human Capital Trends (2017)',
    supports: 'fast-track',
    role: 'benchmark',
  },
  {
    company: 'Microsoft',
    whatTheyDid: 'Abolished forced stack-ranking (FY2014).',
    result: 'Engagement and voluntary attrition metrics improved within two review cycles of abolition.',
    source: 'Work Forward (2025), summarising Goodall/HBR research',
    supports: 'fast-track',
    role: 'benchmark',
  },
  {
    company: 'Page Kirk (UK accounting firm)',
    whatTheyDid: "Introduced skills-based fast-track promotion via regular 'check-ins', irrespective of seniority — the closest direct precedent for NovaCorp's proposed model.",
    result: 'Qualitative: "transformed our promotion practice"; reported a steadier pipeline of internal talent and reduced flight risk from unclear progression (no $ figure disclosed).',
    source: 'FM Magazine / AICPA & CIMA (2020)',
    supports: 'fast-track',
    role: 'benchmark',
  },
  {
    company: 'Cross-industry consulting benchmark',
    whatTheyDid: 'Career-ladder / job-architecture redesign engagement (used for A14).',
    result: 'Typical cost: $50,000-$200,000 for a company-wide redesign.',
    source: 'FixAgile, 2026',
    supports: 'fast-track',
    role: 'benchmark',
  },
  {
    company: 'Cross-industry consulting benchmark',
    whatTheyDid: 'Enterprise change-management / OCM program for an HR-process change (used for A15).',
    result: 'Typical cost: $250,000-$1,500,000+ depending on scale; a single-process change sits toward the lower end of this range.',
    source: 'ConsultFees, 2026',
    supports: 'fast-track',
    role: 'benchmark',
  },
  {
    company: 'Cross-industry software benchmark',
    whatTheyDid: 'Performance-management / promotion-tracking software (used for A18).',
    result: 'Typical cost: $4-$12 per employee per month for a mid-to-large enterprise deployment.',
    source: 'HR Performance Solutions, 2026; PerformYard, 2026',
    supports: 'fast-track',
    role: 'benchmark',
  },
  {
    company: 'Cross-industry benchmark (SHRM / Gallup)',
    whatTheyDid: 'Cost of one voluntary departure — used for the replacement-cost multiplier (A7).',
    result: "50%-200% of the departing employee's annual salary; senior/specialist roles trend to the top of the range.",
    source: 'SHRM; Gallup — as compiled by Pin (2026), Qooper (2026), Waterfall Planning (2026)',
    supports: 'shared',
    role: 'benchmark',
  },
  {
    company: 'Yomly / HiBob (cross-industry onboarding benchmarks)',
    whatTheyDid: 'Compiled onboarding-cost survey data across US companies of varying size (used for A25).',
    result: 'Average cost to onboard one new hire: ~$1,830 (range $600-$3,000+); US businesses spend up to $3,000/new hire.',
    source: "Yomly, 'Employee Onboarding Statistics', 2026; HiBob, '36+ Onboarding Statistics', 2026",
    supports: 'acquisition',
    role: 'benchmark',
  },
  {
    company: 'Qooper / AIHR / Training Industry',
    whatTheyDid: 'Compiled evidence on structured onboarding and buddy/mentor programmes across industries.',
    result: "Structured onboarding programmes cut new-hire turnover by 69%-82%; 56% of new hires say a buddy/mentor helped them settle in. Not used directly since NovaCorp's own Entity_A/B outcomes are stronger, internally-sourced evidence — shown for context.",
    source: 'ECI Solutions / Zippia (2025-26); Qooper (2026); Training Industry (2025); AIHR (2026)',
    supports: 'acquisition',
    role: 'context',
  },
  {
    company: 'EY (post-merger integration research)',
    whatTheyDid: 'Analysed employee turnover following M&A deals across industries.',
    result: 'Average employee turnover after a merger: 47% within Year 1, 75% within 3 years — vs a 13% normal baseline (3.6x the rate).',
    source: 'EY, cited in Transjovan Capital / M&A Community post-merger integration research, 2026',
    supports: 'acquisition',
    role: 'context',
  },
  {
    company: 'University of Pennsylvania (Wharton)',
    whatTheyDid: "Compared turnover of acquired-company employees vs the acquiring company's own employees over the same post-deal period.",
    result: '~33% of acquired-company employees leave within 12 months of the deal, vs 12% of the acquirer\'s regular hires over the same period.',
    source: "Wharton/UPenn study, cited in ValuWit, 'Effects of Mergers and Acquisitions on Employees', 2025",
    supports: 'acquisition',
    role: 'context',
  },
  {
    company: 'Pave (HRBP-to-employee ratio benchmarking)',
    whatTheyDid: 'Analysed HR/HRBP staffing ratios across 1,341-3,471 companies by company size (used for A26).',
    result: 'Large enterprises (3,000+ employees) average 1 HRBP per 310 employees.',
    source: "Pave, 'What Is the Right HRBP-to-Employee Ratio?', 2026",
    supports: 'acquisition',
    role: 'benchmark',
  },
]

// Entity_B (12.4%) and Entity_A (1.7%) — NovaCorp's own realised year-1 rates —
// already outperform the general 33%-47% industry-wide acquired-employee
// turnover norm, meaning Entity_A's 1.7% target is internally-proven, not
// merely aspirational.
export const acquisitionLiteratureContext =
  "NovaCorp employee master + attrition log data (uploaded HR files), compared against the EY and Wharton/UPenn studies above."
