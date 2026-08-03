export type AssumptionType = 'reported' | 'assumption' | 'data'

export type Assumption = {
  id: string
  label: string
  value: string
  unit: string
  source: string
  type: AssumptionType
  /** True for the handful wired to a live lever/slider in this dashboard. */
  isLever?: boolean
}

// Source workbook color legend:
//  reported   ~ "black text = formula" / directly-cited Annual Report figure
//  assumption ~ "blue text = hardcoded input / lever you can change"
//  data       ~ "green text = link to another sheet" (NovaCorp's own uploaded
//               employee master + attrition log data, not an external citation)
export const assumptions: Assumption[] = [
  { id: 'A1', label: 'Total active employees, FY2025', value: '12,003', unit: 'headcount', source: 'Annual Report p.8 (Workforce & People)', type: 'reported' },
  { id: 'A2', label: 'Average base salary (company-wide)', value: '$128,000', unit: '$/yr', source: 'Annual Report p.8', type: 'reported' },
  { id: 'A3', label: 'Total personnel expense, FY2025', value: '$1,750M', unit: '$M', source: 'Annual Report p.6, P&L Note 6', type: 'reported' },
  { id: 'A4', label: 'Total departures (all reasons), FY2025', value: '1,400', unit: 'headcount', source: 'Annual Report p.6, Note 6', type: 'reported' },
  { id: 'A5', label: 'Group voluntary attrition rate, FY2025', value: '10.4%', unit: '%', source: 'Annual Report p.8', type: 'reported' },
  { id: 'A6', label: 'FY2026 target voluntary attrition rate', value: '9.5%', unit: '%', source: 'Annual Report p.4 (Pillar 4) & p.9 (Guidance)', type: 'reported' },
  { id: 'A7', label: 'Replacement cost multiplier (% of base salary)', value: '1.00x', unit: 'x', source: 'ASSUMPTION — SHRM/Gallup widely-cited benchmark: replacing an employee costs 50%-200% of annual salary (recruiting, vacancy productivity loss, onboarding, ramp-up); senior/specialist roles trend to the top of the range. Edit this lever.', type: 'assumption', isLever: true },
  { id: 'A8', label: 'Hi-potential cohort pay compression', value: '7.5%', unit: '%', source: 'Annual Report p.8 (7-8pp below role-level midpoint; midpoint used)', type: 'reported' },
  { id: 'A9', label: 'PIP total programme budget', value: '$47M', unit: '$M', source: 'Annual Report p.8-9 (People Investment Programme)', type: 'reported' },
  { id: 'A10', label: 'PIP budget committed in FY2026', value: '$24M', unit: '$M', source: 'Annual Report p.9 (Outlook)', type: 'reported' },
  { id: 'A11', label: 'PIP programme duration', value: '24', unit: 'months', source: 'Annual Report p.8', type: 'reported' },
  { id: 'A12', label: "Case-brief stated annual cost of the problem", value: '$42M', unit: '$M', source: "Challenge brief (PPTX, 'Meet NovaCorp' slide) — attrition + disengagement + hiring inefficiency combined", type: 'reported' },
  { id: 'A13', label: 'External benchmarking / case-study research (one-time)', value: '$30,000', unit: '$', source: 'ASSUMPTION — typical fee for a focused external benchmarking/audit engagement, $5K-$35K (ConsultingDemand, 2026; ConsultFees change-readiness assessment $10K-$35K, 2026)', type: 'assumption' },
  { id: 'A14', label: 'Career framework & 3-stage promotion-cycle redesign (one-time)', value: '$125,000', unit: '$', source: 'ASSUMPTION — midpoint of the cited $50K-$200K range for a career-ladder / job-architecture redesign consulting project (FixAgile, 2026)', type: 'assumption' },
  { id: 'A15', label: 'Change management & communications rollout (one-time)', value: '$400,000', unit: '$', source: 'ASSUMPTION — scaled to the lower-mid of the $250K-$1.5M+ enterprise OCM programme range, reflecting a single HR-process change rather than a full digital/ERP transformation (ConsultFees, 2026)', type: 'assumption' },
  { id: 'A16', label: 'People-managers requiring training (headcount)', value: '1,200', unit: 'headcount', source: "ASSUMPTION — approx. 10% of the 12,003 workforce; replace with NovaCorp's actual manager headcount if known", type: 'assumption' },
  { id: 'A17', label: 'Manager training cost per manager (one-time)', value: '$300', unit: '$', source: 'ASSUMPTION — typical cost of a structured workshop + certification per manager for a new review cycle/framework, consistent with cited change-management training benchmarks', type: 'assumption' },
  { id: 'A18', label: 'Performance/promotion-tracking software cost', value: '$6.00', unit: '$/employee/month', source: 'ASSUMPTION — lower-mid of the $4-$12 per-employee-per-month range cited for performance management software (HR Performance Solutions, 2026; PerformYard, 2026)', type: 'assumption' },
  { id: 'A19', label: 'Expected voluntary-attrition reduction attributable to this lever (base case)', value: '10.0%', unit: '%', source: "ASSUMPTION — conservative fraction of Adobe's observed 30% voluntary-attrition reduction after a comparable (but broader) performance-management redesign (Adobe 'Check-in', ongoing since 2012). Edit this lever and see the sensitivity table for the full range.", type: 'assumption', isLever: true },
  { id: 'A20', label: 'Year-1 savings realised (% of full run-rate)', value: '50.0%', unit: '%', source: 'ASSUMPTION — reviews run on 3-month cycles, so the full-year attrition impact is only visible from Year 2 onward; Year 1 assumed to capture half the steady-state benefit.', type: 'assumption' },
  { id: 'A21', label: 'Entity_C active headcount (integration programme target population)', value: '920', unit: 'headcount', source: "Employee master data (uploaded HR files) — Entity_C employees, status='active', hired ~Apr-Jun 2025", type: 'data' },
  { id: 'A22', label: 'Entity_C average salary', value: '$120,663.31', unit: '$/yr', source: 'Employee master data (uploaded HR files) — Entity_C workforce average', type: 'data' },
  { id: 'A23', label: 'Entity_B true year-1 attrition rate (unchecked/no-intervention benchmark)', value: '12.4%', unit: '%', source: "Employee master + attrition log (uploaded HR files) — cohort-based: of Entity_B employees hired 12+ months ago (1,884), 233 left within 12 months of their own hire date. NovaCorp's own realised outcome with no integration programme in place.", type: 'data' },
  { id: 'A24', label: 'Entity_A true year-1 attrition rate (internally-proven achievable benchmark)', value: '1.7%', unit: '%', source: "Employee master + attrition log (uploaded HR files) — same method: 34 of 1,950 Entity_A employees left within 12 months. Entity_A is NovaCorp's own best-integrated acquisition to date.", type: 'data' },
  { id: 'A25', label: 'Structured onboarding / integration programme cost per employee (annual)', value: '$1,830', unit: '$', source: "ASSUMPTION — average cost to onboard a new hire is ~$1,830, range $600-$3,000+ (Yomly, 'Employee Onboarding Statistics', 2026; HiBob, '36+ Onboarding Statistics', 2026). Midpoint of the cited range used.", type: 'assumption', isLever: true },
  { id: 'A26', label: 'HRBP-to-employee ratio, large-enterprise benchmark', value: '310', unit: 'headcount/FTE', source: "Pave, 'What Is the Right HRBP-to-Employee Ratio?' (2026) — enterprises with 3,000+ employees average 1 HRBP per 310 employees.", type: 'assumption' },
  { id: 'A27', label: 'Buddy/mentor programme design & rollout (one-time)', value: '$40,000', unit: '$', source: 'ASSUMPTION — set below the $50K-$200K career-framework redesign benchmark (FixAgile, 2026) to reflect a narrower-scope project.', type: 'assumption' },
  { id: 'A28', label: 'Entity_B total headcount (acquired workforce, for context)', value: '1,884', unit: 'headcount', source: 'Employee master data (uploaded HR files) — total Entity_B employees, acquired ~May-Sep 2024', type: 'data' },
  { id: 'A29', label: 'Entity_B year-1 leavers, realised (for context)', value: '233', unit: 'headcount', source: 'Attrition log + employee master data — Entity_B employees who left within 12 months of their own hire date', type: 'data' },
  { id: 'A30', label: 'Entity_B year-1 leavers average salary (for context)', value: '$119,917', unit: '$/yr', source: 'Employee master data — average salary of Entity_B employees who left within 12 months of hire', type: 'data' },
]
