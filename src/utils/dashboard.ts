import type { CategoryTotal, MonthlyTotal } from '../types'
import { fromCents, toCents } from './currency'

/**
 * Variação percentual de `previous` para `current`.
 * `null` quando não há base de comparação (mês anterior zerado).
 */
export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return null
  return ((current - previous) / Math.abs(previous)) * 100
}

/**
 * Média mensal de receitas ou despesas, considerando só os meses que
 * tiveram algum lançamento (meses vazios no início não puxam a média).
 * Devolve também em quantos meses ela se baseia, para o rótulo dizer a
 * verdade. `null` quando nenhum mês tem dados.
 */
export function monthlyAverage(
  months: MonthlyTotal[],
  key: 'income' | 'expenses',
): { value: number; months: number } | null {
  const active = months.filter((month) => month.income > 0 || month.expenses > 0)
  if (active.length === 0) return null
  const totalCents = active.reduce((sum, month) => sum + toCents(month[key]), 0)
  return { value: fromCents(Math.round(totalCents / active.length)), months: active.length }
}

export interface BalancePoint {
  month: string
  balance: number
}

/**
 * Saldo acumulado ao fim de cada mês: parte do saldo anterior à janela e
 * soma (receitas − despesas) mês a mês, em centavos.
 */
export function buildBalanceSeries(opening: number, months: MonthlyTotal[]): BalancePoint[] {
  let cents = toCents(opening)
  return months.map((month) => {
    cents += toCents(month.income) - toCents(month.expenses)
    return { month: month.month, balance: fromCents(cents) }
  })
}

export interface CategorySlice extends CategoryTotal {
  /** Participação no total, de 0 a 100. */
  share: number
}

export const OTHER_CATEGORIES_COLOR = '#94a3b8'

/**
 * Mantém as `limit` maiores categorias e junta o resto em "Outras", para a
 * rosca não virar um arco-íris de fatias finas.
 */
export function topCategories(totals: CategoryTotal[], limit = 5): CategorySlice[] {
  const sorted = [...totals].sort((a, b) => b.total - a.total)
  const totalCents = sorted.reduce((sum, item) => sum + toCents(item.total), 0)
  if (totalCents === 0) return []

  const head = sorted.slice(0, limit)
  const tail = sorted.slice(limit)
  const slices: CategoryTotal[] = [...head]
  if (tail.length === 1) slices.push(tail[0])
  else if (tail.length > 1) {
    slices.push({
      category_id: null,
      name: `Outras (${tail.length})`,
      color: OTHER_CATEGORIES_COLOR,
      total: fromCents(tail.reduce((sum, item) => sum + toCents(item.total), 0)),
    })
  }

  return slices.map((slice) => ({
    ...slice,
    share: (toCents(slice.total) / totalCents) * 100,
  }))
}
