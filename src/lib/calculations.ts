import { companyKpis } from '../data/kpis'
import { pipCoreCase } from '../data/pip'
import { launchpadOneTimeCosts, launchpadRecurring, launchpadBenefit } from '../data/launchpad'
import { acquisitionOneTimeCost, acquisitionYear1Costs, acquisitionBenefit } from '../data/acquisition'

// ---------------------------------------------------------------------------
// PIP (People Integration Programme)
// ---------------------------------------------------------------------------
// Verified against the workbook's own base case (0.9pp / 1.00x):
// 12,003 headcount x 0.009 x $128,000 x 1.00 = $13,827,456 (exact match).
// The precomputed 7x6 sensitivity grid in src/data/pip.ts is the workbook's
// own set of scenarios; this continuous formula is used for the live lever
// preview and matches most, but not all, of those preset cells to the dollar
// (a couple of preset rows carry additional workbook-side rounding this
// formula doesn't reproduce) — the grid stays authoritative as reference data.
export function pipCalc(reductionPp: number, multiplier: number) {
  const departuresAvoided = companyKpis.totalActiveHeadcount * reductionPp
  const costAvoidedPerDeparture = companyKpis.avgBaseSalaryProxy * multiplier
  const annualSavings = departuresAvoided * costAvoidedPerDeparture
  const roiVsFullCost = annualSavings / pipCoreCase.pipTotalCost
  const paybackYears = pipCoreCase.pipTotalCost / annualSavings
  const netVsFullCost = annualSavings - pipCoreCase.pipTotalCost
  const netVsCommittedSpend = annualSavings - pipCoreCase.pipFy26CommittedSpend

  return {
    departuresAvoided,
    costAvoidedPerDeparture,
    annualSavings,
    roiVsFullCost,
    paybackYears,
    netVsFullCost,
    netVsCommittedSpend,
  }
}

// ---------------------------------------------------------------------------
// Launchpad Promotion Redesign
// ---------------------------------------------------------------------------
// Verified against every row of the workbook's attribution sensitivity table
// (5%-30%) to the dollar, including the 5-year cumulative cash flow.
export function launchpadCalc(
  reductionPct: number,
  baselineCost: number = launchpadBenefit.totalCompanyAttritionCost,
) {
  const fullRunRateSavings = baselineCost * reductionPct
  const year1Savings = fullRunRateSavings * launchpadBenefit.year1RealisedPct
  const recurringCost = launchpadRecurring.totalAnnualRecurringCost
  const oneTimeCost = launchpadOneTimeCosts.total

  const year1Net = year1Savings - oneTimeCost - recurringCost
  const steadyStateAnnualNet = fullRunRateSavings - recurringCost

  const cumulativeCashFlow: number[] = []
  let running = 0
  for (let year = 1; year <= 5; year++) {
    running += year === 1 ? year1Net : steadyStateAnnualNet
    cumulativeCashFlow.push(running)
  }

  const fiveYearNetBenefit = cumulativeCashFlow[4]
  const approxPaybackYears = oneTimeCost / steadyStateAnnualNet
  const fiveYearRoi = fiveYearNetBenefit / (oneTimeCost + recurringCost * 5)

  return {
    fullRunRateSavings,
    year1Savings,
    year1Net,
    steadyStateAnnualNet,
    cumulativeCashFlow,
    fiveYearNetBenefit,
    approxPaybackYears,
    fiveYearRoi,
  }
}

// ---------------------------------------------------------------------------
// Acquisition Integration ROI (Entity_C)
// ---------------------------------------------------------------------------
// Verified against every row of the workbook's onboarding-cost sensitivity
// table ($600 / $1,830 / $3,000 per head) to the dollar, both scenarios.
export function acquisitionCalc(onboardingCostPerHead: number) {
  const onboardingCost = onboardingCostPerHead * acquisitionYear1Costs.entityCHeadcount
  const totalYear1Cost =
    onboardingCost + acquisitionYear1Costs.totalHrbpStaffingCost + acquisitionOneTimeCost.buddyProgrammeDesign

  const netBenefitTarget = acquisitionBenefit.fullYear1SavingsTarget - totalYear1Cost
  const netBenefitConservative = acquisitionBenefit.fullYear1SavingsConservative - totalYear1Cost

  const roiTarget = acquisitionBenefit.fullYear1SavingsTarget / totalYear1Cost
  const roiConservative = acquisitionBenefit.fullYear1SavingsConservative / totalYear1Cost

  const paybackMonthsTarget = (totalYear1Cost / acquisitionBenefit.fullYear1SavingsTarget) * 12
  const paybackMonthsConservative = (totalYear1Cost / acquisitionBenefit.fullYear1SavingsConservative) * 12

  return {
    totalYear1Cost,
    netBenefitTarget,
    netBenefitConservative,
    roiTarget,
    roiConservative,
    paybackMonthsTarget,
    paybackMonthsConservative,
  }
}
