import { createClient } from '@supabase/supabase-js'
import { getSupabaseConfigError } from '../utils/config'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/**
 * Problema nas variáveis de ambiente, ou null. Com erro, o main.tsx mostra
 * uma tela explicando o problema em vez do app (que ficaria em branco).
 */
export const supabaseConfigError = getSupabaseConfigError(supabaseUrl, supabaseKey)

// Somente a chave pública (anon/publishable) pode ser usada aqui.
// A proteção dos dados é feita pelas políticas RLS no banco.
// Com configuração inválida, o cliente é criado com valores neutros só para
// os módulos carregarem; o app não chega a ser montado.
export const supabase = supabaseConfigError
  ? createClient('http://localhost', 'config-invalida')
  : createClient(supabaseUrl, supabaseKey)
