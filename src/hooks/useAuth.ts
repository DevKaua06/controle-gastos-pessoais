import { use } from 'react'
import { AuthContext } from '../contexts/AuthContext'

export function useAuth() {
  const context = use(AuthContext)
  if (!context) throw new Error('useAuth deve ser usado dentro de <AuthProvider>')
  return context
}

/** Nome para exibição: nome do perfil, depois o dos metadados, depois o e-mail. */
export function useDisplayName(): string {
  const { profile, user } = useAuth()
  const metadataName = user?.user_metadata?.name
  return (
    profile?.name?.trim() ||
    (typeof metadataName === 'string' ? metadataName.trim() : '') ||
    user?.email ||
    ''
  )
}
