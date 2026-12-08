import { describe, expect, it } from 'vitest'
import { getSupabaseConfigError } from './config'

const URL_OK = 'https://abcdefghijklmnopqrst.supabase.co'
const KEY_OK = 'sb_publishable_abc123'

describe('getSupabaseConfigError', () => {
  it('aceita uma configuração válida', () => {
    expect(getSupabaseConfigError(URL_OK, KEY_OK)).toBeNull()
    expect(getSupabaseConfigError('http://localhost:54321', 'eyJhbGciOi.xyz.abc')).toBeNull()
  })

  it('acusa variáveis ausentes', () => {
    expect(getSupabaseConfigError(undefined, KEY_OK)).toMatch(/não foram definidas/)
    expect(getSupabaseConfigError(URL_OK, '')).toMatch(/não foram definidas/)
  })

  it('acusa a linha do .env colada inteira no valor', () => {
    expect(getSupabaseConfigError(`VITE_SUPABASE_URL=${URL_OK}`, KEY_OK)).toMatch(/depois do "="/)
    expect(getSupabaseConfigError(URL_OK, `VITE_SUPABASE_ANON_KEY=${KEY_OK}`)).toMatch(/depois do "="/)
  })

  it('acusa endereço inválido ou sem http(s)', () => {
    expect(getSupabaseConfigError('abcdefghijklmnopqrst.supabase.co', KEY_OK)).toMatch(/não é um endereço válido/)
    expect(getSupabaseConfigError('ftp://exemplo.com', KEY_OK)).toMatch(/https:\/\//)
  })

  it('acusa chave com espaços ou aspas', () => {
    expect(getSupabaseConfigError(URL_OK, `"${KEY_OK}"`)).toMatch(/espaços ou aspas/)
    expect(getSupabaseConfigError(URL_OK, `${KEY_OK} `)).toMatch(/espaços ou aspas/)
  })
})
