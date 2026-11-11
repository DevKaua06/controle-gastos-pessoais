const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatCurrency(value: number): string {
  return brl.format(value)
}

const plainAmount = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** Valor para preencher um campo editável, sem "R$" (ex.: "1.234,56"). */
export function formatAmountInput(value: number): string {
  return plainAmount.format(value)
}

const compactBrl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  notation: 'compact',
  maximumFractionDigits: 1,
})

/** Valor curto para eixos de gráfico (ex.: "R$ 5,2 mil"). */
export function formatCurrencyCompact(value: number): string {
  return compactBrl.format(value)
}

/** Maior valor aceito por `numeric(12,2)`. */
export const MAX_AMOUNT = 9_999_999_999.99

/** Converte reais para centavos inteiros, evitando erros de ponto flutuante. */
export function toCents(value: number): number {
  return Math.round(value * 100)
}

export function fromCents(cents: number): number {
  return cents / 100
}

/**
 * Interpreta um valor digitado pelo usuário no padrão brasileiro
 * ("1.234,56", "1234,5", "R$ 50") ou com ponto decimal ("1234.56").
 * Retorna `null` quando o texto não é um valor monetário válido.
 */
export function parseCurrencyInput(input: string): number | null {
  const cleaned = input.replace(/[R$\s]/g, '')
  if (!cleaned) return null

  const normalized = cleaned.includes(',')
    ? cleaned.replace(/\./g, '').replace(',', '.')
    : cleaned

  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null

  const value = Number(normalized)
  return Number.isFinite(value) ? value : null
}
