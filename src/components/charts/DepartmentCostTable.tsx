import { departmentCosts, departmentCostTotal } from '../../data/departments'
import { formatCurrency } from '../../lib/format'

export function DepartmentCostTable() {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-[var(--color-clay-line)] text-left text-[var(--color-ink-muted)]">
          <th className="py-2 font-medium">Department</th>
          <th className="py-2 text-right font-medium">Total attrition cost</th>
          <th className="py-2 text-right font-medium">% of total</th>
        </tr>
      </thead>
      <tbody>
        {departmentCosts.map((d) => (
          <tr key={d.department} className="border-b border-[var(--color-clay-line)] last:border-0">
            <td className="py-2.5 text-[var(--color-ink)]">{d.department}</td>
            <td className="py-2.5 text-right tabular-nums text-[var(--color-ink)]">
              {formatCurrency(d.totalAttritionCost)}
            </td>
            <td className="py-2.5 text-right tabular-nums text-[var(--color-ink-muted)]">
              {((d.totalAttritionCost / departmentCostTotal) * 100).toFixed(1)}%
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="font-semibold text-[var(--color-ink)]">
          <td className="pt-2.5">Total</td>
          <td className="pt-2.5 text-right tabular-nums">{formatCurrency(departmentCostTotal)}</td>
          <td className="pt-2.5 text-right tabular-nums">100.0%</td>
        </tr>
      </tfoot>
    </table>
  )
}
