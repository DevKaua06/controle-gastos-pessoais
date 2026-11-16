import { lazy } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { PublicRoute } from './components/PublicRoute'
import ForgotPassword from './pages/ForgotPassword'
import Login from './pages/Login'
import Register from './pages/Register'
import ResetPassword from './pages/ResetPassword'
import { RESET_PASSWORD_PATH } from './services/authService'

// Telas de acesso entram no pacote inicial (primeira tela de quem chega).
// As páginas internas são baixadas sob demanda; o AppLayout mostra um
// esqueleto enquanto carregam (Suspense em volta do <Outlet>).
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Transactions = lazy(() => import('./pages/Transactions'))
const Categories = lazy(() => import('./pages/Categories'))
const Reports = lazy(() => import('./pages/Reports'))
const Profile = lazy(() => import('./pages/Profile'))
const ComingSoon = lazy(() => import('./pages/ComingSoon'))
const NotFound = lazy(() => import('./pages/NotFound'))

const router = createBrowserRouter([
  {
    // Somente para quem NÃO está logado.
    element: <PublicRoute />,
    children: [
      { path: '/entrar', element: <Login /> },
      { path: '/cadastro', element: <Register /> },
      { path: '/esqueci-senha', element: <ForgotPassword /> },
    ],
  },
  // Acessível com a sessão temporária criada pelo link de recuperação.
  { path: RESET_PASSWORD_PATH, element: <ResetPassword /> },
  {
    // Somente para quem está logado.
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <Dashboard /> },
          { path: '/lancamentos', element: <Transactions /> },
          { path: '/categorias', element: <Categories /> },
          { path: '/relatorios', element: <Reports /> },
          { path: '/orcamentos', element: <ComingSoon feature="Orçamentos" /> },
          { path: '/metas', element: <ComingSoon feature="Metas" /> },
          { path: '/perfil', element: <Profile /> },
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
