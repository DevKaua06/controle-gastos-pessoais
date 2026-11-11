import {
  addMonths,
  endOfMonth,
  endOfYear,
  format,
  isSameMonth,
  isValid,
  parseISO,
  startOfMonth,
  startOfYear,
  subDays,
  subMonths,
} from 'date-fns'
import { ptBR } from 'date-fns/locale'
import type { PeriodPreset } from '../types'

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

/** Mês no formato da URL do Dashboard (`yyyy-MM`). */
export function toMonthParam(date: Date): string {
  return format(date, 'yyyy-MM')
}

/** Lê `yyyy-MM`; valor inválido ou ausente vira o mês atual. */
export function parseMonthParam(value: string | null, today: Date = new Date()): Date {
  if (value && /^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return parseISO(`${value}-01`)
  return startOfMonth(today)
}

/** true quando `date` cai no mês corrente. */
export function isCurrentMonth(date: Date, today: Date = new Date()): boolean {
  return isSameMonth(date, today)
}

/** Primeiro dia do mês deslocado em `amount` meses (negativo volta). */
export function shiftMonth(date: Date, amount: number): Date {
  return startOfMonth(addMonths(date, amount))
}

/** true quando o texto é uma data `yyyy-MM-dd` válida. */
export function isISODate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && isValid(parseISO(value))
}

/** Ex.: "seg., 9 de nov." — usado nos agrupamentos por dia. */
export function formatDayLabel(isoDate: string): string {
  return format(parseISO(isoDate), "EEE, d 'de' MMM", { locale: ptBR })
}

export interface DateRange {
  start: string | null
  end: string | null
}

/**
 * Intervalo (inclusivo) de um atalho de período. `null` = sem limite.
 * `custom` devolve as datas informadas, ignorando as inválidas.
 */
export function getPeriodRange(
  preset: PeriodPreset,
  custom: { start?: string; end?: string } = {},
  today: Date = new Date(),
): DateRange {
  switch (preset) {
    case 'this_month':
      return { start: monthStartISO(today), end: monthEndISO(today) }
    case 'last_month': {
      const lastMonth = subMonths(today, 1)
      return { start: monthStartISO(lastMonth), end: monthEndISO(lastMonth) }
    }
    case 'last_30_days':
      return { start: toISODate(subDays(today, 29)), end: toISODate(today) }
    case 'this_year':
      return { start: toISODate(startOfYear(today)), end: toISODate(endOfYear(today)) }
    case 'custom':
      return {
        start: custom.start && isISODate(custom.start) ? custom.start : null,
        end: custom.end && isISODate(custom.end) ? custom.end : null,
      }
    case 'all':
      return { start: null, end: null }
  }
}
