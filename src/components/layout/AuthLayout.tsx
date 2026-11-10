import { ChartPie, ShieldCheck, TrendingUp } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { BRAND_ICON as BrandIcon } from './navItems'

interface AuthLayoutProps {
  title: string
  subtitle?: ReactNode
  children: ReactNode
}

const highlights = [
  { icon: TrendingUp, text: 'Receitas, despesas e saldo sempre atualizados' },
  { icon: ChartPie, text: 'Gráficos por categoria e evolução mês a mês' },
  { icon: ShieldCheck, text: 'Seus dados visíveis apenas para você' },
]

/** Layout das páginas de autenticação: painel da marca + formulário. */
export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  useEffect(() => {
    document.title = `${title} · Controle de Gastos`
  }, [title])

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-sidebar p-12 text-slate-300 lg:flex">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-white">
            <BrandIcon className="size-5" aria-hidden />
          </div>
          <span className="font-semibold tracking-wide text-white">CONTROLE DE GASTOS</span>
        </div>

        <div>
          <h2 className="max-w-md text-3xl leading-tight font-semibold text-white">
            Organize suas finanças e saiba para onde vai cada real.
          </h2>
          <ul className="mt-8 space-y-4">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-white/5 text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-slate-500">Controle de Gastos Pessoais</p>
      </aside>

      <main className="flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-white">
              <BrandIcon className="size-5" aria-hidden />
            </div>
            <span className="font-semibold tracking-wide">CONTROLE DE GASTOS</span>
          </div>

          <h1 className="text-2xl font-semibold text-content">{title}</h1>
          {subtitle && <p className="mt-1.5 text-sm text-muted">{subtitle}</p>}

          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  )
}
