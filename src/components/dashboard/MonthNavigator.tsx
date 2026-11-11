import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  formatMonthLong,
  isCurrentMonth,
  parseMonthParam,
  shiftMonth,
  toISODate,
} from '../../utils/date'

interface MonthNavigatorProps {
  month: Date
  onChange: (month: Date) => void
}

const arrowClass =
  'inline-flex size-9 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-content'

export function MonthNavigator({ month, onChange }: MonthNavigatorProps) {
  const label = formatMonthLong(toISODate(month))
  const isCurrent = isCurrentMonth(month)

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className={arrowClass}
        onClick={() => onChange(shiftMonth(month, -1))}
        aria-label="Mês anterior"
      >
        <ChevronLeft className="size-4" aria-hidden />
      </button>
      <h2
        className="min-w-0 text-xl font-semibold tracking-tight text-content first-letter:uppercase sm:min-w-48 sm:text-center sm:text-2xl"
        aria-live="polite"
      >
        {label}
      </h2>
      <button
        type="button"
        className={arrowClass}
        onClick={() => onChange(shiftMonth(month, 1))}
        aria-label="Próximo mês"
      >
        <ChevronRight className="size-4" aria-hidden />
      </button>
      {!isCurrent && (
        <button
          type="button"
          onClick={() => onChange(parseMonthParam(null))}
          className="ml-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary-soft"
        >
          Mês atual
        </button>
      )}
    </div>
  )
}
