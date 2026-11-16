import type { CategoryTotal, TransactionType } from '../../types'
import { formatCurrency } from '../../utils/currency'
import { topCategories } from '../../utils/dashboard'
import { CategoryDot } from '../CategoryDot'

interface CategoryRankingProps {
  title: string
  type: TransactionType
  totals: CategoryTotal[]
}

const share = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })

/** Ranking de categorias com barra proporcional à maior delas. */
export function CategoryRanking({ title, type, totals }: CategoryRankingProps) {
  const slices = topCategories(totals, 6)
  const max = slices[0]?.total ?? 0

  return (
    <section>
      <h3 className="mb-3 text-sm font-semibold text-content">{title}</h3>
      {slices.length === 0 ? (
        <p className="text-sm text-muted">
          {type === 'expense' ? 'Nenhuma despesa no período.' : 'Nenhuma receita no período.'}
        </p>
      ) : (
        <ul className="space-y-3">
          {slices.map((slice) => (
            <li key={slice.name}>
              <div className="flex items-center gap-2 text-sm">
                <CategoryDot color={slice.color} />
                <span className="min-w-0 flex-1 truncate text-content" title={slice.name}>
                  {slice.name}
                </span>
                <span className="text-xs text-muted tabular-nums">
                  {/* Valor real que arredondaria para "0%" aparece como "<1%". */}
                  {slice.share > 0 && slice.share < 0.5 ? '<1' : share.format(slice.share)}%
                </span>
                <span className="w-24 text-right font-medium text-content tabular-nums">
                  {formatCurrency(slice.total)}
                </span>
              </div>
              <span aria-hidden className="mt-1.5 block h-1.5 rounded-full bg-slate-100">
                <span
                  className="block h-1.5 rounded-full"
                  style={{ width: `${max > 0 ? (slice.total / max) * 100 : 0}%`, backgroundColor: slice.color }}
                />
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
