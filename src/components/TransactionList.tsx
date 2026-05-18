import { Pencil, Receipt, Search, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PAGE_SIZE } from '../constants/categories'
import { useBudget } from '../context/BudgetContext'
import type { Transaction, TransactionType } from '../types'
import { formatVND } from '../utils/currency'
import { formatDateVI, getLastNMonths, toMonthKey } from '../utils/date'
import { TransactionForm } from './TransactionForm'
import { Card } from './ui/Card'
import { EmptyState } from './ui/EmptyState'

export function TransactionList() {
  const {
    transactions,
    deleteTransaction,
    removingIds,
    getCategories,
    setView,
  } = useBudget()

  const [monthFilter, setMonthFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState<Transaction | null>(null)

  const months = useMemo(() => {
    const keys = new Set(transactions.map((t) => toMonthKey(t.date)))
    getLastNMonths(12).forEach((m) => keys.add(m))
    return Array.from(keys).sort().reverse()
  }, [transactions])

  const allCategories = useMemo(() => {
    const cats = new Set<string>()
    transactions.forEach((t) => cats.add(t.category))
    getCategories('income').forEach((c) => cats.add(c))
    getCategories('expense').forEach((c) => cats.add(c))
    return Array.from(cats).sort()
  }, [transactions, getCategories])

  const filtered = useMemo(() => {
    return transactions
      .filter((t) => {
        if (monthFilter !== 'all' && toMonthKey(t.date) !== monthFilter)
          return false
        if (typeFilter !== 'all' && t.type !== typeFilter) return false
        if (categoryFilter !== 'all' && t.category !== categoryFilter)
          return false
        if (
          search &&
          !t.note.toLowerCase().includes(search.toLowerCase()) &&
          !t.category.toLowerCase().includes(search.toLowerCase())
        )
          return false
        return true
      })
      .sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime() ||
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
  }, [transactions, monthFilter, typeFilter, categoryFilter, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  if (editing) {
    return (
      <div className="animate-fade-in">
        <button
          type="button"
          onClick={() => setEditing(null)}
          className="mb-4 text-sm text-income hover:underline"
        >
          ← Quay lại danh sách
        </button>
        <TransactionForm editing={editing} onDone={() => setEditing(null)} />
      </div>
    )
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <Card className="!p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <select
            value={monthFilter}
            onChange={(e) => {
              setMonthFilter(e.target.value)
              setPage(1)
            }}
            className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
          >
            <option value="all">Tất cả tháng</option>
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value as 'all' | TransactionType)
              setPage(1)
            }}
            className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
          >
            <option value="all">Tất cả loại</option>
            <option value="income">Thu</option>
            <option value="expense">Chi</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value)
              setPage(1)
            }}
            className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
          >
            <option value="all">Tất cả danh mục</option>
            {allCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              placeholder="Tìm theo ghi chú..."
              className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-3 text-sm"
            />
          </div>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="Chưa có giao dịch"
          description="Thêm giao dịch đầu tiên để bắt đầu theo dõi thu chi của bạn."
          action={
            <button
              type="button"
              onClick={() => setView('add')}
              className="rounded-xl bg-income px-6 py-2.5 text-sm font-semibold text-white"
            >
              Thêm giao dịch
            </button>
          }
        />
      ) : (
        <>
          <ul className="space-y-2">
            {paginated.map((t) => (
              <li
                key={t.id}
                className={`flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all duration-300 ${
                  removingIds.has(t.id)
                    ? 'scale-95 opacity-0'
                    : 'animate-slide-in opacity-100'
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                    t.type === 'income'
                      ? 'bg-income/15 text-income'
                      : 'bg-expense/15 text-expense'
                  }`}
                >
                  {t.type === 'income' ? '+' : '−'}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-medium text-foreground">
                      {t.category}
                    </p>
                    <p
                      className={`shrink-0 font-semibold ${
                        t.type === 'income' ? 'text-income' : 'text-expense'
                      }`}
                    >
                      {t.type === 'income' ? '+' : '−'}
                      {formatVND(t.amount)}
                    </p>
                  </div>
                  <p className="mt-0.5 truncate text-sm text-muted">
                    {t.note || '—'}
                  </p>
                  <p className="mt-1 text-xs text-muted/70">
                    {formatDateVI(t.date)}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={() => setEditing(t)}
                    className="rounded-lg p-2 text-muted hover:bg-muted-bg hover:text-foreground"
                    aria-label="Sửa"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTransaction(t.id)}
                    className="rounded-lg p-2 text-muted hover:bg-expense/10 hover:text-expense"
                    aria-label="Xóa"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-xl border border-border px-4 py-2 text-sm disabled:opacity-40"
              >
                Trước
              </button>
              <span className="text-sm text-muted">
                {page} / {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-xl border border-border px-4 py-2 text-sm disabled:opacity-40"
              >
                Sau
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
