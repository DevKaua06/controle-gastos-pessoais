import { ChartPie, Copy, Plus } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BudgetFormModal } from '../components/budgets/BudgetFormModal'
import { BudgetTable } from '../components/budgets/BudgetTable'
import { CategoryDot } from '../components/CategoryDot'
import { MonthNavigator } from '../components/dashboard/MonthNavigator'
import { Money } from '../components/Money'
import { Button } from '../components/ui/Button'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Skeleton } from '../components/ui/Skeleton'
import { useBudgets, type BudgetRow } from '../hooks/useBudgets'
import { useCategories } from '../hooks/useCategories'
import { useToast } from '../hooks/useToast'
import { copyBudgetsFromPreviousMonth, deleteBudget } from '../services/budgetService'
import { sumBudgets } from '../utils/budget'
import { formatMonthLong, isCurrentMonth, parseMonthParam, shiftMonth, toISODate, toMonthParam } from '../utils/date'
import { getErrorMessage } from '../utils/errors'

type FormState =
  | { open: false }
  | { open: true; budget: BudgetRow | null; presetCategoryId?: string }

function monthName(date: Date) {
  return formatMonthLong(toISODate(date)).split(' de ')[0]
}

export default function Budgets() {
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const month = parseMonthParam(searchParams.get('mes'))
  const { rows, previousCount, error, loading, initialLoading, reload } = useBudgets(month)
  const { byType } = useCategories()
  const [form, setForm] = useState<FormState>({ open: false })
  const [toDelete, setToDelete] = useState<BudgetRow | null>(null)
  const [busy, setBusy] = useState<'copy' | 'delete' | null>(null)

  const budgetedIds = new Set(rows.map((row) => row.category_id))
  const unbudgeted = byType.expense.filter((category) => !budgetedIds.has(category.id))
  const totals = sumBudgets(rows)
  const previousName = monthName(shiftMonth(month, -1))

  function goToMonth(next: Date) {
    setSearchParams(isCurrentMonth(next) ? {} : { mes: toMonthParam(next) }, { replace: true })
  }

  async function handleCopy() {
    setBusy('copy')
    try {
      const created = await copyBudgetsFromPreviousMonth(month)
      if (created === 0) toast.info('Todas as categorias do mês anterior já têm orçamento neste mês.')
      else toast.success(`${created} ${created === 1 ? 'limite copiado' : 'limites copiados'} de ${previousName}.`)
      reload()
    } catch (err) {
      toast.error(getErrorMessage(err, 'Não foi possível copiar os limites.'))
    } finally {
      setBusy(null)
    }
  }

  async function handleDelete() {
    if (!toDelete) return
    setBusy('delete')
    try {
      await deleteBudget(toDelete.budget_id)
      toast.success(`Orçamento de ${toDelete.name} excluído.`)
      setToDelete(null)
      reload()
    } catch (err) {
      toast.error(getErrorMessage(err, 'Não foi possível excluir o orçamento.'))
    } finally {
      setBusy(null)
    }
  }

  const canCopy = previousCount > 0
  const openNew = (presetCategoryId?: string) => setForm({ open: true, budget: null, presetCategoryId })

  let body
  if (error && !loading) {
    body = <ErrorState message={getErrorMessage(error)} onRetry={reload} />
  } else if (initialLoading) {
    body = (
      <div className="space-y-5" aria-busy="true" aria-label="Carregando orçamentos">
        <Skeleton className="h-20 rounded-2xl" />
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    )
  } else if (rows.length === 0) {
    body = (
      <EmptyState
        icon={ChartPie}
        title={`Nenhum orçamento em ${monthName(month)}`}
        description={
          canCopy
            ? `Copie os limites de ${previousName} ou defina um limite por categoria de despesa.`
            : 'Defina quanto você quer gastar, no máximo, em cada categoria de despesa neste mês.'
        }
        action={
          <div className="flex flex-wrap justify-center gap-2">
            {canCopy && (
              <Button variant="secondary" onClick={handleCopy} loading={busy === 'copy'}>
                <Copy className="size-4" aria-hidden />
                Copiar de {previousName}
              </Button>
            )}
            <Button onClick={() => openNew()}>
              <Plus className="size-4" aria-hidden />
              Novo orçamento
            </Button>
          </div>
        }
      />
    )
  } else {
    body = (
      <div className={`space-y-5 transition-opacity duration-150 ${loading ? 'opacity-60' : ''}`}>
        <div className="grid grid-cols-3 divide-x divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
          {[
            { label: 'Orçado', value: <Money value={totals.limit} /> },
            { label: 'Gasto', value: <Money value={totals.spent} /> },
            {
              label: 'Restante',
              value: (
                <Money
                  value={totals.available}
                  className={totals.available < 0 ? 'text-expense-strong' : totals.available > 0 ? 'text-income-strong' : ''}
                />
              ),
            },
          ].map((item) => (
            <div key={item.label} className="min-w-0 px-3 py-3.5 sm:px-5 sm:py-4">
              <p className="text-xs text-muted sm:text-sm">{item.label}</p>
              <p className="mt-1 text-sm font-semibold tracking-tight whitespace-nowrap sm:text-xl">{item.value}</p>
            </div>
          ))}
        </div>

        <BudgetTable
          rows={rows}
          totals={totals}
          onEdit={(budget) => setForm({ open: true, budget })}
          onDelete={setToDelete}
        />

        {unbudgeted.length > 0 && (
          <section className="rounded-2xl border border-dashed border-line-strong bg-surface/60 px-5 py-4">
            <h2 className="text-sm font-semibold text-content">Sem orçamento neste mês</h2>
            <p className="mt-0.5 text-sm text-muted">Gastos nessas categorias não têm limite definido.</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {unbudgeted.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => openNew(category.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-content transition-colors hover:border-primary hover:text-primary"
                  >
                    <CategoryDot color={category.color} />
                    {category.name}
                    <span className="text-primary">Definir limite</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <MonthNavigator month={month} onChange={goToMonth} />
        {rows.length > 0 && (
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={handleCopy}
            loading={busy === 'copy'}
            disabled={!canCopy || busy !== null}
            className="flex-1 sm:flex-none"
            title={canCopy ? `Cria neste mês os limites que existiam em ${previousName}` : `${previousName} não tem orçamentos`}
          >
            {busy !== 'copy' && <Copy className="size-4" aria-hidden />}
            Copiar de {previousName}
          </Button>
          <Button onClick={() => openNew()} disabled={unbudgeted.length === 0} className="flex-1 sm:flex-none">
            <Plus className="size-4" aria-hidden />
            Novo orçamento
          </Button>
        </div>
        )}
      </div>

      {body}

      <BudgetFormModal
        open={form.open}
        month={month}
        budget={form.open ? form.budget : null}
        presetCategoryId={form.open ? form.presetCategoryId : undefined}
        available={unbudgeted}
        onClose={() => setForm({ open: false })}
        onSaved={() => {
          setForm({ open: false })
          reload()
        }}
      />

      <ConfirmDialog
        open={toDelete !== null}
        title="Excluir orçamento?"
        confirmLabel="Excluir orçamento"
        loading={busy === 'delete'}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
        message={
          toDelete && (
            <p>
              O limite de <strong className="font-medium text-content">{toDelete.name}</strong> em{' '}
              {monthName(month)} será removido. Os lançamentos não são afetados.
            </p>
          )
        }
      />
    </div>
  )
}
