import type { AppData } from '../types'

function daysAgo(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

function currentMonth(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export function createSampleData(): AppData {
  const now = new Date().toISOString()
  const month = currentMonth()

  return {
    transactions: [
      {
        id: crypto.randomUUID(),
        amount: 18_000_000,
        type: 'income',
        category: 'Lương',
        note: 'Lương tháng',
        date: daysAgo(2),
        createdAt: now,
      },
      {
        id: crypto.randomUUID(),
        amount: 3_500_000,
        type: 'income',
        category: 'Freelance',
        note: 'Dự án website',
        date: daysAgo(5),
        createdAt: now,
      },
      {
        id: crypto.randomUUID(),
        amount: 85_000,
        type: 'expense',
        category: 'Ăn uống',
        note: 'Cà phê & trà sữa',
        date: daysAgo(0),
        createdAt: now,
      },
      {
        id: crypto.randomUUID(),
        amount: 250_000,
        type: 'expense',
        category: 'Ăn uống',
        note: 'Ăn trưa với team',
        date: daysAgo(1),
        createdAt: now,
      },
      {
        id: crypto.randomUUID(),
        amount: 45_000,
        type: 'expense',
        category: 'Di chuyển',
        note: 'Grab đi làm',
        date: daysAgo(1),
        createdAt: now,
      },
      {
        id: crypto.randomUUID(),
        amount: 1_200_000,
        type: 'expense',
        category: 'Hóa đơn',
        note: 'Tiền điện nước',
        date: daysAgo(3),
        createdAt: now,
      },
      {
        id: crypto.randomUUID(),
        amount: 599_000,
        type: 'expense',
        category: 'Mua sắm',
        note: 'Giày thể thao',
        date: daysAgo(4),
        createdAt: now,
      },
      {
        id: crypto.randomUUID(),
        amount: 320_000,
        type: 'expense',
        category: 'Giải trí',
        note: 'Xem phim cuối tuần',
        date: daysAgo(6),
        createdAt: now,
      },
    ],
    budgetGoals: [
      { id: crypto.randomUUID(), category: 'Ăn uống', limit: 3_000_000, month },
      { id: crypto.randomUUID(), category: 'Di chuyển', limit: 800_000, month },
      { id: crypto.randomUUID(), category: 'Mua sắm', limit: 2_000_000, month },
      { id: crypto.randomUUID(), category: 'Giải trí', limit: 1_000_000, month },
    ],
    customCategories: { income: [], expense: [] },
  }
}
