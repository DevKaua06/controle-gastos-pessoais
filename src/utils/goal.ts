import { differenceInCalendarMonths, parseISO, startOfDay } from 'date-fns'
import { fromCents, toCents } from './currency'

export interface GoalPace {
  /** Quanto falta para o valor desejado (0 se já atingiu). */
  remaining: number
  /** Meses até o prazo, contando o mês atual (null sem prazo). */
  monthsLeft: number | null
  /** Quanto guardar por mês para chegar no prazo (null sem prazo ou já atingida). */
  perMonth: number | null
  /** O prazo já passou sem a meta ter sido atingida. */
  overdue: boolean
  completed: boolean
}

/**
 * Ritmo de uma meta até o prazo. O mês atual conta como um mês disponível,
 * então uma meta com prazo neste mês pede o restante todo agora.
 */
export function goalPace(
  target: number,
  current: number,
  deadline: string | null,
  today: Date = new Date(),
): GoalPace {
  const remainingCents = Math.max(toCents(target) - toCents(current), 0)
  const completed = remainingCents === 0
  if (!deadline) {
    return { remaining: fromCents(remainingCents), monthsLeft: null, perMonth: null, overdue: false, completed }
  }

  const due = parseISO(deadline)
  const overdue = !completed && due < startOfDay(today)
  const monthsLeft = Math.max(differenceInCalendarMonths(due, today) + 1, 0)
  const perMonth =
    completed || overdue || monthsLeft === 0
      ? null
      : fromCents(Math.ceil(remainingCents / monthsLeft))

  return { remaining: fromCents(remainingCents), monthsLeft, perMonth, overdue, completed }
}
