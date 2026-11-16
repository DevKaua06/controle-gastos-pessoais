import type { TransactionFilters, TransactionInput, TransactionWithCategory } from '../types'
import { getPeriodRange } from '../utils/date'
import { PAGE_SIZE, escapeLikePattern } from '../utils/transactionFilters'
import { supabase } from './supabase'

const SELECT_WITH_CATEGORY = '*, categories(name, color)'

export interface TransactionPage {
  items: TransactionWithCategory[]
  total: number
}

/** Busca uma página de lançamentos com filtros e ordenação aplicados no banco. */
export async function listTransactions(filters: TransactionFilters): Promise<TransactionPage> {
  let query = supabase.from('transactions').select(SELECT_WITH_CATEGORY, { count: 'exact' })

  const search = filters.search.trim()
  if (search) query = query.ilike('description', `%${escapeLikePattern(search)}%`)
  if (filters.type) query = query.eq('type', filters.type)
  if (filters.categoryId === 'none') query = query.is('category_id', null)
  else if (filters.categoryId) query = query.eq('category_id', filters.categoryId)

  const { start, end } = getPeriodRange(filters.period, {
    start: filters.startDate,
    end: filters.endDate,
  })
  if (start) query = query.gte('date', start)
  if (end) query = query.lte('date', end)

  const [column, direction] = filters.sort.split('_') as ['date' | 'amount', 'asc' | 'desc']
  query = query
    .order(column, { ascending: direction === 'asc' })
    // Desempate estável: o lançado por último aparece primeiro.
    .order('created_at', { ascending: false })

  const from = (filters.page - 1) * PAGE_SIZE
  const { data, count, error } = await query.range(from, from + PAGE_SIZE - 1)

  // Página além do fim (ex.: depois de excluir o último item dela).
  if (error?.code === 'PGRST103') return { items: [], total: count ?? 0 }
  if (error) throw error

  return { items: data as TransactionWithCategory[], total: count ?? 0 }
}

const EXPORT_PAGE_SIZE = 1000

/**
 * Todos os lançamentos de um período, em ordem cronológica (exportação CSV).
 * A API devolve no máximo 1000 linhas por resposta, então busca em páginas
 * até acabar.
 */
export async function listAllTransactionsInRange(
  start: string,
  end: string,
): Promise<TransactionWithCategory[]> {
  const all: TransactionWithCategory[] = []
  for (let from = 0; ; from += EXPORT_PAGE_SIZE) {
    const { data, error } = await supabase
      .from('transactions')
      .select(SELECT_WITH_CATEGORY)
      .gte('date', start)
      .lte('date', end)
      .order('date', { ascending: true })
      .order('created_at', { ascending: true })
      .range(from, from + EXPORT_PAGE_SIZE - 1)
    if (error) throw error
    all.push(...(data as TransactionWithCategory[]))
    if (data.length < EXPORT_PAGE_SIZE) return all
  }
}

/** Os `limit` lançamentos mais recentes de um período (Dashboard). */
export async function listRecentTransactions(
  start: string,
  end: string,
  limit = 5,
): Promise<TransactionWithCategory[]> {
  const { data, error } = await supabase
    .from('transactions')
    .select(SELECT_WITH_CATEGORY)
    .gte('date', start)
    .lte('date', end)
    .order('date', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(limit)
  if (error) throw error
  return data as TransactionWithCategory[]
}

export async function createTransaction(input: TransactionInput): Promise<TransactionWithCategory> {
  const { data, error } = await supabase
    .from('transactions')
    .insert(input)
    .select(SELECT_WITH_CATEGORY)
    .single()
  if (error) throw error
  return data as TransactionWithCategory
}

/** updated_at é preenchido pelo trigger; não enviar do cliente. */
export async function updateTransaction(
  id: string,
  input: TransactionInput,
): Promise<TransactionWithCategory> {
  const { data, error } = await supabase
    .from('transactions')
    .update(input)
    .eq('id', id)
    .select(SELECT_WITH_CATEGORY)
    .single()
  if (error) throw error
  return data as TransactionWithCategory
}

export async function deleteTransaction(id: string): Promise<void> {
  const { error } = await supabase.from('transactions').delete().eq('id', id)
  if (error) throw error
}
