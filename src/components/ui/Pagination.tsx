import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  page: number
  pageSize: number
  total: number
  onChange: (page: number) => void
}

export function Pagination({ page, pageSize, total, onChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  if (totalPages <= 1) return null

  const from = (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)
  const buttonClass =
    'inline-flex h-9 items-center gap-1 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-content transition-colors hover:border-line-strong hover:bg-background disabled:pointer-events-none disabled:opacity-45'

  return (
    <nav aria-label="Paginação" className="flex items-center justify-between gap-3">
      <p className="text-sm text-muted tabular-nums">
        {from}–{to} de {total}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className={buttonClass}
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
        >
          <ChevronLeft className="size-4" aria-hidden />
          Anterior
        </button>
        <span className="hidden text-sm text-muted tabular-nums sm:inline">
          Página {page} de {totalPages}
        </span>
        <button
          type="button"
          className={buttonClass}
          onClick={() => onChange(page + 1)}
          disabled={page >= totalPages}
        >
          Próxima
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>
    </nav>
  )
}
