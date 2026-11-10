import type { PeriodPreset, TransactionFilters, TransactionSort } from '../types'
import { isISODate } from './date'

export const PAGE_SIZE = 20

export const DEFAULT_FILTERS: TransactionFilters = {
  search: '',
  type: '',
  categoryId: '',
  period: 'all',
  startDate: '',
  endDate: '',
  sort: 'date_desc',
  page: 1,
}

const PERIODS: PeriodPreset[] = ['all', 'this_month', 'last_month', 'last_30_days', 'this_year', 'custom']
const SORTS: TransactionSort[] = ['date_desc', 'date_asc', 'amount_desc', 'amount_asc']

function oneOf<T extends string>(value: string | null, allowed: readonly T[], fallback: T): T {
  return value && (allowed as readonly string[]).includes(value) ? (value as T) : fallback
}

/** Lê os filtros da URL (`?q=&tipo=&categoria=&periodo=&de=&ate=&ordem=&pagina=`). */
export function parseFilters(params: URLSearchParams): TransactionFilters {
  const page = Number(params.get('pagina'))
  const start = params.get('de') ?? ''
  const end = params.get('ate') ?? ''
  const type = params.get('tipo')

  return {
    search: params.get('q')?.slice(0, 100) ?? '',
    type: type === 'income' || type === 'expense' ? type : '',
    categoryId: params.get('categoria') ?? '',
    period: oneOf(params.get('periodo'), PERIODS, DEFAULT_FILTERS.period),
    startDate: isISODate(start) ? start : '',
    endDate: isISODate(end) ? end : '',
    sort: oneOf(params.get('ordem'), SORTS, DEFAULT_FILTERS.sort),
    page: Number.isInteger(page) && page > 0 ? page : 1,
  }
}

/** Grava na URL apenas o que difere do padrão, para manter o link curto. */
export function serializeFilters(filters: TransactionFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.search.trim()) params.set('q', filters.search.trim())
  if (filters.type) params.set('tipo', filters.type)
  if (filters.categoryId) params.set('categoria', filters.categoryId)
  if (filters.period !== DEFAULT_FILTERS.period) params.set('periodo', filters.period)
  if (filters.period === 'custom') {
    if (filters.startDate) params.set('de', filters.startDate)
    if (filters.endDate) params.set('ate', filters.endDate)
  }
  if (filters.sort !== DEFAULT_FILTERS.sort) params.set('ordem', filters.sort)
  if (filters.page > 1) params.set('pagina', String(filters.page))
  return params
}

/** Quantos filtros (além de ordenação e página) estão ativos. */
export function countActiveFilters(filters: TransactionFilters): number {
  return [
    filters.search.trim() !== '',
    filters.type !== '',
    filters.categoryId !== '',
    filters.period !== DEFAULT_FILTERS.period,
  ].filter(Boolean).length
}

/** Escapa os curingas do ILIKE para buscar o texto literal digitado. */
export function escapeLikePattern(text: string): string {
  return text.replace(/[\\%_]/g, (char) => `\\${char}`)
}
