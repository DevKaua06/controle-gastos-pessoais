import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no arquivo .env',
  )
}

// Somente a chave pública (anon/publishable) pode ser usada aqui.
// A proteção dos dados é feita pelas políticas RLS no banco.
export const supabase = createClient(supabaseUrl, supabaseKey)
