// Recria os dados de exemplo da conta demo (lançamentos, orçamentos e metas).
//
// Uso (na raiz do projeto, com o .env preenchido):
//   DEMO_EMAIL=demo@... DEMO_PASSWORD=... node scripts/seed-demo.mjs
//
// A conta demo é protegida contra alterações (migração 003). Antes de rodar,
// libere no SQL Editor: update public.demo_accounts set read_only = false;
// e depois proteja de novo: update public.demo_accounts set read_only = true;
//
// Usa só a chave pública e o login da própria conta demo: o RLS garante que
// o script só enxerga e apaga os dados dessa conta. As categorias padrão são
// mantidas (criadas pelo banco no cadastro).
import { readFileSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'

const env = Object.fromEntries(
  readFileSync('.env', 'utf8')
    .split(/\r?\n/)
    .filter((line) => line.includes('=') && !line.trim().startsWith('#'))
    .map((line) => [line.slice(0, line.indexOf('=')).trim(), line.slice(line.indexOf('=') + 1).trim()]),
)
const { DEMO_EMAIL, DEMO_PASSWORD } = process.env
if (!DEMO_EMAIL || !DEMO_PASSWORD) {
  console.error('Defina DEMO_EMAIL e DEMO_PASSWORD.')
  process.exit(1)
}

const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY, {
  auth: { persistSession: false },
})
const { data: auth, error: authError } = await supabase.auth.signInWithPassword({
  email: DEMO_EMAIL,
  password: DEMO_PASSWORD,
})
if (authError) throw authError
const userId = auth.user.id

// Datas relativas ao mês atual: a demo sempre mostra os 3 últimos meses.
const today = new Date()
const iso = (date) => date.toLocaleDateString('sv-SE')
const day = (monthsAgo, d) => {
  const date = new Date(today.getFullYear(), today.getMonth() - monthsAgo, 1)
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  date.setDate(Math.min(d, last))
  return date > today ? null : iso(date)
}
const monthStart = (monthsAgo) => iso(new Date(today.getFullYear(), today.getMonth() - monthsAgo, 1))

// 1. Limpa os dados atuais da conta (metas apagam o histórico em cascata).
for (const table of ['transactions', 'budgets', 'goals']) {
  const { error } = await supabase.from(table).delete().eq('user_id', userId)
  if (error) throw error
}

const { data: categories, error: catError } = await supabase.from('categories').select('id,name,type')
if (catError) throw catError
const cat = (name, type) => categories.find((c) => c.name === name && c.type === type)?.id ?? null

// 2. Lançamentos dos últimos 3 meses (o atual vai só até hoje).
const rows = []
const add = (date, description, amount, type, category) => {
  if (date) rows.push({ date, description, amount, type, category_id: category ? cat(category, type) : null })
}
for (const m of [2, 1, 0]) {
  const v = (a, b, c) => [a, b, c][2 - m]
  add(day(m, 5), 'Salário', 5200, 'income', 'Salário')
  add(day(m, 6), 'Aluguel do apartamento', 1450, 'expense', 'Moradia')
  add(day(m, 8), 'Supermercado do mês', v(612.37, 584.9, 498.15), 'expense', 'Alimentação')
  add(day(m, 10), 'Conta de luz', v(148.62, 171.3, 139.85), 'expense', 'Contas')
  add(day(m, 12), 'Internet fibra', 99.9, 'expense', 'Contas')
  add(day(m, 14), 'Uber para o trabalho', v(32.4, 27.9, 18.9), 'expense', 'Transporte')
  add(day(m, 15), 'Projeto de site — freelance', v(1800, 950, 0) || null, 'income', 'Freelance')
  add(day(m, 17), 'iFood — jantar', v(64.9, 58.7, 39.9), 'expense', 'Alimentação')
  add(day(m, 19), 'Farmácia', v(87.45, 42.1, 26.5), 'expense', 'Saúde')
  add(day(m, 20), 'Gasolina', v(220, 235.5, 210), 'expense', 'Transporte')
  add(day(m, 22), 'Cinema', v(56, 72, 39.9), 'expense', 'Lazer')
  add(day(m, 24), 'Curso de inglês', 289, 'expense', 'Educação')
  add(day(m, 26), v('Tênis de corrida', 'Camisa social', 'Livros'), v(349.99, 129.9, 89.9), 'expense', 'Compras')
  add(day(m, 27), 'Rendimento do CDB', v(41.27, 43.08, 44.1), 'income', 'Investimentos')
  add(day(m, 29), 'Presente de aniversário', v(150, 89.9, 0) || null, 'expense', null)
}
const { error: txError } = await supabase.from('transactions').insert(rows.filter((row) => row.amount))
if (txError) throw txError

// 3. Orçamentos do mês anterior e do atual.
const limits = { Alimentação: 700, Moradia: 1450, Lazer: 80, Transporte: 400, Contas: 300 }
const budgets = [1, 0].flatMap((m) =>
  Object.entries(limits).map(([name, amount]) => ({ category_id: cat(name, 'expense'), amount, month: monthStart(m) })),
)
const { error: budgetError } = await supabase.from('budgets').insert(budgets)
if (budgetError) throw budgetError

// 4. Metas com aportes (o banco atualiza o valor guardado).
const nextYear = today.getFullYear() + 1
const goals = [
  { name: 'Reserva de emergência', target_amount: 10000, deadline: `${nextYear}-06-30`, records: [1500, 1000, 1000] },
  { name: 'Viagem de férias', target_amount: 6000, deadline: `${nextYear}-03-31`, records: [1200, 800, 400, -200] },
  { name: 'Notebook novo', target_amount: 5000, deadline: null, records: [2500, 1600] },
  { name: 'Curso de inglês', target_amount: 1200, deadline: monthStart(1), records: [700, 500] },
]
for (const goal of goals) {
  const { data, error } = await supabase
    .from('goals')
    .insert({ name: goal.name, target_amount: goal.target_amount, deadline: goal.deadline })
    .select()
    .single()
  if (error) throw error
  for (const amount of goal.records) {
    const { error: recordError } = await supabase.from('financial_records').insert({
      goal_id: data.id,
      type: amount > 0 ? 'contribution' : 'withdrawal',
      amount: Math.abs(amount),
    })
    if (recordError) throw recordError
  }
}

console.log(`Demo recriada: ${rows.length} lançamentos, ${budgets.length} orçamentos, ${goals.length} metas.`)
