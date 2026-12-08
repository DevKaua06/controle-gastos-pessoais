import { TriangleAlert } from 'lucide-react'

/** Tela mostrada quando as variáveis do Supabase estão ausentes ou erradas. */
export function ConfigError({ detail }: { detail: string }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <section className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-card">
        <div className="flex size-10 items-center justify-center rounded-xl bg-warning-soft text-warning-strong">
          <TriangleAlert className="size-5" aria-hidden />
        </div>
        <h1 className="mt-4 text-lg font-semibold text-content">O site está fora do ar por um problema de configuração</h1>
        <p className="mt-2 text-sm text-muted">
          Não foi possível conectar ao banco de dados. Tente novamente mais tarde.
        </p>
        <div className="mt-5 rounded-xl bg-background p-4 text-sm">
          <p className="font-medium text-content">Para o responsável pelo site</p>
          <p className="mt-1 text-muted">{detail}</p>
          <p className="mt-2 text-muted">
            Corrija as variáveis de ambiente (no Vercel: Settings → Environment Variables) e publique de novo.
          </p>
        </div>
      </section>
    </main>
  )
}
