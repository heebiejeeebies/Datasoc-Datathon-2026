export const pipCoreCase = {
  currentAttritionRate: 0.104,
  targetAttritionRate: 0.095,
  reductionRequiredPp: 0.009,
  totalHeadcount: 12003,
  departuresAvoided: 108,
  avgSalaryProxy: 128000,
  replacementCostMultiplier: 1.0,
  costAvoidedPerDeparture: 128000,
  totalAnnualSavingsAtTarget: 13_827_456,
  pipTotalCost: 47_000_000,
  pipFy26CommittedSpend: 24_000_000,
  netAnnualBenefitVsFullCost: -33_172_544,
  roiVsFullCost: 0.294,
  paybackYears: 3.4,
  netAnnualBenefitVsCommittedSpend: -10_172_544,
} as const

// Sensitivity: Annual Savings ($M) by Attrition Reduction (pp, rows) x
// Replacement-cost Multiplier (cols). Base case = 0.9pp / 1.00x.
export const pipMultiplierCols = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0] as const

export const pipSensitivityRows: { reductionPp: number; savingsM: number[] }[] = [
  { reductionPp: 0.003, savingsM: [1.9, 2.9, 3.8, 4.8, 5.8, 7.7] },
  { reductionPp: 0.005, savingsM: [3.8, 5.8, 7.7, 9.6, 11.5, 15.4] },
  { reductionPp: 0.008, savingsM: [5.8, 8.6, 11.5, 14.4, 17.3, 23.0] },
  { reductionPp: 0.009, savingsM: [6.9, 10.4, 13.8, 17.3, 20.7, 27.7] },
  { reductionPp: 0.013, savingsM: [9.6, 14.4, 19.2, 24.0, 28.8, 38.4] },
  { reductionPp: 0.015, savingsM: [11.5, 17.3, 23.0, 28.8, 34.6, 46.1] },
  { reductionPp: 0.02, savingsM: [15.4, 23.0, 30.7, 38.4, 46.1, 61.5] },
]

export const pipBaseCaseCell = { reductionPp: 0.009, multiplier: 1.0 }
