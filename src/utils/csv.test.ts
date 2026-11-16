import { describe, expect, it } from 'vitest'
import type { TransactionWithCategory } from '../types'
import { buildTransactionsCsv, csvAmount, csvTextField } from './csv'

const tx = (overrides: Partial<TransactionWithCategory>): TransactionWithCategory => ({
  id: '1',
  user_id: 'u',
  category_id: 'c',
  description: 'Mercado',
  amount: 100,
  type: 'expense',
  date: '2026-11-08',
  created_at: '',
  updated_at: '',
  categories: { name: 'Alimentação', color: '#000' },
  ...overrides,
})

describe('csvTextField', () => {
  it('deixa texto simples como está', () => {
    expect(csvTextField('Padaria')).toBe('Padaria')
  })

  it('coloca aspas quando há separador, aspas ou quebra de linha', () => {
    expect(csvTextField('Pão; leite')).toBe('"Pão; leite"')
    expect(csvTextField('Loja "Boa"')).toBe('"Loja ""Boa"""')
  })

  it('neutraliza fórmulas (injeção de CSV)', () => {
    expect(csvTextField('=HYPERLINK("x")')).toBe(`"'=HYPERLINK(""x"")"`)
    expect(csvTextField('+55')).toBe("'+55")
    expect(csvTextField('@soma')).toBe("'@soma")
  })
})

describe('csvAmount', () => {
  it('usa vírgula decimal, sem milhar', () => {
    expect(csvAmount(1234.5)).toBe('1234,50')
    expect(csvAmount(-0.1)).toBe('-0,10')
  })
})

describe('buildTransactionsCsv', () => {
  it('gera BOM, cabeçalho e despesas negativas', () => {
    const csv = buildTransactionsCsv([
      tx({}),
      tx({ description: 'Salário', amount: 5200, type: 'income', categories: null, category_id: null }),
    ])
    expect(csv.startsWith('﻿')).toBe(true)
    expect(csv.split('\r\n')).toEqual([
      '﻿Data;Descrição;Categoria;Tipo;Valor (R$)',
      '08/11/2026;Mercado;Alimentação;Despesa;-100,00',
      '08/11/2026;Salário;Sem categoria;Receita;5200,00',
      '',
    ])
  })
})
