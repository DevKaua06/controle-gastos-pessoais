import { CircleAlert, CircleCheck, TriangleAlert } from 'lucide-react'
import type { BudgetState } from '../../utils/budget'
import { formatCurrency } from '../../utils/currency'

interface BudgetBadgeProps {
  state: BudgetState
  /** Quanto passou do limite (para "Estourou R$ X"). */
  exceeded: number
}

const styles: Record<BudgetState, { className: string; icon: typeof CircleCheck }> = {
  ok: { className: 'bg-income-soft text-income-strong', icon: CircleCheck },
  warning: { className: 'bg-warning-soft text-warning-strong', icon: TriangleAlert },
  over: { className: 'bg-expense-soft text-expense-strong', icon: CircleAlert },
}

/** Situação do orçamento escrita em palavras (não só pela cor). */
export function BudgetBadge({ state, exceeded }: BudgetBadgeProps) {
  const { className, icon: Icon } = styles[state]
  const label =
    state === 'over'
      ? `Estourou ${formatCurrency(exceeded)}`
      : state === 'warning'
        ? 'Atenção'
        : 'Dentro do limite'
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap tabular-nums ${className}`}
    >
      <Icon className="size-3.5" aria-hidden />
      {label}
    </span>
  )
}
