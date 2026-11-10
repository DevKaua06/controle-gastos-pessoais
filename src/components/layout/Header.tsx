import { Menu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDisplayName } from '../../hooks/useAuth'

interface HeaderProps {
  title: string
  onOpenMenu: () => void
}

export function Header({ title, onOpenMenu }: HeaderProps) {
  const displayName = useDisplayName()
  const initial = displayName.charAt(0).toUpperCase() || '?'

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-white/90 px-4 backdrop-blur sm:px-6">
      <button
        type="button"
        onClick={onOpenMenu}
        className="-ml-1 rounded-lg p-2 text-muted hover:bg-background hover:text-content md:hidden"
        aria-label="Abrir menu"
      >
        <Menu className="size-5" />
      </button>

      <h1 className="flex-1 truncate text-lg font-semibold text-content">{title}</h1>

      <Link
        to="/perfil"
        className="flex items-center gap-2.5 rounded-lg p-1 pr-2 hover:bg-background"
        title="Meu perfil"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
          {initial}
        </span>
        <span className="hidden max-w-40 truncate text-sm font-medium text-content sm:block">
          {displayName}
        </span>
      </Link>
    </header>
  )
}
