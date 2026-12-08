import { useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import { updatePassword } from '../services/authService'
import { updateProfileName } from '../services/profileService'
import { getErrorMessage } from '../utils/errors'
import {
  MIN_PASSWORD_LENGTH,
  validatePassword,
  validatePasswordConfirmation,
} from '../utils/validation'

interface CardProps {
  title: string
  description: string
  children: ReactNode
}

function Card({ title, description, children }: CardProps) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <h2 className="text-base font-semibold text-content">{title}</h2>
      <p className="mt-1 text-sm text-muted">{description}</p>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function ProfileForm() {
  const { user, profile, setProfile } = useAuth()
  const toast = useToast()
  const [name, setName] = useState(profile?.name ?? '')
  const [nameError, setNameError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!user) return
    if (!name.trim()) {
      setNameError('Informe seu nome.')
      return
    }
    setNameError('')

    setSaving(true)
    try {
      const updated = await updateProfileName(user.id, name.trim())
      setProfile(updated)
      toast.success('Perfil atualizado.')
    } catch (error) {
      toast.error(getErrorMessage(error, 'Não foi possível salvar o perfil.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Input label="E-mail" value={user?.email ?? ''} disabled hint="O e-mail não pode ser alterado." />
      <Input
        label="Nome"
        autoComplete="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        error={nameError}
        maxLength={120}
      />
      <div className="flex justify-end">
        <Button type="submit" loading={saving}>
          Salvar
        </Button>
      </div>
    </form>
  )
}

function PasswordForm() {
  const toast = useToast()
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [errors, setErrors] = useState<{ password?: string; confirmation?: string }>({})
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = {
      password: validatePassword(password),
      confirmation: validatePasswordConfirmation(password, confirmation),
    }
    setErrors(nextErrors)
    if (nextErrors.password || nextErrors.confirmation) return

    setSaving(true)
    try {
      await updatePassword(password)
      setPassword('')
      setConfirmation('')
      toast.success('Senha alterada com sucesso.')
    } catch (error) {
      toast.error(getErrorMessage(error, 'Não foi possível alterar a senha.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Input
        label="Nova senha"
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={errors.password}
        hint={`Mínimo de ${MIN_PASSWORD_LENGTH} caracteres, com letras e números.`}
      />
      <Input
        label="Confirmar nova senha"
        type="password"
        autoComplete="new-password"
        value={confirmation}
        onChange={(event) => setConfirmation(event.target.value)}
        error={errors.confirmation}
      />
      <div className="flex justify-end">
        <Button type="submit" loading={saving}>
          Alterar senha
        </Button>
      </div>
    </form>
  )
}

export default function Profile() {
  const { profile, readOnlyDemo } = useAuth()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Card title="Dados pessoais" description="Como você aparece no sistema.">
        {/* key: recria o formulário quando o perfil termina de carregar */}
        <ProfileForm key={profile?.id ?? 'carregando'} />
      </Card>
      <Card title="Segurança" description="Altere a senha usada para entrar na sua conta.">
        {readOnlyDemo ? (
          <p className="rounded-xl bg-background p-4 text-sm text-muted">
            A senha da conta de demonstração é compartilhada e não pode ser alterada.
          </p>
        ) : (
          <PasswordForm />
        )}
      </Card>
    </div>
  )
}
