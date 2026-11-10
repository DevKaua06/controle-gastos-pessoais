export const MIN_PASSWORD_LENGTH = 8

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

/** Retorna a mensagem de erro da senha, ou `undefined` se ela for válida. */
export function validatePassword(password: string): string | undefined {
  if (!password) return 'Informe a senha.'
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `A senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`
  }
  if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
    return 'A senha deve ter letras e números.'
  }
  return undefined
}

/** Retorna a mensagem de erro da confirmação, ou `undefined` se ela bater. */
export function validatePasswordConfirmation(
  password: string,
  confirmation: string,
): string | undefined {
  if (!confirmation) return 'Confirme a senha.'
  if (password !== confirmation) return 'As senhas não coincidem.'
  return undefined
}
