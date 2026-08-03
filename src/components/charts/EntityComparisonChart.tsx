import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { entities } from '../../data/acquisition'
import { formatPercent } from '../../lib/format'
import { ChartTooltip } from '../primitives/ChartTooltip'

// Status color, not categorical identity: the story is "achievable good rate"
// vs "unchecked bad rate" for the same underlying measure (year-1 attrition).
const roleColor = {
  'best-integrated': 'var(--color-status-good-ink)',
  'unchecked-outcome': 'var(--color-status-bad-ink)',
  'intervention-target': 'var(--color-ink-faint)',
} as const

const chartData = entities
  .filter((e) => e.year1AttritionRate !== null)
  .map((e) => ({
    label: `${e.label} (${e.role === 'best-integrated' ? 'best-integrated' : 'unchecked'})`,
    rate: e.year1AttritionRate as number,
    role: e.role,
  }))

export function EntityComparisonChart() {
  return (
    <div className="h-[220px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ top: 8, right: 56, bottom: 8, left: 8 }}>
          <CartesianGrid horizontal={false} stroke="var(--color-clay-line)" />
          <XAxis
            type="number"
            tickFormatter={(v) => formatPercent(v)}
            tick={{ fill: 'var(--color-ink-muted)', fontSize: 12 }}
            axisLine={{ stroke: 'var(--color-clay-line)' }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="label"
            width={170}
            tick={{ fill: 'var(--color-ink-soft)', fontSize: 13 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'var(--color-clay-line)', opacity: 0.4 }}
            content={({ active, payload }) => (
              <ChartTooltip
                active={active}
                label={payload?.[0]?.payload?.label}
                rows={
                  payload?.[0]
                    ? [
                        {
                          name: 'Year-1 attrition rate',
                          value: formatPercent(payload[0].value as number),
                          color: roleColor[(payload[0].payload.role as keyof typeof roleColor) ?? 'intervention-target'],
                        },
                      ]
                    : []
                }
              />
            )}
          />
          <Bar dataKey="rate" radius={[0, 4, 4, 0]} maxBarSize={36}>
            {chartData.map((d) => (
              <Cell key={d.label} fill={roleColor[d.role as keyof typeof roleColor]} />
            ))}
            <LabelList
              dataKey="rate"
              position="right"
              formatter={(v: unknown) => formatPercent(Number(v))}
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
