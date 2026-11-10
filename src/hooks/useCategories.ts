import { useMemo } from 'react'
import { listCategories } from '../services/categoryService'
import type { CategoryWithUsage, TransactionType } from '../types'
import { useAsyncData } from './useAsyncData'

const EMPTY: CategoryWithUsage[] = []

export function useCategories() {
  const { data, error, loading, reload } = useAsyncData('categories', listCategories)
  const categories = data ?? EMPTY

  const byType = useMemo(() => {
    const result: Record<TransactionType, CategoryWithUsage[]> = { expense: [], income: [] }
    for (const category of categories) result[category.type].push(category)
    return result
  }, [categories])

  return { categories, byType, error, loading: loading && !data, reload }
}
