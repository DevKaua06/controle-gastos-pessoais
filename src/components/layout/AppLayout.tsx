import { Suspense, useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Skeleton } from '../ui/Skeleton'
import { DemoBanner } from './DemoBanner'
import { Header } from './Header'
import { MobileNav } from './MobileNav'
import { findNavItem } from './navItems'
import { Sidebar } from './Sidebar'

const APP_NAME = 'Controle de Gastos'

/** Enquanto o código da página é baixado (carregamento sob demanda). */
function PageSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Carregando página">
      <Skeleton className="h-10 w-64" />
      <div className="grid gap-4 sm:grid-cols-3">
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
      </div>
      <Skeleton className="h-72 rounded-2xl" />
    </div>
  )
}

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
        <DemoBanner />
        <main className="mx-auto w-full max-w-6xl p-4 sm:p-6">
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
