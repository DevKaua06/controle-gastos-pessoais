import { X } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'

interface ModalProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
  /** Rodapé com os botões de ação. */
  footer?: ReactNode
  /** Largura máxima no desktop. */
  size?: 'sm' | 'md'
}

/**
 * Modal baseado em <dialog>: o navegador cuida do foco, da tecla Esc e de
 * bloquear o conteúdo de fundo. No celular vira uma folha presa à base da
 * tela, ao alcance do polegar.
 */
export function Modal({ open, title, onClose, children, footer, size = 'md' }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        // Clique no fundo escurecido (fora da caixa) fecha o modal.
        if (event.target === dialogRef.current) onClose()
      }}
      className={`flex-col overflow-hidden bg-surface p-0 text-content shadow-float backdrop:bg-sidebar/45 open:flex open:animate-sheet-in max-sm:mx-0 max-sm:mt-auto max-sm:mb-0 max-sm:max-h-[92dvh] max-sm:w-full max-sm:max-w-none max-sm:rounded-t-2xl sm:m-auto sm:max-h-[min(90dvh,48rem)] sm:w-[calc(100%-2rem)] sm:rounded-2xl ${size === 'sm' ? 'sm:max-w-md' : 'sm:max-w-lg'}`}
    >
      <div className="flex shrink-0 items-center justify-between gap-4 px-5 pt-5 pb-3">
        <h2 id={titleId} className="text-lg font-semibold tracking-tight">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="-mr-1.5 rounded-lg p-1.5 text-muted transition-colors hover:bg-background hover:text-content"
          aria-label="Fechar"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-1 pb-5">{children}</div>
      {footer && (
        <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-line bg-background/60 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:flex-row sm:justify-end">
          {footer}
        </div>
      )}
    </dialog>
  )
}
