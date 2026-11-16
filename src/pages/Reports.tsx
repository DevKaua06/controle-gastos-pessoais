import { parseISO } from 'date-fns'
import { CalendarRange, FileText } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CategoryRanking } from '../components/reports/CategoryRanking'
import { ComparisonTable } from '../components/reports/ComparisonTable'
import { ReportControls } from '../components/reports/ReportControls'
import { ReportTotals } from '../components/reports/ReportTotals'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Skeleton } from '../components/ui/Skeleton'
import { useDisplayName } from '../hooks/useAuth'
import { useReport } from '../hooks/useReport'
import { useToast } from '../hooks/useToast'
import { listAllTransactionsInRange } from '../services/transactionService'
import { buildTransactionsCsv, downloadFile } from '../utils/csv'
import { monthEndISO, monthStartISO } from '../utils/date'
import { getErrorMessage } from '../utils/errors'
import { buildComparisonRows, summarizeRows } from '../utils/report'
import {
  MONTH_MODE_COMPARISON,
  getReportRange,
  parseReportPeriod,
  reportFileName,
  serializeReportPeriod,
  type ReportPeriod,
} from '../utils/reportPeriod'
import { DEFAULT_FILTERS, serializeFilters } from '../utils/transactionFilters'

function monthTransactionsLink(isoMonth: string) {
  const date = parseISO(isoMonth)
  const params = serializeFilters({
    ...DEFAULT_FILTERS,
    period: 'custom',
    startDate: monthStartISO(date),
    endDate: monthEndISO(date),
  })
  return `/lancamentos?${params.toString()}`
}

function ReportSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Carregando o relatório">
      <Skeleton className="h-24 rounded-2xl" />
      <div className="grid gap-5 lg:grid-cols-3">
        <Skeleton className="h-96 rounded-2xl lg:col-span-2" />
        <Skeleton className="h-96 rounded-2xl" />
      </div>
    </div>
  )
}

export default function Reports() {
  const toast = useToast()
  const ownerName = useDisplayName()
  const [searchParams, setSearchParams] = useSearchParams()
  const period = parseReportPeriod(searchParams)
  const range = getReportRange(period)
  const { data, error, loading, initialLoading, reload } = useReport(range)
  const [exporting, setExporting] = useState<'csv' | 'pdf' | null>(null)

  function changePeriod(next: ReportPeriod) {
    setSearchParams(serializeReportPeriod(next), { replace: true })
  }

  const rows = data ? buildComparisonRows(data.monthly) : []
  const footer = summarizeRows(rows, period.mode === 'month' ? 'average' : 'total')
  const highlight = period.mode === 'month' && range ? range.start : undefined
  const comparisonNote =
    period.mode === 'month' && range
      ? `${range.label.charAt(0).toUpperCase()}${range.label.slice(1)} e os ${MONTH_MODE_COMPARISON - 1} meses anteriores`
      : 'Todos os meses do período'
  const hasData = Boolean(data && data.summary.count > 0)

  async function exportCsv() {
    if (!range) return
    setExporting('csv')
    try {
      const items = await listAllTransactionsInRange(range.start, range.end)
      downloadFile(buildTransactionsCsv(items), `${reportFileName(period, range)}.csv`, 'text/csv;charset=utf-8')
      toast.success(`CSV com ${items.length} ${items.length === 1 ? 'lançamento' : 'lançamentos'} gerado.`)
    } catch (err) {
      toast.error(getErrorMessage(err, 'Não foi possível gerar o CSV.'))
    } finally {
      setExporting(null)
    }
  }

  async function exportPdf() {
    if (!range || !data) return
    setExporting('pdf')
    try {
      const { downloadReportPdf } = await import('../utils/reportPdf')
      await downloadReportPdf({
        periodLabel: range.label,
        comparisonNote,
        summary: data.summary,
        rows,
        footer,
        highlight,
        ownerName,
        fileName: reportFileName(period, range),
      })
      toast.success('PDF gerado.')
    } catch (err) {
      toast.error(getErrorMessage(err, 'Não foi possível gerar o PDF.'))
    } finally {
      setExporting(null)
    }
  }

  let body
  if (!range) {
    body = (
      <EmptyState
        icon={CalendarRange}
        title="Escolha o período"
        description="Informe a data inicial e a final (a inicial não pode ser depois da final) para montar o relatório."
      />
    )
  } else if (error && !loading) {
    body = <ErrorState message={getErrorMessage(error)} onRetry={reload} />
  } else if (initialLoading || !data) {
    body = <ReportSkeleton />
  } else if (!hasData && period.mode !== 'month') {
    // Ano ou intervalo sem nada: um aviso só, em vez de 12 linhas zeradas.
    body = (
      <EmptyState
        icon={CalendarRange}
        title={`Nenhum lançamento em ${range.label}`}
        description="Escolha outro período ou registre lançamentos para ver o relatório."
        action={
          <Link
            to="/lancamentos"
            className="inline-flex h-10 items-center rounded-lg border border-line bg-surface px-4 text-sm font-medium text-content transition-colors hover:border-line-strong hover:bg-background"
          >
            Ir para Lançamentos
          </Link>
        }
      />
    )
  } else {
    body = (
      <div className={`space-y-5 transition-opacity duration-150 ${loading ? 'opacity-60' : ''}`}>
        <ReportTotals summary={data.summary} />
        {!hasData && (
          <p className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-muted">
            Nenhum lançamento em {range.label}.
            {period.mode === 'month' ? ' A tabela mostra os meses anteriores para comparação.' : ''}
          </p>
        )}
        <div className="grid items-start gap-5 xl:grid-cols-3">
          <section className="min-w-0 space-y-2 xl:col-span-2">
            <div className="flex flex-col gap-0.5 px-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
              <h2 className="text-base font-semibold text-content">Comparação mensal</h2>
              <p className="text-sm text-muted">{comparisonNote}</p>
            </div>
            <ComparisonTable
              rows={rows}
              footer={footer}
              highlight={highlight}
              linkFor={monthTransactionsLink}
            />
          </section>
          <aside className="space-y-6 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <CategoryRanking title="Despesas por categoria" type="expense" totals={data.expenseCategories} />
            <div className="border-t border-line" />
            <CategoryRanking title="Receitas por categoria" type="income" totals={data.incomeCategories} />
          </aside>
        </div>
        <p className="flex items-center gap-2 text-xs text-muted">
          <FileText className="size-3.5" aria-hidden />
          O PDF traz os totais e a comparação mensal desta tela; o CSV traz todos os lançamentos do período.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <ReportControls
        period={period}
        range={range}
        onChange={changePeriod}
        onExportCsv={exportCsv}
        onExportPdf={exportPdf}
        exporting={exporting}
        canExport={Boolean(range && data && hasData)}
      />
      {body}
    </div>
  )
}
