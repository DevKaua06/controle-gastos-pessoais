import { ChevronDown } from 'lucide-react'
import { useId, type SelectHTMLAttributes } from 'react'

export interface SelectOption {
  value: string
  label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: SelectOption[]
  placeholder?: string
  error?: string
  /** Mantém o rótulo só para leitores de tela (ex.: barra de filtros). */
  hideLabel?: boolean
}

export function Select({
  label,
  options,
  placeholder,
  error,
  hideLabel = false,
  id,
  className = '',
  ...props
}: SelectProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const errorId = `${selectId}-error`

  return (
    <div className={className}>
      <label
        htmlFor={selectId}
        className={hideLabel ? 'sr-only' : 'mb-1.5 block text-sm font-medium text-content'}
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`h-10 w-full cursor-pointer appearance-none truncate rounded-lg border bg-surface pr-9 pl-3 text-sm text-content transition-colors hover:border-line-strong focus:outline-2 focus:-outline-offset-1 focus:outline-primary ${error ? 'border-expense' : 'border-line'}`}
          {...props}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted"
          aria-hidden
        />
      </div>
      {error && (
        <p id={errorId} className="mt-1 text-xs text-expense">
          {error}
        </p>
      )}
    </div>
  )
}
