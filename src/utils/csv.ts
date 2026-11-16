import type { TransactionWithCategory } from '../types'
import { fromCents, toCents } from './currency'
import { formatDate } from './date'

/**
 * CSV para o Excel em português: separador ";", vírgula decimal e BOM UTF-8
 * (sem o BOM, o Excel mostra "Ã§" no lugar de "ç").
 */
const SEPARATOR = ';'
const BOM = '﻿'

/**
 * Protege um campo de texto: aspas quando necessário e um apóstrofo na
 * frente de conteúdos que o Excel executaria como fórmula (=, +, -, @),
 * evitando injeção de fórmulas a partir de descrições digitadas.
 */
export function csvTextField(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value
  return /[";\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe
}

/** Número com vírgula decimal e sem separador de milhar (ex.: -1234,56). */
export function csvAmount(value: number): string {
  return fromCents(toCents(value)).toFixed(2).replace('.', ',')
}

/** Lançamentos com valor assinado (despesa negativa), prontos para somar na planilha. */
export function buildTransactionsCsv(items: TransactionWithCategory[]): string {
  const header = ['Data', 'Descrição', 'Categoria', 'Tipo', 'Valor (R$)'].join(SEPARATOR)
  const lines = items.map((item) =>
    [
      formatDate(item.date),
      csvTextField(item.description),
      csvTextField(item.categories?.name ?? 'Sem categoria'),
      item.type === 'income' ? 'Receita' : 'Despesa',
      csvAmount(item.type === 'income' ? item.amount : -item.amount),
    ].join(SEPARATOR),
  )
  return BOM + [header, ...lines].join('\r\n') + '\r\n'
}

/** Dispara o download de um arquivo gerado no navegador. */
export function downloadFile(content: BlobPart, fileName: string, mimeType: string) {
  const url = URL.createObjectURL(new Blob([content], { type: mimeType }))
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.append(link)
  link.click()
  link.remove()
  // Dá tempo ao navegador de iniciar o download antes de liberar a memória.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
