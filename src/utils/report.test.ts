import { describe, expect, it } from 'vitest'
import { buildComparisonRows, comparisonScale, summarizeRows } from './report'

const months = [
  { month: '2026-09-01', income: 100.1, expenses: 50 },
  { month: '2026-10-01', income: 0.2, expenses: 75 },
  { month: '2026-11-01', income: 0, expenses: 0 },
]

describe('buildComparisonRows', () => {
  it('calcula saldo e variação das despesas', () => {
    const rows = buildComparisonRows(months)
    expect(rows.map((row) => row.balance)).toEqual([50.1, -74.8, 0])
    expect(rows[0].expensesChange).toBeNull()
    expect(rows[1].expensesChange).toBeCloseTo(50)
  })

  it('mês sem lançamentos não tem variação (não é "−100%")', () => {
    const rows = buildComparisonRows(months)
    expect(rows[2]).toMatchObject({ empty: true, expensesChange: null })
    expect(rows[1].empty).toBe(false)
  })
})

describe('summarizeRows', () => {
  it('total em centavos', () => {
    expect(summarizeRows(months, 'total')).toEqual({
      label: 'Total do período',
      income: 100.3,
      expenses: 125,
      balance: -24.7,
    })
  })

  it('média por mês', () => {
    expect(summarizeRows(months, 'average')).toMatchObject({ label: 'Média de 3 meses', expenses: 41.67 })
  })
})

describe('comparisonScale', () => {
  it('maior valor entre as duas séries', () => {
    expect(comparisonScale(months)).toBe(100.1)
    expect(comparisonScale([])).toBe(0)
  })
})
