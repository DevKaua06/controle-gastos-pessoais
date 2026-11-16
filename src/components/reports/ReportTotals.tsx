import type { ReactNode } from 'react'
import type { FinancialSummary } from '../../types'
import { Money } from '../Money'

function Total({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="px-5 py-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-xl font-semibold tracking-tight">{children}</p>
    </div>
  )
}

/** Faixa única com os quatro totais do período. */
export function ReportTotals({ summary }: { summary: FinancialSummary }) {
  return (
    <div className="grid grid-cols-2 divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-card max-lg:[&>*:nth-child(-n+2)]:border-b max-lg:[&>*:nth-child(odd)]:border-r lg:grid-cols-4 lg:divide-x">
      <Total label="Receitas">
        <Money value={summary.income} type="income" />
      </Total>
      <Total label="Despesas">
        <Money value={summary.expenses} type="expense" />
      </Total>
      <Total label="Saldo">
        <Money value={summary.balance} />
      </Total>
      <Total label="Lançamentos">
        <span className="tabular-nums">{summary.count}</span>
      </Total>
    </div>
  )
}
