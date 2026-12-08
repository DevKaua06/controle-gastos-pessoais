import type { Session } from '@supabase/supabase-js'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { openedFromRecoveryLink } from '../services/authService'
import { getProfile, isReadOnlyDemo } from '../services/profileService'
import { supabase } from '../services/supabase'
import type { Profile } from '../types'
import { AuthContext, type AuthContextValue } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [passwordRecovery, setPasswordRecovery] = useState(openedFromRecoveryLink)
  // Guardado junto com o id do dono: ao sair ou trocar de conta, o perfil
  // antigo deixa de valer sem precisar limpar o estado.
  const [loadedProfile, setLoadedProfile] = useState<Profile | null>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    // Importante: não chamar outras funções do Supabase com await dentro
    // deste callback (pode travar o cliente). Só atualizamos o estado.
    const { data } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession)
      if (event === 'PASSWORD_RECOVERY') setPasswordRecovery(true)
      if (event === 'SIGNED_OUT') setPasswordRecovery(false)
    })

    return () => data.subscription.unsubscribe()
  }, [])

  // Mesmo esquema do perfil: vale só para a conta que o carregou.
  const [demoFlag, setDemoFlag] = useState<{ userId: string; readOnly: boolean } | null>(null)

  const userId = session?.user.id
  const profile = loadedProfile && loadedProfile.id === userId ? loadedProfile : null
  const readOnlyDemo = demoFlag !== null && demoFlag.userId === userId && demoFlag.readOnly

  useEffect(() => {
    if (!userId) return
    let active = true
    getProfile(userId)
      .then((result) => {
        if (active) setLoadedProfile(result)
      })
      .catch(() => {
        // Sem perfil o app continua funcionando; o nome cai no e-mail.
      })
    isReadOnlyDemo()
      .then((readOnly) => {
        if (active) setDemoFlag({ userId, readOnly })
      })
      .catch(() => {
        // Sem a informação, o banco continua recusando as alterações da demo.
      })
    return () => {
      active = false
    }
  }, [userId])

  const finishPasswordRecovery = useCallback(() => setPasswordRecovery(false), [])

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      loading,
      passwordRecovery,
      readOnlyDemo,
      finishPasswordRecovery,
      setProfile: setLoadedProfile,
    }),
    [session, profile, loading, passwordRecovery, readOnlyDemo, finishPasswordRecovery],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
