interface CategoryDotProps {
  color: string | null | undefined
  className?: string
}

/** Bolinha com a cor da categoria; tracejada quando não há categoria. */
export function CategoryDot({ color, className = 'size-2.5' }: CategoryDotProps) {
  if (!color) {
    return (
      <span
        aria-hidden
        className={`inline-block shrink-0 rounded-full border border-dashed border-line-strong ${className}`}
      />
    )
  }
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 rounded-full ${className}`}
      style={{ backgroundColor: color }}
    />
  )
}
