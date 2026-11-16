import { ChevronLeft, ChevronRight, FileDown, FileSpreadsheet } from 'lucide-react'
import { shiftMonth } from '../../utils/date'
import type { ReportMode, ReportPeriod, ReportRange } from '../../utils/reportPeriod'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { SegmentedControl } from '../ui/SegmentedControl'

interface ReportControlsProps {
  period: ReportPeriod
  range: ReportRange | null
  onChange: (period: ReportPeriod) => void
  onExportCsv: () => void
  onExportPdf: () => void
  exporting: 'csv' | 'pdf' | null
  canExport: boolean
}

const arrowClass =
  'inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-content'

export function ReportControls({
  period,
  range,
  onChange,
  onExportCsv,
  onExportPdf,
  exporting,
  canExport,
}: ReportControlsProps) {
  function changeMode(mode: ReportMode) {
    if (mode === 'custom') {
      // O personalizado começa com o período que estava na tela.
      onChange({ ...period, mode, customStart: range?.start ?? '', customEnd: range?.end ?? '' })
    } else {
      onChange({ ...period, mode })
    }
  }

  function step(amount: number) {
    if (period.mode === 'month') onChange({ ...period, month: shiftMonth(period.month, amount) })
    if (period.mode === 'year') onChange({ ...period, year: period.year + amount })
  }

  return (
    <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <SegmentedControl
          label="Tipo de relatório"
          value={period.mode}
          onChange={changeMode}
          options={[
            { value: 'month', label: 'Mensal' },
            { value: 'year', label: 'Anual' },
            { value: 'custom', label: 'Personalizado' },
          ]}
        />

        {period.mode === 'custom' ? (
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <Input
              label="Data inicial"
              hideLabel
              type="date"
              value={period.customStart}
              max={period.customEnd || undefined}
              onChange={(event) => onChange({ ...period, customStart: event.target.value })}
              className="flex-1 sm:w-40"
            />
            <span className="text-sm text-muted">até</span>
            <Input
              label="Data final"
              hideLabel
              type="date"
              value={period.customEnd}
              min={period.customStart || undefined}
              onChange={(event) => onChange({ ...period, customEnd: event.target.value })}
              className="flex-1 sm:w-40"
            />
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button type="button" className={arrowClass} onClick={() => step(-1)} aria-label="Período anterior">
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <h2
              className="min-w-0 text-lg font-semibold tracking-tight text-content first-letter:uppercase sm:min-w-44 sm:text-center"
              aria-live="polite"
            >
              {range?.label}
            </h2>
            <button type="button" className={arrowClass} onClick={() => step(1)} aria-label="Próximo período">
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <Button
          variant="secondary"
          onClick={onExportCsv}
          loading={exporting === 'csv'}
          disabled={!canExport || exporting !== null}
          className="flex-1 sm:flex-none"
          title="Lançamentos do período, para abrir no Excel ou no Google Planilhas"
        >
          {exporting !== 'csv' && <FileSpreadsheet className="size-4" aria-hidden />}
          Exportar CSV
        </Button>
        <Button
          onClick={onExportPdf}
          loading={exporting === 'pdf'}
          disabled={!canExport || exporting !== null}
          className="flex-1 sm:flex-none"
          title="Totais e comparação mensal, como na tela"
        >
          {exporting !== 'pdf' && <FileDown className="size-4" aria-hidden />}
          Exportar PDF
        </Button>
      </div>
    </div>
  )
}
