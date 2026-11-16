import { CalendarClock, CircleCheck, History, Minus, Pencil, Plus, Trash2 } from 'lucide-react'
import type { Goal } from '../../types'
import { calculateGoalProgress } from '../../utils/calculations'
import { formatCurrency } from '../../utils/currency'
import { formatMonthShort } from '../../utils/date'
import { goalPace } from '../../utils/goal'
import { Money } from '../Money'
import { Button } from '../ui/Button'
import { IconButton } from '../ui/IconButton'
import { ProgressRing } from './ProgressRing'

interface GoalCardProps {
  goal: Goal
  onContribute: (goal: Goal) => void
  onWithdraw: (goal: Goal) => void
  onHistory: (goal: Goal) => void
  onEdit: (goal: Goal) => void
  onDelete: (goal: Goal) => void
}

/** Frase de ritmo: traduz o prazo em quanto guardar por mês. */
function PaceLine({ goal }: { goal: Goal }) {
  const pace = goalPace(goal.target_amount, goal.current_amount, goal.deadline)

  if (pace.completed) {
    return (
      <p className="inline-flex items-center gap-1.5 text-sm font-medium text-income-strong">
        <CircleCheck className="size-4" aria-hidden />
        Meta atingida
      </p>
    )
  }
  if (pace.overdue) {
    return (
      <p className="text-sm text-expense-strong">
        Prazo vencido · faltam <span className="font-semibold tabular-nums">{formatCurrency(pace.remaining)}</span>
      </p>
    )
  }
  if (pace.perMonth !== null && goal.deadline) {
    return (
      <p className="text-sm text-muted">
        Guarde <span className="font-semibold text-content tabular-nums">{formatCurrency(pace.perMonth)}/mês</span>{' '}
        até {formatMonthShort(goal.deadline)}
      </p>
    )
  }
  return (
    <p className="text-sm text-muted">
      Faltam <span className="font-semibold text-content tabular-nums">{formatCurrency(pace.remaining)}</span>
    </p>
  )
}

export function GoalCard({ goal, onContribute, onWithdraw, onHistory, onEdit, onDelete }: GoalCardProps) {
  const { percent } = calculateGoalProgress(goal.current_amount, goal.target_amount)
  const completed = goal.current_amount >= goal.target_amount

  return (
    <article className="group flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-card">
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold text-content">{goal.name}</h3>
            <div className="-mt-1 -mr-1 flex shrink-0 transition-opacity pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100">
              <IconButton icon={Pencil} label={`Editar meta ${goal.name}`} onClick={() => onEdit(goal)} />
              <IconButton icon={Trash2} tone="danger" label={`Excluir meta ${goal.name}`} onClick={() => onDelete(goal)} />
            </div>
          </div>
          <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-muted">
            <CalendarClock className="size-3.5" aria-hidden />
            {goal.deadline ? `Prazo: ${formatMonthShort(goal.deadline)}` : 'Sem prazo'}
          </p>
          <p className="mt-4 text-lg font-semibold tracking-tight">
            <Money value={goal.current_amount} />
            <span className="text-sm font-normal text-muted"> de {formatCurrency(goal.target_amount)}</span>
          </p>
          <div className="mt-1">
            <PaceLine goal={goal} />
          </div>
        </div>
        <ProgressRing percent={percent} completed={completed} />
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
        {!completed && (
          <Button size="sm" onClick={() => onContribute(goal)}>
            <Plus className="size-4" aria-hidden />
            Aporte
          </Button>
        )}
        <Button size="sm" variant="secondary" onClick={() => onWithdraw(goal)} disabled={goal.current_amount <= 0}>
          <Minus className="size-4" aria-hidden />
          Retirar
        </Button>
        <Button size="sm" variant="ghost" onClick={() => onHistory(goal)} className="ml-auto">
          <History className="size-4" aria-hidden />
          Histórico
        </Button>
      </div>
    </article>
  )
}
