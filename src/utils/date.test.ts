import { describe, expect, it } from 'vitest'
import {
  formatDate,
  formatMonthLong,
  formatMonthShort,
  monthEndISO,
  monthStartISO,
  toISODate,
} from './date'

describe('formatDate', () => {
  it('não desloca o dia por causa do fuso (new Date("2026-11-01") mostraria 31/10)', () => {
    expect(formatDate('2026-11-01')).toBe('01/11/2026')
    expect(formatDate('2026-01-01')).toBe('01/01/2026')
  })
})

describe('formatMonthShort / formatMonthLong', () => {
  it('usa nomes de mês em português', () => {
    expect(formatMonthShort('2026-11-01')).toMatch(/^nov\.?\/2026$/)
    expect(formatMonthLong('2026-11-15')).toBe('novembro de 2026')
  })
})

describe('toISODate', () => {
  it('usa a data local, não UTC', () => {
    expect(toISODate(new Date(2026, 10, 30, 23, 59))).toBe('2026-11-30')
  })
})

describe('monthStartISO / monthEndISO', () => {
  it('retorna primeiro e último dia do mês', () => {
    const date = new Date(2026, 1, 14)
    expect(monthStartISO(date)).toBe('2026-02-01')
    expect(monthEndISO(date)).toBe('2026-02-28')
  })

  it('considera ano bissexto', () => {
    expect(monthEndISO(new Date(2028, 1, 10))).toBe('2028-02-29')
  })
})
