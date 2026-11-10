import { ChartColumn } from 'lucide-react'
import { EmptyState } from '../components/ui/EmptyState'
import { useDisplayName } from '../hooks/useAuth'

// Versão inicial: os cards e gráficos chegam na Etapa 4.
export default function Dashboard() {
  const firstName = useDisplayName().split(/[\s@]/)[0]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-content">Olá, {firstName}!</h2>
        <p className="mt-1 text-sm text-muted">Este é o resumo das suas finanças.</p>
      </div>

      <EmptyState
        icon={ChartColumn}
        title="Seu painel financeiro está a caminho"
        description="Os cards de saldo, receitas e despesas e os gráficos serão exibidos aqui assim que o módulo de lançamentos estiver pronto."
      />
    </div>
  )
}
