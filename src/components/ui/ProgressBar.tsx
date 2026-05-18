export function ProgressBar({
  percent,
  colorClass = 'bg-emerald-500',
  showLabel = true,
}: {
  percent: number
  colorClass?: string
  showLabel?: boolean
}) {
  const clamped = Math.min(100, Math.max(0, percent))
  return (
    <div className="w-full">
      {showLabel && (
        <div className="mb-1 flex justify-between text-xs text-muted">
          <span>Đã chi</span>
          <span>{clamped}%</span>
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted-bg">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorClass}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}
