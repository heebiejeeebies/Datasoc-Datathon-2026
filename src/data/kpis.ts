export const companyKpis = {
  currentVoluntaryAttrition: 0.104,
  fy26TargetAttrition: 0.095,
  totalActiveHeadcount: 12003,
  avgBaseSalaryProxy: 128000,
  totalAnnualAttritionCostModel: 160_384_000,
  caseBriefStatedCost: 42_000_000,
  replacementCostMultiplierDefault: 1.0,
} as const

export const programmeHeadlines = {
  pip: {
    totalInvestment: 47_000_000,
    fy26CommittedSpend: 24_000_000,
    baseCaseAnnualSavings: 13_827_456,
    baseCaseRoi: 0.294,
    baseCasePaybackYears: 3.4,
  },
  fastTrack: {
    totalOneTimeCost: 915_000,
    annualRecurringCost: 864_216,
    fullRunRateAnnualSavings: 16_038_400,
    approxPaybackYears: 0.06,
    fiveYearNetBenefit: 66_936_720,
    fiveYearRoi: 12.784,
  },
  acquisitionIntegration: {
    totalYear1Cost: 2_107_600,
    year1SavingsTarget: 11_800_389,
    year1RoiTarget: 5.599,
    paybackMonthsTarget: 2.1,
  },
} as const
