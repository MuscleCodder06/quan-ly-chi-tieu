import {
  BarChart3,
  History,
  LayoutDashboard,
  PiggyBank,
  PlusCircle,
  Wallet,
} from 'lucide-react'
import { useBudget } from '../../context/BudgetContext'
import type { ViewId } from '../../types'
import { ThemeToggle } from './ThemeToggle'

const NAV: { id: ViewId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Trang chủ', icon: LayoutDashboard },
  { id: 'add', label: 'Thêm GD', icon: PlusCircle },
  { id: 'history', label: 'Lịch sử', icon: History },
  { id: 'budget', label: 'Ngân sách', icon: PiggyBank },
  { id: 'reports', label: 'Báo cáo', icon: BarChart3 },
]

export function Sidebar() {
  const { view, setView } = useBudget()

  return (
    <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-border lg:bg-sidebar">
      <div className="flex items-center gap-3 border-b border-border px-6 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-income/15">
          <Wallet className="h-5 w-5 text-income" />
        </div>
        <div>
          <h1 className="font-semibold text-foreground">Quản Lý Chi Tiêu</h1>
          <p className="text-xs text-muted">Theo dõi tài chính cá nhân</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setView(id)}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
              view === id
                ? 'bg-income/15 text-income'
                : 'text-muted hover:bg-muted-bg hover:text-foreground'
            }`}
          >
            <Icon className="h-5 w-5" />
            {label}
          </button>
        ))}
      </nav>

      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted">Giao diện</span>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  )
}
