import { describe, expect, it } from 'vitest'
import {
  getReportRange,
  monthRowLabel,
  parseReportPeriod,
  reportFileName,
  serializeReportPeriod,
} from './reportPeriod'

const today = new Date(2026, 10, 16)
const parse = (query: string) => parseReportPeriod(new URLSearchParams(query), today)

describe('parseReportPeriod', () => {
  it('padrão: mês atual no modo mensal', () => {
    const period = parse('')
    expect(period.mode).toBe('month')
    expect(getReportRange(period)?.start).toBe('2026-11-01')
  })

  it('lê os três modos', () => {
    expect(getReportRange(parse('modo=mensal&mes=2026-02'))?.end).toBe('2026-02-28')
    expect(getReportRange(parse('modo=anual&ano=2025'))).toMatchObject({ start: '2025-01-01', end: '2025-12-31', label: '2025' })
    expect(getReportRange(parse('modo=personalizado&de=2026-09-10&ate=2026-11-05'))?.label).toBe('10/09/2026 a 05/11/2026')
  })

  it('valores inválidos caem nos padrões', () => {
    const period = parse('modo=semanal&ano=abc&de=2026-02-31')
    expect(period.mode).toBe('month')
    expect(period.year).toBe(2026)
    expect(period.customStart).toBe('')
  })
})

describe('getReportRange', () => {
  it('modo mensal compara com os 5 meses anteriores', () => {
    expect(getReportRange(parse('modo=mensal&mes=2026-03'))).toMatchObject({
      comparisonStart: '2025-10-01',
      comparisonEnd: '2026-03-31',
      label: 'março de 2026',
    })
  })

  it('personalizado incompleto ou invertido não tem intervalo', () => {
    expect(getReportRange(parse('modo=personalizado&de=2026-09-10'))).toBeNull()
    expect(getReportRange(parse('modo=personalizado&de=2026-09-10&ate=2026-09-01'))).toBeNull()
  })
})

describe('serializeReportPeriod', () => {
  it('ida e volta pela URL', () => {
    for (const query of ['modo=mensal&mes=2026-07', 'modo=anual&ano=2024', 'modo=personalizado&de=2026-01-01&ate=2026-03-31']) {
      expect(serializeReportPeriod(parse(query)).toString()).toBe(query)
    }
  })
})

describe('rótulos', () => {
  it('nome de arquivo e rótulo de mês', () => {
    const period = parse('modo=mensal&mes=2026-11')
    expect(reportFileName(period, getReportRange(period)!)).toBe('relatorio-2026-11')
    expect(monthRowLabel('2026-11-01')).toBe('Novembro/2026')
  })
})
