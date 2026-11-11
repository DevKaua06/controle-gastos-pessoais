import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import type { ReactNode } from 'react'
import { percentChange } from '../../utils/dashboard'

interface StatCardProps {
  label: string
  value: ReactNode
  current: number
  previous: number
  /** Nome do mês anterior para a comparação (ex.: "outubro"). */
  previousLabel: string
  /** Subir é bom (receitas, saldo) ou ruim (despesas)? */
  higherIsBetter: boolean
  footer?: ReactNode
}

const percent = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })

/** Indicador do mês com a variação em relação ao mês anterior. */
export function StatCard({
  label,
  value,
  current,
  previous,
  previousLabel,
  higherIsBetter,
  footer,
}: StatCardProps) {
  const change = percentChange(current, previous)
  const rounded = change === null ? null : Math.round(change)

  let delta: ReactNode
  if (rounded === null) {
    delta = <span className="text-muted">Sem dados de {previousLabel}</span>
  } else if (rounded === 0) {
    delta = (
      <span className="inline-flex items-center gap-1 text-muted">
        <Minus className="size-3.5" aria-hidden />
        Igual a {previousLabel}
      </span>
    )
  } else {
    const up = rounded > 0
    const good = up === higherIsBetter
    const Icon = up ? ArrowUpRight : ArrowDownRight
    delta = (
      <span
        className={`inline-flex items-center gap-1 font-medium ${good ? 'text-income-strong' : 'text-expense-strong'}`}
      >
        <Icon className="size-3.5" aria-hidden />
        <span className="tabular-nums">
          {up ? '+' : '−'}
          {percent.format(Math.abs(rounded))}%
        </span>
        <span className="font-normal text-muted">vs. {previousLabel}</span>
      </span>
    )
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 shadow-card">
      <p className="text-sm font-medium text-muted">{label}</p>
      <p className="mt-2 text-[1.75rem] leading-tight font-semibold tracking-tight">{value}</p>
      <p className="mt-2 text-sm">{delta}</p>
      {footer && <div className="mt-3 border-t border-line pt-3 text-sm text-muted">{footer}</div>}
    </div>
  )
}
