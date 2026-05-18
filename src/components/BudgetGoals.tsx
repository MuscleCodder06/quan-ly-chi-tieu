import { PiggyBank, Plus, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { DEFAULT_EXPENSE_CATEGORIES } from '../constants/categories'
import { useBudget } from '../context/BudgetContext'
import {
  budgetStatusColor,
  budgetUsagePercent,
  filterByMonth,
} from '../utils/calculations'
import { formatVND } from '../utils/currency'
import { parseAmount } from '../utils/amountInput'
import { formatMonthVI, toMonthKey } from '../utils/date'
import { AmountInput } from './ui/AmountInput'
import { Card } from './ui/Card'
import { EmptyState } from './ui/EmptyState'
import { ProgressBar } from './ui/ProgressBar'

export function BudgetGoals() {
  const {
    budgetGoals,
    transactions,
    addBudgetGoal,
    deleteBudgetGoal,
  } = useBudget()

  const monthKey = toMonthKey(new Date())
  const monthTx = filterByMonth(transactions, monthKey).filter(
    (t) => t.type === 'expense',
  )

  const [category, setCategory] = useState<string>(DEFAULT_EXPENSE_CATEGORIES[0])
  const [limit, setLimit] = useState('')
  const [showForm, setShowForm] = useState(false)

  const monthGoals = budgetGoals.filter((g) => g.month === monthKey)

  const spentByCategory = monthTx.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] ?? 0) + t.amount
    return acc
  }, {})

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const num = parseAmount(limit)
    if (!num || num <= 0) return
    if (monthGoals.some((g) => g.category === category)) return
    addBudgetGoal({ category, limit: num, month: monthKey })
    setLimit('')
    setShowForm(false)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{formatMonthVI(monthKey)}</p>
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 rounded-xl bg-income px-4 py-2 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          Đặt hạn mức
        </button>
      </div>

      {showForm && (
        <Card>
          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-medium">Danh mục</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
              >
                {DEFAULT_EXPENSE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">
                Hạn mức (VNĐ)
              </label>
              <AmountInput
                value={limit}
                onChange={setLimit}
                placeholder="VD: 3.000.000"
                className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
              />
            </div>
            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="flex-1 rounded-xl bg-income py-2.5 text-sm font-semibold text-white"
              >
                Lưu
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-border px-4 py-2.5 text-sm"
              >
                Hủy
              </button>
            </div>
          </form>
        </Card>
      )}

      {monthGoals.length === 0 ? (
        <EmptyState
          icon={PiggyBank}
          title="Chưa có ngân sách"
          description="Đặt hạn mức chi tiêu cho từng danh mục để kiểm soát tài chính tốt hơn."
          action={
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="rounded-xl bg-income px-6 py-2.5 text-sm font-semibold text-white"
            >
              Đặt hạn mức đầu tiên
            </button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {monthGoals.map((goal) => {
            const spent = spentByCategory[goal.category] ?? 0
            const percent = budgetUsagePercent(spent, goal.limit)
            const color = budgetStatusColor(percent)
            return (
              <Card key={goal.id}>
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {goal.category}
                    </h3>
                    <p className="text-sm text-muted">
                      {formatVND(spent)} / {formatVND(goal.limit)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteBudgetGoal(goal.id)}
                    className="rounded-lg p-2 text-muted hover:bg-expense/10 hover:text-expense"
                    aria-label="Xóa ngân sách"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <ProgressBar
                  percent={percent}
                  colorClass={color}
                  showLabel
                />
                <p className="mt-2 text-xs text-muted">
                  {percent < 70 && '✓ Trong giới hạn'}
                  {percent >= 70 && percent < 90 && '⚠ Gần hết hạn mức'}
                  {percent >= 90 && '✕ Vượt hoặc sắp hết hạn mức'}
                </p>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
