import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { categorical } from '../../design/chartPalette'
import { formatCurrencyCompact } from '../../lib/format'
import { ChartTooltip } from '../primitives/ChartTooltip'

const lineColor = categorical[0]

type CashFlowChartProps = {
  data: { year: number; cumulativeCashFlow: number }[]
  /** Fixed y-axis ceiling so the line's height genuinely moves as the lever changes, instead of the axis rescaling to fit the data every time. */
  domainMax: number
}

export function CashFlowChart({ data, domainMax }: CashFlowChartProps) {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 12, right: 16, bottom: 8, left: 8 }}>
          <defs>
            <linearGradient id="cashFlowFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={lineColor} stopOpacity={0.35} />
              <stop offset="100%" stopColor={lineColor} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--color-clay-line)" />
          <XAxis
            dataKey="year"
            tickFormatter={(y) => `Year ${y}`}
            tick={{ fill: 'var(--color-ink-muted)', fontSize: 12 }}
            axisLine={{ stroke: 'var(--color-clay-line)' }}
            tickLine={false}
          />
          <YAxis
            domain={[0, domainMax]}
            tickFormatter={(v) => formatCurrencyCompact(v)}
            tick={{ fill: 'var(--color-ink-muted)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={56}
          />
          <Tooltip
            content={({ active, payload, label }) => (
              <ChartTooltip
                active={active}
                label={`Year ${label}`}
                rows={
                  payload?.[0]
                    ? [
                        {
                          name: 'Cumulative cash flow',
                          value: formatCurrencyCompact(payload[0].value as number),
                          color: lineColor,
                        },
                      ]
                    : []
                }
              />
            )}
          />
          <Area
            type="monotone"
            dataKey="cumulativeCashFlow"
            stroke={lineColor}
            strokeWidth={2}
            fill="url(#cashFlowFill)"
            dot={{ r: 4, fill: lineColor, strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
