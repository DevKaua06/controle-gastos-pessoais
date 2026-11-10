import { X } from 'lucide-react'
import { useEffect } from 'react'
import { SidebarContent } from './Sidebar'

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

/** Menu lateral em gaveta para telas pequenas (seção 15.4). */
export function MobileNav({ open, onClose }: MobileNavProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-40 md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 bg-sidebar/60" onClick={onClose} aria-hidden />
      <div className="absolute inset-y-0 left-0 w-72 max-w-[85%] shadow-xl">
        <SidebarContent onNavigate={onClose} />
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-3 rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
          aria-label="Fechar menu"
        >
          <X className="size-5" />
        </button>
      </div>
    </div>
  )
}
