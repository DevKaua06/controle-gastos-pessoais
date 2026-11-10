import { LogOut } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useToast } from '../../hooks/useToast'
import { signOut } from '../../services/authService'
import { getErrorMessage } from '../../utils/errors'
import { BRAND_ICON as BrandIcon, NAV_ITEMS } from './navItems'

interface SidebarContentProps {
  /** Chamado ao clicar em um link (fecha o menu no celular). */
  onNavigate?: () => void
}

/** Conteúdo do menu, compartilhado entre a sidebar (desktop) e o drawer (celular). */
export function SidebarContent({ onNavigate }: SidebarContentProps) {
  const toast = useToast()
  const [signingOut, setSigningOut] = useState(false)

  async function handleSignOut() {
    setSigningOut(true)
    try {
      await signOut()
    } catch (error) {
      toast.error(getErrorMessage(error, 'Não foi possível sair. Tente novamente.'))
      setSigningOut(false)
    }
  }

  return (
    <div className="flex h-full flex-col bg-sidebar text-slate-300">
      <div className="flex h-16 items-center gap-2.5 px-5">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
          <BrandIcon className="size-5" aria-hidden />
        </div>
        <span className="text-sm font-semibold tracking-wide text-white">CONTROLE DE GASTOS</span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Menu principal">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'bg-primary text-white' : 'hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon className="size-5 shrink-0" aria-hidden />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/5 hover:text-white disabled:opacity-60"
        >
          <LogOut className="size-5 shrink-0" aria-hidden />
          {signingOut ? 'Saindo...' : 'Sair'}
        </button>
      </div>
    </div>
  )
}

/** Sidebar fixa, visível a partir de telas médias. */
export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 md:block">
      <SidebarContent />
    </aside>
  )
}
