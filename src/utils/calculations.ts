import type { Transaction, TransactionType } from '../types'
import { toMonthKey } from './date'

export function filterByMonth(
  transactions: Transaction[],
  monthKey: string,
): Transaction[] {
  return transactions.filter((t) => toMonthKey(t.date) === monthKey)
}

export function sumByType(
  transactions: Transaction[],
  type: TransactionType,
): number {
  return transactions
    .filter((t) => t.type === type)
    .reduce((sum, t) => sum + t.amount, 0)
}

export function groupByCategory(
  transactions: Transaction[],
  type: TransactionType = 'expense',
): Record<string, number> {
  return transactions
    .filter((t) => t.type === type)
    .reduce<Record<string, number>>((acc, t) => {
      acc[t.category] = (acc[t.category] ?? 0) + t.amount
      return acc
    }, {})
}

export function groupByDay(
  transactions: Transaction[],
  days: string[],
): { date: string; income: number; expense: number }[] {
  return days.map((date) => {
    const dayTx = transactions.filter((t) => t.date === date)
    return {
      date,
      income: sumByType(dayTx, 'income'),
      expense: sumByType(dayTx, 'expense'),
    }
  })
}

export function groupByMonthTotals(
  transactions: Transaction[],
  months: string[],
): { month: string; income: number; expense: number }[] {
  return months.map((month) => {
    const monthTx = filterByMonth(transactions, month)
    return {
      month,
      income: sumByType(monthTx, 'income'),
      expense: sumByType(monthTx, 'expense'),
    }
  })
}

export function spendingByWeekday(
  transactions: Transaction[],
): { day: number; label: string; total: number }[] {
  const totals = [0, 0, 0, 0, 0, 0, 0]
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      const day = new Date(t.date + 'T00:00:00').getDay()
      totals[day] += t.amount
    })
  const labels = [
    'Chủ nhật',
    'Thứ hai',
    'Thứ ba',
    'Thứ tư',
    'Thứ năm',
    'Thứ sáu',
    'Thứ bảy',
  ]
  const short = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']
  return totals.map((total, day) => ({
    day,
    label: labels[day],
    short: short[day],
    total,
  }))
}

export function topExpenseCategories(
  transactions: Transaction[],
  limit = 5,
): { category: string; amount: number }[] {
  const grouped = groupByCategory(transactions, 'expense')
  return Object.entries(grouped)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit)
}

export function budgetUsagePercent(spent: number, limit: number): number {
  if (limit <= 0) return 0
  return Math.min(100, Math.round((spent / limit) * 100))
}

export function budgetStatusColor(percent: number): string {
  if (percent >= 90) return 'bg-red-500'
  if (percent >= 70) return 'bg-amber-500'
  return 'bg-emerald-500'
}
