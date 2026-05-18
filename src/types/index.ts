export type TransactionType = 'income' | 'expense'

export interface Transaction {
  id: string
  amount: number
  type: TransactionType
  category: string
  note: string
  date: string
  createdAt: string
}

export interface BudgetGoal {
  id: string
  category: string
  limit: number
  month: string
}

export interface CustomCategories {
  income: string[]
  expense: string[]
}

export interface AppData {
  transactions: Transaction[]
  budgetGoals: BudgetGoal[]
  customCategories: CustomCategories
}

export type ViewId =
  | 'dashboard'
  | 'add'
  | 'history'
  | 'budget'
  | 'reports'
