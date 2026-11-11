import { describe, expect, it } from 'vitest'
import {
  formatAmountInput,
  formatCurrency,
  formatCurrencyCompact,
  fromCents,
  parseCurrencyInput,
  toCents,
} from './currency'

// Intl usa espaço não separável entre "R$" e o número.
const normalizeSpaces = (text: string) => text.replace(/\s/g, ' ')

describe('formatCurrency', () => {
  it('formata em reais no padrão brasileiro', () => {
    expect(normalizeSpaces(formatCurrency(1234.56))).toBe('R$ 1.234,56')
    expect(normalizeSpaces(formatCurrency(0))).toBe('R$ 0,00')
  })

  it('formata valores negativos', () => {
    expect(normalizeSpaces(formatCurrency(-50))).toBe('-R$ 50,00')
  })
})

describe('formatCurrencyCompact', () => {
  it('abrevia milhares para eixos de gráfico', () => {
    expect(normalizeSpaces(formatCurrencyCompact(5200))).toBe('R$ 5,2 mil')
    expect(normalizeSpaces(formatCurrencyCompact(0))).toBe('R$ 0')
  })
})

describe('formatAmountInput', () => {
  it('formata sem símbolo e volta pelo parser', () => {
    expect(normalizeSpaces(formatAmountInput(1234.5))).toBe('1.234,50')
    expect(parseCurrencyInput(formatAmountInput(1234.5))).toBe(1234.5)
    expect(parseCurrencyInput(formatAmountInput(0.07))).toBe(0.07)
  })
})

describe('toCents / fromCents', () => {
  it('converte sem erro de ponto flutuante', () => {
    expect(toCents(0.1)).toBe(10)
    expect(toCents(19.99)).toBe(1999)
    expect(toCents(1234.56)).toBe(123456)
    expect(fromCents(123456)).toBe(1234.56)
  })
})

describe('parseCurrencyInput', () => {
  it.each([
    ['1.234,56', 1234.56],
    ['1234,5', 1234.5],
    ['1234,56', 1234.56],
    ['R$ 50', 50],
    ['R$ 1.000,00', 1000],
    ['1234.56', 1234.56],
    ['0,99', 0.99],
    ['  42  ', 42],
  ])('"%s" → %d', (input, expected) => {
    expect(parseCurrencyInput(input)).toBe(expected)
  })

  it.each(['', '   ', 'abc', '-5', '1,234', '1.234', '12,345', '1e3', ',5'])(
    '"%s" é inválido',
    (input) => {
      expect(parseCurrencyInput(input)).toBeNull()
    },
  )

  it('aceita zero (a validação de valor > 0 é de quem chama)', () => {
    expect(parseCurrencyInput('0')).toBe(0)
  })
})
