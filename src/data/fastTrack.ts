export const fastTrackOneTimeCosts = {
  benchmarkingResearch: 30_000,
  careerFrameworkRedesign: 125_000,
  changeManagementRollout: 400_000,
  managerTraining: 360_000,
  total: 915_000,
} as const

export const fastTrackRecurring = {
  softwareCostPerEmployeePerMonth: 6.0,
  totalActiveHeadcount: 12_003,
  totalAnnualRecurringCost: 864_216,
} as const

export const fastTrackBenefit = {
  totalCompanyAttritionCost: 160_384_000,
  expectedAttritionReductionBaseCase: 0.1,
  fullRunRateAnnualSavings: 16_038_400,
  year1RealisedPct: 0.5,
  year1Savings: 8_019_200,
  caseBriefImpliedBaseline: 42_000_000,
  conservativeFullRunRateSavings: 4_200_000,
} as const

export type CashFlowYear = {
  year: number
  oneTimeCosts: number
  recurringCosts: number
  savingsRealised: number
  netCashFlow: number
  cumulativeCashFlow: number
}

export const fastTrackCashFlow: CashFlowYear[] = [
  {
    year: 1,
    oneTimeCosts: 915_000,
    recurringCosts: 864_216,
    savingsRealised: 8_019_200,
    netCashFlow: 6_239_984,
    cumulativeCashFlow: 6_239_984,
  },
  {
    year: 2,
    oneTimeCosts: 0,
    recurringCosts: 864_216,
    savingsRealised: 16_038_400,
    netCashFlow: 15_174_184,
    cumulativeCashFlow: 21_414_168,
  },
  {
    year: 3,
    oneTimeCosts: 0,
    recurringCosts: 864_216,
    savingsRealised: 16_038_400,
    netCashFlow: 15_174_184,
    cumulativeCashFlow: 36_588_352,
  },
  {
    year: 4,
    oneTimeCosts: 0,
    recurringCosts: 864_216,
    savingsRealised: 16_038_400,
    netCashFlow: 15_174_184,
    cumulativeCashFlow: 51_762_536,
  },
  {
    year: 5,
    oneTimeCosts: 0,
    recurringCosts: 864_216,
    savingsRealised: 16_038_400,
    netCashFlow: 15_174_184,
    cumulativeCashFlow: 66_936_720,
  },
]

export const fastTrackReturnMetrics = {
  approxPaybackYears: 0.06,
  fiveYearNetBenefit: 66_936_720,
  fiveYearRoi: 12.784,
  steadyStateYear3Roi: 16.584,
} as const

// Sensitivity: attribution scenarios (% of Adobe's 30% observed reduction)
export const fastTrackSensitivity: {
  reductionPct: number
  fullRunRateSavings: number
  fiveYearNetBenefit: number
  approxPaybackYears: number
}[] = [
  { reductionPct: 0.05, fullRunRateSavings: 8_019_200, fiveYearNetBenefit: 30_850_320, approxPaybackYears: 0.13 },
  { reductionPct: 0.075, fullRunRateSavings: 12_028_800, fiveYearNetBenefit: 48_893_520, approxPaybackYears: 0.08 },
  { reductionPct: 0.1, fullRunRateSavings: 16_038_400, fiveYearNetBenefit: 66_936_720, approxPaybackYears: 0.06 },
  { reductionPct: 0.15, fullRunRateSavings: 24_057_600, fiveYearNetBenefit: 103_023_120, approxPaybackYears: 0.04 },
  { reductionPct: 0.2, fullRunRateSavings: 32_076_800, fiveYearNetBenefit: 139_109_520, approxPaybackYears: 0.03 },
  { reductionPct: 0.25, fullRunRateSavings: 40_096_000, fiveYearNetBenefit: 175_195_920, approxPaybackYears: 0.02 },
  { reductionPct: 0.3, fullRunRateSavings: 48_115_200, fiveYearNetBenefit: 211_282_320, approxPaybackYears: 0.02 },
]

export const fastTrackBaseReductionPct = 0.1
