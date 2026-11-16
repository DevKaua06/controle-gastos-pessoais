import { ArrowRight, TriangleAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { BudgetStatus } from '../../types'
import { budgetState, budgetUsage } from '../../utils/budget'

interface BudgetAlertProps {
  budgets: BudgetStatus[]
  /** Link para Orçamentos já no mês do Dashboard. */
  href: string
}

const percent = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })

/**
 * Aviso curto no Dashboard: categorias que passaram do limite ou chegaram
 * a 80% dele no mês. Some quando está tudo dentro do limite.
 */
export function BudgetAlert({ budgets, href }: BudgetAlertProps) {
  const flagged = budgets
    .map((budget) => ({ ...budget, state: budgetState(budget.spent, budget.limit_amount) }))
    .filter((budget) => budget.state !== 'ok')
    .sort((a, b) => budgetUsage(b.spent, b.limit_amount) - budgetUsage(a.spent, a.limit_amount))

  if (flagged.length === 0) return null
  const over = flagged.filter((budget) => budget.state === 'over')
  const near = flagged.length - over.length
  const parts = [
    over.length > 0 && `${over.length} ${over.length === 1 ? 'orçamento estourado' : 'orçamentos estourados'}`,
    near > 0 && `${near} ${over.length > 0 ? 'perto do limite' : near === 1 ? 'orçamento perto do limite' : 'orçamentos perto do limite'}`,
  ].filter(Boolean)
  const title = parts.join(' e ')

  return (
    <section
      role="status"
      className={`flex flex-col gap-3 rounded-2xl border px-4 py-3 sm:flex-row sm:items-center ${
        over.length > 0 ? 'border-expense/25 bg-expense-soft' : 'border-warning/30 bg-warning-soft'
      }`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <TriangleAlert
          className={`mt-0.5 size-5 shrink-0 ${over.length > 0 ? 'text-expense-strong' : 'text-warning-strong'}`}
          aria-hidden
        />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-content">{title}</p>
          <p className="mt-0.5 text-sm text-muted">
            {flagged.slice(0, 4).map((budget, index) => (
              <span key={budget.budget_id}>
                {index > 0 && ', '}
                <span className="font-medium text-content">{budget.name}</span>{' '}
                <span className={`tabular-nums ${budget.state === 'over' ? 'text-expense-strong' : 'text-warning-strong'}`}>
                  {percent.format(budgetUsage(budget.spent, budget.limit_amount))}%
                </span>
              </span>
            ))}
            {flagged.length > 4 && ` e mais ${flagged.length - 4}`}
          </p>
        </div>
      </div>
      <Link
        to={href}
        className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover"
      >
        Ver orçamentos
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </section>
  )
}
