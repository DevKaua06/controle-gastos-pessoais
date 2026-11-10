import { supabase } from './supabase'

/** Rota para onde o link de recuperação de senha leva o usuário. */
export const RESET_PASSWORD_PATH = '/redefinir-senha'

/**
 * Indica se a página foi aberta por um link de recuperação de senha.
 * Lido na importação, antes de o cliente do Supabase limpar a URL.
 */
export const openedFromRecoveryLink =
  typeof window !== 'undefined' && /type=recovery/.test(window.location.hash)

export async function signIn(email: string, password: string) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
}

/**
 * Cria a conta. O `name` vai nos metadados: o trigger `handle_new_user`
 * usa esse valor para criar o perfil (e também cria as categorias iniciais).
 * Retorna `needsConfirmation = true` quando o projeto exige confirmar o e-mail.
 */
export async function signUp(name: string, email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name },
      emailRedirectTo: window.location.origin,
    },
  })
  if (error) throw error

  // Com confirmação de e-mail ativa, um e-mail já cadastrado não gera erro
  // (proteção contra enumeração): o usuário volta sem identidades.
  if (data.user && data.user.identities?.length === 0) {
    throw Object.assign(new Error('User already registered'), { code: 'user_already_exists' })
  }

  return { needsConfirmation: !data.session }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function requestPasswordReset(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}${RESET_PASSWORD_PATH}`,
  })
  if (error) throw error
}

export async function updatePassword(password: string) {
  const { error } = await supabase.auth.updateUser({ password })
  if (error) throw error
}
