import { endOfMonth, format, parseISO, startOfMonth } from 'date-fns'
import { ptBR } from 'date-fns/locale'

/**
 * As datas do banco chegam como `yyyy-MM-dd`. Usamos parseISO (hora local)
 * em vez de `new Date(string)`, que interpretaria como UTC e mostraria o
 * dia anterior no fuso do Brasil.
 */
export function formatDate(isoDate: string): string {
  return format(parseISO(isoDate), 'dd/MM/yyyy')
}

/** Ex.: "nov/2026" */
export function formatMonthShort(isoDate: string): string {
  return format(parseISO(isoDate), 'MMM/yyyy', { locale: ptBR })
}

/** Ex.: "novembro de 2026" */
export function formatMonthLong(isoDate: string): string {
  return format(parseISO(isoDate), "MMMM 'de' yyyy", { locale: ptBR })
}

/** Converte um Date para `yyyy-MM-dd` no fuso local. */
export function toISODate(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

export function todayISO(): string {
  return toISODate(new Date())
}

/** Primeiro dia do mês — formato usado na coluna `budgets.month`. */
export function monthStartISO(date: Date = new Date()): string {
  return toISODate(startOfMonth(date))
}

export function monthEndISO(date: Date = new Date()): string {
  return toISODate(endOfMonth(date))
}
