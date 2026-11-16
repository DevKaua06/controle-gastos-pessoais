import type { FinancialSummary } from '../types'
import { formatCurrency } from './currency'
import { comparisonScale, type ComparisonFooter, type ComparisonRow } from './report'
import { monthRowLabel } from './reportPeriod'

export interface ReportPdfInput {
  /** Rótulo do período (ex.: "novembro de 2026"). */
  periodLabel: string
  /** Texto curto sobre a tabela (ex.: "novembro e os 5 meses anteriores"). */
  comparisonNote: string
  summary: FinancialSummary
  rows: ComparisonRow[]
  footer: ComparisonFooter
  /** Mês destacado (`yyyy-MM-01`), no modo mensal — igual à tela. */
  highlight?: string
  ownerName: string
  fileName: string
}

// Cores do sistema (DESIGN.md) em RGB para o jsPDF.
const NAVY: [number, number, number] = [15, 23, 42]
const CONTENT: [number, number, number] = [30, 41, 59]
const MUTED: [number, number, number] = [100, 116, 139]
const LINE: [number, number, number] = [226, 232, 240]
const INCOME: [number, number, number] = [21, 128, 61]
const EXPENSE: [number, number, number] = [185, 28, 28]
const CHART_INCOME: [number, number, number] = [34, 197, 94]
const CHART_EXPENSE: [number, number, number] = [185, 28, 28]
const PRIMARY: [number, number, number] = [37, 99, 235]
const PRIMARY_SOFT: [number, number, number] = [239, 244, 255]
const TRACK: [number, number, number] = [241, 245, 249]

/**
 * As fontes padrão do PDF não têm o sinal "−" (U+2212) nem os espaços
 * especiais que o Intl usa; troca por equivalentes simples.
 */
function pdfText(text: string): string {
  return text.replace(/−/g, '-').replace(/[  ]/g, ' ')
}

function money(value: number, sign: '' | '+' | '-' = ''): string {
  if (value === 0) return pdfText(formatCurrency(0))
  const prefix = sign || (value < 0 ? '-' : '')
  return pdfText(`${prefix ? `${prefix} ` : ''}${formatCurrency(Math.abs(value))}`)
}

const percent = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })

function change(value: number | null): string {
  // Travessão (não hífen): "sem comparação" não pode parecer sinal de menos.
  if (value === null) return '—'
  const rounded = Math.round(value)
  if (rounded === 0) return '0%'
  return `${rounded > 0 ? '+' : '-'}${percent.format(Math.abs(rounded))}%`
}

/**
 * Gera e baixa o PDF do relatório: cabeçalho, totais e comparação mensal.
 * jsPDF e autotable são importados aqui dentro, sob demanda, para não pesar
 * o carregamento da página.
 */
export async function downloadReportPdf(input: ReportPdfInput): Promise<void> {
  const [{ jsPDF }, { autoTable }] = await Promise.all([import('jspdf'), import('jspdf-autotable')])
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 16

  // Cabeçalho
  doc.setFillColor(...NAVY)
  doc.rect(0, 0, pageWidth, 26, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9)
  doc.text('CONTROLE DE GASTOS PESSOAIS', margin, 11)
  doc.setFontSize(16)
  doc.text(pdfText(`Relatório · ${input.periodLabel}`), margin, 20)

  doc.setTextColor(...MUTED)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  const generatedAt = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date())
  doc.text(pdfText(`${input.ownerName ? `${input.ownerName} · ` : ''}Gerado em ${generatedAt}`), margin, 34)

  // Totais
  const { summary } = input
  autoTable(doc, {
    startY: 40,
    margin: { left: margin, right: margin },
    theme: 'plain',
    head: [['Receitas', 'Despesas', 'Saldo', 'Lançamentos']],
    body: [[
      money(summary.income, summary.income ? '+' : ''),
      money(summary.expenses, summary.expenses ? '-' : ''),
      money(summary.balance),
      String(summary.count),
    ]],
    headStyles: { textColor: MUTED, fontSize: 8, fontStyle: 'normal' },
    bodyStyles: { textColor: CONTENT, fontSize: 13, fontStyle: 'bold' },
    didParseCell: (data) => {
      if (data.section !== 'body') return
      if (data.column.index === 0 && summary.income) data.cell.styles.textColor = INCOME
      if (data.column.index === 1 && summary.expenses) data.cell.styles.textColor = EXPENSE
    },
    tableLineColor: LINE,
    tableLineWidth: 0.2,
  })

  // Comparação mensal
  const afterTotals = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY
  doc.setTextColor(...CONTENT)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.text(pdfText('Comparação mensal'), margin, afterTotals + 12)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(...MUTED)
  doc.text(pdfText(input.comparisonNote), margin, afterTotals + 17)

  const { footer } = input
  const scale = comparisonScale(input.rows)
  autoTable(doc, {
    startY: afterTotals + 21,
    margin: { left: margin, right: margin },
    theme: 'striped',
    head: [['Mês', 'Receitas', 'Despesas', 'Saldo', 'Var. despesas']],
    body: input.rows.map((row) => [
      pdfText(monthRowLabel(row.month)),
      money(row.income, row.income ? '+' : ''),
      money(row.expenses, row.expenses ? '-' : ''),
      money(row.balance),
      change(row.expensesChange),
    ]),
    foot: [[
      pdfText(footer.label),
      money(footer.income, footer.income ? '+' : ''),
      money(footer.expenses, footer.expenses ? '-' : ''),
      money(footer.balance),
      '',
    ]],
    headStyles: { fillColor: NAVY, textColor: [255, 255, 255], fontSize: 9 },
    footStyles: { fillColor: [241, 245, 249], textColor: CONTENT, fontStyle: 'bold', fontSize: 9 },
    bodyStyles: { textColor: CONTENT, fontSize: 9 },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      1: { halign: 'right' },
      2: { halign: 'right' },
      3: { halign: 'right' },
      4: { halign: 'right' },
    },
    didParseCell: (data) => {
      if (data.section === 'head' && data.column.index > 0) data.cell.styles.halign = 'right'
      if (data.section === 'foot' && data.column.index > 0) data.cell.styles.halign = 'right'
      if (data.section === 'foot') {
        if (data.column.index === 1 && footer.income) data.cell.styles.textColor = INCOME
        if (data.column.index === 2 && footer.expenses) data.cell.styles.textColor = EXPENSE
      }
      if (data.section !== 'body') return
      const row = input.rows[data.row.index]
      // Espaço embaixo das células de valor para a barra fina (desenhada abaixo).
      if (data.column.index === 1 || data.column.index === 2) data.cell.styles.cellPadding = { top: 2.2, bottom: 3.6, left: 2, right: 2 }
      if (row.empty) data.cell.styles.textColor = MUTED
      else if (data.column.index === 1 && row.income) data.cell.styles.textColor = INCOME
      else if (data.column.index === 2 && row.expenses) data.cell.styles.textColor = EXPENSE
      else if (data.column.index === 4 && row.expensesChange !== null && Math.round(row.expensesChange) !== 0) {
        data.cell.styles.textColor = row.expensesChange > 0 ? EXPENSE : INCOME
      }
      // Mês escolhido em destaque, como na tela.
      if (row.month === input.highlight) {
        data.cell.styles.fillColor = PRIMARY_SOFT
        data.cell.styles.fontStyle = 'bold'
        if (data.column.index === 0) data.cell.styles.textColor = PRIMARY
      }
    },
    // Barras finas na mesma escala do período (a assinatura da tela).
    didDrawCell: (data) => {
      if (data.section !== 'body' || (data.column.index !== 1 && data.column.index !== 2)) return
      const row = input.rows[data.row.index]
      if (row.empty || scale <= 0) return
      const value = data.column.index === 1 ? row.income : row.expenses
      const barWidth = data.cell.width - 4
      const x = data.cell.x + 2
      const y = data.cell.y + data.cell.height - 2.2
      doc.setFillColor(...TRACK)
      doc.roundedRect(x, y, barWidth, 0.9, 0.45, 0.45, 'F')
      const filled = Math.max((value / scale) * barWidth, value > 0 ? 0.9 : 0)
      if (filled > 0) {
        doc.setFillColor(...(data.column.index === 1 ? CHART_INCOME : CHART_EXPENSE))
        doc.roundedRect(x, y, filled, 0.9, 0.45, 0.45, 'F')
      }
    },
    // Rodapé com numeração em todas as páginas.
    didDrawPage: () => {
      const pageHeight = doc.internal.pageSize.getHeight()
      doc.setFontSize(8)
      doc.setTextColor(...MUTED)
      doc.text(
        pdfText(`Página ${doc.getNumberOfPages()}`),
        pageWidth - margin,
        pageHeight - 8,
        { align: 'right' },
      )
    },
  })

  doc.save(`${input.fileName}.pdf`)
}
