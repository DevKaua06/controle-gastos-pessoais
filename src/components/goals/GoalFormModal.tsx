import { useId, useState, type FormEvent } from 'react'
import { useToast } from '../../hooks/useToast'
import { createGoal, updateGoal } from '../../services/goalService'
import type { Goal } from '../../types'
import { MAX_AMOUNT, formatAmountInput, parseCurrencyInput } from '../../utils/currency'
import { isISODate } from '../../utils/date'
import { getErrorMessage } from '../../utils/errors'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Modal } from '../ui/Modal'

interface GoalFormModalProps {
  open: boolean
  goal: Goal | null
  onClose: () => void
  onSaved: () => void
}

export function GoalFormModal(props: GoalFormModalProps) {
  const key = props.open ? (props.goal?.id ?? 'nova') : 'fechado'
  return <GoalForm key={key} {...props} />
}

function GoalForm({ open, goal, onClose, onSaved }: GoalFormModalProps) {
  const toast = useToast()
  const formId = useId()
  const editing = goal !== null
  const [name, setName] = useState(goal?.name ?? '')
  const [target, setTarget] = useState(goal ? formatAmountInput(goal.target_amount) : '')
  const [deadline, setDeadline] = useState(goal?.deadline ?? '')
  const [errors, setErrors] = useState<{ name?: string; target?: string; deadline?: string }>({})
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = parseCurrencyInput(target)
    const next: typeof errors = {}
    if (!name.trim()) next.name = 'Dê um nome para a meta.'
    if (parsed === null || parsed <= 0) next.target = 'Informe um valor maior que zero.'
    else if (parsed > MAX_AMOUNT) next.target = 'Valor muito alto.'
    if (deadline && !isISODate(deadline)) next.deadline = 'Data inválida.'
    setErrors(next)
    if (Object.keys(next).length > 0 || parsed === null) return

    setSaving(true)
    try {
      const input = { name: name.trim(), target_amount: parsed, deadline: deadline || null }
      if (editing) await updateGoal(goal.id, input)
      else await createGoal(input)
      toast.success(editing ? 'Meta atualizada.' : 'Meta criada.')
      onSaved()
    } catch (error) {
      toast.error(getErrorMessage(error, 'Não foi possível salvar a meta.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={saving ? () => {} : onClose}
      size="sm"
      title={editing ? 'Editar meta' : 'Nova meta'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" form={formId} loading={saving}>
            {editing ? 'Salvar meta' : 'Criar meta'}
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input
          label="Nome"
          value={name}
          onChange={(event) => setName(event.target.value)}
          error={errors.name}
          maxLength={120}
          placeholder="Ex.: Reserva de emergência"
          autoFocus
        />
        <Input
          label="Valor desejado"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0,00"
          value={target}
          onChange={(event) => setTarget(event.target.value)}
          onBlur={() => {
            const parsed = parseCurrencyInput(target)
            if (parsed !== null && parsed > 0) setTarget(formatAmountInput(parsed))
          }}
          error={errors.target}
          leading={<span className="text-sm font-medium">R$</span>}
          inputClassName="tabular-nums"
        />
        <Input
          label="Prazo (opcional)"
          type="date"
          value={deadline}
          onChange={(event) => setDeadline(event.target.value)}
          error={errors.deadline}
          hint="Com prazo, mostramos quanto guardar por mês para chegar lá."
        />
        {editing && (
          <p className="text-xs text-muted">
            O valor guardado muda só por aportes e retiradas, para manter o histórico correto.
          </p>
        )}
      </form>
    </Modal>
  )
}
