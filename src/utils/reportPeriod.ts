import { format, parseISO } from 'date-fns'
import {
  formatDate,
  formatMonthLong,
  isISODate,
  monthEndISO,
  monthStartISO,
  parseMonthParam,
  shiftMonth,
  toISODate,
  toMonthParam,
} from './date'

export type ReportMode = 'month' | 'year' | 'custom'

export interface ReportPeriod {
  mode: ReportMode
  /** Primeiro dia do mês (modo mensal). */
  month: Date
  /** Ano (modo anual). */
  year: number
  /** Datas livres `yyyy-MM-dd` (modo personalizado; podem estar vazias). */
  customStart: string
  customEnd: string
}

/** Quantos meses o modo mensal compara (o escolhido e os anteriores). */
export const MONTH_MODE_COMPARISON = 6

const MODE_PARAM: Record<ReportMode, string> = { month: 'mensal', year: 'anual', custom: 'personalizado' }

/** Lê o período da URL (`?modo=mensal&mes=2026-11`, `?modo=anual&ano=2026`, `?modo=personalizado&de=&ate=`). */
export function parseReportPeriod(params: URLSearchParams, today: Date = new Date()): ReportPeriod {
  const modeParam = params.get('modo')
  const mode = (Object.keys(MODE_PARAM) as ReportMode[]).find((key) => MODE_PARAM[key] === modeParam) ?? 'month'
  const year = Number(params.get('ano'))
  const start = params.get('de') ?? ''
  const end = params.get('ate') ?? ''
  return {
    mode,
    month: parseMonthParam(params.get('mes'), today),
    year: Number.isInteger(year) && year >= 1900 && year <= 2999 ? year : today.getFullYear(),
    customStart: isISODate(start) ? start : '',
    customEnd: isISODate(end) ? end : '',
  }
}

export function serializeReportPeriod(period: ReportPeriod): URLSearchParams {
  const params = new URLSearchParams({ modo: MODE_PARAM[period.mode] })
  if (period.mode === 'month') params.set('mes', toMonthParam(period.month))
  if (period.mode === 'year') params.set('ano', String(period.year))
  if (period.mode === 'custom') {
    if (period.customStart) params.set('de', period.customStart)
    if (period.customEnd) params.set('ate', period.customEnd)
  }
  return params
}

export interface ReportRange {
  /** Intervalo do relatório (inclusivo). */
  start: string
  end: string
  /** Intervalo da comparação mensal (no modo mensal, inclui meses anteriores). */
  comparisonStart: string
  comparisonEnd: string
  /** Texto do período (ex.: "novembro de 2026", "2026", "01/09/2026 a 30/11/2026"). */
  label: string
}

/** Intervalos e rótulo do período; `null` se o personalizado estiver incompleto ou invertido. */
export function getReportRange(period: ReportPeriod): ReportRange | null {
  if (period.mode === 'month') {
    const start = monthStartISO(period.month)
    const end = monthEndISO(period.month)
    return {
      start,
      end,
      comparisonStart: monthStartISO(shiftMonth(period.month, -(MONTH_MODE_COMPARISON - 1))),
      comparisonEnd: end,
      label: formatMonthLong(start),
    }
  }
  if (period.mode === 'year') {
    const start = `${period.year}-01-01`
    const end = `${period.year}-12-31`
    return { start, end, comparisonStart: start, comparisonEnd: end, label: String(period.year) }
  }
  const { customStart: start, customEnd: end } = period
  if (!start || !end || start > end) return null
  return {
    start,
    end,
    comparisonStart: start,
    comparisonEnd: end,
    label: `${formatDate(start)} a ${formatDate(end)}`,
  }
}

/** Nome de arquivo seguro para o período (ex.: "relatorio-2026-11"). */
export function reportFileName(period: ReportPeriod, range: ReportRange): string {
  if (period.mode === 'month') return `relatorio-${toMonthParam(period.month)}`
  if (period.mode === 'year') return `relatorio-${period.year}`
  return `relatorio-${range.start}_a_${range.end}`
}

/** Mês curto para rótulos de tabela (ex.: "Nov/2026"). */
export function monthRowLabel(isoMonth: string): string {
  const text = formatMonthLong(isoMonth).replace(' de ', '/')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** Datas padrão do modo personalizado: do início do mês atual até hoje. */
export function defaultCustomRange(today: Date = new Date()) {
  return { customStart: monthStartISO(today), customEnd: toISODate(today) }
}

export function yearOf(isoDate: string): number {
  return Number(format(parseISO(isoDate), 'yyyy'))
}
