import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthLayout } from '../components/layout/AuthLayout'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { FullScreenSpinner } from '../components/ui/Spinner'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import { updatePassword } from '../services/authService'
import { getErrorMessage } from '../utils/errors'
import {
  MIN_PASSWORD_LENGTH,
  validatePassword,
  validatePasswordConfirmation,
} from '../utils/validation'

interface FieldErrors {
  password?: string
  confirmation?: string
}

/**
 * Destino do link de recuperação. O Supabase cria uma sessão temporária ao
 * abrir o link; com ela, o usuário define a nova senha.
 */
export default function ResetPassword() {
  const { session, loading, finishPasswordRecovery } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (loading) return <FullScreenSpinner />

  if (!session) {
    return (
      <AuthLayout
        title="Link inválido ou expirado"
        subtitle="Solicite um novo link de recuperação para criar sua senha."
      >
        <Link
          to="/esqueci-senha"
          className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover"
        >
          Solicitar novo link
        </Link>
      </AuthLayout>
    )
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')

    const nextErrors: FieldErrors = {
      password: validatePassword(password),
      confirmation: validatePasswordConfirmation(password, confirmation),
    }
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return

    setSubmitting(true)
    try {
      await updatePassword(password)
      finishPasswordRecovery()
      toast.success('Senha alterada com sucesso.')
      navigate('/', { replace: true })
    } catch (error) {
      setFormError(getErrorMessage(error, 'Não foi possível alterar a senha. Tente novamente.'))
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout title="Criar nova senha" subtitle="Escolha uma nova senha para sua conta.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && (
          <p role="alert" className="rounded-lg bg-expense/10 px-3 py-2 text-sm text-expense">
            {formError}
          </p>
        )}
        <Input
          label="Nova senha"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          hint={`Mínimo de ${MIN_PASSWORD_LENGTH} caracteres, com letras e números.`}
          autoFocus
        />
        <Input
          label="Confirmar nova senha"
          type="password"
          autoComplete="new-password"
          value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)}
          error={errors.confirmation}
        />
        <Button type="submit" fullWidth loading={submitting}>
          Salvar nova senha
        </Button>
      </form>
    </AuthLayout>
  )
}
