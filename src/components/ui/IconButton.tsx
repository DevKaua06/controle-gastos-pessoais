import type { LucideIcon } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon
  /** Texto para leitores de tela e dica ao passar o mouse. */
  label: string
  tone?: 'default' | 'danger'
}

export function IconButton({
  icon: Icon,
  label,
  tone = 'default',
  className = '',
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={`inline-flex size-9 items-center justify-center rounded-lg text-muted transition-colors disabled:opacity-50 ${
        tone === 'danger'
          ? 'hover:bg-expense-soft hover:text-expense'
          : 'hover:bg-slate-100 hover:text-content'
      } ${className}`}
      {...props}
    >
      <Icon className="size-[1.125rem]" aria-hidden />
    </button>
  )
}
