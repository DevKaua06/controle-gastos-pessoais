import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { MonthlyTotal } from '../../types'
import { formatCurrency, formatCurrencyCompact } from '../../utils/currency'
import { formatMonthLong, formatMonthShort } from '../../utils/date'
import { ChartTooltipBox } from './ChartTooltip'

interface MonthlyChartProps {
  data: MonthlyTotal[]
  /** Mês selecionado (`yyyy-MM-01`): barras em cor plena, os demais esmaecidos. */
  selected: string
  onSelect: (month: string) => void
}

// Margens do gráfico; os botões dos meses usam as mesmas para alinhar.
const CHART_LEFT = 4
const CHART_RIGHT = 4
const AXIS_WIDTH = 72

const INCOME = 'var(--color-chart-income)'
const EXPENSE = 'var(--color-chart-expense)'

/**
 * Receitas x despesas dos últimos meses. Também é um seletor: clicar num
 * mês leva o Dashboard até ele.
 */
export function MonthlyChart({ data, selected, onSelect }: MonthlyChartProps) {
  const rows = data.map((item) => ({ ...item, label: formatMonthShort(item.month).split('/')[0] }))

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="size-2.5 rounded-sm" style={{ backgroundColor: INCOME }} />
          Receitas
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="size-2.5 rounded-sm" style={{ backgroundColor: EXPENSE }} />
          Despesas
        </span>
        <span className="basis-full text-xs whitespace-nowrap sm:ml-auto sm:basis-auto">
          <span className="pointer-coarse:hidden">Clique num mês para abri-lo</span>
          <span className="hidden pointer-coarse:inline">Toque num mês para abri-lo</span>
        </span>
      </div>

      <div className="min-h-56 flex-1" aria-hidden>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={rows}
            barGap={2}
            barCategoryGap="28%"
            // Fundo de 8px: o rótulo "R$ 0" do eixo não é cortado.
            margin={{ top: 4, right: CHART_RIGHT, bottom: 8, left: CHART_LEFT }}
          >
            <CartesianGrid vertical={false} stroke="var(--color-line)" />
            {/* Os rótulos dos meses são os botões abaixo do gráfico. */}
            <XAxis dataKey="label" hide />
            <YAxis
              width={AXIS_WIDTH}
              // Mostra todos os ticks, inclusive "R$ 0" na base (por padrão
              // o Recharts descarta o da base por colisão).
              interval={0}
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--color-muted)', fontSize: 12 }}
              tickFormatter={(value: number) => formatCurrencyCompact(value)}
            />
            <Tooltip
              cursor={{ fill: 'var(--color-background)' }}
              content={({ active, payload }) => {
                const item = payload?.[0]?.payload as (typeof rows)[number] | undefined
                if (!active || !item) return null
                const balance = item.income - item.expenses
                return (
                  <ChartTooltipBox
                    title={formatMonthLong(item.month)}
                    rows={[
                      { label: 'Receitas', value: item.income, color: INCOME },
                      { label: 'Despesas', value: item.expenses, color: EXPENSE },
                    ]}
                    footer={`Saldo do mês: ${formatCurrency(balance)}`}
                  />
                )
              }}
            />
            {(['income', 'expenses'] as const).map((key) => (
              <Bar
                key={key}
                dataKey={key}
                fill={key === 'income' ? INCOME : EXPENSE}
                radius={[4, 4, 0, 0]}
                maxBarSize={28}
                isAnimationActive={false}
                cursor="pointer"
                onClick={(entry) => onSelect((entry.payload as MonthlyTotal).month)}
              >
                {rows.map((row) => (
                  <Cell key={row.month} fillOpacity={row.month === selected ? 1 : 0.35} />
                ))}
              </Bar>
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Versão em tabela para leitores de tela. */}
      <table className="sr-only">
        <caption>Receitas e despesas por mês</caption>
        <thead>
          <tr>
            <th scope="col">Mês</th>
            <th scope="col">Receitas</th>
            <th scope="col">Despesas</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.month}>
              <th scope="row">{formatMonthLong(item.month)}</th>
              <td>{formatCurrency(item.income)}</td>
              <td>{formatCurrency(item.expenses)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Eixo dos meses: cada botão fica sob a sua faixa de barras e
          também navega (equivalente ao clique nas barras, pelo teclado). */}
      <div
        className="mt-1 flex gap-1"
        style={{ paddingLeft: CHART_LEFT + AXIS_WIDTH, paddingRight: CHART_RIGHT }}
      >
        {rows.map((row) => (
          <button
            key={row.month}
            type="button"
            onClick={() => onSelect(row.month)}
            aria-current={row.month === selected ? 'date' : undefined}
            aria-label={`Abrir ${formatMonthLong(row.month)}`}
            className={`min-h-10 flex-1 rounded-md py-2 text-xs font-medium transition-colors ${
              row.month === selected
                ? 'bg-primary-soft text-primary'
                : 'text-muted hover:bg-background hover:text-content'
            }`}
          >
            {row.label}
          </button>
        ))}
      </div>
    </div>
  )
}
