interface ProgressRingProps {
  /** Percentual real (pode passar de 100). */
  percent: number
  completed: boolean
  size?: number
}

const percentFormat = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })

/**
 * Anel de progresso da meta. O arco fica limitado a 100%, mas o número no
 * centro mostra o percentual real (ex.: 120% quando passou do alvo).
 */
export function ProgressRing({ percent, completed, size = 88 }: ProgressRingProps) {
  const stroke = 8
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const shown = Math.min(Math.max(percent, 0), 100)
  const color = completed ? 'var(--color-income-strong)' : 'var(--color-primary)'

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - shown / 100)}
          className="transition-[stroke-dashoffset] duration-500 ease-out"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-base font-semibold text-content tabular-nums">
        {percentFormat.format(percent)}%
      </span>
    </div>
  )
}
