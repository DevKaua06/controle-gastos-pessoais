/**
 * Converte erros do Supabase (Auth e PostgREST/Postgres) e de rede em
 * mensagens em português para exibir ao usuário.
 */

export const DEMO_READ_ONLY_MESSAGE =
  'Esta é a conta de demonstração: dá para explorar tudo, mas as alterações não são salvas. Crie sua conta para testar à vontade.'

const AUTH_MESSAGES: Record<string, string> = {
  invalid_credentials: 'E-mail ou senha incorretos.',
  email_not_confirmed: 'Confirme seu e-mail antes de entrar. Verifique sua caixa de entrada.',
  user_already_exists: 'Este e-mail já está cadastrado.',
  email_exists: 'Este e-mail já está cadastrado.',
  weak_password: 'A senha é muito fraca. Use pelo menos 8 caracteres, misturando letras e números.',
  same_password: 'A nova senha deve ser diferente da atual.',
  email_address_invalid: 'Informe um e-mail válido.',
  signup_disabled: 'O cadastro de novos usuários está desativado.',
  over_email_send_rate_limit: 'Muitos e-mails enviados. Aguarde alguns minutos e tente novamente.',
  over_request_rate_limit: 'Muitas tentativas. Aguarde alguns minutos e tente novamente.',
  session_not_found: 'Sua sessão expirou. Entre novamente.',
  session_expired: 'Sua sessão expirou. Entre novamente.',
  refresh_token_not_found: 'Sua sessão expirou. Entre novamente.',
  otp_expired: 'O link expirou ou já foi usado. Solicite um novo.',
}

const POSTGRES_MESSAGES: Record<string, string> = {
  '23505': 'Já existe um registro com esses dados.',
  '23503': 'Operação não permitida: o registro está vinculado a outros dados.',
  '23514': 'Os dados informados não são válidos.',
  '42501': 'Você não tem permissão para esta operação.',
  PGRST116: 'Registro não encontrado.',
  // Erro próprio da migração 003 (conta de demonstração somente leitura).
  DM001: DEMO_READ_ONLY_MESSAGE,
}

const DEFAULT_MESSAGE = 'Ocorreu um erro inesperado. Tente novamente.'

function readString(value: unknown, key: string): string | undefined {
  if (typeof value !== 'object' || value === null) return undefined
  const field = (value as Record<string, unknown>)[key]
  return typeof field === 'string' ? field : undefined
}

export function getErrorMessage(error: unknown, fallback = DEFAULT_MESSAGE): string {
  const code = readString(error, 'code')
  if (code) {
    const known = AUTH_MESSAGES[code] ?? POSTGRES_MESSAGES[code]
    if (known) return known
  }

  const message = readString(error, 'message') ?? ''
  if (/failed to fetch|networkerror|network request failed|load failed/i.test(message)) {
    return 'Sem conexão com o servidor. Verifique sua internet.'
  }
  if (/invalid login credentials/i.test(message)) return AUTH_MESSAGES.invalid_credentials
  if (/email not confirmed/i.test(message)) return AUTH_MESSAGES.email_not_confirmed

  return fallback
}
