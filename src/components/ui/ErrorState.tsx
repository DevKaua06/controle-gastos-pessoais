import { CloudOff } from 'lucide-react'
import { Button } from './Button'

interface ErrorStateProps {
  message: string
  onRetry: () => void
}

/** Falha ao carregar dados, com a ação para tentar de novo. */
export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center rounded-2xl border border-line bg-surface px-6 py-12 text-center"
    >
      <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-expense-soft text-expense">
        <CloudOff className="size-6" aria-hidden />
      </div>
      <h3 className="text-base font-semibold text-content">Não foi possível carregar</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">{message}</p>
      <Button variant="secondary" className="mt-4" onClick={onRetry}>
        Tentar novamente
      </Button>
    </div>
  )
}
