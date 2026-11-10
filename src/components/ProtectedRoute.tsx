import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { RESET_PASSWORD_PATH } from '../services/authService'
import { FullScreenSpinner } from './ui/Spinner'

/** Estado passado ao login para voltar à página que o usuário tentou abrir. */
export interface RedirectState {
  from?: string
}

/** Só deixa passar usuários autenticados (RNF08). */
export function ProtectedRoute() {
  const { session, loading, passwordRecovery } = useAuth()
  const location = useLocation()

  if (loading) return <FullScreenSpinner />

  if (!session) {
    const state: RedirectState = { from: location.pathname + location.search }
    return <Navigate to="/entrar" replace state={state} />
  }

  // Entrou por um link de recuperação: precisa definir a nova senha primeiro.
  if (passwordRecovery) return <Navigate to={RESET_PASSWORD_PATH} replace />

  return <Outlet />
}
