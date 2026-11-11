import type { ReactNode } from 'react'

interface PanelProps {
  title: string
  /** Texto curto ao lado do título (ex.: o período). */
  subtitle?: ReactNode
  /** Link ou botão no canto direito do cabeçalho. */
  action?: ReactNode
  children: ReactNode
  className?: string
}

/** Cartão com cabeçalho, usado nas seções do Dashboard. */
export function Panel({ title, subtitle, action, children, className = '' }: PanelProps) {
  return (
    <section
      className={`flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-card ${className}`}
    >
      <header className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-content">{title}</h2>
          {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </header>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  )
}
