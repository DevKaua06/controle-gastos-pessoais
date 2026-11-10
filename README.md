# Controle de Gastos Pessoais

Sistema web Full Stack para gerenciamento financeiro pessoal, com autenticação, operações CRUD, dashboard interativo, relatórios e gráficos dinâmicos.

**Stack:** React + TypeScript (Vite) · Tailwind CSS · Supabase (Auth + PostgreSQL) · Recharts

## Como rodar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie um projeto no [Supabase](https://supabase.com/) e execute no SQL Editor, nesta ordem:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_aggregations_and_hardening.sql`

3. Copie `.env.example` para `.env` e preencha com a URL e a chave pública (anon) do projeto.

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Checagem de tipos + build de produção |
| `npm run lint` | Lint do código |
| `npm test` | Testes automatizados (Vitest) |
| `npm run preview` | Pré-visualiza o build |

## Segurança

- Todas as tabelas usam Row Level Security: cada usuário acessa apenas os próprios registros.
- Nunca use a chave `service_role` no frontend — apenas a chave pública.
