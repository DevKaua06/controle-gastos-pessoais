import { calculateBudgetAvailable } from './calculations'
import { toCents } from './currency'

export type BudgetState = 'ok' | 'warning' | 'over'

/** A partir de quanto do limite o orçamento entra em atenção. */
export const BUDGET_WARNING_RATIO = 0.8

/**
 * Situação do orçamento: dentro do limite, em atenção (≥ 80% do limite,
 * incluindo exatamente no limite) ou estourado (passou do limite).
 */
export function budgetState(spent: number, limit: number): BudgetState {
  const spentCents = toCents(spent)
  const limitCents = toCents(limit)
  if (spentCents > limitCents) return 'over'
  if (spentCents >= limitCents * BUDGET_WARNING_RATIO) return 'warning'
  return 'ok'
}

/** Percentual usado do limite (pode passar de 100). */
export function budgetUsage(spent: number, limit: number): number {
  return limit > 0 ? (spent / limit) * 100 : 0
}

export interface BudgetTotals {
  limit: number
  spent: number
  available: number
}

/** Soma dos orçamentos do mês, em centavos. */
export function sumBudgets(items: { limit_amount: number; spent: number }[]): BudgetTotals {
  const limit = items.reduce((sum, item) => sum + toCents(item.limit_amount), 0) / 100
  const spent = items.reduce((sum, item) => sum + toCents(item.spent), 0) / 100
  return { limit, spent, available: calculateBudgetAvailable(limit, spent) }
}

/**
 * Cor da barra de progresso conforme a situação. Azul / âmbar / vermelho
 * validados juntos para daltonismo (ΔE ≥ 26 em deuteranopia).
 */
export const BUDGET_BAR_COLOR: Record<BudgetState, string> = {
  ok: 'var(--color-primary)',
  warning: 'var(--color-warning)',
  over: 'var(--color-chart-expense)',
}

/** Ordem da lista: estourados, em atenção, dentro do limite. */
export const BUDGET_STATE_ORDER: Record<BudgetState, number> = { over: 0, warning: 1, ok: 2 }
