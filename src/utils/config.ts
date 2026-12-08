/**
 * Confere as variáveis do Supabase antes de criar o cliente. Um valor errado
 * (por exemplo a linha inteira do .env colada no campo "Value" do Vercel)
 * derrubava o app no carregamento e deixava a página em branco.
 *
 * Retorna a explicação do problema, ou null se a configuração parece válida.
 */
export function getSupabaseConfigError(url: string | undefined, key: string | undefined): string | null {
  if (!url || !key) {
    return 'As variáveis VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY não foram definidas.'
  }
  if (url.startsWith('VITE_') || key.startsWith('VITE_')) {
    return 'O valor de uma variável começa com o próprio nome (ex.: "VITE_SUPABASE_URL=..."). Informe só o que vem depois do "=".'
  }
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return 'VITE_SUPABASE_URL não é um endereço válido (ex.: https://seu-projeto.supabase.co).'
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return 'VITE_SUPABASE_URL deve começar com https://.'
  }
  if (/\s|["']/.test(key)) {
    return 'VITE_SUPABASE_ANON_KEY tem espaços ou aspas. Informe só a chave.'
  }
  return null
}
