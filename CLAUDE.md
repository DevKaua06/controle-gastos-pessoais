# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Controle de Gastos Pessoais: a personal finance web app (React + TypeScript on Vite, Tailwind CSS v4, Supabase for Auth + PostgreSQL, Recharts for charts, deployed on Vercel). All UI text, error messages, and code comments are in Brazilian Portuguese; identifiers are in English.

The project is being built in reviewed stages, one git commit per stage. Done: stage 1 (scaffold, schema 001, types, utils), stage 1.5 (migration 002, `vercel.json`, Vitest, spec rewrite) and stage 2 (auth, routing, layout, toasts, profile). Modules of later stages are routed to `pages/ComingSoon.tsx` until built. Remaining order: 3 categories/transactions CRUD with filters → 4 dashboard + charts → 5 reports + CSV/PDF export (jsPDF + jspdf-autotable) → 6 budgets + goals → 7 tests + publish. The stage table is §20 of `SISTEMA_DE_CONTROLE_DE_GASTOS_PESSOAIS.md` (the spec) — update its status column when a stage is finished.

## Commands

```bash
npm run dev      # Vite dev server (port 5173)
npm run build    # tsc -b (type check) + vite build
npm run lint     # oxlint
npm run preview  # serve the production build
npm test         # vitest run (src/**/*.test.ts)
npx vitest run src/utils/currency.test.ts   # single file
npx vitest run -t "parseCurrencyInput"      # by test name
```

Test files live next to the code (`src/utils/*.test.ts`) and are type-checked by `npm run build` too.

Requires a `.env` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see `.env.example`). `src/services/supabase.ts` throws at import time if they are missing, so anything importing it needs them set. Only the public anon/publishable key belongs in the frontend — never `service_role`.

## Architecture

There is no custom backend. The browser talks directly to Supabase through `src/services/supabase.ts`, and **the database is the security boundary**: every table has Row Level Security restricting rows to `auth.uid()`. Frontend validation is for UX only.

Intended layering: `pages/` → `hooks/` → `services/*Service.ts` (all Supabase queries) → Supabase. Pure business rules live in `utils/`. Filters and sorting should be applied in the Supabase query, not client-side after fetching everything.

### Frontend app structure

- **Routing** (`src/App.tsx`, `createBrowserRouter`): Portuguese paths (`/entrar`, `/cadastro`, `/esqueci-senha`, `/redefinir-senha`, `/lancamentos`, `/categorias`, `/relatorios`, `/orcamentos`, `/metas`, `/perfil`). `PublicRoute` wraps login/signup (logged-in users are redirected to `state.from` or `/`); `ProtectedRoute` → `AppLayout` wraps the app. `/redefinir-senha` sits outside both, because the recovery link signs the user in with a temporary session. Add a page by adding a route under `AppLayout` and an entry in `components/layout/navItems.ts` (which also drives the header title and `document.title`).
- **Contexts** are split so oxlint's `only-export-components` passes: `contexts/XContext.ts` (createContext + type), `contexts/XProvider.tsx` (component), `hooks/useX.ts` (`use(XContext)` with a guard). Providers are mounted in `main.tsx`.
- **Auth**: `useAuth()` gives `session`, `user`, `profile`, `loading`, `passwordRecovery`. Never `await` Supabase calls inside `onAuthStateChange`. Auth calls live in `services/authService.ts`. Signup passes `name` in metadata; `signUp` returns `needsConfirmation` (email confirmation is currently OFF in the Supabase project, but both paths are handled).
- **Errors and feedback**: wrap every failing call with `getErrorMessage(error, fallback)` (`utils/errors.ts`, maps Supabase Auth codes and Postgres codes like 23505/23503/23514/42501 to PT-BR) and show it with `useToast()` (`success`/`error`/`info`) or inline in forms. Form validation helpers are in `utils/validation.ts` (password: 8+ chars, letters and numbers).
- **UI kit** in `components/ui/`: `Button` (variants, `loading`), `Input`/`Select` (label + error + hint, accessible ids), `Modal` (native `<dialog>`), `ConfirmDialog` (use for every delete), `Spinner`/`FullScreenSpinner`, `EmptyState`. Reuse these instead of styling raw elements.

### Database (`supabase/migrations/`)

`001_initial_schema.sql` (tables, triggers, RLS) and `002_aggregations_and_hardening.sql` (defaults, hardening, RPCs). The schema encodes rules the frontend relies on rather than reimplements:

- **Signup trigger** (`handle_new_user` on `auth.users`) creates the `profiles` row (name from `raw_user_meta_data.name`) and the 14 default categories. The frontend must pass `name` in signup metadata and must not seed categories itself. `profiles` has no insert policy on purpose.
- **Composite FK** `transactions (category_id, user_id, type) → categories (id, user_id, type)`: a transaction's category must belong to the same user *and* have the same type. Changing a transaction's `type` requires changing or clearing `category_id` in the same update.
- Deleting a category sets `transactions.category_id` to NULL (`on delete set null (category_id)`, PG 15+) and cascades to `budgets`.
- **Goals**: `goals.current_amount` is maintained by a `security definer` trigger on insert into `financial_records` (contribution/withdrawal). `authenticated` only has column-level insert/update grants on `goals` (`name`, `target_amount`, `deadline`, plus `user_id` on insert), so sending `current_amount` fails with `permission denied` (42501). A withdrawal exceeding the balance fails on the `current_amount >= 0` check (23514). `financial_records` is append-only (select/insert policies only).
- **Budgets**: `month` must be the first day of the month; one budget per (user, category, month). Only expense categories: the FK is `(category_id, user_id, category_type)` with `category_type` fixed to `'expense'`. So changing a category's type fails (23503) while it has transactions or budgets.
- **`user_id` defaults to `auth.uid()`** on every table — services don't send it and don't call `auth.getUser()` per request.
- `transactions.updated_at` is set by trigger — don't send it from the client.
- RLS policies use `(select auth.uid())` (evaluated once per query); keep that form in new policies.
- **Aggregations are RPCs, not client sums** (PostgREST caps responses at 1000 rows): `get_financial_summary(p_start, p_end)`, `get_monthly_totals(p_start, p_end)`, `get_totals_by_category(p_type, p_start, p_end)`, `get_budget_status(p_month)`. They are `security invoker` (RLS applies), granted to `authenticated` only, and take inclusive dates where `null` means unbounded (except `get_monthly_totals`, which needs both). Return types are in `src/types/index.ts` (`FinancialSummary`, `MonthlyTotal`, `CategoryTotal`, `BudgetStatus`). New RPCs follow the same pattern: `stable security invoker set search_path = ''`, explicit `(select auth.uid())` filter, revoke from `public, anon`.

Schema changes go in new numbered migration files, and `src/types/index.ts` must be kept in sync by hand. The user applies migrations manually in the Supabase SQL Editor.

### Conventions in `src/utils`

- **Money**: amounts arrive as JS numbers from `numeric(12,2)`. Sum via integer cents (`toCents`/`fromCents` in `currency.ts`, as done in `calculations.ts`), never by adding floats. Parse user input with `parseCurrencyInput` (accepts `1.234,56`); display with `formatCurrency` (BRL).
- **Dates**: DB dates are `yyyy-MM-dd` strings. Always parse with date-fns `parseISO` / the helpers in `date.ts`; `new Date('2026-11-01')` is UTC and renders as the previous day in Brazil. Use `monthStartISO()` for `budgets.month`.
- Goal progress: `calculateGoalProgress` returns the real `percent` and a 0–100 `displayPercent` for progress bars.

### Styling

Tailwind v4 via the `@tailwindcss/vite` plugin — there is no `tailwind.config.js`. Design tokens are declared in `@theme` in `src/index.css` and used as utilities: `bg-background`, `bg-sidebar`, `bg-primary`, `text-income`, `text-expense`, `text-content`, `text-muted`, `border-line`. Icons come from `lucide-react`.

### TypeScript

`verbatimModuleSyntax` is on (use `import type` for types) and `erasableSyntaxOnly` forbids enums and parameter properties — use union types as in `src/types/index.ts`.
