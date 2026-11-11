import { ReceiptText } from 'lucide-react'
import type { TransactionWithCategory } from '../../types'
import { formatDate } from '../../utils/date'
import { CategoryTile } from '../categories/CategoryTile'
import { Money } from '../Money'

export function RecentTransactions({ items }: { items: TransactionWithCategory[] }) {
  if (items.length === 0) {
    return (
      <div className="flex h-full min-h-40 flex-col items-center justify-center text-center">
        <ReceiptText className="mb-2 size-8 text-line-strong" aria-hidden />
        <p className="text-sm font-medium text-content">Nenhum lançamento neste mês</p>
      </div>
    )
  }

  return (
    <ul className="-mx-2 divide-y divide-line">
      {items.map((transaction) => (
        <li key={transaction.id} className="flex items-center gap-3 px-2 py-2.5">
          <CategoryTile
            name={transaction.categories?.name}
            color={transaction.categories?.color}
            className="size-9 text-sm"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-content">{transaction.description}</p>
            <p className="truncate text-xs text-muted">
              <span className="tabular-nums">{formatDate(transaction.date)}</span>
              {' · '}
              {transaction.categories?.name ?? 'Sem categoria'}
            </p>
          </div>
          <Money value={transaction.amount} type={transaction.type} className="text-sm font-semibold" />
        </li>
      ))}
    </ul>
  )
}
