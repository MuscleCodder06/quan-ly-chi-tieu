import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { STORAGE_KEY } from '../constants/categories'
import { createSampleData } from '../data/sampleData'
import type {
  AppData,
  BudgetGoal,
  Transaction,
  TransactionType,
  ViewId,
} from '../types'

interface BudgetContextValue extends AppData {
  view: ViewId
  setView: (view: ViewId) => void
  addTransaction: (tx: Omit<Transaction, 'id' | 'createdAt'>) => void
  updateTransaction: (id: string, tx: Omit<Transaction, 'id' | 'createdAt'>) => void
  deleteTransaction: (id: string) => void
  addBudgetGoal: (goal: Omit<BudgetGoal, 'id'>) => void
  updateBudgetGoal: (id: string, goal: Omit<BudgetGoal, 'id'>) => void
  deleteBudgetGoal: (id: string) => void
  addCustomCategory: (type: TransactionType, name: string) => void
  getCategories: (type: TransactionType) => string[]
  removingIds: Set<string>
}

const BudgetContext = createContext<BudgetContextValue | null>(null)

function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return JSON.parse(raw) as AppData
    }
  } catch {
    /* use sample */
  }
  const sample = createSampleData()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sample))
  return sample
}

export function BudgetProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(loadData)
  const [view, setView] = useState<ViewId>('dashboard')
  const [removingIds, setRemovingIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }, [data])

  const addTransaction = useCallback(
    (tx: Omit<Transaction, 'id' | 'createdAt'>) => {
      const newTx: Transaction = {
        ...tx,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }
      setData((prev) => ({
        ...prev,
        transactions: [newTx, ...prev.transactions],
      }))
    },
    [],
  )

  const updateTransaction = useCallback(
    (id: string, tx: Omit<Transaction, 'id' | 'createdAt'>) => {
      setData((prev) => ({
        ...prev,
        transactions: prev.transactions.map((t) =>
          t.id === id ? { ...t, ...tx } : t,
        ),
      }))
    },
    [],
  )

  const deleteTransaction = useCallback((id: string) => {
    setRemovingIds((prev) => new Set(prev).add(id))
    setTimeout(() => {
      setData((prev) => ({
        ...prev,
        transactions: prev.transactions.filter((t) => t.id !== id),
      }))
      setRemovingIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }, 300)
  }, [])

  const addBudgetGoal = useCallback((goal: Omit<BudgetGoal, 'id'>) => {
    setData((prev) => ({
      ...prev,
      budgetGoals: [
        ...prev.budgetGoals,
        { ...goal, id: crypto.randomUUID() },
      ],
    }))
  }, [])

  const updateBudgetGoal = useCallback(
    (id: string, goal: Omit<BudgetGoal, 'id'>) => {
      setData((prev) => ({
        ...prev,
        budgetGoals: prev.budgetGoals.map((g) =>
          g.id === id ? { ...g, ...goal } : g,
        ),
      }))
    },
    [],
  )

  const deleteBudgetGoal = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      budgetGoals: prev.budgetGoals.filter((g) => g.id !== id),
    }))
  }, [])

  const addCustomCategory = useCallback(
    (type: TransactionType, name: string) => {
      const trimmed = name.trim()
      if (!trimmed) return
      setData((prev) => {
        const key = type === 'income' ? 'income' : 'expense'
        if (prev.customCategories[key].includes(trimmed)) return prev
        return {
          ...prev,
          customCategories: {
            ...prev.customCategories,
            [key]: [...prev.customCategories[key], trimmed],
          },
        }
      })
    },
    [],
  )

  const getCategories = useCallback(
    (type: TransactionType) => {
      const defaults =
        type === 'income'
          ? ['Lương', 'Freelance', 'Thưởng', 'Đầu tư', 'Khác']
          : [
              'Ăn uống',
              'Di chuyển',
              'Mua sắm',
              'Giải trí',
              'Hóa đơn',
              'Sức khỏe',
              'Giáo dục',
              'Khác',
            ]
      const custom =
        type === 'income'
          ? data.customCategories.income
          : data.customCategories.expense
      return [...defaults, ...custom]
    },
    [data.customCategories],
  )

  const value = useMemo(
    () => ({
      ...data,
      view,
      setView,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addBudgetGoal,
      updateBudgetGoal,
      deleteBudgetGoal,
      addCustomCategory,
      getCategories,
      removingIds,
    }),
    [
      data,
      view,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addBudgetGoal,
      updateBudgetGoal,
      deleteBudgetGoal,
      addCustomCategory,
      getCategories,
      removingIds,
    ],
  )

  return (
    <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>
  )
}

export function useBudget() {
  const ctx = useContext(BudgetContext)
  if (!ctx) throw new Error('useBudget must be used within BudgetProvider')
  return ctx
}
