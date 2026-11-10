import { Pencil, Trash2 } from 'lucide-react'
import type { TransactionSort, TransactionWithCategory } from '../../types'
import { formatDate, formatDayLabel } from '../../utils/date'
import { CategoryTile } from '../categories/CategoryTile'
import { CategoryDot } from '../CategoryDot'
import { Money } from '../Money'
import { IconButton } from '../ui/IconButton'
import { Skeleton } from '../ui/Skeleton'

interface TransactionListProps {
  items: TransactionWithCategory[]
  sort: TransactionSort
  onEdit: (transaction: TransactionWithCategory) => void
  onDelete: (transaction: TransactionWithCategory) => void
}

function CategoryLabel({
  transaction,
  showDot = true,
}: {
  transaction: TransactionWithCategory
  /** No celular o ícone da categoria já aparece à esquerda; sem bolinha. */
  showDot?: boolean
}) {
  const category = transaction.categories
  return (
    <span className="inline-flex min-w-0 items-center gap-2">
      {showDot && <CategoryDot color={category?.color} />}
      <span className={`truncate ${category ? '' : 'text-muted italic'}`}>
        {category?.name ?? 'Sem categoria'}
      </span>
    </span>
  )
}

/** Agrupa por dia, preservando a ordem recebida do banco. */
function groupByDate(items: TransactionWithCategory[]) {
  const groups: { date: string; items: TransactionWithCategory[] }[] = []
  for (const item of items) {
    const last = groups.at(-1)
    if (last && last.date === item.date) last.items.push(item)
    else groups.push({ date: item.date, items: [item] })
  }
  return groups
}

export function TransactionList({ items, sort, onEdit, onDelete }: TransactionListProps) {
  const groupedByDay = sort.startsWith('date')

  return (
    <>
      {/* Telas largas: tabela */}
      <div className="hidden overflow-hidden rounded-2xl border border-line bg-surface shadow-card lg:block">
        <table className="w-full table-fixed text-sm">
          <thead>
            <tr className="border-b border-line bg-background/70 text-left text-xs font-medium tracking-wide text-muted uppercase">
              <th scope="col" className="w-28 py-3 pr-3 pl-5 font-medium">Data</th>
              <th scope="col" className="py-3 pr-3 font-medium">Descrição</th>
              <th scope="col" className="w-40 py-3 pr-3 font-medium xl:w-48">Categoria</th>
              <th scope="col" className="w-36 py-3 pr-2 text-right font-medium">Valor</th>
              <th scope="col" className="w-22 py-3 pr-3"><span className="sr-only">Ações</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((transaction) => (
              <tr
                key={transaction.id}
                className="group transition-colors hover:bg-background/70"
              >
                <td className="py-3 pr-3 pl-5 text-muted tabular-nums">{formatDate(transaction.date)}</td>
                <td className="py-3 pr-3">
                  <button
                    type="button"
                    onClick={() => onEdit(transaction)}
                    className="block max-w-full truncate text-left font-medium text-content hover:text-primary"
                    title={transaction.description}
                  >
                    {transaction.description}
                  </button>
                </td>
                <td className="py-3 pr-3 text-content">
                  <CategoryLabel transaction={transaction} />
                </td>
                <td className="py-3 pr-2 text-right text-[0.9375rem] font-semibold">
                  <Money value={transaction.amount} type={transaction.type} />
                </td>
                <td className="py-2 pr-3">
                  <div className="flex justify-end gap-0.5 transition-opacity pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100">
                    <IconButton
                      icon={Pencil}
                      label={`Editar ${transaction.description}`}
                      onClick={() => onEdit(transaction)}
                    />
                    <IconButton
                      icon={Trash2}
                      tone="danger"
                      label={`Excluir ${transaction.description}`}
                      onClick={() => onDelete(transaction)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Celular e tablet: lista; toque no item para editar */}
      <div className="space-y-4 lg:hidden">
        {(groupedByDay ? groupByDate(items) : [{ date: '', items }]).map((group) => (
          <section key={group.date || 'todos'}>
            {group.date && (
              <h3 className="mb-1.5 px-1 text-xs font-medium tracking-wide text-muted uppercase">
                {formatDayLabel(group.date)}
              </h3>
            )}
            <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
              {group.items.map((transaction) => (
                <li key={transaction.id}>
                  <button
                    type="button"
                    onClick={() => onEdit(transaction)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors active:bg-background"
                  >
                    <CategoryTile
                      name={transaction.categories?.name}
                      color={transaction.categories?.color}
                      className="size-9 text-sm"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-content">
                        {transaction.description}
                      </span>
                      <span className="flex items-center gap-1.5 text-sm text-muted">
                        <CategoryLabel transaction={transaction} showDot={false} />
                        {!groupedByDay && (
                          <span className="shrink-0 tabular-nums">· {formatDate(transaction.date)}</span>
                        )}
                      </span>
                    </span>
                    <Money
                      value={transaction.amount}
                      type={transaction.type}
                      className="text-sm font-semibold"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}

export function TransactionListSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      <div className="hidden border-b border-line bg-background/70 px-5 py-3.5 lg:block">
        <Skeleton className="h-3 w-24" />
      </div>
      <ul className="divide-y divide-line">
        {Array.from({ length: 8 }, (_, index) => (
          <li key={index} className="flex items-center gap-3 px-4 py-3.5 lg:px-5">
            <Skeleton className="size-9 rounded-xl lg:hidden" />
            <Skeleton className="hidden h-3.5 w-20 lg:block" />
            <div className="flex-1 space-y-2 lg:flex lg:items-center lg:gap-6 lg:space-y-0">
              <Skeleton className="h-3.5 w-2/5 lg:w-1/3" />
              <Skeleton className="h-3 w-1/4 lg:w-28" />
            </div>
            <Skeleton className="h-4 w-20" />
          </li>
        ))}
      </ul>
    </div>
  )
}
