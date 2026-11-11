import type { ReactNode } from 'react'
import { formatCurrency } from '../../utils/currency'

export interface TooltipRow {
  label: string
  value: number
  color: string
}

interface ChartTooltipBoxProps {
  title: ReactNode
  rows: TooltipRow[]
  footer?: ReactNode
}

/**
 * Caixa do tooltip dos gráficos: texto nas cores de texto, a cor da série
 * só no marcador ao lado (a identidade nunca depende só da cor do texto).
 */
export function ChartTooltipBox({ title, rows, footer }: ChartTooltipBoxProps) {
  return (
    <div className="min-w-44 rounded-xl border border-line bg-surface px-3 py-2.5 text-sm shadow-float">
      <p className="mb-1.5 font-medium text-content first-letter:uppercase">{title}</p>
      <ul className="space-y-1">
        {rows.map((row) => (
          <li key={row.label} className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-muted">
              <span aria-hidden className="size-2.5 rounded-sm" style={{ backgroundColor: row.color }} />
              {row.label}
            </span>
            <span className="font-medium text-content tabular-nums">{formatCurrency(row.value)}</span>
          </li>
        ))}
      </ul>
      {footer && <p className="mt-1.5 border-t border-line pt-1.5 text-xs text-muted">{footer}</p>}
    </div>
  )
}
