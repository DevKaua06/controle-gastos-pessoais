import { describe, expect, it } from 'vitest'
import { budgetState, budgetUsage, sumBudgets } from './budget'

describe('budgetState', () => {
  it.each([
    [0, 100, 'ok'],
    [79.99, 100, 'ok'],
    [80, 100, 'warning'],
    [100, 100, 'warning'],
    [100.01, 100, 'over'],
  ] as const)('gasto %d de %d → %s', (spent, limit, state) => {
    expect(budgetState(spent, limit)).toBe(state)
  })

  it('compara em centavos (sem erro de ponto flutuante)', () => {
    expect(budgetState(0.1 + 0.2, 0.3)).toBe('warning')
  })
})

describe('budgetUsage', () => {
  it('percentual real, inclusive acima de 100', () => {
    expect(budgetUsage(150, 100)).toBe(150)
    expect(budgetUsage(10, 0)).toBe(0)
  })
})

describe('sumBudgets', () => {
  it('soma limites e gastos em centavos', () => {
    expect(
      sumBudgets([
        { limit_amount: 0.1, spent: 0.2 },
        { limit_amount: 300, spent: 350.5 },
      ]),
    ).toEqual({ limit: 300.1, spent: 350.7, available: -50.6 })
  })
})
