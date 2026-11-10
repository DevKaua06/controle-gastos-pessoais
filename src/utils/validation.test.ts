import { describe, expect, it } from 'vitest'
import { isValidEmail, validatePassword, validatePasswordConfirmation } from './validation'

describe('isValidEmail', () => {
  it.each(['ana@exemplo.com', 'a.b+c@dominio.com.br', '  ana@exemplo.com  '])('"%s" é válido', (email) => {
    expect(isValidEmail(email)).toBe(true)
  })

  it.each(['', 'ana', 'ana@', 'ana@exemplo', '@exemplo.com', 'a na@exemplo.com'])(
    '"%s" é inválido',
    (email) => {
      expect(isValidEmail(email)).toBe(false)
    },
  )
})

describe('validatePassword', () => {
  it('aceita senha com 8+ caracteres, letras e números', () => {
    expect(validatePassword('senha123')).toBeUndefined()
  })

  it('rejeita senha vazia, curta ou sem letras/números', () => {
    expect(validatePassword('')).toBe('Informe a senha.')
    expect(validatePassword('abc12')).toMatch(/pelo menos 8/)
    expect(validatePassword('somenteletras')).toMatch(/letras e números/)
    expect(validatePassword('12345678')).toMatch(/letras e números/)
  })
})

describe('validatePasswordConfirmation', () => {
  it('compara as senhas', () => {
    expect(validatePasswordConfirmation('senha123', 'senha123')).toBeUndefined()
    expect(validatePasswordConfirmation('senha123', 'senha124')).toBe('As senhas não coincidem.')
    expect(validatePasswordConfirmation('senha123', '')).toBe('Confirme a senha.')
  })
})
