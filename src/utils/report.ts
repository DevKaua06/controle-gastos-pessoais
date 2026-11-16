import type { MonthlyTotal } from '../types'
import { fromCents, toCents } from './currency'
import { percentChange } from './dashboard'

export interface ComparisonRow extends MonthlyTotal {
  balance: number
  /** Variação das despesas em relação ao mês anterior da tabela (%), ou null. */
  expensesChange: number | null
  /** O mês não tem nenhum lançamento (linha esmaecida, sem variação). */
  empty: boolean
}

/** Linhas da tabela comparativa: saldo do mês e variação das despesas. */
export function buildComparisonRows(months: MonthlyTotal[]): ComparisonRow[] {
  return months.map((month, index) => {
    const previous = months[index - 1]
    const empty = month.income === 0 && month.expenses === 0
    return {
      ...month,
      balance: fromCents(toCents(month.income) - toCents(month.expenses)),
      // Mês vazio (ex.: ainda no futuro) não "caiu 100%": só não tem dados.
      expensesChange: previous && !empty ? percentChange(month.expenses, previous.expenses) : null,
      empty,
    }
  })
}

export interface ComparisonFooter {
  label: string
  income: number
  expenses: number
  balance: number
}

/** Soma (ou média) das linhas, em centavos. */
export function summarizeRows(rows: MonthlyTotal[], kind: 'total' | 'average'): ComparisonFooter {
  const income = rows.reduce((sum, row) => sum + toCents(row.income), 0)
  const expenses = rows.reduce((sum, row) => sum + toCents(row.expenses), 0)
  const divisor = kind === 'average' ? Math.max(rows.length, 1) : 1
  return {
    label: kind === 'average' ? `Média de ${rows.length} meses` : 'Total do período',
    income: fromCents(Math.round(income / divisor)),
    expenses: fromCents(Math.round(expenses / divisor)),
    balance: fromCents(Math.round((income - expenses) / divisor)),
  }
}

/** Maior valor entre receitas e despesas: escala comum das barras da tabela. */
export function comparisonScale(rows: MonthlyTotal[]): number {
  return rows.reduce((max, row) => Math.max(max, row.income, row.expenses), 0)
}
