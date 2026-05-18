import { AlertTriangle, ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react'
import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { CHART_COLORS } from '../constants/categories'
import { useBudget } from '../context/BudgetContext'
import {
  filterByMonth,
  groupByCategory,
  groupByDay,
  sumByType,
} from '../utils/calculations'
import { formatVND } from '../utils/currency'
import { dayLabelShort, getLastNDays, toMonthKey } from '../utils/date'
import { Card } from './ui/Card'
import { ProgressBar } from './ui/ProgressBar'

export function Dashboard() {
  const { transactions } = useBudget()
  const monthKey = toMonthKey(new Date())
  const monthTx = filterByMonth(transactions, monthKey)

  const totalIncome = sumByType(monthTx, 'income')
  const totalExpense = sumByType(monthTx, 'expense')
  const balance = totalIncome - totalExpense
  const spendPercent =
    totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0
  const overBudget = spendPercent >= 80

  const categoryData = Object.entries(groupByCategory(monthTx, 'expense'))
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)

  const last7Days = getLastNDays(7)
  const barData = groupByDay(transactions, last7Days).map((d) => ({
    name: dayLabelShort(d.date),
    Thu: d.income,
    Chi: d.expense,
  }))

  return (
    <div className="space-y-6 animate-fade-in">
      {overBudget && totalIncome > 0 && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-medium">Cảnh báo chi tiêu</p>
            <p className="mt-1 text-red-400/80">
              Bạn đã chi {spendPercent}% thu nhập tháng này (≥ 80%). Hãy cân nhắc
              cắt giảm chi tiêu không cần thiết.
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Tổng thu"
          amount={totalIncome}
          icon={ArrowDownLeft}
          color="text-income"
          bg="bg-income/10"
        />
        <StatCard
          label="Tổng chi"
          amount={totalExpense}
          icon={ArrowUpRight}
          color="text-expense"
          bg="bg-expense/10"
        />
        <StatCard
          label="Số dư còn lại"
          amount={balance}
          icon={Wallet}
          color={balance >= 0 ? 'text-income' : 'text-expense'}
          bg={balance >= 0 ? 'bg-income/10' : 'bg-expense/10'}
        />
      </div>

      <Card>
        <h2 className="mb-4 font-semibold text-foreground">
          Tỷ lệ chi tiêu tháng này
        </h2>
        <ProgressBar
          percent={spendPercent}
          colorClass={
            spendPercent >= 80
              ? 'bg-red-500'
              : spendPercent >= 60
                ? 'bg-amber-500'
                : 'bg-income'
          }
        />
        <p className="mt-3 text-sm text-muted">
          Đã chi {formatVND(totalExpense)} / Thu {formatVND(totalIncome)}
        </p>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 font-semibold text-foreground">
            Chi tiêu theo danh mục
          </h2>
          {categoryData.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted">
              Chưa có chi tiêu tháng này
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={2}
                >
                  {categoryData.map((_, i) => (
                    <Cell
                      key={i}
                      fill={CHART_COLORS[i % CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v) => formatVND(Number(v))}
                  contentStyle={{
                    background: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '12px',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card>
          <h2 className="mb-4 font-semibold text-foreground">
            Thu / Chi 7 ngày gần nhất
          </h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData}>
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
              <Legend />
              <Bar dataKey="Thu" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Chi" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}

function StatCard({
  label,
  amount,
  icon: Icon,
  color,
  bg,
}: {
  label: string
  amount: number
  icon: typeof Wallet
  color: string
  bg: string
}) {
  return (
    <Card className="!p-4">
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${bg}`}>
          <Icon className={`h-5 w-5 ${color}`} />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted">{label}</p>
          <p className={`truncate text-lg font-bold ${color}`}>
            {formatVND(amount)}
          </p>
        </div>
      </div>
    </Card>
  )
}
