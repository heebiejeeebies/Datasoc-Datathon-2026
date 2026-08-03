export type Entity = {
  id: 'A' | 'B' | 'C'
  label: string
  acquired: string
  headcount: number
  year1AttritionRate: number | null
  avgSalary: number | null
  leavers?: number
  role: 'best-integrated' | 'unchecked-outcome' | 'intervention-target'
}

export const entities: Entity[] = [
  {
    id: 'A',
    label: 'Entity_A',
    acquired: '~2023',
    headcount: 1950,
    year1AttritionRate: 0.017,
    avgSalary: null,
    leavers: 34,
    role: 'best-integrated',
  },
  {
    id: 'B',
    label: 'Entity_B',
    acquired: '~mid-2024',
    headcount: 1884,
    year1AttritionRate: 0.124,
    avgSalary: 119_917,
    leavers: 233,
    role: 'unchecked-outcome',
  },
  {
    id: 'C',
    label: 'Entity_C',
    acquired: '~Apr-Jun 2025',
    headcount: 920,
    year1AttritionRate: null,
    avgSalary: 120_663.31,
    role: 'intervention-target',
  },
]

export const acquisitionOneTimeCost = {
  buddyProgrammeDesign: 40_000,
} as const

export const acquisitionYear1Costs = {
  entityCHeadcount: 920,
  onboardingCostPerEmployee: 1_830,
  totalOnboardingCost: 1_683_600,
  hrbpRatio: 310,
  dedicatedHrbps: 3,
  avgSalaryHrbpProxy: 128_000,
  totalHrbpStaffingCost: 384_000,
  totalYear1ProgrammeCost: 2_067_600,
  totalYear1CostInclOneTime: 2_107_600,
} as const

export const acquisitionBenefit = {
  entityCHeadcount: 920,
  entityCAvgSalary: 120_663.31,
  entityBUncheckedRate: 0.124,
  entityATargetRate: 0.017,
  conservativeRate: 0.071,
  projectedLossesUnchecked: 113.804,
  projectedLossesTarget: 16.008,
  departuresAvoidedTarget: 97.796,
  projectedLossesConservative: 64.906,
  departuresAvoidedConservative: 48.898,
  replacementCostMultiplier: 1.0,
  costAvoidedPerDeparture: 120_663,
  fullYear1SavingsTarget: 11_800_389,
  fullYear1SavingsConservative: 5_900_195,
} as const

export const acquisitionReturnMetrics = {
  netBenefitTarget: 9_692_789,
  netBenefitConservative: 3_792_595,
  roiTarget: 5.599,
  roiConservative: 2.799,
  paybackMonthsTarget: 2.1,
  paybackMonthsConservative: 4.3,
} as const

// Sensitivity: Year-1 Net Benefit ($) by onboarding cost/head x scenario
export const acquisitionSensitivity: {
  costPerHead: number
  netBenefitConservative: number
  netBenefitTarget: number
}[] = [
  { costPerHead: 600, netBenefitConservative: 4_924_195, netBenefitTarget: 10_824_389 },
  { costPerHead: 1_830, netBenefitConservative: 3_792_595, netBenefitTarget: 9_692_789 },
  { costPerHead: 3_000, netBenefitConservative: 2_716_195, netBenefitTarget: 8_616_389 },
]

export const acquisitionBaseCostPerHead = 1_830

// Historical context — NOT part of the forward-looking Year-1 business case.
// Shown only as evidence of urgency (Entity_B's damage has already occurred).
export const entityBHistoricalContext = {
  totalHeadcount: 1884,
  realisedLeavers: 233,
  leaversAvgSalary: 119_917,
  replacementCostMultiplier: 1.0,
  estimatedCostAlreadyIncurred: 27_940_661,
} as const
