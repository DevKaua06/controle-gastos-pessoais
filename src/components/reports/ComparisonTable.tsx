import { ArrowDownRight, ArrowUpRight, ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { ComparisonFooter, ComparisonRow } from '../../utils/report'
import { comparisonScale } from '../../utils/report'
import { monthRowLabel } from '../../utils/reportPeriod'
import { Money } from '../Money'

interface ComparisonTableProps {
  rows: ComparisonRow[]
  footer: ComparisonFooter
  /** Mês destacado (`yyyy-MM-01`), no modo mensal. */
  highlight?: string
  /** Link para os lançamentos de um mês. */
  linkFor: (month: string) => string
}

const percent = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })

/** Barra fina na escala do período inteiro: a tabela se lê como gráfico. */
function InlineBar({ value, scale, color }: { value: number; scale: number; color: string }) {
  const width = scale > 0 ? Math.max((value / scale) * 100, value > 0 ? 2 : 0) : 0
  return (
    <span aria-hidden className="mt-1.5 block h-1.5 w-full rounded-full bg-slate-100">
      <span className="block h-1.5 rounded-full" style={{ width: `${width}%`, backgroundColor: color }} />
    </span>
  )
}

/** Variação das despesas: subir é ruim (vermelho), cair é bom (verde). */
function ExpensesChange({ value }: { value: number | null }) {
  if (value === null) return <span className="text-muted">—</span>
  const rounded = Math.round(value)
  if (rounded === 0) return <span className="text-muted tabular-nums">0%</span>
  const up = rounded > 0
  const Icon = up ? ArrowUpRight : ArrowDownRight
  return (
    <span
      className={`inline-flex items-center justify-end gap-0.5 font-medium tabular-nums ${up ? 'text-expense-strong' : 'text-income-strong'}`}
      title={up ? 'Despesas maiores que no mês anterior' : 'Despesas menores que no mês anterior'}
    >
      <Icon className="size-3.5" aria-hidden />
      {up ? '+' : '−'}
      {percent.format(Math.abs(rounded))}%
    </span>
  )
}

/** Receitas e despesas lado a lado com as barras (cartões do celular). */
function IncomeExpensePair({
  income,
  expenses,
  scale,
}: {
  income: number
  expenses: number
  scale?: number
}) {
  return (
    <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
      <div>
        <Money value={income} type="income" />
        {scale !== undefined && <InlineBar value={income} scale={scale} color="var(--color-chart-income)" />}
      </div>
      <div className="text-right">
        <Money value={expenses} type="expense" />
        {scale !== undefined && <InlineBar value={expenses} scale={scale} color="var(--color-chart-expense)" />}
      </div>
    </div>
  )
}

export function ComparisonTable({ rows, footer, highlight, linkFor }: ComparisonTableProps) {
  const scale = comparisonScale(rows)

  return (
    <>
      {/* Telas largas (a partir de lg, como em Lançamentos): tabela. A rolagem
          horizontal é só uma rede de segurança para larguras intermediárias. */}
      <div className="hidden overflow-x-auto rounded-2xl border border-line bg-surface shadow-card lg:block">
        <table className="w-full min-w-[40rem] text-sm">
          <caption className="sr-only">Comparação mensal de receitas, despesas e saldo</caption>
          <thead>
            <tr className="border-b border-line bg-background/70 text-left text-xs font-medium tracking-wide whitespace-nowrap text-muted uppercase">
              <th scope="col" className="py-3 pr-3 pl-5 font-medium">Mês</th>
              <th scope="col" className="w-[24%] py-3 pr-3 text-right font-medium">Receitas</th>
              <th scope="col" className="w-[24%] py-3 pr-3 text-right font-medium">Despesas</th>
              <th scope="col" className="py-3 pr-3 text-right font-medium">Saldo</th>
              <th scope="col" className="py-3 pr-5 text-right font-medium">Var. despesas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => {
              const selected = row.month === highlight
              return (
                <tr
                  key={row.month}
                  className={`group transition-colors ${selected ? 'bg-primary-soft' : 'hover:bg-background/70'} ${
                    row.empty && !selected ? 'text-muted' : ''
                  }`}
                  aria-current={selected ? 'date' : undefined}
                >
                  <th scope="row" className="py-3 pr-3 pl-5 text-left font-medium whitespace-nowrap">
                    {row.empty && !selected ? (
                      // Mês vazio não é link: abriria uma lista vazia.
                      <span className="text-muted">{monthRowLabel(row.month)}</span>
                    ) : (
                    <Link
                      to={linkFor(row.month)}
                      className={`inline-flex items-center gap-1 underline decoration-line-strong underline-offset-4 hover:decoration-current ${
                        selected ? 'text-primary' : row.empty ? 'text-muted' : 'text-content'
                      }`}
                      title="Ver os lançamentos deste mês"
                    >
                      {monthRowLabel(row.month)}
                      <ChevronRight
                        className="size-3.5 transition-opacity pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100"
                        aria-hidden
                      />
                    </Link>
                    )}
                  </th>
                  <td className="py-3 pr-3 text-right">
                    <Money value={row.income} type="income" className="font-medium" />
                    {!row.empty && (
                      <InlineBar value={row.income} scale={scale} color="var(--color-chart-income)" />
                    )}
                  </td>
                  <td className="py-3 pr-3 text-right">
                    <Money value={row.expenses} type="expense" className="font-medium" />
                    {!row.empty && (
                      <InlineBar value={row.expenses} scale={scale} color="var(--color-chart-expense)" />
                    )}
                  </td>
                  <td className="py-3 pr-3 text-right font-semibold">
                    <Money value={row.balance} />
                  </td>
                  <td className="py-3 pr-5 text-right">
                    <ExpensesChange value={row.expensesChange} />
                  </td>
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-line-strong bg-background/70 font-semibold">
              <th scope="row" className="py-3 pr-3 pl-5 text-left whitespace-nowrap">{footer.label}</th>
              <td className="py-3 pr-3 text-right"><Money value={footer.income} type="income" /></td>
              <td className="py-3 pr-3 text-right"><Money value={footer.expenses} type="expense" /></td>
              <td className="py-3 pr-3 text-right"><Money value={footer.balance} /></td>
              <td className="py-3 pr-5" />
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Celular e tablet: um bloco por mês */}
      <ul className="space-y-2 lg:hidden">
        {rows.map((row) => {
          const selected = row.month === highlight
          const header = (
            <div className="flex items-center justify-between gap-3">
              <span
                className={`inline-flex items-center gap-1 font-medium ${selected ? 'text-primary' : row.empty ? 'text-muted' : 'text-content'}`}
              >
                {monthRowLabel(row.month)}
                {!row.empty && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
              </span>
              {row.empty ? (
                <span className="text-sm text-muted">Sem lançamentos</span>
              ) : (
                <Money value={row.balance} className="font-semibold" />
              )}
            </div>
          )
          let card: ReactNode
          if (row.empty) {
            // Mês vazio não é link: abriria uma lista vazia.
            card = (
              <div
                aria-current={selected ? 'date' : undefined}
                className={`rounded-2xl border px-4 py-3 ${selected ? 'border-primary/40 bg-primary-soft' : 'border-line bg-surface'}`}
              >
                {header}
              </div>
            )
          } else {
            card = (
              <Link
                to={linkFor(row.month)}
                aria-current={selected ? 'date' : undefined}
                className={`block rounded-2xl border bg-surface px-4 py-3 shadow-card transition-colors ${
                  selected ? 'border-primary/40 bg-primary-soft' : 'border-line active:bg-background'
                }`}
              >
                {header}
                <IncomeExpensePair income={row.income} expenses={row.expenses} scale={scale} />
                <div className="mt-2 flex justify-between text-xs text-muted">
                  <span>Var. despesas</span>
                  <ExpensesChange value={row.expensesChange} />
                </div>
              </Link>
            )
          }
          return <li key={row.month}>{card}</li>
        })}
        <li className="rounded-2xl border border-line-strong bg-background px-4 py-3">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span>{footer.label}</span>
            <Money value={footer.balance} />
          </div>
          <IncomeExpensePair income={footer.income} expenses={footer.expenses} />
        </li>
      </ul>
    </>
  )
}
