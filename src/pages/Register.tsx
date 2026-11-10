import { MailCheck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '../components/layout/AuthLayout'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { useToast } from '../hooks/useToast'
import { signUp } from '../services/authService'
import { getErrorMessage } from '../utils/errors'
import {
  MIN_PASSWORD_LENGTH,
  isValidEmail,
  validatePassword,
  validatePasswordConfirmation,
} from '../utils/validation'

interface FieldErrors {
  name?: string
  email?: string
  password?: string
  confirmation?: string
}

export default function Register() {
  const toast = useToast()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [confirmationSentTo, setConfirmationSentTo] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')

    const nextErrors: FieldErrors = {
      name: name.trim() ? undefined : 'Informe seu nome.',
      email: isValidEmail(email) ? undefined : 'Informe um e-mail válido.',
      password: validatePassword(password),
      confirmation: validatePasswordConfirmation(password, confirmation),
    }
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) return

    setSubmitting(true)
    try {
      const { needsConfirmation } = await signUp(name.trim(), email.trim(), password)
      if (needsConfirmation) {
        setConfirmationSentTo(email.trim())
        setSubmitting(false)
      } else {
        toast.success('Conta criada com sucesso. Bem-vindo(a)!')
        // O PublicRoute redireciona assim que a sessão é criada.
      }
    } catch (error) {
      setFormError(getErrorMessage(error, 'Não foi possível criar a conta. Tente novamente.'))
      setSubmitting(false)
    }
  }

  if (confirmationSentTo) {
    return (
      <AuthLayout title="Confirme seu e-mail">
        <div className="rounded-2xl border border-line bg-white p-6 text-center">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-income/10 text-income">
            <MailCheck className="size-6" aria-hidden />
          </div>
          <p className="text-sm text-muted">
            Enviamos um link de confirmação para{' '}
            <strong className="text-content">{confirmationSentTo}</strong>. Abra o e-mail e
            clique no link para ativar sua conta.
          </p>
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          Já confirmou?{' '}
          <Link to="/entrar" className="font-medium text-primary hover:underline">
            Entrar
          </Link>
        </p>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Criar conta" subtitle="Comece a organizar suas finanças em poucos minutos.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && (
          <p role="alert" className="rounded-lg bg-expense/10 px-3 py-2 text-sm text-expense">
            {formError}
          </p>
        )}

        <Input
          label="Nome"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          error={errors.name}
          maxLength={120}
          autoFocus
        />
        <Input
          label="E-mail"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={errors.email}
        />
        <Input
          label="Senha"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          hint={`Mínimo de ${MIN_PASSWORD_LENGTH} caracteres, com letras e números.`}
        />
        <Input
          label="Confirmar senha"
          type="password"
          autoComplete="new-password"
          value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)}
          error={errors.confirmation}
        />

        <Button type="submit" fullWidth loading={submitting}>
          Criar conta
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Já tem conta?{' '}
        <Link to="/entrar" className="font-medium text-primary hover:underline">
          Entrar
        </Link>
      </p>
    </AuthLayout>
  )
}
