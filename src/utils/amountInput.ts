/** Chỉ giữ chữ số khi người dùng gõ (cho phép dán "1.500.000" hoặc "1,500,000") */
export function sanitizeAmountInput(value: string): string {
  return value.replace(/\D/g, '')
}

export function parseAmount(value: string): number {
  const digits = sanitizeAmountInput(value)
  if (!digits) return 0
  return parseInt(digits, 10)
}

/** Hiển thị số có dấu chấm phân cách hàng nghìn (VN) */
export function formatAmountDisplay(digits: string): string {
  if (!digits) return ''
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}
