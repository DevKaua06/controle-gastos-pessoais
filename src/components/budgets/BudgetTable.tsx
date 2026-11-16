import { Pencil, Trash2 } from 'lucide-react'
import type { BudgetRow } from '../../hooks/useBudgets'
import { BUDGET_BAR_COLOR, type BudgetTotals } from '../../utils/budget'
import { fromCents, toCents } from '../../utils/currency'
import { CategoryDot } from '../CategoryDot'
import { Money } from '../Money'
import { IconButton } from '../ui/IconButton'
import { BudgetBadge } from './BudgetBadge'

interface BudgetTableProps {
  rows: BudgetRow[]
  totals: BudgetTotals
  onEdit: (row: BudgetRow) => void
  onDelete: (row: BudgetRow) => void
}

/** Barra do gasto em relação ao limite, na cor da situação. */
function UsageBar({ row }: { row: BudgetRow }) {
  return (
    <span aria-hidden className="mt-1.5 block h-1.5 w-full rounded-full bg-slate-100">
      <span
        className="block h-1.5 rounded-full"
        style={{ width: `${Math.min(row.usage, 100)}%`, backgroundColor: BUDGET_BAR_COLOR[row.state] }}
      />
    </span>
  )
}

/** Restante em verde, ou quanto passou em vermelho com "−". */
function Remaining({ value, className = '' }: { value: number; className?: string }) {
  if (value < 0) return <Money value={value} className={`text-expense-strong ${className}`} />
  return <Money value={value} className={`${value > 0 ? 'text-income-strong' : 'text-content'} ${className}`} />
}

const exceeded = (row: BudgetRow) => fromCents(Math.max(toCents(row.spent) - toCents(row.limit_amount), 0))

export function BudgetTable({ rows, totals, onEdit, onDelete }: BudgetTableProps) {
  return (
    <>
      {/* Telas largas: a tabela de cinco colunas rotuladas */}
      <div className="hidden overflow-x-auto rounded-2xl border border-line bg-surface shadow-card lg:block">
        <table className="w-full min-w-[44rem] text-sm">
          <caption className="sr-only">Orçamentos do mês: limite, gasto, restante e situação</caption>
          <thead>
            <tr className="border-b border-line bg-background/70 text-left text-xs font-medium tracking-wide whitespace-nowrap text-muted uppercase">
              <th scope="col" className="py-3 pr-3 pl-5 font-medium">Categoria</th>
              <th scope="col" className="py-3 pr-3 text-right font-medium">Limite</th>
              <th scope="col" className="w-[20%] py-3 pr-3 text-right font-medium">Gasto</th>
              <th scope="col" className="py-3 pr-3 text-right font-medium">Restante</th>
              <th scope="col" className="py-3 pr-3 text-right font-medium">Situação</th>
              <th scope="col" className="w-22 py-3 pr-3"><span className="sr-only">Ações</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row) => (
              <tr key={row.budget_id} className="group transition-colors hover:bg-background/70">
                <th scope="row" className="py-3 pr-3 pl-5 text-left font-medium text-content">
                  <span className="inline-flex items-center gap-2">
                    <CategoryDot color={row.color} />
                    {row.name}
                  </span>
                </th>
                <td className="py-3 pr-3 text-right font-semibold">
                  <Money value={row.limit_amount} />
                </td>
                <td className="py-3 pr-3 text-right">
                  <Money value={row.spent} />
                  <UsageBar row={row} />
                </td>
                <td className="py-3 pr-3 text-right font-semibold">
                  <Remaining value={row.available} />
                </td>
                <td className="py-3 pr-3 text-right">
                  <BudgetBadge state={row.state} exceeded={exceeded(row)} />
                </td>
                <td className="py-2 pr-3">
                  <div className="flex justify-end gap-0.5 transition-opacity pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100">
                    <IconButton icon={Pencil} label={`Editar limite de ${row.name}`} onClick={() => onEdit(row)} />
                    <IconButton
                      icon={Trash2}
                      tone="danger"
                      label={`Excluir orçamento de ${row.name}`}
                      onClick={() => onDelete(row)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-line-strong bg-background/70 font-semibold">
              <th scope="row" className="py-3 pr-3 pl-5 text-left">Total</th>
              <td className="py-3 pr-3 text-right"><Money value={totals.limit} /></td>
              <td className="py-3 pr-3 text-right"><Money value={totals.spent} /></td>
              <td className="py-3 pr-3 text-right"><Remaining value={totals.available} /></td>
              <td colSpan={2} />
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Celular e tablet: um cartão por orçamento, com os mesmos rótulos */}
      <ul className="space-y-2 lg:hidden">
        {rows.map((row) => (
          <li key={row.budget_id} className="rounded-2xl border border-line bg-surface px-4 py-3 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex min-w-0 items-center gap-2 font-medium text-content">
                <CategoryDot color={row.color} />
                <span className="truncate">{row.name}</span>
              </span>
              <BudgetBadge state={row.state} exceeded={exceeded(row)} />
            </div>
            <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
              <div>
                <dt className="text-xs text-muted">Limite</dt>
                <dd className="font-semibold"><Money value={row.limit_amount} /></dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Gasto</dt>
                <dd><Money value={row.spent} /></dd>
              </div>
              <div className="text-right">
                <dt className="text-xs text-muted">Restante</dt>
                <dd className="font-semibold"><Remaining value={row.available} /></dd>
              </div>
            </dl>
            <UsageBar row={row} />
            <div className="mt-2 flex justify-end gap-0.5">
              <IconButton icon={Pencil} label={`Editar limite de ${row.name}`} onClick={() => onEdit(row)} />
              <IconButton icon={Trash2} tone="danger" label={`Excluir orçamento de ${row.name}`} onClick={() => onDelete(row)} />
            </div>
          </li>
        ))}
        <li className="rounded-2xl border border-line-strong bg-background px-4 py-3">
          <dl className="grid grid-cols-3 gap-2 text-sm font-semibold">
            <div>
              <dt className="text-xs font-normal text-muted">Total orçado</dt>
              <dd><Money value={totals.limit} /></dd>
            </div>
            <div>
              <dt className="text-xs font-normal text-muted">Gasto</dt>
              <dd><Money value={totals.spent} /></dd>
            </div>
            <div className="text-right">
              <dt className="text-xs font-normal text-muted">Restante</dt>
              <dd><Remaining value={totals.available} /></dd>
            </div>
          </dl>
        </li>
      </ul>
    </>
  )
}
