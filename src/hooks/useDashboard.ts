import { subDays } from 'date-fns'
import {
  getBudgetStatus,
  getFinancialSummary,
  getMonthlyTotals,
  getTotalsByCategory,
} from '../services/reportService'
import { listRecentTransactions } from '../services/transactionService'
import { buildBalanceSeries } from '../utils/dashboard'
import { monthEndISO, monthStartISO, shiftMonth, toISODate } from '../utils/date'
import { useAsyncData } from './useAsyncData'

/** Quantos meses o gráfico de evolução mostra (terminando no mês escolhido). */
export const TREND_MONTHS = 6

async function loadDashboard(month: Date) {
  const start = monthStartISO(month)
  const end = monthEndISO(month)
  const previous = shiftMonth(month, -1)
  const trendStart = shiftMonth(month, -(TREND_MONTHS - 1))
  const beforeTrend = toISODate(subDays(trendStart, 1))

  // Tudo em paralelo; cada total vem somado do banco (RPC).
  const [summary, previousSummary, accumulated, opening, monthly, categories, recent, budgets] =
    await Promise.all([
      getFinancialSummary(start, end),
      getFinancialSummary(monthStartISO(previous), monthEndISO(previous)),
      getFinancialSummary(null, end),
      getFinancialSummary(null, beforeTrend),
      getMonthlyTotals(toISODate(trendStart), end),
      getTotalsByCategory('expense', start, end),
      listRecentTransactions(start, end, 5),
      getBudgetStatus(start),
    ])

  return {
    summary,
    previousSummary,
    /** Saldo de todos os lançamentos até o fim do mês escolhido. */
    accumulatedBalance: accumulated.balance,
    /** Já houve algum lançamento, em qualquer data? (estado vazio). */
    hasAnyTransaction: accumulated.count > 0 || summary.count > 0,
    monthly,
    balanceSeries: buildBalanceSeries(opening.balance, monthly),
    categories,
    recent,
    /** Orçamentos do mês (para o aviso de limites). */
    budgets,
  }
}

export type DashboardData = Awaited<ReturnType<typeof loadDashboard>>

export function useDashboard(month: Date) {
  const key = `dashboard:${monthStartISO(month)}`
  const { data, error, loading, reload } = useAsyncData(key, () => loadDashboard(month))
  return { data, error, loading, initialLoading: loading && !data, reload }
}
