import { PieChart as PieIcon } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Cell, Pie, PieChart, Tooltip } from 'recharts'
import type { CategoryTotal } from '../../types'
import { formatCurrency } from '../../utils/currency'
import { topCategories } from '../../utils/dashboard'
import { CategoryDot } from '../CategoryDot'
import { ChartTooltipBox } from './ChartTooltip'

interface CategoryBreakdownProps {
  totals: CategoryTotal[]
  totalExpenses: number
  /** Monta o link para os lançamentos daquela categoria no mês. */
  linkFor: (categoryId: string | null) => string | null
}

const share = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })

export function CategoryBreakdown({ totals, totalExpenses, linkFor }: CategoryBreakdownProps) {
  const slices = topCategories(totals)
  const [active, setActive] = useState<number | null>(null)

  if (slices.length === 0) {
    return (
      <div className="flex h-full min-h-48 flex-col items-center justify-center text-center">
        <PieIcon className="mb-2 size-8 text-line-strong" aria-hidden />
        <p className="text-sm font-medium text-content">Nenhuma despesa neste mês</p>
        <p className="mt-0.5 text-sm text-muted">As categorias aparecem aqui quando houver gastos.</p>
      </div>
    )
  }

  return (
    // A rosca fica ao lado da lista sempre que o próprio painel tem largura
    // para isso (container query), e vai para cima dela quando não tem.
    <div className="@container">
    <div className="flex flex-col items-center gap-5 @[26rem]:flex-row">
      <div className="relative size-38 shrink-0">
        <PieChart width={152} height={152}>
          <Pie
            data={slices}
            dataKey="total"
            nameKey="name"
            innerRadius={50}
            outerRadius={72}
            startAngle={90}
            endAngle={-270}
            cornerRadius={4}
            stroke="var(--color-surface)"
            strokeWidth={2}
            isAnimationActive={false}
            onMouseEnter={(_, index) => setActive(index)}
            onMouseLeave={() => setActive(null)}
          >
            {slices.map((slice, index) => (
              <Cell
                key={slice.name}
                fill={slice.color}
                fillOpacity={active === null || active === index ? 1 : 0.35}
              />
            ))}
          </Pie>
          <Tooltip
            content={({ active: isActive, payload }) => {
              const item = payload?.[0]?.payload as (typeof slices)[number] | undefined
              if (!isActive || !item) return null
              return (
                <ChartTooltipBox
                  title={item.name}
                  rows={[{ label: 'Gasto', value: item.total, color: item.color }]}
                  footer={`${share.format(item.share)}% das despesas do mês`}
                />
              )
            }}
          />
        </PieChart>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs text-muted">Total</span>
          <span className="text-sm font-semibold text-content tabular-nums">
            {formatCurrency(totalExpenses)}
          </span>
        </div>
      </div>

      <ul className="w-full min-w-0 flex-1 space-y-1">
        {slices.map((slice, index) => {
          const href = slice.name.startsWith('Outras') ? null : linkFor(slice.category_id)
          const content = (
            <>
              <CategoryDot color={slice.color} className="size-2.5" />
              <span className="min-w-0 flex-1 truncate text-content" title={slice.name}>
                {slice.name}
              </span>
              <span className="w-9 shrink-0 text-right text-muted tabular-nums">
                {share.format(slice.share)}%
              </span>
              <span className="w-24 shrink-0 text-right font-medium text-content tabular-nums">
                {formatCurrency(slice.total)}
              </span>
            </>
          )
          const rowClass = `flex items-center gap-2 rounded-lg px-1.5 py-1.5 text-sm transition-colors ${
            active === index ? 'bg-background' : ''
          }`
          return (
            <li
              key={slice.name}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
            >
              {href ? (
                <Link to={href} className={`${rowClass} hover:bg-background`} title="Ver lançamentos">
                  {content}
                </Link>
              ) : (
                <div className={rowClass}>{content}</div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
    </div>
  )
}
