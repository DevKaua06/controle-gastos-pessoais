import { describe, expect, it } from 'vitest'
import {
  OTHER_CATEGORIES_COLOR,
  buildBalanceSeries,
  monthlyAverage,
  percentChange,
  topCategories,
} from './dashboard'

describe('percentChange', () => {
  it('calcula a variação', () => {
    expect(percentChange(110, 100)).toBeCloseTo(10)
    expect(percentChange(50, 100)).toBeCloseTo(-50)
  })

  it('sem base de comparação devolve null', () => {
    expect(percentChange(100, 0)).toBeNull()
  })

  it('usa o módulo da base para saldos negativos', () => {
    expect(percentChange(-50, -100)).toBeCloseTo(50)
  })
})

describe('monthlyAverage', () => {
  const months = [
    { month: '2026-08-01', income: 0, expenses: 0 },
    { month: '2026-09-01', income: 100, expenses: 10.01 },
    { month: '2026-10-01', income: 200, expenses: 0 },
  ]

  it('ignora meses sem nenhum lançamento e informa a base', () => {
    expect(monthlyAverage(months, 'income')).toEqual({ value: 150, months: 2 })
    expect(monthlyAverage(months, 'expenses')).toEqual({ value: 5.01, months: 2 })
  })

  it('sem dados devolve null', () => {
    expect(monthlyAverage([months[0]], 'income')).toBeNull()
  })
})

describe('buildBalanceSeries', () => {
  it('acumula a partir do saldo anterior, sem erro de ponto flutuante', () => {
    expect(
      buildBalanceSeries(0.1, [
        { month: '2026-10-01', income: 0.2, expenses: 0 },
        { month: '2026-11-01', income: 100, expenses: 150.3 },
      ]),
    ).toEqual([
      { month: '2026-10-01', balance: 0.3 },
      { month: '2026-11-01', balance: -50 },
    ])
  })
})

describe('topCategories', () => {
  const item = (name: string, total: number) => ({ category_id: name, name, color: '#000', total })

  it('ordena e calcula a participação', () => {
    const slices = topCategories([item('A', 25), item('B', 75)])
    expect(slices.map((slice) => [slice.name, slice.share])).toEqual([
      ['B', 75],
      ['A', 25],
    ])
  })

  it('junta o excedente em "Outras"', () => {
    const slices = topCategories([item('A', 50), item('B', 30), item('C', 15), item('D', 5)], 2)
    expect(slices).toHaveLength(3)
    expect(slices[2]).toMatchObject({ name: 'Outras (2)', total: 20, color: OTHER_CATEGORIES_COLOR })
  })

  it('não cria "Outras" para uma única categoria excedente', () => {
    expect(topCategories([item('A', 50), item('B', 30), item('C', 20)], 2).map((s) => s.name)).toEqual([
      'A',
      'B',
      'C',
    ])
  })

  it('sem gastos devolve lista vazia', () => {
    expect(topCategories([])).toEqual([])
  })
})
