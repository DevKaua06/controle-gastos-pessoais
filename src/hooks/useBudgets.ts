import { countBudgetsInMonth } from '../services/budgetService'
import { getBudgetStatus } from '../services/reportService'
import { BUDGET_STATE_ORDER, budgetState, budgetUsage, type BudgetState } from '../utils/budget'
import { monthStartISO, shiftMonth } from '../utils/date'
import type { BudgetStatus } from '../types'
import { useAsyncData } from './useAsyncData'

export interface BudgetRow extends BudgetStatus {
  state: BudgetState
  usage: number
}

async function loadBudgets(month: Date) {
  const [status, previousCount] = await Promise.all([
    getBudgetStatus(monthStartISO(month)),
    countBudgetsInMonth(shiftMonth(month, -1)),
  ])
  const rows: BudgetRow[] = status
    .map((item) => ({
      ...item,
      state: budgetState(item.spent, item.limit_amount),
      usage: budgetUsage(item.spent, item.limit_amount),
    }))
    // Estourados primeiro, depois em atenção; dentro de cada grupo, os mais usados.
    .sort((a, b) => BUDGET_STATE_ORDER[a.state] - BUDGET_STATE_ORDER[b.state] || b.usage - a.usage)
  return { rows, previousCount }
}

export function useBudgets(month: Date) {
  const key = `budgets:${monthStartISO(month)}`
  const { data, error, loading, reload } = useAsyncData(key, () => loadBudgets(month))
  return {
    rows: data?.rows ?? [],
    previousCount: data?.previousCount ?? 0,
    error,
    loading,
    initialLoading: loading && !data,
    reload,
  }
}
