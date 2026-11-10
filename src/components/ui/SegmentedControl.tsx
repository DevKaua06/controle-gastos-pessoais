import type { ReactNode } from 'react'

export interface SegmentOption<T extends string> {
  value: T
  label: ReactNode
  /** Classe aplicada quando a opção está selecionada (ex.: cor de receita). */
  activeClassName?: string
}

interface SegmentedControlProps<T extends string> {
  value: T
  options: SegmentOption<T>[]
  onChange: (value: T) => void
  label: string
  size?: 'sm' | 'md'
  fullWidth?: boolean
}

/** Grupo de opções exclusivas (rádio) com aparência de abas compactas. */
export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  label,
  size = 'md',
  fullWidth = false,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`inline-flex rounded-lg bg-slate-100 p-1 ${fullWidth ? 'flex w-full' : ''}`}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
        event.preventDefault()
        const index = options.findIndex((option) => option.value === value)
        const step = event.key === 'ArrowRight' ? 1 : -1
        const next = options[(index + step + options.length) % options.length]
        onChange(next.value)
        const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]')
        buttons[options.indexOf(next)]?.focus()
      }}
    >
      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md font-medium whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 ${
              size === 'sm' ? 'h-7 px-2.5 text-xs' : 'h-8 px-3 text-sm'
            } ${fullWidth ? 'flex-1' : ''} ${
              selected
                ? `bg-surface shadow-card ${option.activeClassName ?? 'text-content'}`
                : 'text-muted hover:text-content'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
