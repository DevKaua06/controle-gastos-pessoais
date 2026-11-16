import type { Budget } from '../types'
import { monthStartISO, shiftMonth } from '../utils/date'
import { supabase } from './supabase'

// A situação de cada orçamento (limite, gasto, disponível) vem da RPC
// get_budget_status em reportService. Aqui ficam as gravações.

export async function createBudget(categoryId: string, amount: number, month: Date): Promise<Budget> {
  const { data, error } = await supabase
    .from('budgets')
    .insert({ category_id: categoryId, amount, month: monthStartISO(month) })
    .select()
    .single()
  if (error) throw error
  return data as Budget
}

export async function updateBudgetAmount(id: string, amount: number): Promise<Budget> {
  const { data, error } = await supabase
    .from('budgets')
    .update({ amount })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as Budget
}

export async function deleteBudget(id: string): Promise<void> {
  const { error } = await supabase.from('budgets').delete().eq('id', id)
  if (error) throw error
}

/**
 * Copia os limites do mês anterior para `month`. Categorias que já têm
 * orçamento no mês são mantidas como estão (o banco ignora o conflito).
 * Retorna quantos orçamentos foram criados.
 */
export async function copyBudgetsFromPreviousMonth(month: Date): Promise<number> {
  const { data: previous, error } = await supabase
    .from('budgets')
    .select('category_id, amount')
    .eq('month', monthStartISO(shiftMonth(month, -1)))
  if (error) throw error
  if (!previous || previous.length === 0) return 0

  const target = monthStartISO(month)
  const { data: inserted, error: insertError } = await supabase
    .from('budgets')
    .upsert(
      previous.map((item) => ({ category_id: item.category_id, amount: item.amount, month: target })),
      { onConflict: 'user_id,category_id,month', ignoreDuplicates: true },
    )
    .select('id')
  if (insertError) throw insertError
  return inserted?.length ?? 0
}

/** Quantos orçamentos o mês anterior tem (para habilitar "Copiar"). */
export async function countBudgetsInMonth(month: Date): Promise<number> {
  const { count, error } = await supabase
    .from('budgets')
    .select('id', { count: 'exact', head: true })
    .eq('month', monthStartISO(month))
  if (error) throw error
  return count ?? 0
}
