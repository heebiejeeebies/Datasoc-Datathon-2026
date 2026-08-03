export type DepartmentCost = {
  department: string
  totalAttritionCost: number
}

// Department- and cohort-level average salaries are NOT disclosed in the FY2025
// Annual Report — every department below uses the company-wide average base
// salary ($128K) as a proxy (source workbook flags this yellow).
export const departmentCosts: DepartmentCost[] = [
  { department: 'Technology', totalAttritionCost: 36_224_000 },
  { department: 'Retail Banking', totalAttritionCost: 35_456_000 },
  { department: 'Risk & Compliance', totalAttritionCost: 26_880_000 },
  { department: 'Insurance', totalAttritionCost: 20_992_000 },
  { department: 'Corporate Operations', totalAttritionCost: 19_840_000 },
  { department: 'Wealth Management', totalAttritionCost: 18_688_000 },
  { department: 'Executive Leadership', totalAttritionCost: 2_304_000 },
]

export const departmentCostTotal = departmentCosts.reduce(
  (sum, d) => sum + d.totalAttritionCost,
  0,
)
