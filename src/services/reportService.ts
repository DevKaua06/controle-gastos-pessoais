import type {
  BudgetStatus,
  CategoryTotal,
  FinancialSummary,
  MonthlyTotal,
  TransactionType,
} from '../types'
import { supabase } from './supabase'

// Os totais são calculados no PostgreSQL (migração 002): somar no navegador
// esbarraria no limite de 1000 linhas por resposta da API.
// Datas `yyyy-MM-dd`, inclusivas; null = sem limite.

export async function getFinancialSummary(
  start: string | null,
  end: string | null,
): Promise<FinancialSummary> {
  const { data, error } = await supabase
    .rpc('get_financial_summary', { p_start: start, p_end: end })
    .single()
  if (error) throw error
  return data as FinancialSummary
}

export async function getMonthlyTotals(start: string, end: string): Promise<MonthlyTotal[]> {
  const { data, error } = await supabase.rpc('get_monthly_totals', { p_start: start, p_end: end })
  if (error) throw error
  return data as MonthlyTotal[]
}

export async function getTotalsByCategory(
  type: TransactionType,
  start: string | null,
  end: string | null,
): Promise<CategoryTotal[]> {
  const { data, error } = await supabase.rpc('get_totals_by_category', {
    p_type: type,
    p_start: start,
    p_end: end,
  })
  if (error) throw error
  return data as CategoryTotal[]
}

export async function getBudgetStatus(month: string): Promise<BudgetStatus[]> {
  const { data, error } = await supabase.rpc('get_budget_status', { p_month: month })
  if (error) throw error
  return data as BudgetStatus[]
}
