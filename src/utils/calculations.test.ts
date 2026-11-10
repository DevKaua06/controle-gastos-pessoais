import { describe, expect, it } from 'vitest'
import {
  calculateBudgetAvailable,
  calculateFinancialSummary,
  calculateGoalProgress,
} from './calculations'

describe('calculateFinancialSummary', () => {
  it('soma em centavos: 0,1 + 0,2 dá exatamente 0,3', () => {
    const summary = calculateFinancialSummary([
      { amount: 0.1, type: 'expense' },
      { amount: 0.2, type: 'expense' },
    ])
    expect(summary.expenses).toBe(0.3)
  })

  it('calcula receitas, despesas, saldo e quantidade', () => {
    expect(
      calculateFinancialSummary([
        { amount: 5000, type: 'income' },
        { amount: 1234.56, type: 'expense' },
        { amount: 100.1, type: 'expense' },
      ]),
    ).toEqual({ income: 5000, expenses: 1334.66, balance: 3665.34, count: 3 })
  })

  it('lista vazia retorna zeros', () => {
    expect(calculateFinancialSummary([])).toEqual({
      income: 0,
      expenses: 0,
      balance: 0,
      count: 0,
    })
  })

  it('saldo pode ser negativo', () => {
    const summary = calculateFinancialSummary([
      { amount: 10, type: 'income' },
      { amount: 10.01, type: 'expense' },
    ])
    expect(summary.balance).toBe(-0.01)
  })
})

describe('calculateBudgetAvailable', () => {
  it('limite menos gasto', () => {
    expect(calculateBudgetAvailable(800, 500)).toBe(300)
    expect(calculateBudgetAvailable(0.3, 0.1)).toBe(0.2)
  })

  it('fica negativo quando o gasto passa do limite', () => {
    expect(calculateBudgetAvailable(300, 350)).toBe(-50)
  })
})

describe('calculateGoalProgress', () => {
  it('calcula o percentual', () => {
    expect(calculateGoalProgress(3500, 10000)).toEqual({ percent: 35, displayPercent: 35 })
  })

  it('mantém o percentual real acima de 100, mas limita a exibição', () => {
    expect(calculateGoalProgress(15000, 10000)).toEqual({ percent: 150, displayPercent: 100 })
  })

  it('meta com valor alvo 0 não divide por zero', () => {
    expect(calculateGoalProgress(100, 0)).toEqual({ percent: 0, displayPercent: 0 })
  })
})
