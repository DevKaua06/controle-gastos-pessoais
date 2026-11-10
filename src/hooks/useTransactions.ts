import { listTransactions } from '../services/transactionService'
import type { TransactionFilters } from '../types'
import { serializeFilters } from '../utils/transactionFilters'
import { useAsyncData } from './useAsyncData'

export function useTransactions(filters: TransactionFilters) {
  const key = `transactions?${serializeFilters(filters).toString()}`
  const { data, error, loading, reload } = useAsyncData(key, () => listTransactions(filters))

  return {
    items: data?.items ?? [],
    total: data?.total ?? 0,
    /** true só na primeira carga (sem dados ainda): mostra o esqueleto. */
    initialLoading: loading && !data,
    /** true em qualquer busca, inclusive trocando filtros com dados na tela. */
    loading,
    error,
    reload,
  }
}
