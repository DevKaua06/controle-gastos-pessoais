import { useState, type FormEvent } from 'react'
import { useToast } from '../../hooks/useToast'
import { createCategory, updateCategory } from '../../services/categoryService'
import type { Category, TransactionType } from '../../types'
import { getErrorMessage } from '../../utils/errors'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Modal } from '../ui/Modal'
import { SegmentedControl } from '../ui/SegmentedControl'
import { CATEGORY_COLORS } from './categoryColors'
import { ColorPicker } from './ColorPicker'
import { CategoryTile } from './CategoryTile'

interface CategoryFormModalProps {
  open: boolean
  /** Categoria em edição; sem ela, o formulário cria uma nova. */
  category: Category | null
  defaultType: TransactionType
  onClose: () => void
  onSaved: () => void
}

const TYPE_LABEL: Record<TransactionType, string> = { expense: 'despesa', income: 'receita' }

export function CategoryFormModal(props: CategoryFormModalProps) {
  // `key` recria o formulário com os valores certos a cada abertura.
  const formKey = props.open ? (props.category?.id ?? `nova-${props.defaultType}`) : 'fechado'
  return <CategoryForm key={formKey} {...props} />
}

function CategoryForm({ open, category, defaultType, onClose, onSaved }: CategoryFormModalProps) {
  const toast = useToast()
  const editing = category !== null
  const [name, setName] = useState(category?.name ?? '')
  const [type, setType] = useState<TransactionType>(category?.type ?? defaultType)
  const [color, setColor] = useState(category?.color ?? CATEGORY_COLORS[6])
  const [nameError, setNameError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setNameError('Informe o nome da categoria.')
      return
    }
    setNameError('')

    setSaving(true)
    try {
      if (editing) await updateCategory(category.id, { name: trimmed, color })
      else await createCategory({ name: trimmed, type, color })
      toast.success(editing ? 'Categoria atualizada.' : 'Categoria criada.')
      onSaved()
    } catch (error) {
      const code = (error as { code?: string } | null)?.code
      if (code === '23505') {
        setNameError(`Já existe uma categoria de ${TYPE_LABEL[type]} com esse nome.`)
      } else {
        toast.error(getErrorMessage(error, 'Não foi possível salvar a categoria.'))
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      title={editing ? 'Editar categoria' : 'Nova categoria'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" form="category-form" loading={saving}>
            {editing ? 'Salvar alterações' : 'Criar categoria'}
          </Button>
        </>
      }
    >
      <form id="category-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        {editing ? (
          <p className="text-sm text-muted">
            Categoria de <strong className="font-medium text-content">{TYPE_LABEL[type]}</strong>.
            O tipo não muda depois de criada, porque os lançamentos dela dependem dele.
          </p>
        ) : (
          <div>
            <span className="mb-1.5 block text-sm font-medium text-content">Tipo</span>
            <SegmentedControl
              label="Tipo da categoria"
              value={type}
              onChange={setType}
              fullWidth
              options={[
                { value: 'expense', label: 'Despesa', activeClassName: 'text-expense-strong' },
                { value: 'income', label: 'Receita', activeClassName: 'text-income-strong' },
              ]}
            />
          </div>
        )}

        <Input
          label="Nome"
          value={name}
          onChange={(event) => setName(event.target.value)}
          error={nameError}
          maxLength={100}
          placeholder={type === 'expense' ? 'Ex.: Pets, Assinaturas' : 'Ex.: Aluguel recebido'}
          autoFocus
        />

        <ColorPicker value={color} onChange={setColor} />

        <div className="flex items-center gap-3 rounded-xl border border-line bg-background/60 p-3">
          <CategoryTile name={name || '?'} color={color} />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-content">{name.trim() || 'Nome da categoria'}</p>
            <p className="text-xs text-muted">Pré-visualização</p>
          </div>
        </div>
      </form>
    </Modal>
  )
}
