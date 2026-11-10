interface SkeletonProps {
  className?: string
}

/** Bloco cinza pulsante que ocupa o lugar do conteúdo enquanto carrega. */
export function Skeleton({ className = '' }: SkeletonProps) {
  return <div aria-hidden className={`animate-pulse rounded-md bg-slate-200/70 ${className}`} />
}
