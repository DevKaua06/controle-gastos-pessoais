import { useId, useState, type FormEvent } from 'react'
import { useToast } from '../../hooks/useToast'
import type { BudgetRow } from '../../hooks/useBudgets'
import { createBudget, updateBudgetAmount } from '../../services/budgetService'
import type { Category } from '../../types'
import { MAX_AMOUNT, formatAmountInput, parseCurrencyInput } from '../../utils/currency'
import { formatMonthLong, toISODate } from '../../utils/date'
import { getErrorMessage } from '../../utils/errors'
import { CategoryDot } from '../CategoryDot'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Modal } from '../ui/Modal'
import { Select } from '../ui/Select'

interface BudgetFormModalProps {
  open: boolean
  month: Date
  /** Orçamento em edição; sem ele, cria um novo. */
  budget: BudgetRow | null
  /** Categorias de despesa ainda sem orçamento no mês (para criar). */
  available: Category[]
  /** Categoria já escolhida (atalho "Definir limite"). */
  presetCategoryId?: string
  onClose: () => void
  onSaved: () => void
}

export function BudgetFormModal(props: BudgetFormModalProps) {
  // `key` recria o formulário com os valores certos a cada abertura.
  const key = props.open ? (props.budget?.budget_id ?? `novo-${props.presetCategoryId ?? ''}`) : 'fechado'
  return <BudgetForm key={key} {...props} />
}

function BudgetForm({ open, month, budget, available, presetCategoryId, onClose, onSaved }: BudgetFormModalProps) {
  const toast = useToast()
  const formId = useId()
  const editing = budget !== null
  const [categoryId, setCategoryId] = useState(budget?.category_id ?? presetCategoryId ?? '')
  const [amount, setAmount] = useState(budget ? formatAmountInput(budget.limit_amount) : '')
  const [errors, setErrors] = useState<{ category?: string; amount?: string }>({})
  const [saving, setSaving] = useState(false)
  const monthLabel = formatMonthLong(toISODate(month))

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = parseCurrencyInput(amount)
    const next: typeof errors = {}
    if (!editing && !categoryId) next.category = 'Escolha a categoria.'
    if (parsed === null || parsed <= 0) next.amount = 'Informe um limite maior que zero.'
    else if (parsed > MAX_AMOUNT) next.amount = 'Valor muito alto.'
    setErrors(next)
    if (Object.keys(next).length > 0 || parsed === null) return

    setSaving(true)
    try {
      if (editing) await updateBudgetAmount(budget.budget_id, parsed)
      else await createBudget(categoryId, parsed, month)
      toast.success(editing ? 'Limite atualizado.' : 'Orçamento criado.')
      onSaved()
    } catch (error) {
      const code = (error as { code?: string } | null)?.code
      if (code === '23505') setErrors({ category: 'Essa categoria já tem orçamento neste mês.' })
      else toast.error(getErrorMessage(error, 'Não foi possível salvar o orçamento.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={saving ? () => {} : onClose}
      size="sm"
      title={editing ? 'Editar limite' : 'Novo orçamento'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" form={formId} loading={saving}>
            {editing ? 'Salvar limite' : 'Criar orçamento'}
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={handleSubmit} noValidate className="space-y-5">
        <p className="text-sm text-muted first-letter:uppercase">
          Limite de gastos para <strong className="font-medium text-content">{monthLabel}</strong>.
        </p>
        {editing ? (
          <div>
            <span className="mb-1.5 block text-sm font-medium text-content">Categoria</span>
            <span className="inline-flex items-center gap-2 text-sm text-content">
              <CategoryDot color={budget.color} />
              {budget.name}
            </span>
          </div>
        ) : (
          <Select
            label="Categoria de despesa"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            placeholder="Escolha uma categoria"
            options={available.map((category) => ({ value: category.id, label: category.name }))}
            error={errors.category}
          />
        )}
        <Input
          label="Limite do mês"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0,00"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          onBlur={() => {
            const parsed = parseCurrencyInput(amount)
            if (parsed !== null && parsed > 0) setAmount(formatAmountInput(parsed))
          }}
          error={errors.amount}
          leading={<span className="text-sm font-medium">R$</span>}
          inputClassName="h-12! text-xl! font-semibold tabular-nums"
          autoFocus={editing || Boolean(presetCategoryId)}
        />
      </form>
    </Modal>
  )
}
