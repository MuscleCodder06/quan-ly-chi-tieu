import type { Transaction } from '../types'
import { formatDateVI } from './date'

export function exportMonthToCSV(
  transactions: Transaction[],
  monthLabel: string,
): void {
  const headers = ['Ngày', 'Loại', 'Danh mục', 'Số tiền', 'Ghi chú']
  const rows = transactions.map((t) => [
    formatDateVI(t.date),
    t.type === 'income' ? 'Thu' : 'Chi',
    t.category,
    String(t.amount),
    t.note.replace(/"/g, '""'),
  ])

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(','))
    .join('\n')

  const blob = new Blob(['\uFEFF' + csv], {
    type: 'text/csv;charset=utf-8;',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `bao-cao-${monthLabel}.csv`
  a.click()
  URL.revokeObjectURL(url)
}
