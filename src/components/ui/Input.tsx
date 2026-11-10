import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'

interface InputProps extends ComponentPropsWithRef<'input'> {
  label: string
  error?: string
  hint?: ReactNode
  /** Mantém o rótulo só para leitores de tela. */
  hideLabel?: boolean
  /** Ícone ou texto fixo à esquerda do campo (ex.: lupa, "R$"). */
  leading?: ReactNode
  inputClassName?: string
}

export function Input({
  label,
  error,
  hint,
  hideLabel = false,
  leading,
  id,
  className = '',
  inputClassName = '',
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        className={hideLabel ? 'sr-only' : 'mb-1.5 block text-sm font-medium text-content'}
      >
        {label}
      </label>
      <div className="relative">
        {leading && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted">
            {leading}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? messageId : undefined}
          className={`h-10 w-full rounded-lg border bg-surface px-3 text-sm text-content transition-colors placeholder:text-muted hover:border-line-strong focus:outline-2 focus:-outline-offset-1 focus:outline-primary disabled:cursor-not-allowed disabled:bg-background disabled:text-muted ${error ? 'border-expense' : 'border-line'} ${leading ? 'pl-9' : ''} ${inputClassName}`}
          {...props}
        />
      </div>
      {error ? (
        <p id={messageId} className="mt-1 text-xs text-expense">
          {error}
        </p>
      ) : (
        hint && (
          <p id={messageId} className="mt-1 text-xs text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  )
}
