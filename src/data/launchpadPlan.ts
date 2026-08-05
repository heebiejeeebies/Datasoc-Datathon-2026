export type LaunchpadPlanStep = {
  step: number
  title: string
  novaCorpAction: string
  actionList?: string[]
  inspiredByLabel: string
  inspiredByText: string
  whyLabel: string
  whyText: string
  caveat?: string
}

export type LaunchpadPlanSummaryRow = {
  stage: string
  caseStudyLink: string
}

export const launchpadPlanTitle = 'Fast-track high performers into a defined career outcome'

export const launchpadPlanSteps: LaunchpadPlanStep[] = [
  {
    step: 1,
    title: 'Flag Outstanding Talent',
    novaCorpAction: 'Identify employees after two consecutive Outstanding performance cycles.',
    inspiredByLabel: 'Adobe Check-in',
    inspiredByText:
      'Adobe replaced slow annual reviews with regular performance conversations and recommends Check-ins at least quarterly.',
    whyLabel: 'Why it worked',
    whyText:
      'More frequent conversations gave employees clearer expectations and allowed managers to respond to performance throughout the year rather than waiting for an annual review. Adobe also reported saving around 80,000 manager hours after removing its traditional annual review process.',
  },
  {
    step: 2,
    title: 'Hold Career Check-in',
    novaCorpAction:
      'Within two weeks of being flagged, the employee discusses career goals, preferred pathways and progression readiness with their manager.',
    inspiredByLabel: 'Adobe Check-in',
    inspiredByText: 'Adobe structures conversations around expectations, feedback and development.',
    whyLabel: 'Why it worked',
    whyText:
      'Employees and managers receive a regular forum to clarify goals, exchange feedback and discuss actionable career development.',
  },
  {
    step: 3,
    title: 'Conduct Panel Review',
    novaCorpAction: 'A three-person panel reviews performance evidence, fairness and readiness.',
    inspiredByLabel: 'Goldman Sachs',
    inspiredByText:
      'Its "Three Conversations at GS" framework collects broad and balanced feedback from managers, peers and colleagues at different levels.',
    whyLabel: 'Why it worked',
    whyText:
      'Decisions are informed by several perspectives rather than relying solely on one direct manager. Goldman Sachs also links these conversations with coaching and career development.',
  },
  {
    step: 4,
    title: 'Match Internal Opportunities',
    novaCorpAction: 'Match eligible employees with promotion, internal mobility, specialist or stretch opportunities.',
    inspiredByLabel: 'Workday/HiredScore',
    inspiredByText: 'Employees received tailored internal role recommendations rather than having to search alone.',
    whyLabel: 'Why it worked',
    whyText:
      'Recommended employees were reportedly 2.3 times more likely to move internally, while applicants to recommended jobs showed a 5% retention improvement.',
    caveat: 'Vendor-published case study — present these figures as reported outcomes, not independent proof.',
  },
  {
    step: 5,
    title: 'Deliver Career Outcome',
    novaCorpAction: 'Provide a formal outcome by Month 9:',
    actionList: ['Promotion.', 'Internal move.', 'Defined progression plan.', 'Paused status with reasons.'],
    inspiredByLabel: 'Adobe and Goldman Sachs',
    inspiredByText:
      'Both approaches connect performance conversations with development actions rather than treating feedback as an isolated annual event.',
    whyLabel: 'Why it matters for NovaCorp',
    whyText: 'The employee receives a tangible decision and next step before external opportunities pull them away.',
  },
]

export const launchpadPlanSummary: LaunchpadPlanSummaryRow[] = [
  { stage: 'Flag Talent', caseStudyLink: 'Adobe: quarterly Check-ins replace slow annual reviews' },
  { stage: 'Career Check-in', caseStudyLink: 'Adobe: expectations, feedback and development' },
  { stage: 'Panel Review', caseStudyLink: 'Goldman Sachs: broad feedback from multiple colleagues' },
  { stage: 'Opportunity Match', caseStudyLink: 'Workday: tailored roles increased internal movement by 2.3×' },
  { stage: 'Career Outcome', caseStudyLink: 'Adobe + GS: convert feedback into clear development actions' },
]
