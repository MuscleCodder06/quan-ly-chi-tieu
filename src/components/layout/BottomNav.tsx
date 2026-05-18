import {
  BarChart3,
  History,
  LayoutDashboard,
  PiggyBank,
  PlusCircle,
} from 'lucide-react'
import { useBudget } from '../../context/BudgetContext'
import type { ViewId } from '../../types'

const NAV: { id: ViewId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Trang chủ', icon: LayoutDashboard },
  { id: 'add', label: 'Thêm', icon: PlusCircle },
  { id: 'history', label: 'Lịch sử', icon: History },
  { id: 'budget', label: 'Ngân sách', icon: PiggyBank },
  { id: 'reports', label: 'Báo cáo', icon: BarChart3 },
]

export function BottomNav() {
  const { view, setView } = useBudget()

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-sidebar/95 backdrop-blur-md lg:hidden">
      <div className="flex items-center justify-around px-1 py-2">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setView(id)}
            className={`flex flex-col items-center gap-0.5 rounded-lg px-2 py-1.5 text-[10px] font-medium transition-colors ${
              view === id ? 'text-income' : 'text-muted'
            }`}
          >
            <Icon className={`h-5 w-5 ${view === id ? 'text-income' : ''}`} />
            {label}
          </button>
        ))}
      </div>
    </nav>
  )
}
