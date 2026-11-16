import { ArrowDownLeft, ArrowUpRight, History } from 'lucide-react'
import { useAsyncData } from '../../hooks/useAsyncData'
import { listGoalRecords } from '../../services/goalService'
import type { Goal } from '../../types'
import { formatDate } from '../../utils/date'
import { getErrorMessage } from '../../utils/errors'
import { Money } from '../Money'
import { Modal } from '../ui/Modal'
import { Skeleton } from '../ui/Skeleton'

/** Histórico de aportes e retiradas de uma meta, aberto só quando pedido. */
export function GoalHistoryModal({ goal, onClose }: { goal: Goal | null; onClose: () => void }) {
  return (
    <Modal open={goal !== null} onClose={onClose} title={goal ? `Histórico · ${goal.name}` : 'Histórico'}>
      {goal && <HistoryList goal={goal} />}
    </Modal>
  )
}

function HistoryList({ goal }: { goal: Goal }) {
  // A chave inclui o valor guardado: depois de um aporte o histórico recarrega.
  const { data, error, loading } = useAsyncData(`goal-records:${goal.id}:${goal.current_amount}`, () =>
    listGoalRecords(goal.id),
  )

  if (error && !loading) return <p className="text-sm text-expense-strong">{getErrorMessage(error)}</p>
  if (!data) {
    return (
      <div className="space-y-3" aria-busy="true">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-10" />
        ))}
      </div>
    )
  }
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <History className="mb-2 size-8 text-line-strong" aria-hidden />
        <p className="text-sm font-medium text-content">Nenhum movimento ainda</p>
        <p className="mt-0.5 text-sm text-muted">Os aportes e retiradas desta meta aparecem aqui.</p>
      </div>
    )
  }

  return (
    <ul className="-mx-1 divide-y divide-line">
      {data.map((record) => {
        const contribution = record.type === 'contribution'
        const Icon = contribution ? ArrowDownLeft : ArrowUpRight
        return (
          <li key={record.id} className="flex items-center gap-3 px-1 py-2.5">
            <span
              aria-hidden
              className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                contribution ? 'bg-income-soft text-income-strong' : 'bg-expense-soft text-expense-strong'
              }`}
            >
              <Icon className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-content">{contribution ? 'Aporte' : 'Retirada'}</p>
              <p className="text-xs text-muted tabular-nums">{formatDate(record.created_at)}</p>
            </div>
            <Money
              value={record.amount}
              type={contribution ? 'income' : 'expense'}
              className="text-sm font-semibold"
            />
          </li>
        )
      })}
    </ul>
  )
}
