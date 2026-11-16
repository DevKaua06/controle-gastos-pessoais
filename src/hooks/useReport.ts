import { getFinancialSummary, getMonthlyTotals, getTotalsByCategory } from '../services/reportService'
import type { ReportRange } from '../utils/reportPeriod'
import { useAsyncData } from './useAsyncData'

async function loadReport(range: ReportRange) {
  // Tudo somado no banco (RPC), em paralelo.
  const [summary, monthly, expenseCategories, incomeCategories] = await Promise.all([
    getFinancialSummary(range.start, range.end),
    getMonthlyTotals(range.comparisonStart, range.comparisonEnd),
    getTotalsByCategory('expense', range.start, range.end),
    getTotalsByCategory('income', range.start, range.end),
  ])
  return { summary, monthly, expenseCategories, incomeCategories }
}

export type ReportData = Awaited<ReturnType<typeof loadReport>>

/** Dados do relatório; com `range` nulo (período incompleto) não busca nada. */
export function useReport(range: ReportRange | null) {
  const key = range ? `report:${range.start}:${range.end}:${range.comparisonStart}` : 'report:none'
  const { data, error, loading, reload } = useAsyncData(key, () =>
    range ? loadReport(range) : Promise.resolve(null),
  )
  return { data: data ?? null, error, loading, initialLoading: loading && data === undefined, reload }
}
