interface CategoryTileProps {
  /** Sem nome = lançamento sem categoria (quadrado neutro tracejado). */
  name: string | null | undefined
  color: string | null | undefined
  className?: string
}

/**
 * Quadrado com a inicial da categoria, tingido pela cor dela. A letra usa
 * a cor escurecida para manter contraste mesmo em amarelos e verdes claros.
 */
export function CategoryTile({ name, color, className = 'size-10 text-base' }: CategoryTileProps) {
  if (!name || !color) {
    return (
      <span
        aria-hidden
        className={`inline-flex shrink-0 items-center justify-center rounded-xl border border-dashed border-line-strong font-semibold text-muted ${className}`}
      >
        ?
      </span>
    )
  }

  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-xl font-semibold ${className}`}
      style={{
        backgroundColor: `color-mix(in oklab, ${color} 14%, white)`,
        color: `color-mix(in oklab, ${color} 62%, #0f172a)`,
      }}
    >
      {name.trim().charAt(0).toUpperCase() || '?'}
    </span>
  )
}
