import type { ReactNode } from 'react'
import { useBudget } from '../../context/BudgetContext'
import { ThemeToggle } from './ThemeToggle'
import { BottomNav } from './BottomNav'
import { Sidebar } from './Sidebar'

const TITLES: Record<string, string> = {
  dashboard: 'Trang chủ',
  add: 'Thêm giao dịch',
  history: 'Lịch sử giao dịch',
  budget: 'Ngân sách',
  reports: 'Báo cáo',
}

export function AppLayout({ children }: { children: ReactNode }) {
  const { view } = useBudget()

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col lg:overflow-hidden">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-background/90 px-4 py-4 backdrop-blur-md lg:hidden">
          <div>
            <p className="text-xs text-muted">Quản Lý Chi Tiêu</p>
            <h1 className="text-lg font-semibold">{TITLES[view]}</h1>
          </div>
          <ThemeToggle />
        </header>
        <main className="flex-1 overflow-y-auto px-4 py-6 pb-24 lg:px-8 lg:py-8 lg:pb-8">
          <div className="mb-6 hidden lg:block">
            <h1 className="text-2xl font-bold text-foreground">{TITLES[view]}</h1>
          </div>
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
