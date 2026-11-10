import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import type { RedirectState } from './ProtectedRoute'
import { FullScreenSpinner } from './ui/Spinner'

/** Páginas de login/cadastro: quem já está logado vai direto para o app. */
export function PublicRoute() {
  const { session, loading } = useAuth()
  const location = useLocation()

  if (loading) return <FullScreenSpinner />

  if (session) {
    const from = (location.state as RedirectState | null)?.from
    return <Navigate to={from && from.startsWith('/') ? from : '/'} replace />
  }

  return <Outlet />
}
