import type { FinancialRecord, FinancialRecordType, Goal } from '../types'
import { supabase } from './supabase'

export async function listGoals(): Promise<Goal[]> {
  const { data, error } = await supabase
    .from('goals')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw error
  return data as Goal[]
}

export interface GoalInput {
  name: string
  target_amount: number
  deadline: string | null
}

/**
 * O usuário só pode gravar nome, valor desejado e prazo: current_amount é
 * mantido pelo banco a partir dos aportes e retiradas.
 */
export async function createGoal(input: GoalInput): Promise<Goal> {
  const { data, error } = await supabase.from('goals').insert(input).select().single()
  if (error) throw error
  return data as Goal
}

export async function updateGoal(id: string, input: GoalInput): Promise<Goal> {
  const { data, error } = await supabase.from('goals').update(input).eq('id', id).select().single()
  if (error) throw error
  return data as Goal
}

/** Exclui a meta e, em cascata, o histórico de movimentos dela. */
export async function deleteGoal(id: string): Promise<void> {
  const { error } = await supabase.from('goals').delete().eq('id', id)
  if (error) throw error
}

export async function listGoalRecords(goalId: string): Promise<FinancialRecord[]> {
  const { data, error } = await supabase
    .from('financial_records')
    .select('*')
    .eq('goal_id', goalId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data as FinancialRecord[]
}

/**
 * Registra um aporte ou retirada. O trigger do banco atualiza o valor
 * acumulado; uma retirada maior que o saldo falha com o código 23514.
 */
export async function addGoalRecord(
  goalId: string,
  type: FinancialRecordType,
  amount: number,
): Promise<FinancialRecord> {
  const { data, error } = await supabase
    .from('financial_records')
    .insert({ goal_id: goalId, type, amount })
    .select()
    .single()
  if (error) throw error
  return data as FinancialRecord
}
