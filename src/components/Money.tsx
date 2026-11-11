import type { TransactionType } from '../types'
import { formatCurrency } from '../utils/currency'

interface MoneyProps {
  value: number
  /** Com tipo, mostra sinal (+/−) e a cor de receita ou despesa. */
  type?: TransactionType
  className?: string
}

/**
 * Valor em reais com algarismos de largura fixa (as colunas alinham).
 * Receita e despesa não dependem só da cor: o sinal também muda.
 */
export function Money({ value, type, className = '' }: MoneyProps) {
  const formatted = formatCurrency(Math.abs(value))
  // Zero é neutro: sem sinal e sem cor de receita/despesa.
  const typed = value === 0 ? undefined : type
  const sign = typed === 'income' ? '+' : typed === 'expense' ? '−' : value < 0 ? '−' : ''
  const color =
    typed === 'income' ? 'text-income-strong' : typed === 'expense' ? 'text-expense-strong' : ''

  return (
    <span className={`tabular-nums whitespace-nowrap ${color} ${className}`}>
      {sign && <span aria-hidden>{sign} </span>}
      <span className="sr-only">
        {typed === 'income' ? 'Receita de ' : typed === 'expense' ? 'Despesa de ' : value < 0 ? 'menos ' : ''}
      </span>
      {formatted}
    </span>
  )
}
