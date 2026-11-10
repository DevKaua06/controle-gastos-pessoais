import { ArrowLeft, MailCheck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '../components/layout/AuthLayout'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { requestPasswordReset } from '../services/authService'
import { getErrorMessage } from '../utils/errors'
import { isValidEmail } from '../utils/validation'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')

    if (!isValidEmail(email)) {
      setEmailError('Informe um e-mail válido.')
      return
    }
    setEmailError('')

    setSubmitting(true)
    try {
      await requestPasswordReset(email.trim())
      setSent(true)
    } catch (error) {
      setFormError(getErrorMessage(error, 'Não foi possível enviar o e-mail. Tente novamente.'))
    } finally {
      setSubmitting(false)
    }
  }

  const backToLogin = (
    <Link
      to="/entrar"
      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
    >
      <ArrowLeft className="size-4" aria-hidden />
      Voltar para o login
    </Link>
  )

  if (sent) {
    return (
      <AuthLayout title="Verifique seu e-mail">
        <div className="rounded-2xl border border-line bg-white p-6 text-center">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-income/10 text-income">
            <MailCheck className="size-6" aria-hidden />
          </div>
          <p className="text-sm text-muted">
            Se existir uma conta com <strong className="text-content">{email.trim()}</strong>,
            você receberá um link para criar uma nova senha.
          </p>
        </div>
        {backToLogin}
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Recuperar senha"
      subtitle="Informe o e-mail da sua conta e enviaremos um link para criar uma nova senha."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && (
          <p role="alert" className="rounded-lg bg-expense/10 px-3 py-2 text-sm text-expense">
            {formError}
          </p>
        )}
        <Input
          label="E-mail"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={emailError}
          autoFocus
        />
        <Button type="submit" fullWidth loading={submitting}>
          Enviar link
        </Button>
      </form>
      {backToLogin}
    </AuthLayout>
  )
}
