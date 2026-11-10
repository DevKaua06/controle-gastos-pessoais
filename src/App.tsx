import { Wallet } from 'lucide-react'

// Tela provisória da Etapa 1. Será substituída pelas rotas na Etapa 2.
export default function App() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-line bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-primary text-white">
          <Wallet className="size-6" />
        </div>
        <h1 className="text-xl font-semibold">Controle de Gastos Pessoais</h1>
        <p className="mt-2 text-sm text-muted">
          Estrutura inicial configurada. Próxima etapa: autenticação e layout.
        </p>
      </div>
    </main>
  )
}
