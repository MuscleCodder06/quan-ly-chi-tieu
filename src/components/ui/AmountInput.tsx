import {
  formatAmountDisplay,
  sanitizeAmountInput,
} from '../../utils/amountInput'

interface AmountInputProps {
  value: string
  onChange: (rawDigits: string) => void
  placeholder?: string
  className?: string
  id?: string
}

/** Ô nhập tiền VNĐ — gõ số bất kỳ, tự format 1.500.000 */
export function AmountInput({
  value,
  onChange,
  placeholder = 'VD: 1500000',
  className = '',
  id,
}: AmountInputProps) {
  const display = formatAmountDisplay(value)

  return (
    <input
      id={id}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      value={display}
      onChange={(e) => onChange(sanitizeAmountInput(e.target.value))}
      placeholder={placeholder}
      className={className}
    />
  )
}
