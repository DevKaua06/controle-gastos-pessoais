import { ArrowRight, Plus, Sparkles, Tags } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { BalanceChart } from '../components/dashboard/BalanceChart'
import { BudgetAlert } from '../components/dashboard/BudgetAlert'
import { CategoryBreakdown } from '../components/dashboard/CategoryBreakdown'
import { MonthlyChart } from '../components/dashboard/MonthlyChart'
import { MonthNavigator } from '../components/dashboard/MonthNavigator'
import { RecentTransactions } from '../components/dashboard/RecentTransactions'
import { StatCard } from '../components/dashboard/StatCard'
import { Money } from '../components/Money'
import { ErrorState } from '../components/ui/ErrorState'
import { Panel } from '../components/ui/Panel'
import { Skeleton } from '../components/ui/Skeleton'
import { useDisplayName } from '../hooks/useAuth'
import { TREND_MONTHS, useDashboard } from '../hooks/useDashboard'
import type { TransactionFilters } from '../types'
import { monthlyAverage } from '../utils/dashboard'
import { getErrorMessage } from '../utils/errors'
import {
  formatMonthLong,
  isCurrentMonth,
  monthEndISO,
  monthStartISO,
  parseMonthParam,
  shiftMonth,
  toISODate,
  toMonthParam,
} from '../utils/date'
import { DEFAULT_FILTERS, serializeFilters } from '../utils/transactionFilters'

const linkClass =
  'inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary-hover'

function monthName(date: Date) {
  return formatMonthLong(toISODate(date)).split(' de ')[0]
}

/** Link para a lista de lançamentos já filtrada pelo mês (e o que mais vier). */
function transactionsLink(month: Date, extra: Partial<TransactionFilters> = {}) {
  const params = serializeFilters({
    ...DEFAULT_FILTERS,
    period: 'custom',
    startDate: monthStartISO(month),
    endDate: monthEndISO(month),
    ...extra,
  })
  return `/lancamentos?${params.toString()}`
}

function DashboardSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true" aria-label="Carregando o painel">
      <div className="grid gap-4 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton key={index} className="h-36 rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Skeleton className="h-80 rounded-2xl" />
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    </div>
  )
}

/** Primeiro acesso: ainda não há nenhum lançamento. */
function Welcome({ name }: { name: string }) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
      <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
        <Sparkles className="size-6" aria-hidden />
      </div>
      <h2 className="text-xl font-semibold tracking-tight text-content">
        Boas-vindas{name ? `, ${name}` : ''}!
      </h2>
      <p className="mt-1.5 max-w-xl text-sm text-muted">
        Seu painel ganha vida a partir do primeiro lançamento: saldo do mês, para onde vai o
        dinheiro e a evolução ao longo dos meses. Suas categorias padrão já estão prontas.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          to="/lancamentos"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white shadow-card transition-colors hover:bg-primary-hover"
        >
          <Plus className="size-4" aria-hidden />
          Registrar o primeiro lançamento
        </Link>
        <Link
          to="/categorias"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-content transition-colors hover:border-line-strong hover:bg-background"
        >
          <Tags className="size-4" aria-hidden />
          Ver categorias
        </Link>
      </div>
    </section>
  )
}

export default function Dashboard() {
  const [searchParams, setSearchParams] = useSearchParams()
  const month = parseMonthParam(searchParams.get('mes'))
  const { data, error, loading, initialLoading, reload } = useDashboard(month)
  const firstName = useDisplayName().split(/[\s@]/)[0]

  function goToMonth(next: Date) {
    setSearchParams(isCurrentMonth(next) ? {} : { mes: toMonthParam(next) }, { replace: true })
  }

  const previousName = monthName(shiftMonth(month, -1))
  const monthIso = monthStartISO(month)

  let body
  if (error && !loading) {
    body = <ErrorState message={getErrorMessage(error)} onRetry={reload} />
  } else if (initialLoading || !data) {
    body = <DashboardSkeleton />
  } else if (!data.hasAnyTransaction) {
    body = <Welcome name={firstName} />
  } else {
    const { summary, previousSummary } = data
    const averageFooter = (average: ReturnType<typeof monthlyAverage>) => (
      <div className="flex items-center justify-between gap-2">
        <span>
          {average === null
            ? 'Média mensal'
            : `Média mensal (${average.months} ${average.months === 1 ? 'mês' : 'meses'})`}
        </span>
        {average === null ? (
          <span>—</span>
        ) : (
          <Money value={average.value} className="font-medium text-content" />
        )}
      </div>
    )
    const categoryCount = data.categories.length
    body = (
      <div className={`space-y-5 transition-opacity duration-150 ${loading ? 'opacity-60' : ''}`}>
        <BudgetAlert
          budgets={data.budgets}
          href={isCurrentMonth(month) ? '/orcamentos' : `/orcamentos?mes=${toMonthParam(month)}`}
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <StatCard
            label="Receitas"
            value={<Money value={summary.income} type="income" />}
            current={summary.income}
            previous={previousSummary.income}
            previousLabel={previousName}
            higherIsBetter
            footer={averageFooter(monthlyAverage(data.monthly, 'income'))}
          />
          <StatCard
            label="Despesas"
            value={<Money value={summary.expenses} type="expense" />}
            current={summary.expenses}
            previous={previousSummary.expenses}
            previousLabel={previousName}
            higherIsBetter={false}
            footer={averageFooter(monthlyAverage(data.monthly, 'expenses'))}
          />
          <StatCard
            label="Saldo do mês"
            value={<Money value={summary.balance} className="text-content" />}
            current={summary.balance}
            previous={previousSummary.balance}
            previousLabel={previousName}
            higherIsBetter
            footer={
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span>Saldo acumulado</span>
                  <Money value={data.accumulatedBalance} className="font-medium text-content" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>Lançamentos no mês</span>
                  <span className="font-medium text-content tabular-nums">{summary.count}</span>
                </div>
              </div>
            }
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <Panel
            title="Despesas por categoria"
            subtitle={
              // Mês sem despesas: o próprio painel já explica, sem subtítulo.
              categoryCount === 0
                ? undefined
                : `${categoryCount} ${categoryCount === 1 ? 'categoria' : 'categorias'} com gastos`
            }
          >
            <CategoryBreakdown
              totals={data.categories}
              totalExpenses={summary.expenses}
              linkFor={(categoryId) =>
                transactionsLink(month, { type: 'expense', categoryId: categoryId ?? 'none' })
              }
            />
          </Panel>
          <Panel title="Receitas x despesas" subtitle={`Últimos ${TREND_MONTHS} meses`}>
            <MonthlyChart
              data={data.monthly}
              selected={monthIso}
              onSelect={(iso) => goToMonth(parseMonthParam(iso.slice(0, 7)))}
            />
          </Panel>
        </div>

        <div className="grid gap-5 lg:grid-cols-5">
          <Panel
            title="Evolução do saldo"
            subtitle="Saldo acumulado ao fim de cada mês"
            className="lg:col-span-3"
          >
            <BalanceChart data={data.balanceSeries} />
          </Panel>
          <Panel
            title="Últimos lançamentos"
            subtitle={`Em ${monthName(month)}`}
            className="lg:col-span-2"
            action={
              <Link to={transactionsLink(month)} className={linkClass}>
                Ver todos
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            }
          >
            <RecentTransactions items={data.recent} />
          </Panel>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <MonthNavigator month={month} onChange={goToMonth} />
        {data?.hasAnyTransaction && (
          <Link to={transactionsLink(month)} className={linkClass}>
            Ver lançamentos do mês
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </div>
      {body}
    </div>
  )
}
