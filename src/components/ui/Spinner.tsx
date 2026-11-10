import { LoaderCircle } from 'lucide-react'

interface SpinnerProps {
  className?: string
  label?: string
}

export function Spinner({ className = 'size-5', label = 'Carregando' }: SpinnerProps) {
  return <LoaderCircle className={`animate-spin ${className}`} aria-label={label} role="status" />
}

/** Spinner centralizado ocupando a tela (carregamento da sessão). */
export function FullScreenSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center text-primary">
      <Spinner className="size-8" />
    </div>
  )
}
