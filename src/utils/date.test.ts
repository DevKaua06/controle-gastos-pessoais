import { describe, expect, it } from 'vitest'
import {
  formatDate,
  formatMonthLong,
  formatMonthShort,
  getPeriodRange,
  isISODate,
  monthEndISO,
  monthStartISO,
  parseMonthParam,
  shiftMonth,
  toISODate,
  toMonthParam,
} from './date'

describe('parâmetro de mês', () => {
  const today = new Date(2026, 10, 10)

  it('lê yyyy-MM e cai no mês atual quando inválido', () => {
    expect(toISODate(parseMonthParam('2026-03', today))).toBe('2026-03-01')
    expect(toISODate(parseMonthParam('2026-13', today))).toBe('2026-11-01')
    expect(toISODate(parseMonthParam(null, today))).toBe('2026-11-01')
  })

  it('formata e desloca meses atravessando o ano', () => {
    expect(toMonthParam(new Date(2026, 0, 31))).toBe('2026-01')
    expect(toISODate(shiftMonth(new Date(2026, 0, 31), -1))).toBe('2025-12-01')
    expect(toISODate(shiftMonth(new Date(2026, 10, 1), -5))).toBe('2026-06-01')
  })
})

describe('isISODate', () => {
  it('aceita só datas yyyy-MM-dd reais', () => {
    expect(isISODate('2026-11-10')).toBe(true)
    expect(isISODate('2026-02-30')).toBe(false)
    expect(isISODate('10/11/2026')).toBe(false)
    expect(isISODate('')).toBe(false)
  })
})

describe('getPeriodRange', () => {
  const today = new Date(2026, 10, 10) // 10/11/2026

  it.each([
    ['this_month', '2026-11-01', '2026-11-30'],
    ['last_month', '2026-10-01', '2026-10-31'],
    ['last_30_days', '2026-10-12', '2026-11-10'],
    ['this_year', '2026-01-01', '2026-12-31'],
  ] as const)('%s', (preset, start, end) => {
    expect(getPeriodRange(preset, {}, today)).toEqual({ start, end })
  })

  it('all não tem limites', () => {
    expect(getPeriodRange('all', {}, today)).toEqual({ start: null, end: null })
  })

  it('mês passado em janeiro volta para dezembro do ano anterior', () => {
    expect(getPeriodRange('last_month', {}, new Date(2026, 0, 15))).toEqual({
      start: '2025-12-01',
      end: '2025-12-31',
    })
  })

  it('custom usa as datas válidas e ignora as inválidas', () => {
    expect(getPeriodRange('custom', { start: '2026-05-01', end: 'x' }, today)).toEqual({
      start: '2026-05-01',
      end: null,
    })
  })
})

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
