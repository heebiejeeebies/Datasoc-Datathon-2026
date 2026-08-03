import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { departmentCosts } from '../../data/departments'
import { categorical } from '../../design/chartPalette'
import { formatCurrencyCompact } from '../../lib/format'
import { ChartTooltip } from '../primitives/ChartTooltip'

const barColor = categorical[0]

export function DepartmentCostChart() {
  return (
    <div className="h-[380px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={departmentCosts}
          layout="vertical"
          margin={{ top: 8, right: 56, bottom: 8, left: 8 }}
          barCategoryGap={14}
        >
          <CartesianGrid horizontal={false} stroke="var(--color-clay-line)" />
          <XAxis
            type="number"
            tickFormatter={formatCurrencyCompact}
            tick={{ fill: 'var(--color-ink-muted)', fontSize: 12 }}
            axisLine={{ stroke: 'var(--color-clay-line)' }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="department"
            width={150}
            tick={{ fill: 'var(--color-ink-soft)', fontSize: 13 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'var(--color-clay-line)', opacity: 0.4 }}
            content={({ active, payload }) => (
              <ChartTooltip
                active={active}
                label={payload?.[0]?.payload?.department}
                rows={
                  payload?.[0]
                    ? [
                        {
                          name: 'Attrition cost',
                          value: formatCurrencyCompact(payload[0].value as number),
                          color: barColor,
                        },
                      ]
                    : []
                }
              />
            )}
          />
          <Bar dataKey="totalAttritionCost" fill={barColor} radius={[0, 4, 4, 0]} maxBarSize={28}>
            <LabelList
              dataKey="totalAttritionCost"
              position="right"
              formatter={(v: unknown) => formatCurrencyCompact(Number(v))}
              fill="var(--color-ink)"
              fontSize={12}
              fontWeight={600}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
