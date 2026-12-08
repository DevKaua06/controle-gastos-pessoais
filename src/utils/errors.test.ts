import { describe, expect, it } from 'vitest'
import { getErrorMessage } from './errors'

describe('getErrorMessage', () => {
  it('traduz códigos do Supabase Auth', () => {
    expect(getErrorMessage({ code: 'invalid_credentials', message: 'Invalid login credentials' }))
      .toBe('E-mail ou senha incorretos.')
    expect(getErrorMessage({ code: 'user_already_exists' })).toBe('Este e-mail já está cadastrado.')
  })

  it('traduz códigos do Postgres', () => {
    expect(getErrorMessage({ code: '23505', message: 'duplicate key value' }))
      .toBe('Já existe um registro com esses dados.')
    expect(getErrorMessage({ code: '42501' })).toBe('Você não tem permissão para esta operação.')
  })

  it('explica a recusa da conta de demonstração (DM001)', () => {
    expect(getErrorMessage({ code: 'DM001', message: 'Conta de demonstração: somente leitura.' }))
      .toMatch(/conta de demonstração/)
  })

  it('reconhece falha de rede', () => {
    expect(getErrorMessage(new TypeError('Failed to fetch')))
      .toBe('Sem conexão com o servidor. Verifique sua internet.')
  })

  it('usa a mensagem do texto quando não há código', () => {
    expect(getErrorMessage({ message: 'Email not confirmed' })).toMatch(/Confirme seu e-mail/)
  })

  it('usa o fallback para erros desconhecidos', () => {
    expect(getErrorMessage(null)).toBe('Ocorreu um erro inesperado. Tente novamente.')
    expect(getErrorMessage({ code: 'xyz' }, 'Falhou.')).toBe('Falhou.')
    expect(getErrorMessage('texto')).toBe('Ocorreu um erro inesperado. Tente novamente.')
  })
})
