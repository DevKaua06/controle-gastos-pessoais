import { Plus, Target, Trophy } from 'lucide-react'
import { useState } from 'react'
import { GoalCard } from '../components/goals/GoalCard'
import { GoalFormModal } from '../components/goals/GoalFormModal'
import { GoalHistoryModal } from '../components/goals/GoalHistoryModal'
import { GoalMovementModal } from '../components/goals/GoalMovementModal'
import { Button } from '../components/ui/Button'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { SegmentedControl } from '../components/ui/SegmentedControl'
import { Skeleton } from '../components/ui/Skeleton'
import { useAsyncData } from '../hooks/useAsyncData'
import { useToast } from '../hooks/useToast'
import { deleteGoal, listGoals } from '../services/goalService'
import type { FinancialRecordType, Goal } from '../types'
import { formatCurrency } from '../utils/currency'
import { getErrorMessage } from '../utils/errors'

type Tab = 'active' | 'completed'
type FormState = { open: false } | { open: true; goal: Goal | null }

export default function Goals() {
  const toast = useToast()
  const { data, error, loading, reload } = useAsyncData('goals', listGoals)
  const [tab, setTab] = useState<Tab>('active')
  const [form, setForm] = useState<FormState>({ open: false })
  const [movement, setMovement] = useState<{ goal: Goal; type: FinancialRecordType } | null>(null)
  const [history, setHistory] = useState<Goal | null>(null)
  const [toDelete, setToDelete] = useState<Goal | null>(null)
  const [deleting, setDeleting] = useState(false)

  const goals = data ?? []
  const active = goals.filter((goal) => goal.current_amount < goal.target_amount)
  const completed = goals.filter((goal) => goal.current_amount >= goal.target_amount)
  const visible = tab === 'active' ? active : completed
  // O histórico aberto acompanha os dados recarregados (valor guardado atualizado).
  const historyGoal = history ? (goals.find((goal) => goal.id === history.id) ?? history) : null

  async function handleDelete() {
    if (!toDelete) return
    setDeleting(true)
    try {
      await deleteGoal(toDelete.id)
      toast.success(`Meta "${toDelete.name}" excluída.`)
      setToDelete(null)
      reload()
    } catch (err) {
      toast.error(getErrorMessage(err, 'Não foi possível excluir a meta.'))
    } finally {
      setDeleting(false)
    }
  }

  const openNew = () => setForm({ open: true, goal: null })

  let body
  if (error && !loading) {
    body = <ErrorState message={getErrorMessage(error)} onRetry={reload} />
  } else if (!data) {
    body = (
      <div className="grid gap-4 lg:grid-cols-2" aria-busy="true" aria-label="Carregando metas">
        {Array.from({ length: 2 }, (_, index) => (
          <Skeleton key={index} className="h-52 rounded-2xl" />
        ))}
      </div>
    )
  } else if (goals.length === 0) {
    body = (
      <EmptyState
        icon={Target}
        title="Nenhuma meta ainda"
        description="Crie um objetivo, como uma reserva de emergência ou uma viagem, e registre os aportes para acompanhar o progresso."
        action={
          <Button onClick={openNew}>
            <Plus className="size-4" aria-hidden />
            Criar primeira meta
          </Button>
        }
      />
    )
  } else if (visible.length === 0) {
    body =
      tab === 'active' ? (
        <EmptyState
          icon={Trophy}
          title="Todas as metas foram atingidas"
          description="Crie uma nova meta para continuar guardando."
          action={
            <Button onClick={openNew}>
              <Plus className="size-4" aria-hidden />
              Nova meta
            </Button>
          }
        />
      ) : (
        <EmptyState
          icon={Trophy}
          title="Nenhuma meta concluída ainda"
          description="Quando uma meta atingir o valor desejado, ela aparece aqui."
        />
      )
  } else {
    body = (
      <div className={`grid gap-4 transition-opacity duration-150 lg:grid-cols-2 ${loading ? 'opacity-60' : ''}`}>
        {visible.map((goal) => (
          <GoalCard
            key={goal.id}
            goal={goal}
            onContribute={(item) => setMovement({ goal: item, type: 'contribution' })}
            onWithdraw={(item) => setMovement({ goal: item, type: 'withdrawal' })}
            onHistory={setHistory}
            onEdit={(item) => setForm({ open: true, goal: item })}
            onDelete={setToDelete}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          label="Metas"
          value={tab}
          onChange={setTab}
          options={[
            {
              value: 'active',
              label: (
                <>
                  Em andamento
                  <span className="text-muted tabular-nums">{data ? active.length : ''}</span>
                </>
              ),
            },
            {
              value: 'completed',
              label: (
                <>
                  Concluídas
                  <span className="text-muted tabular-nums">{data ? completed.length : ''}</span>
                </>
              ),
            },
          ]}
        />
        <Button onClick={openNew}>
          <Plus className="size-4" aria-hidden />
          Nova meta
        </Button>
      </div>

      {body}

      <GoalFormModal
        open={form.open}
        goal={form.open ? form.goal : null}
        onClose={() => setForm({ open: false })}
        onSaved={() => {
          setForm({ open: false })
          reload()
        }}
      />
      <GoalMovementModal
        goal={movement?.goal ?? null}
        type={movement?.type ?? 'contribution'}
        onClose={() => setMovement(null)}
        onSaved={() => {
          setMovement(null)
          reload()
        }}
      />
      <GoalHistoryModal goal={historyGoal} onClose={() => setHistory(null)} />
      <ConfirmDialog
        open={toDelete !== null}
        title="Excluir meta?"
        confirmLabel="Excluir meta"
        loading={deleting}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
        message={
          toDelete && (
            <p>
              A meta <strong className="font-medium text-content">{toDelete.name}</strong> e todo o histórico de
              aportes e retiradas serão excluídos.
              {toDelete.current_amount > 0 && ` O valor guardado (${formatCurrency(toDelete.current_amount)}) deixa de ser acompanhado.`}
            </p>
          )
        }
      />
    </div>
  )
}
