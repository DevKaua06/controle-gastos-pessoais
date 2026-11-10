import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { MobileNav } from './MobileNav'
import { findNavItem } from './navItems'
import { Sidebar } from './Sidebar'

const APP_NAME = 'Controle de Gastos'

/** Layout das páginas privadas: sidebar + cabeçalho + conteúdo. */
export function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const title = findNavItem(pathname)?.label ?? 'Página não encontrada'

  useEffect(() => {
    document.title = `${title} · ${APP_NAME}`
  }, [title])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <div className="min-h-screen">
      <Sidebar />
      <MobileNav open={menuOpen} onClose={closeMenu} />

      <div className="md:pl-64">
        <Header title={title} onOpenMenu={() => setMenuOpen(true)} />
        <main className="mx-auto w-full max-w-6xl p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
