import { useId, useState, type FormEvent } from 'react'
import { useToast } from '../../hooks/useToast'
import { addGoalRecord } from '../../services/goalService'
import type { FinancialRecordType, Goal } from '../../types'
import { MAX_AMOUNT, formatAmountInput, formatCurrency, parseCurrencyInput } from '../../utils/currency'
import { getErrorMessage } from '../../utils/errors'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Modal } from '../ui/Modal'

interface GoalMovementModalProps {
  goal: Goal | null
  type: FinancialRecordType
  onClose: () => void
  onSaved: () => void
}

export function GoalMovementModal(props: GoalMovementModalProps) {
  const key = props.goal ? `${props.goal.id}-${props.type}` : 'fechado'
  return <GoalMovementForm key={key} {...props} />
}

function GoalMovementForm({ goal, type, onClose, onSaved }: GoalMovementModalProps) {
  const toast = useToast()
  const formId = useId()
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const contribution = type === 'contribution'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!goal) return
    const parsed = parseCurrencyInput(amount)
    if (parsed === null || parsed <= 0) return setError('Informe um valor maior que zero.')
    if (parsed > MAX_AMOUNT) return setError('Valor muito alto.')
    if (!contribution && parsed > goal.current_amount) {
      return setError(`O saldo da meta é ${formatCurrency(goal.current_amount)}.`)
    }
    setError('')

    setSaving(true)
    try {
      await addGoalRecord(goal.id, type, parsed)
      toast.success(contribution ? 'Aporte registrado.' : 'Retirada registrada.')
      onSaved()
    } catch (err) {
      const code = (err as { code?: string } | null)?.code
      // O banco recusa retirada maior que o saldo (current_amount >= 0).
      if (code === '23514') setError('Saldo insuficiente na meta.')
      else toast.error(getErrorMessage(err, 'Não foi possível registrar o movimento.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open={goal !== null}
      onClose={saving ? () => {} : onClose}
      size="sm"
      title={contribution ? 'Novo aporte' : 'Retirar da meta'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" form={formId} loading={saving} variant={contribution ? 'primary' : 'danger'}>
            {contribution ? 'Registrar aporte' : 'Registrar retirada'}
          </Button>
        </>
      }
    >
      {goal && (
        <form id={formId} onSubmit={handleSubmit} noValidate className="space-y-4">
          <p className="text-sm text-muted">
            <strong className="font-medium text-content">{goal.name}</strong> · guardado{' '}
            <span className="font-medium text-content tabular-nums">{formatCurrency(goal.current_amount)}</span> de{' '}
            <span className="tabular-nums">{formatCurrency(goal.target_amount)}</span>
          </p>
          <Input
            label={contribution ? 'Valor do aporte' : 'Valor da retirada'}
            inputMode="decimal"
            autoComplete="off"
            placeholder="0,00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            onBlur={() => {
              const parsed = parseCurrencyInput(amount)
              if (parsed !== null && parsed > 0) setAmount(formatAmountInput(parsed))
            }}
            error={error}
            hint={contribution ? undefined : 'O valor sai da meta; não vira um lançamento.'}
            leading={<span className="text-sm font-medium">R$</span>}
            inputClassName={`h-12! text-xl! font-semibold tabular-nums ${contribution ? 'text-income-strong' : 'text-expense-strong'}`}
            autoFocus
          />
        </form>
      )}
    </Modal>
  )
}
