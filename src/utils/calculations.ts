import type { FinancialSummary, Transaction } from '../types'
import { fromCents, toCents } from './currency'

type SummaryInput = Pick<Transaction, 'amount' | 'type'>

/** Soma receitas e despesas em centavos inteiros para não acumular erro. */
export function calculateFinancialSummary(
  transactions: SummaryInput[],
): FinancialSummary {
  let incomeCents = 0
  let expenseCents = 0

  for (const item of transactions) {
    if (item.type === 'income') incomeCents += toCents(item.amount)
    else expenseCents += toCents(item.amount)
  }

  return {
    income: fromCents(incomeCents),
    expenses: fromCents(expenseCents),
    balance: fromCents(incomeCents - expenseCents),
    count: transactions.length,
  }
}

/** Disponível = limite do orçamento − total gasto (pode ser negativo). */
export function calculateBudgetAvailable(limit: number, spent: number): number {
  return fromCents(toCents(limit) - toCents(spent))
}

/**
 * Progresso da meta. `percent` é o valor real (pode passar de 100);
 * `displayPercent` é limitado a 0–100 para uso em barras de progresso.
 */
export function calculateGoalProgress(current: number, target: number) {
  const percent = target > 0 ? (current / target) * 100 : 0
  return {
    percent,
    displayPercent: Math.min(100, Math.max(0, percent)),
  }
}
