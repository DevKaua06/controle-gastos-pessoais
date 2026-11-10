import type { Category, CategoryWithUsage, TransactionType } from '../types'
import { supabase } from './supabase'

interface CategoryRow extends Category {
  transactions: { count: number }[]
}

/** Categorias do usuário com a quantidade de lançamentos de cada uma. */
export async function listCategories(): Promise<CategoryWithUsage[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*, transactions(count)')
    .order('name')

  if (error) throw error

  return (data as CategoryRow[]).map(({ transactions, ...category }) => ({
    ...category,
    transaction_count: transactions[0]?.count ?? 0,
  }))
}

export interface CategoryInput {
  name: string
  type: TransactionType
  color: string
}

export async function createCategory(input: CategoryInput): Promise<Category> {
  const { data, error } = await supabase.from('categories').insert(input).select().single()
  if (error) throw error
  return data as Category
}

/**
 * Só nome e cor são editáveis: o tipo é fixo depois de criada, porque os
 * lançamentos e orçamentos vinculados dependem dele (FK composta no banco).
 */
export async function updateCategory(
  id: string,
  input: Pick<CategoryInput, 'name' | 'color'>,
): Promise<Category> {
  const { data, error } = await supabase
    .from('categories')
    .update(input)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as Category
}

/** Os lançamentos ficam sem categoria; os orçamentos dela são excluídos. */
export async function deleteCategory(id: string): Promise<void> {
  const { error } = await supabase.from('categories').delete().eq('id', id)
  if (error) throw error
}
