import { describe, expect, it } from 'vitest'
import {
  DEFAULT_FILTERS,
  countActiveFilters,
  escapeLikePattern,
  parseFilters,
  serializeFilters,
} from './transactionFilters'

describe('parseFilters', () => {
  it('URL vazia devolve os filtros padrão', () => {
    expect(parseFilters(new URLSearchParams())).toEqual(DEFAULT_FILTERS)
  })

  it('lê todos os parâmetros válidos', () => {
    const filters = parseFilters(
      new URLSearchParams('q=mercado&tipo=expense&categoria=abc&periodo=custom&de=2026-11-01&ate=2026-11-30&ordem=amount_desc&pagina=3'),
    )
    expect(filters).toEqual({
      search: 'mercado',
      type: 'expense',
      categoryId: 'abc',
      period: 'custom',
      startDate: '2026-11-01',
      endDate: '2026-11-30',
      sort: 'amount_desc',
      page: 3,
    })
  })

  it('ignora valores inválidos', () => {
    const filters = parseFilters(
      new URLSearchParams('tipo=outro&periodo=semana&de=2026-13-45&ordem=x&pagina=-2'),
    )
    expect(filters.type).toBe('')
    expect(filters.period).toBe('all')
    expect(filters.startDate).toBe('')
    expect(filters.sort).toBe('date_desc')
    expect(filters.page).toBe(1)
  })
})

describe('serializeFilters', () => {
  it('omite os valores padrão', () => {
    expect(serializeFilters(DEFAULT_FILTERS).toString()).toBe('')
  })

  it('faz o caminho de ida e volta', () => {
    const filters = {
      ...DEFAULT_FILTERS,
      search: 'uber',
      type: 'expense' as const,
      period: 'custom' as const,
      startDate: '2026-01-01',
      endDate: '2026-01-31',
      page: 2,
    }
    expect(parseFilters(serializeFilters(filters))).toEqual(filters)
  })

  it('só grava as datas quando o período é personalizado', () => {
    const params = serializeFilters({ ...DEFAULT_FILTERS, period: 'this_month', startDate: '2026-01-01' })
    expect(params.has('de')).toBe(false)
  })
})

describe('countActiveFilters', () => {
  it('conta busca, tipo, categoria e período (não ordem nem página)', () => {
    expect(countActiveFilters(DEFAULT_FILTERS)).toBe(0)
    expect(
      countActiveFilters({ ...DEFAULT_FILTERS, search: 'x', type: 'income', sort: 'amount_asc', page: 4 }),
    ).toBe(2)
  })
})

describe('escapeLikePattern', () => {
  it('escapa os curingas do ILIKE', () => {
    expect(escapeLikePattern('50% off_promo')).toBe('50\\% off\\_promo')
    expect(escapeLikePattern('c:\\pasta')).toBe('c:\\\\pasta')
    expect(escapeLikePattern('mercado')).toBe('mercado')
  })
})
