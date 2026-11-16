import { describe, expect, it } from 'vitest'
import { goalPace } from './goal'

const today = new Date(2026, 10, 16) // 16/11/2026

describe('goalPace', () => {
  it('sem prazo: só o que falta', () => {
    expect(goalPace(10000, 3500, null, today)).toEqual({
      remaining: 6500,
      monthsLeft: null,
      perMonth: null,
      overdue: false,
      completed: false,
    })
  })

  it('divide o que falta pelos meses até o prazo, contando o atual', () => {
    // nov, dez, jan, fev = 4 meses
    expect(goalPace(10000, 2000, '2027-02-28', today)).toMatchObject({ monthsLeft: 4, perMonth: 2000 })
  })

  it('arredonda o valor mensal para cima (em centavos)', () => {
    expect(goalPace(100, 0, '2027-01-10', today).perMonth).toBe(33.34)
  })

  it('prazo neste mês pede o restante todo', () => {
    expect(goalPace(500, 200, '2026-11-30', today)).toMatchObject({ monthsLeft: 1, perMonth: 300 })
  })

  it('prazo vencido e não atingida', () => {
    expect(goalPace(500, 200, '2026-10-01', today)).toMatchObject({ overdue: true, perMonth: null })
  })

  it('atingida (inclusive acima do alvo)', () => {
    expect(goalPace(500, 600, '2026-10-01', today)).toMatchObject({
      completed: true,
      overdue: false,
      remaining: 0,
      perMonth: null,
    })
  })
})
