import { Plus, X } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { useBudget } from '../context/BudgetContext'
import type { Transaction, TransactionType } from '../types'
import { parseAmount } from '../utils/amountInput'
import { todayISO } from '../utils/date'
import { AmountInput } from './ui/AmountInput'
import { Card } from './ui/Card'

interface TransactionFormProps {
  editing?: Transaction | null
  onDone?: () => void
}

export function TransactionForm({ editing, onDone }: TransactionFormProps) {
  const {
    addTransaction,
    updateTransaction,
    addCustomCategory,
    getCategories,
    setView,
  } = useBudget()

  const [type, setType] = useState<TransactionType>(editing?.type ?? 'expense')
  const [amount, setAmount] = useState(
    editing ? String(editing.amount) : '',
  )
  const [category, setCategory] = useState(editing?.category ?? '')
  const [note, setNote] = useState(editing?.note ?? '')
  const [date, setDate] = useState(editing?.date ?? todayISO())
  const [customCat, setCustomCat] = useState('')
  const [showCustom, setShowCustom] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saved, setSaved] = useState(false)

  const categories = getCategories(type)

  useEffect(() => {
    if (!category || !categories.includes(category)) {
      setCategory(categories[0] ?? '')
    }
  }, [type, categories, category])

  function validate(): boolean {
    const e: Record<string, string> = {}
    const num = parseAmount(amount)
    if (!amount || num <= 0) {
      e.amount = 'Số tiền phải lớn hơn 0'
    }
    if (!category) {
      e.category = 'Vui lòng chọn danh mục'
    }
    if (!date) {
      e.date = 'Vui lòng chọn ngày'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return

    const payload = {
      amount: parseAmount(amount),
      type,
      category,
      note: note.trim(),
      date,
    }

    if (editing) {
      updateTransaction(editing.id, payload)
      onDone?.()
    } else {
      addTransaction(payload)
      setSaved(true)
      setAmount('')
      setNote('')
      setDate(todayISO())
      setTimeout(() => {
        setSaved(false)
        setView('dashboard')
      }, 800)
    }
  }

  function handleAddCategory() {
    if (!customCat.trim()) return
    addCustomCategory(type, customCat.trim())
    setCategory(customCat.trim())
    setCustomCat('')
    setShowCustom(false)
  }

  return (
    <Card className="max-w-xl animate-fade-in">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Loại giao dịch
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['income', 'expense'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`rounded-xl py-3 text-sm font-semibold transition-colors ${
                  type === t
                    ? t === 'income'
                      ? 'bg-income text-white'
                      : 'bg-expense text-white'
                    : 'border border-border bg-muted-bg text-muted'
                }`}
              >
                {t === 'income' ? 'Thu nhập' : 'Chi tiêu'}
              </button>
            ))}
          </div>
        </div>

        <Field label="Số tiền (VNĐ)" error={errors.amount}>
          <AmountInput
            value={amount}
            onChange={setAmount}
            placeholder="VD: 1.500.000"
            className={inputClass(errors.amount)}
          />
        </Field>

        <Field label="Danh mục" error={errors.category}>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={inputClass(errors.category)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {!showCustom ? (
            <button
              type="button"
              onClick={() => setShowCustom(true)}
              className="mt-2 flex items-center gap-1 text-sm text-income hover:underline"
            >
              <Plus className="h-4 w-4" />
              Thêm danh mục tùy chỉnh
            </button>
          ) : (
            <div className="mt-2 flex gap-2">
              <input
                value={customCat}
                onChange={(e) => setCustomCat(e.target.value)}
                placeholder="Tên danh mục mới"
                className={inputClass()}
              />
              <button
                type="button"
                onClick={handleAddCategory}
                className="rounded-xl bg-income px-4 text-sm font-medium text-white"
              >
                Thêm
              </button>
              <button
                type="button"
                onClick={() => setShowCustom(false)}
                className="rounded-xl border border-border px-3"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </Field>

        <Field label="Ghi chú">
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Mô tả ngắn..."
            className={inputClass()}
          />
        </Field>

        <Field label="Ngày" error={errors.date}>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass(errors.date)}
          />
        </Field>

        <button
          type="submit"
          className={`w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-all ${
            saved
              ? 'bg-income'
              : type === 'income'
                ? 'bg-income hover:opacity-90'
                : 'bg-expense hover:opacity-90'
          }`}
        >
          {saved
            ? '✓ Đã lưu!'
            : editing
              ? 'Cập nhật giao dịch'
              : 'Lưu giao dịch'}
        </button>
      </form>
    </Card>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-expense">{error}</p>}
    </div>
  )
}

function inputClass(error?: string) {
  return `w-full rounded-xl border bg-background px-4 py-3 text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 ${
    error
      ? 'border-expense focus:ring-expense/30'
      : 'border-border focus:ring-income/30'
  }`
}
