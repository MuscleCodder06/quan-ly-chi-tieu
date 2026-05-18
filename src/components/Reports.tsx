import { Download, TrendingDown } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useMemo } from 'react'
import { useBudget } from '../context/BudgetContext'
import {
  filterByMonth,
  groupByMonthTotals,
  spendingByWeekday,
  topExpenseCategories,
} from '../utils/calculations'
import { exportMonthToCSV } from '../utils/csv'
import { formatVND } from '../utils/currency'
import { formatMonthVI, getLastNMonths, toMonthKey } from '../utils/date'
import { Card } from './ui/Card'
import { EmptyState } from './ui/EmptyState'

export function Reports() {
  const { transactions } = useBudget()
  const monthKey = toMonthKey(new Date())
  const months = getLastNMonths(6)

  const monthComparison = groupByMonthTotals(transactions, months).map((m) => ({
    name: formatMonthVI(m.month).replace('Tháng ', 'T'),
    Thu: m.income,
    Chi: m.expense,
  }))

  const topCategories = useMemo(
    () => topExpenseCategories(filterByMonth(transactions, monthKey), 5),
    [transactions, monthKey],
  )

  const weekdayData = useMemo(
    () => spendingByWeekday(transactions),
    [transactions],
  )

  const busiestDay = weekdayData.reduce(
    (max, d) => (d.total > max.total ? d : max),
    weekdayData[0] ?? { label: '—', total: 0 },
  )

  const monthTx = filterByMonth(transactions, monthKey)

  function handleExport() {
    exportMonthToCSV(monthTx, monthKey)
  }

  if (transactions.length === 0) {
    return (
      <EmptyState
        icon={TrendingDown}
        title="Chưa có dữ liệu báo cáo"
        description="Thêm giao dịch để xem phân tích thu chi chi tiết."
      />
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleExport}
          className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:border-income hover:text-income"
        >
          <Download className="h-4 w-4" />
          Xuất CSV tháng này
        </button>
      </div>

      <Card>
        <h2 className="mb-4 font-semibold text-foreground">
          So sánh thu/chi 6 tháng gần nhất
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={monthComparison}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis
              tick={{ fontSize: 11 }}
              tickFormatter={(v) =>
                Number(v) >= 1_000_000
                  ? `${Number(v) / 1_000_000}tr`
                  : String(v)
              }
            />
            <Tooltip
              formatter={(v) => formatVND(Number(v))}
              contentStyle={{
                background: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '12px',
              }}
            />
            <Bar dataKey="Thu" fill="#10B981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Chi" fill="#EF4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 font-semibold text-foreground">
            Danh mục chi nhiều nhất (tháng này)
          </h2>
          {topCategories.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted">Chưa có chi tiêu</p>
          ) : (
            <ul className="space-y-3">
              {topCategories.map((item, i) => {
                const max = topCategories[0]?.amount ?? 1
                const width = Math.round((item.amount / max) * 100)
                return (
                  <li key={item.category}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="font-medium">
                        {i + 1}. {item.category}
                      </span>
                      <span className="text-expense">{formatVND(item.amount)}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted-bg">
                      <div
                        className="h-full rounded-full bg-expense transition-all"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </Card>

        <Card>
          <h2 className="mb-4 font-semibold text-foreground">
            Chi tiêu theo ngày trong tuần
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weekdayData}>
              <XAxis dataKey="short" tick={{ fontSize: 12 }} />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) =>
                  Number(v) >= 1_000_000
                    ? `${Number(v) / 1_000_000}tr`
                    : String(v)
                }
              />
              <Tooltip
                formatter={(v) => formatVND(Number(v))}
                contentStyle={{
                  background: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                }}
              />
              <Bar dataKey="total" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="mt-4 rounded-xl bg-muted-bg px-4 py-3 text-sm text-muted">
            Ngày hay chi tiêu nhất:{' '}
            <span className="font-semibold text-foreground">
              {busiestDay.label}
            </span>{' '}
            ({formatVND(busiestDay.total)})
          </p>
        </Card>
      </div>
    </div>
  )
}
