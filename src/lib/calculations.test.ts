import { describe, it, expect } from 'vitest'
import { pipCalc, launchpadCalc, acquisitionCalc } from './calculations'

describe('pipCalc', () => {
  it('reproduces the workbook base case (0.9pp / 1.00x)', () => {
    const r = pipCalc(0.009, 1.0)
    expect(r.annualSavings).toBeCloseTo(13_827_456, 0)
    expect(r.roiVsFullCost).toBeCloseTo(0.294, 2)
    expect(r.paybackYears).toBeCloseTo(3.4, 1)
    expect(r.netVsFullCost).toBeCloseTo(-33_172_544, 0)
    expect(r.netVsCommittedSpend).toBeCloseTo(-10_172_544, 0)
  })
})

describe('launchpadCalc', () => {
  it.each([
    [0.05, 8_019_200, 30_850_320, 0.13],
    [0.075, 12_028_800, 48_893_520, 0.08],
    [0.1, 16_038_400, 66_936_720, 0.06],
    [0.15, 24_057_600, 103_023_120, 0.04],
    [0.2, 32_076_800, 139_109_520, 0.03],
    [0.25, 40_096_000, 175_195_920, 0.02],
    [0.3, 48_115_200, 211_282_320, 0.02],
  ])('matches the workbook sensitivity row for %p reduction', (pct, fullRunRate, netBenefit, payback) => {
    const r = launchpadCalc(pct)
    expect(r.fullRunRateSavings).toBeCloseTo(fullRunRate, 0)
    expect(r.fiveYearNetBenefit).toBeCloseTo(netBenefit, 0)
    expect(r.approxPaybackYears).toBeCloseTo(payback, 2)
  })

  it('matches the base-case 5-year ROI and cumulative cash flow', () => {
    const r = launchpadCalc(0.1)
    expect(r.fiveYearRoi).toBeCloseTo(12.784, 2)
    expect(r.cumulativeCashFlow[0]).toBeCloseTo(6_239_984, 0)
    expect(r.cumulativeCashFlow[1]).toBeCloseTo(21_414_168, 0)
    expect(r.cumulativeCashFlow[4]).toBeCloseTo(66_936_720, 0)
  })
})

describe('acquisitionCalc', () => {
  it.each([
    [600, 4_924_195, 10_824_389],
    [1_830, 3_792_595, 9_692_789],
    [3_000, 2_716_195, 8_616_389],
  ])('matches the workbook sensitivity row for $%i/head', (cost, netConservative, netTarget) => {
    const r = acquisitionCalc(cost)
    expect(r.netBenefitConservative).toBeCloseTo(netConservative, 0)
    expect(r.netBenefitTarget).toBeCloseTo(netTarget, 0)
  })

  it('matches the base-case ROI and payback', () => {
    const r = acquisitionCalc(1_830)
    expect(r.totalYear1Cost).toBeCloseTo(2_107_600, 0)
    expect(r.roiTarget).toBeCloseTo(5.599, 2)
    expect(r.roiConservative).toBeCloseTo(2.799, 2)
    expect(r.paybackMonthsTarget).toBeCloseTo(2.1, 1)
    expect(r.paybackMonthsConservative).toBeCloseTo(4.3, 1)
  })
})
