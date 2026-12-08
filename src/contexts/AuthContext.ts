import type { Session, User } from '@supabase/supabase-js'
import { createContext } from 'react'
import type { Profile } from '../types'

export interface AuthContextValue {
  session: Session | null
  user: User | null
  profile: Profile | null
  /** true enquanto a sessão inicial ainda está sendo lida. */
  loading: boolean
  /** true quando o usuário entrou por um link de recuperação de senha. */
  passwordRecovery: boolean
  /** true na conta de demonstração pública: o banco recusa qualquer alteração. */
  readOnlyDemo: boolean
  finishPasswordRecovery: () => void
  setProfile: (profile: Profile) => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
