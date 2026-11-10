import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { CategoryWithUsage, PeriodPreset, TransactionFilters, TransactionType } from '../../types'
import { countActiveFilters } from '../../utils/transactionFilters'
import { Input } from '../ui/Input'
import { SegmentedControl } from '../ui/SegmentedControl'
import { Select } from '../ui/Select'

const SEARCH_DELAY_MS = 350

const PERIOD_OPTIONS:{ value: PeriodPreset; label: string }[] = [
  { value: 'all', label: 'Todo o período' },
  { value: 'this_month', label: 'Este mês' },
  { value: 'last_month', label: 'Mês passado' },
  { value: 'last_30_days', label: 'Últimos 30 dias' },
  { value: 'this_year', label: 'Este ano' },
  { value: 'custom', label: 'Personalizado' },
]

interface TransactionFilterBarProps {
  filters: TransactionFilters
  categories: CategoryWithUsage[]
  /** Aplica mudanças nos filtros (a página volta para 1). */
  onChange: (changes: Partial<TransactionFilters>) => void
  onClear: () => void
}

export function TransactionFilterBar({
  filters,
  categories,
  onChange,
  onClear,
}: TransactionFilterBarProps) {
  // O campo tem estado próprio; a busca só é aplicada depois de uma pausa
  // na digitação, sem uma consulta por tecla. Para limpá-lo de fora, o
  // componente pai recria a barra (prop `key`).
  const [search, setSearch] = useState(filters.search)
  const searchTimer = useRef<number | undefined>(undefined)
  const [panelOpen, setPanelOpen] = useState(false)
  const activeCount = countActiveFilters(filters)

  useEffect(() => () => window.clearTimeout(searchTimer.current), [])

  function handleSearch(value: string) {
    setSearch(value)
    window.clearTimeout(searchTimer.current)
    searchTimer.current = window.setTimeout(() => onChange({ search: value }), SEARCH_DELAY_MS)
  }

  // Ao escolher um tipo, a lista de categorias mostra só as daquele tipo.
  const visibleCategories = filters.type
    ? categories.filter((category) => category.type === filters.type)
    : categories
  const categoryOptions = [
    { value: 'none', label: 'Sem categoria' },
    ...visibleCategories.map((category) => ({
      value: category.id,
      label: filters.type ? category.name : `${category.name} (${category.type === 'income' ? 'receita' : 'despesa'})`,
    })),
  ]

  function changeType(type: TransactionType | '') {
    const current = categories.find((category) => category.id === filters.categoryId)
    // Categoria de outro tipo deixaria a lista sempre vazia: limpamos.
    const keepCategory = !type || !current || current.type === type
    onChange({ type, ...(keepCategory ? {} : { categoryId: '' }) })
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input
          label="Buscar lançamentos"
          hideLabel
          type="search"
          placeholder="Buscar pela descrição"
          value={search}
          onChange={(event) => handleSearch(event.target.value)}
          leading={<Search className="size-4" aria-hidden />}
          className="min-w-0 flex-1"
          maxLength={100}
        />
        <button
          type="button"
          onClick={() => setPanelOpen((open) => !open)}
          aria-expanded={panelOpen}
          aria-controls="transaction-filters"
          className="relative inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-content hover:border-line-strong md:hidden"
        >
          <SlidersHorizontal className="size-4" aria-hidden />
          Filtros
          {activeCount - (filters.search ? 1 : 0) > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs text-white tabular-nums">
              {activeCount - (filters.search ? 1 : 0)}
            </span>
          )}
        </button>
      </div>

      <div
        id="transaction-filters"
        className={`flex-wrap items-end gap-2 md:flex ${panelOpen ? 'flex' : 'hidden'}`}
      >
        <SegmentedControl
          label="Tipo"
          value={filters.type}
          onChange={changeType}
          options={[
            { value: '', label: 'Todos' },
            { value: 'expense', label: 'Despesas', activeClassName: 'text-expense-strong' },
            { value: 'income', label: 'Receitas', activeClassName: 'text-income-strong' },
          ]}
        />
        <Select
          label="Categoria"
          hideLabel
          value={filters.categoryId}
          onChange={(event) => onChange({ categoryId: event.target.value })}
          placeholder="Todas as categorias"
          options={categoryOptions}
          className="w-full sm:w-52"
        />
        <Select
          label="Período"
          hideLabel
          value={filters.period}
          onChange={(event) => onChange({ period: event.target.value as PeriodPreset })}
          options={PERIOD_OPTIONS}
          className="w-full sm:w-44"
        />
        {filters.period === 'custom' && (
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <Input
              label="Data inicial"
              hideLabel
              type="date"
              value={filters.startDate}
              max={filters.endDate || undefined}
              onChange={(event) => onChange({ startDate: event.target.value })}
              className="flex-1 sm:w-40"
            />
            <span className="text-sm text-muted">até</span>
            <Input
              label="Data final"
              hideLabel
              type="date"
              value={filters.endDate}
              min={filters.startDate || undefined}
              onChange={(event) => onChange({ endDate: event.target.value })}
              className="flex-1 sm:w-40"
            />
          </div>
        )}
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-muted transition-colors hover:bg-slate-100 hover:text-content"
          >
            <X className="size-4" aria-hidden />
            Limpar filtros
          </button>
        )}
      </div>
    </div>
  )
}
