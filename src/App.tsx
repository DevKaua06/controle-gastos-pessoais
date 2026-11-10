import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { PublicRoute } from './components/PublicRoute'
import Categories from './pages/Categories'
import ComingSoon from './pages/ComingSoon'
import Dashboard from './pages/Dashboard'
import ForgotPassword from './pages/ForgotPassword'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import Profile from './pages/Profile'
import Register from './pages/Register'
import ResetPassword from './pages/ResetPassword'
import Transactions from './pages/Transactions'
import { RESET_PASSWORD_PATH } from './services/authService'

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
          { path: '/relatorios', element: <ComingSoon feature="Relatórios" /> },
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
