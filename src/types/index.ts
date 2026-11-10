export type TransactionType = 'income' | 'expense'
export type FinancialRecordType = 'contribution' | 'withdrawal'

export interface Profile {
  id: string
  name: string | null
  created_at: string
}

export interface Category {
  id: string
  user_id: string
  name: string
  type: TransactionType
  color: string
  created_at: string
}

export interface Transaction {
  id: string
  user_id: string
  category_id: string | null
  description: string
  amount: number
  type: TransactionType
  /** Data no formato ISO `yyyy-MM-dd` (sem fuso horário). */
  date: string
  created_at: string
  updated_at: string
}

/** Lançamento com os dados da categoria embutidos (join do Supabase). */
export interface TransactionWithCategory extends Transaction {
  categories: Pick<Category, 'name' | 'color'> | null
}

export interface Budget {
  id: string
  user_id: string
  category_id: string
  amount: number
  /** Primeiro dia do mês de referência (`yyyy-MM-01`). */
  month: string
  created_at: string
}

export interface Goal {
  id: string
  user_id: string
  name: string
  target_amount: number
  current_amount: number
  deadline: string | null
  created_at: string
}

export interface FinancialRecord {
  id: string
  goal_id: string
  user_id: string
  amount: number
  type: FinancialRecordType
  created_at: string
}

export interface FinancialSummary {
  income: number
  expenses: number
  balance: number
  count: number
}
