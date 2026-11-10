import { Pencil, Plus, Tags, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { CategoryFormModal } from '../components/categories/CategoryFormModal'
import { CategoryTile } from '../components/categories/CategoryTile'
import { Button } from '../components/ui/Button'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { IconButton } from '../components/ui/IconButton'
import { SegmentedControl } from '../components/ui/SegmentedControl'
import { Skeleton } from '../components/ui/Skeleton'
import { useCategories } from '../hooks/useCategories'
import { useToast } from '../hooks/useToast'
import { deleteCategory } from '../services/categoryService'
import type { CategoryWithUsage, TransactionType } from '../types'
import { getErrorMessage } from '../utils/errors'

type FormState = { open: false } | { open: true; category: CategoryWithUsage | null }

function usageLabel(count: number): string {
  if (count === 0) return 'Nenhum lançamento'
  return count === 1 ? '1 lançamento' : `${count} lançamentos`
}

export default function Categories() {
  const toast = useToast()
  const { byType, loading, error, reload } = useCategories()
  const [type, setType] = useState<TransactionType>('expense')
  const [form, setForm] = useState<FormState>({ open: false })
  const [toDelete, setToDelete] = useState<CategoryWithUsage | null>(null)
  const [deleting, setDeleting] = useState(false)

  const list = byType[type]

  async function handleDelete() {
    if (!toDelete) return
    setDeleting(true)
    try {
      await deleteCategory(toDelete.id)
      toast.success(`Categoria "${toDelete.name}" excluída.`)
      setToDelete(null)
      reload()
    } catch (err) {
      toast.error(getErrorMessage(err, 'Não foi possível excluir a categoria.'))
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          label="Tipo de categoria"
          value={type}
          onChange={setType}
          options={[
            {
              value: 'expense',
              label: (
                <>
                  Despesas
                  <span className="tabular-nums text-muted">{loading ? '' : byType.expense.length}</span>
                </>
              ),
            },
            {
              value: 'income',
              label: (
                <>
                  Receitas
                  <span className="tabular-nums text-muted">{loading ? '' : byType.income.length}</span>
                </>
              ),
            },
          ]}
        />
        <Button onClick={() => setForm({ open: true, category: null })}>
          <Plus className="size-4" aria-hidden />
          Nova categoria
        </Button>
      </div>

      {error && !loading ? (
        <ErrorState message={getErrorMessage(error)} onRetry={reload} />
      ) : loading ? (
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
          {Array.from({ length: 6 }, (_, index) => (
            <li key={index} className="flex items-center gap-3 px-4 py-3.5">
              <Skeleton className="size-10 rounded-xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
            </li>
          ))}
        </ul>
      ) : list.length === 0 ? (
        <EmptyState
          icon={Tags}
          title={`Nenhuma categoria de ${type === 'expense' ? 'despesa' : 'receita'}`}
          description="Categorias organizam seus lançamentos e alimentam os gráficos e orçamentos."
          action={
            <Button onClick={() => setForm({ open: true, category: null })}>
              <Plus className="size-4" aria-hidden />
              Criar categoria
            </Button>
          }
        />
      ) : (
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
          {list.map((category) => (
            <li
              key={category.id}
              className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-background/70"
            >
              <CategoryTile name={category.name} color={category.color} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-content">{category.name}</p>
                <p className="text-sm text-muted tabular-nums">
                  {usageLabel(category.transaction_count)}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-0.5 transition-opacity pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100">
                <IconButton
                  icon={Pencil}
                  label={`Editar ${category.name}`}
                  onClick={() => setForm({ open: true, category })}
                />
                <IconButton
                  icon={Trash2}
                  tone="danger"
                  label={`Excluir ${category.name}`}
                  onClick={() => setToDelete(category)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}

      <CategoryFormModal
        open={form.open}
        category={form.open ? form.category : null}
        defaultType={type}
        onClose={() => setForm({ open: false })}
        onSaved={() => {
          setForm({ open: false })
          reload()
        }}
      />

      <ConfirmDialog
        open={toDelete !== null}
        title="Excluir categoria?"
        confirmLabel="Excluir categoria"
        loading={deleting}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
        message={
          toDelete && (
            <div className="space-y-2">
              <p>
                A categoria <strong className="font-medium text-content">{toDelete.name}</strong> será
                excluída permanentemente.
              </p>
              {toDelete.transaction_count > 0 && (
                <p>
                  {toDelete.transaction_count === 1
                    ? 'O lançamento vinculado a ela continuará existindo, '
                    : `Os ${toDelete.transaction_count} lançamentos vinculados a ela continuarão existindo, `}
                  mas ficarão <strong className="font-medium text-content">sem categoria</strong>.
                </p>
              )}
              {toDelete.type === 'expense' && (
                <p>Os orçamentos definidos para ela também serão excluídos.</p>
              )}
            </div>
          )
        }
      />
    </div>
  )
}
