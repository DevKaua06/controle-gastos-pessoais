import { ArrowDownLeft, ArrowUpRight, Trash2 } from 'lucide-react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { useToast } from '../../hooks/useToast'
import { createTransaction, updateTransaction } from '../../services/transactionService'
import type { CategoryWithUsage, TransactionType, TransactionWithCategory } from '../../types'
import { MAX_AMOUNT, formatAmountInput, parseCurrencyInput } from '../../utils/currency'
import { isISODate, todayISO } from '../../utils/date'
import { getErrorMessage } from '../../utils/errors'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Modal } from '../ui/Modal'
import { SegmentedControl } from '../ui/SegmentedControl'
import { Select } from '../ui/Select'

interface TransactionFormModalProps {
  open: boolean
  /** Lançamento em edição; sem ele, o formulário cria um novo. */
  transaction: TransactionWithCategory | null
  categories: Record<TransactionType, CategoryWithUsage[]>
  onClose: () => void
  /** Chamado após salvar. `keepOpen` = "Salvar e adicionar outro". */
  onSaved: (options: { keepOpen: boolean }) => void
  onDelete: (transaction: TransactionWithCategory) => void
}

export function TransactionFormModal(props: TransactionFormModalProps) {
  // `key` recria o formulário com os valores certos a cada abertura.
  const formKey = props.open ? (props.transaction?.id ?? 'novo') : 'fechado'
  return <TransactionForm key={formKey} {...props} />
}

interface FieldErrors {
  amount?: string
  description?: string
  date?: string
}

function TransactionForm({
  open,
  transaction,
  categories,
  onClose,
  onSaved,
  onDelete,
}: TransactionFormModalProps) {
  const toast = useToast()
  const formId = useId()
  const amountRef = useRef<HTMLInputElement>(null)
  const editing = transaction !== null

  const [type, setType] = useState<TransactionType>(transaction?.type ?? 'expense')
  const [amount, setAmount] = useState(transaction ? formatAmountInput(transaction.amount) : '')
  const [description, setDescription] = useState(transaction?.description ?? '')
  const [categoryId, setCategoryId] = useState(transaction?.category_id ?? '')
  const [date, setDate] = useState(transaction?.date ?? todayISO())
  const [errors, setErrors] = useState<FieldErrors>({})
  const [saving, setSaving] = useState<'save' | 'save-another' | null>(null)

  function changeType(next: TransactionType) {
    setType(next)
    // A categoria precisa ser do mesmo tipo do lançamento (regra do banco).
    setCategoryId('')
  }

  function validate() {
    const parsed = parseCurrencyInput(amount)
    const next: FieldErrors = {}
    if (parsed === null || parsed <= 0) next.amount = 'Informe um valor maior que zero.'
    else if (parsed > MAX_AMOUNT) next.amount = 'Valor muito alto.'
    if (!description.trim()) next.description = 'Informe uma descrição.'
    if (!isISODate(date)) next.date = 'Informe uma data válida.'
    setErrors(next)
    return Object.keys(next).length === 0 ? parsed : null
  }

  async function submit(keepOpen: boolean) {
    const parsed = validate()
    if (parsed === null) return

    const input = {
      type,
      amount: parsed,
      description: description.trim(),
      category_id: categoryId || null,
      date,
    }

    setSaving(keepOpen ? 'save-another' : 'save')
    try {
      if (editing) await updateTransaction(transaction.id, input)
      else await createTransaction(input)
      toast.success(editing ? 'Lançamento atualizado.' : 'Lançamento adicionado.')
      onSaved({ keepOpen })
      if (keepOpen) {
        // Mantém tipo, categoria e data: o próximo do extrato costuma ser parecido.
        setAmount('')
        setDescription('')
        setErrors({})
        amountRef.current?.focus()
      }
    } catch (error) {
      toast.error(getErrorMessage(error, 'Não foi possível salvar o lançamento.'))
    } finally {
      setSaving(null)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void submit(false)
  }

  const categoryOptions = categories[type].map((category) => ({
    value: category.id,
    label: category.name,
  }))
  // Lançamento antigo cuja categoria não está mais na lista (não deve ocorrer,
  // mas não perdemos o vínculo por isso).
  if (categoryId && !categoryOptions.some((option) => option.value === categoryId)) {
    categoryOptions.unshift({ value: categoryId, label: transaction?.categories?.name ?? 'Categoria atual' })
  }

  const busy = saving !== null

  return (
    <Modal
      open={open}
      onClose={busy ? () => {} : onClose}
      title={editing ? 'Editar lançamento' : 'Novo lançamento'}
      footer={
        <>
          {editing && (
            <Button
              variant="danger-ghost"
              className="sm:mr-auto"
              onClick={() => onDelete(transaction)}
              disabled={busy}
            >
              <Trash2 className="size-4" aria-hidden />
              Excluir
            </Button>
          )}
          <Button variant="secondary" onClick={onClose} disabled={busy}>
            Cancelar
          </Button>
          {!editing && (
            <Button
              variant="secondary"
              onClick={() => void submit(true)}
              loading={saving === 'save-another'}
              disabled={busy}
              className="max-sm:hidden"
              title="Atalho: Ctrl + Enter"
            >
              Salvar e adicionar outro
            </Button>
          )}
          <Button type="submit" form={formId} loading={saving === 'save'} disabled={busy}>
            {editing ? 'Salvar alterações' : 'Salvar lançamento'}
          </Button>
        </>
      }
    >
      <form
        id={formId}
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
        onKeyDown={(event) => {
          // Ctrl/Cmd+Enter: salva e já prepara o próximo (lançamento em lote).
          if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && !editing && !busy) {
            event.preventDefault()
            void submit(true)
          }
        }}
      >
        <SegmentedControl
          label="Tipo do lançamento"
          value={type}
          onChange={changeType}
          fullWidth
          options={[
            {
              value: 'expense',
              label: (
                <>
                  <ArrowUpRight className="size-4" aria-hidden />
                  Despesa
                </>
              ),
              activeClassName: 'text-expense-strong',
            },
            {
              value: 'income',
              label: (
                <>
                  <ArrowDownLeft className="size-4" aria-hidden />
                  Receita
                </>
              ),
              activeClassName: 'text-income-strong',
            },
          ]}
        />

        <Input
          ref={amountRef}
          label="Valor"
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
          inputClassName={`h-14! text-2xl! font-semibold tabular-nums tracking-tight ${
            type === 'income' ? 'text-income-strong' : 'text-expense-strong'
          }`}
          autoFocus={!editing}
        />

        <Input
          label="Descrição"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          error={errors.description}
          maxLength={255}
          placeholder={type === 'expense' ? 'Ex.: Mercado do mês' : 'Ex.: Salário de novembro'}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Categoria"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            placeholder="Sem categoria"
            options={categoryOptions}
          />
          <Input
            label="Data"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            error={errors.date}
          />
        </div>
      </form>
    </Modal>
  )
}
