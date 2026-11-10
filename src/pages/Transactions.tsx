import { Plus, ReceiptText, SearchX } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Money } from '../components/Money'
import { TransactionFilterBar } from '../components/transactions/TransactionFilterBar'
import { TransactionFormModal } from '../components/transactions/TransactionFormModal'
import { TransactionList, TransactionListSkeleton } from '../components/transactions/TransactionList'
import { Button } from '../components/ui/Button'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Pagination } from '../components/ui/Pagination'
import { Select } from '../components/ui/Select'
import { useCategories } from '../hooks/useCategories'
import { useToast } from '../hooks/useToast'
import { useTransactions } from '../hooks/useTransactions'
import { deleteTransaction } from '../services/transactionService'
import type { TransactionFilters, TransactionSort, TransactionWithCategory } from '../types'
import { formatDate } from '../utils/date'
import { getErrorMessage } from '../utils/errors'
import {
  DEFAULT_FILTERS,
  PAGE_SIZE,
  countActiveFilters,
  parseFilters,
  serializeFilters,
} from '../utils/transactionFilters'

const SORT_OPTIONS: { value: TransactionSort; label: string }[] = [
  { value: 'date_desc', label: 'Mais recentes' },
  { value: 'date_asc', label: 'Mais antigos' },
  { value: 'amount_desc', label: 'Maior valor' },
  { value: 'amount_asc', label: 'Menor valor' },
]

type FormState = { open: false } | { open: true; transaction: TransactionWithCategory | null }

export default function Transactions() {
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = parseFilters(searchParams)
  const { items, total, initialLoading, loading, error, reload } = useTransactions(filters)
  const { categories, byType } = useCategories()

  const [form, setForm] = useState<FormState>({ open: false })
  const [toDelete, setToDelete] = useState<TransactionWithCategory | null>(null)
  const [deleting, setDeleting] = useState(false)
  // Incrementado ao limpar os filtros: recria a barra (e o campo de busca).
  const [filterBarKey, setFilterBarKey] = useState(0)

  const hasActiveFilters = countActiveFilters(filters) > 0

  function updateFilters(changes: Partial<TransactionFilters>) {
    // Forma funcional: a busca com atraso não sobrescreve outros filtros.
    setSearchParams(
      (current) => serializeFilters({ ...parseFilters(current), page: 1, ...changes }),
      { replace: true },
    )
  }

  function clearFilters() {
    setSearchParams((current) =>
      serializeFilters({ ...DEFAULT_FILTERS, sort: parseFilters(current).sort }),
    )
    setFilterBarKey((key) => key + 1)
  }

  // Depois de excluir o último item de uma página, volta para a anterior.
  const lastPage = Math.max(1, Math.ceil(total / PAGE_SIZE))
  useEffect(() => {
    if (!loading && filters.page > lastPage) updateFilters({ page: lastPage })
  })

  async function handleDelete() {
    if (!toDelete) return
    setDeleting(true)
    try {
      await deleteTransaction(toDelete.id)
      toast.success('Lançamento excluído.')
      setToDelete(null)
      reload()
    } catch (err) {
      toast.error(getErrorMessage(err, 'Não foi possível excluir o lançamento.'))
    } finally {
      setDeleting(false)
    }
  }

  const openNew = () => setForm({ open: true, transaction: null })

  // Tecla "N" abre um novo lançamento (fora de campos de texto e modais).
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== 'n' || event.ctrlKey || event.metaKey || event.altKey) return
      const target = event.target as HTMLElement
      if (target.closest('input, textarea, select, [contenteditable], dialog[open]')) return
      if (document.querySelector('dialog[open]')) return
      event.preventDefault()
      setForm({ open: true, transaction: null })
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  let content
  if (error && !loading) {
    content = <ErrorState message={getErrorMessage(error)} onRetry={reload} />
  } else if (initialLoading) {
    content = <TransactionListSkeleton />
  } else if (items.length === 0 && !hasActiveFilters) {
    content = (
      <EmptyState
        icon={ReceiptText}
        title="Nenhum lançamento ainda"
        description="Registre receitas e despesas para acompanhar seu saldo. Comece pelo seu salário ou pelo último gasto que você fez."
        action={
          <Button onClick={openNew}>
            <Plus className="size-4" aria-hidden />
            Adicionar lançamento
          </Button>
        }
      />
    )
  } else if (items.length === 0) {
    content = (
      <EmptyState
        icon={SearchX}
        title="Nenhum lançamento encontrado"
        description="Nenhum lançamento corresponde aos filtros aplicados. Tente outro período ou outra busca."
        action={
          <Button variant="secondary" onClick={clearFilters}>
            Limpar filtros
          </Button>
        }
      />
    )
  } else {
    content = (
      <div className={`space-y-4 transition-opacity duration-150 ${loading ? 'opacity-60' : ''}`}>
        <TransactionList
          items={items}
          sort={filters.sort}
          onEdit={(transaction) => setForm({ open: true, transaction })}
          onDelete={setToDelete}
        />
        <Pagination
          page={filters.page}
          pageSize={PAGE_SIZE}
          total={total}
          onChange={(page) => {
            updateFilters({ page })
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />
      </div>
    )
  }

  return (
    <div className="space-y-5 pb-20 md:pb-0">
      <TransactionFilterBar
        key={filterBarKey}
        filters={filters}
        categories={categories}
        onChange={updateFilters}
        onClear={clearFilters}
      />

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted tabular-nums" aria-live="polite">
          {initialLoading
            ? 'Carregando lançamentos…'
            : total === 1
              ? '1 lançamento'
              : `${total} lançamentos`}
        </p>
        <div className="flex items-center gap-2">
          <Select
            label="Ordenar por"
            hideLabel
            value={filters.sort}
            onChange={(event) => updateFilters({ sort: event.target.value as TransactionSort })}
            options={SORT_OPTIONS}
            className="w-40"
          />
          <Button onClick={openNew} className="max-md:hidden" title="Atalho: N">
            <Plus className="size-4" aria-hidden />
            Novo lançamento
          </Button>
        </div>
      </div>

      {content}

      {/* Celular: botão flutuante ao alcance do polegar */}
      <button
        type="button"
        onClick={openNew}
        aria-label="Novo lançamento"
        className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-float transition-transform active:scale-95 md:hidden"
      >
        <Plus className="size-6" aria-hidden />
      </button>

      <TransactionFormModal
        open={form.open}
        transaction={form.open ? form.transaction : null}
        categories={byType}
        onClose={() => setForm({ open: false })}
        onSaved={({ keepOpen }) => {
          if (!keepOpen) setForm({ open: false })
          reload()
        }}
        onDelete={(transaction) => {
          setForm({ open: false })
          setToDelete(transaction)
        }}
      />

      <ConfirmDialog
        open={toDelete !== null}
        title="Excluir lançamento?"
        confirmLabel="Excluir lançamento"
        loading={deleting}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
        message={
          toDelete && (
            <div className="space-y-3">
              <p>Esta ação não pode ser desfeita.</p>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-background/60 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate font-medium text-content">{toDelete.description}</p>
                  <p className="text-xs tabular-nums">{formatDate(toDelete.date)}</p>
                </div>
                <Money value={toDelete.amount} type={toDelete.type} className="font-semibold" />
              </div>
            </div>
          )
        }
      />
    </div>
  )
}
