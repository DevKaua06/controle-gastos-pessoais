import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { BalancePoint } from '../../utils/dashboard'
import { formatCurrency, formatCurrencyCompact } from '../../utils/currency'
import { formatMonthLong, formatMonthShort } from '../../utils/date'
import { ChartTooltipBox } from './ChartTooltip'

const LINE = 'var(--color-chart-balance)'

/** Saldo acumulado ao fim de cada mês (uma única série: sem legenda). */
export function BalanceChart({ data }: { data: BalancePoint[] }) {
  const rows = data.map((point) => ({ ...point, label: formatMonthShort(point.month).split('/')[0] }))

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-56 flex-1" aria-hidden>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={rows} margin={{ top: 8, right: 8, bottom: 0, left: 4 }}>
            <CartesianGrid vertical={false} stroke="var(--color-line)" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--color-muted)', fontSize: 12 }}
            />
            <YAxis
              width={72}
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--color-muted)', fontSize: 12 }}
              tickFormatter={(value: number) => formatCurrencyCompact(value)}
            />
            <Tooltip
              cursor={{ stroke: 'var(--color-line-strong)', strokeWidth: 1 }}
              content={({ active, payload }) => {
                const item = payload?.[0]?.payload as (typeof rows)[number] | undefined
                if (!active || !item) return null
                return (
                  <ChartTooltipBox
                    title={`Fim de ${formatMonthLong(item.month)}`}
                    rows={[{ label: 'Saldo', value: item.balance, color: LINE }]}
                  />
                )
              }}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke={LINE}
              strokeWidth={2}
              fill={LINE}
              fillOpacity={0.08}
              dot={{ r: 3, fill: 'var(--color-surface)', stroke: LINE, strokeWidth: 2 }}
              activeDot={{ r: 5, fill: LINE, stroke: 'var(--color-surface)', strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <table className="sr-only">
        <caption>Saldo acumulado ao fim de cada mês</caption>
        <tbody>
          {data.map((point) => (
            <tr key={point.month}>
              <th scope="row">{formatMonthLong(point.month)}</th>
              <td>{formatCurrency(point.balance)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
