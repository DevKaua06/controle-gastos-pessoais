import { Eye } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'
import { signOut } from '../../services/authService'
import { getErrorMessage } from '../../utils/errors'
import { Button } from '../ui/Button'

/**
 * Aviso fixo na conta de demonstração pública: o banco recusa alterações
 * (migração 003), então o visitante é avisado antes de tentar salvar algo.
 */
export function DemoBanner() {
  const { readOnlyDemo } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [leaving, setLeaving] = useState(false)

  if (!readOnlyDemo) return null

  async function handleCreateAccount() {
    setLeaving(true)
    try {
      await signOut()
      navigate('/cadastro', { replace: true })
    } catch (error) {
      toast.error(getErrorMessage(error, 'Não foi possível sair. Tente novamente.'))
      setLeaving(false)
    }
  }

  return (
    <div className="border-b border-primary/15 bg-primary-soft">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4 sm:px-6">
        <p className="flex flex-1 items-start gap-2 text-sm text-content">
          <Eye className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <span>
            <strong className="font-semibold">Conta de demonstração.</strong> Explore à vontade; as
            alterações não são salvas.
          </span>
        </p>
        <Button size="sm" variant="secondary" loading={leaving} onClick={handleCreateAccount} className="self-start sm:self-auto">
          Criar minha conta
        </Button>
      </div>
    </div>
  )
}
