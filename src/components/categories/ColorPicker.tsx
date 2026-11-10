import { Check, Pipette } from 'lucide-react'
import { CATEGORY_COLORS } from './categoryColors'

interface ColorPickerProps {
  value: string
  onChange: (color: string) => void
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  const isCustom = !CATEGORY_COLORS.includes(value.toLowerCase())

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-content">Cor</legend>
      <div className="flex flex-wrap gap-2">
        {CATEGORY_COLORS.map((color) => {
          const selected = color === value.toLowerCase()
          return (
            <label
              key={color}
              className="relative flex size-9 cursor-pointer items-center justify-center rounded-full ring-offset-2 transition-transform duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary hover:scale-110"
              style={{ backgroundColor: color }}
              title={color}
            >
              <input
                type="radio"
                name="category-color"
                value={color}
                checked={selected}
                onChange={() => onChange(color)}
                className="sr-only"
                aria-label={`Cor ${color}`}
              />
              {selected && <Check className="size-4 text-white" strokeWidth={3} aria-hidden />}
            </label>
          )
        })}

        <label
          className={`relative flex size-9 cursor-pointer items-center justify-center rounded-full border-2 border-dashed transition-transform duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary hover:scale-110 ${
            isCustom ? 'border-transparent' : 'border-line-strong text-muted'
          }`}
          style={isCustom ? { backgroundColor: value } : undefined}
          title="Outra cor"
        >
          <input
            type="color"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="absolute inset-0 cursor-pointer opacity-0"
            aria-label="Escolher outra cor"
          />
          {isCustom ? (
            <Check className="size-4 text-white" strokeWidth={3} aria-hidden />
          ) : (
            <Pipette className="size-4" aria-hidden />
          )}
        </label>
      </div>
    </fieldset>
  )
}
