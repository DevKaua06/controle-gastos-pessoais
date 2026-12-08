# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Controle de Gastos Pessoais: a personal finance web app (React + TypeScript on Vite, Tailwind CSS v4, Supabase for Auth + PostgreSQL, Recharts for charts, deployed on Vercel). All UI text, error messages, and code comments are in Brazilian Portuguese; identifiers are in English.

The project is being built in reviewed stages, one git commit per stage. Done: stage 1 (scaffold, schema 001, types, utils), stage 1.5 (migration 002, `vercel.json`, Vitest, spec rewrite), stage 2 (auth, routing, layout, toasts, profile), stage 3 (categories + transactions CRUD with filters), stage 4 (dashboard + charts), stage 5 (reports + CSV/PDF export), stage 6 (budgets + goals) and stage 7 (tests + publish). The app is live at https://controle-gastos-pessoais-kappa.vercel.app (Vercel auto-deploys every push to `main` from github.com/DevKaua06/controle-gastos-pessoais); Supabase Auth Site URL and Redirect URLs point there, with `http://localhost:5173/**` kept for dev.

`PRODUCT.md` records product truth for the impeccable design skill (audience: portfolio first; identity is kept and refined, not replaced). A demo account exists in the Supabase project (`demo@controle-gastos.dev`, password in the README and in the git-ignored `docs/senha-demo.txt`, seeded by `scripts/seed-demo.mjs` with the last 3 months) for screenshots and for recruiters. It is read-only (migration 003): to reseed, run `update public.demo_accounts set read_only = false;` in the SQL Editor first and set it back to `true` afterwards. The stage table is §20 of `SISTEMA_DE_CONTROLE_DE_GASTOS_PESSOAIS.md` (the spec) — update its status column when a stage is finished.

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

Requires a `.env` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see `.env.example`). `src/services/supabase.ts` validates them with `getSupabaseConfigError` (`utils/config.ts`) and exports `supabaseConfigError`; when set, `main.tsx` renders `components/ConfigError.tsx` instead of the app (a bad value, e.g. the whole `.env` line pasted into Vercel, used to leave the page blank). Only the public anon/publishable key belongs in the frontend — never `service_role`.

## Architecture

There is no custom backend. The browser talks directly to Supabase through `src/services/supabase.ts`, and **the database is the security boundary**: every table has Row Level Security restricting rows to `auth.uid()`. Frontend validation is for UX only.

Intended layering: `pages/` → `hooks/` → `services/*Service.ts` (all Supabase queries) → Supabase. Pure business rules live in `utils/`. Filters and sorting should be applied in the Supabase query, not client-side after fetching everything.

### Frontend app structure

- **Routing** (`src/App.tsx`, `createBrowserRouter`): Portuguese paths (`/entrar`, `/cadastro`, `/esqueci-senha`, `/redefinir-senha`, `/lancamentos`, `/categorias`, `/relatorios`, `/orcamentos`, `/metas`, `/perfil`). `PublicRoute` wraps login/signup (logged-in users are redirected to `state.from` or `/`); `ProtectedRoute` → `AppLayout` wraps the app. `/redefinir-senha` sits outside both, because the recovery link signs the user in with a temporary session. Add a page by adding a route under `AppLayout` and an entry in `components/layout/navItems.ts` (which also drives the header title and `document.title`).
- **Contexts** are split so oxlint's `only-export-components` passes: `contexts/XContext.ts` (createContext + type), `contexts/XProvider.tsx` (component), `hooks/useX.ts` (`use(XContext)` with a guard). Providers are mounted in `main.tsx`.
- **Auth**: `useAuth()` gives `session`, `user`, `profile`, `loading`, `passwordRecovery`. Never `await` Supabase calls inside `onAuthStateChange`. Auth calls live in `services/authService.ts`. Signup passes `name` in metadata; `signUp` returns `needsConfirmation` (email confirmation is currently OFF in the Supabase project, but both paths are handled).
- **Read-only demo**: `useAuth().readOnlyDemo` (from the `is_read_only_demo` RPC) drives `components/layout/DemoBanner.tsx` and hides the password form in Perfil. The database is what enforces it: writes from the demo fail with code `DM001`, which `getErrorMessage` translates.
- **Errors and feedback**: wrap every failing call with `getErrorMessage(error, fallback)` (`utils/errors.ts`, maps Supabase Auth codes and Postgres codes like 23505/23503/23514/42501 to PT-BR) and show it with `useToast()` (`success`/`error`/`info`) or inline in forms. Form validation helpers are in `utils/validation.ts` (password: 8+ chars, letters and numbers).
- **UI kit** in `components/ui/`: `Button` (variants incl. `danger-ghost`, `loading`), `Input`/`Select` (label + error + hint, `hideLabel`, `leading` adornment, accessible ids; Input takes `ref`), `Modal` (native `<dialog>`, bottom sheet under `sm`), `ConfirmDialog` (use for every delete), `SegmentedControl` (radio group), `IconButton`, `Skeleton` (loading lists — prefer over spinners inside content), `EmptyState`, `ErrorState` (with retry), `Pagination`, `Spinner`/`FullScreenSpinner`. Shared domain bits: `components/Money.tsx` (BRL with sign + income/expense color, tabular numerals — use for every amount) and `components/CategoryDot.tsx`. Reuse these instead of styling raw elements.
- **Data fetching**: `hooks/useAsyncData(key, load)` refetches when `key` changes, discards stale responses and keeps previous data visible while reloading; `useCategories()` and `useTransactions(filters)` build on it. Transaction filters live in the URL (`utils/transactionFilters.ts`: `parseFilters`/`serializeFilters`); update them with the functional `setSearchParams` form so the debounced search never overwrites other filters.
- **Responsive breakpoints**: the sidebar appears at `md` (768px), but the transactions *table* only at `lg` (1024px) — between them the content area is too narrow for the fixed columns, so the mobile day-grouped list is used. Row actions that appear on hover must be gated with `pointer-fine:` (`pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100`) so touch devices always see them.
- **Code splitting**: app pages are `React.lazy` in `App.tsx` (auth pages stay eager) with a `Suspense` skeleton in `AppLayout`; `vite.config.ts` splits vendor groups (`react`, `supabase`, `charts`). Import Recharts only from components used by lazy pages so it never lands in the entry chunk.
- **Dashboard / charts**: `hooks/useDashboard(month)` loads everything in parallel from the RPCs via `services/reportService.ts`; pure helpers (variation %, cumulative balance in cents, top-N categories with "Outras", monthly average) live in `utils/dashboard.ts`. Chart series colors are the `--color-chart-*` tokens (validated for color blindness with the dataviz skill's validator — re-run it if you change them); category charts use each category's own color plus a direct-labelled list. Every chart ships a tooltip (`components/dashboard/ChartTooltip.tsx`) and an `sr-only` table. Never use dual axes.
- **Reports / export**: period state lives in the URL (`utils/reportPeriod.ts`: `parseReportPeriod`/`serializeReportPeriod`/`getReportRange`; month mode compares the chosen month with the 5 previous). Table rows come from `utils/report.ts` (empty months have no variation). CSV is built by `utils/csv.ts` (BOM, `;`, comma decimals, signed values, formula-injection guard) from `listAllTransactionsInRange` (paginates past the 1000-row cap). PDF is `utils/reportPdf.ts`, which imports `jspdf` + `jspdf-autotable` dynamically — never import them statically; standard PDF fonts lack `−` and Intl's special spaces, so text goes through `pdfText()`.
- **Budgets**: status per row comes from `get_budget_status` + `utils/budget.ts` (`budgetState`: ok / warning at ≥80% incl. exactly at the limit / over above 100%; `BUDGET_BAR_COLOR`, ordering over→warning→ok). Status must always be written (`BudgetBadge`), never color-only — the user explicitly found unlabeled limit/spent bars confusing. Copy-from-previous uses an upsert with `ignoreDuplicates` on `(user_id, category_id, month)`. Warning tokens: `warning` (#f59e0b bars), `warning-strong` (#b45309 text), `warning-soft`.
- **Goals**: never write `current_amount` — insert into `financial_records` via `addGoalRecord`; map Postgres 23514 to "Saldo insuficiente na meta". Pace math (`perMonth`, overdue, completed) is `utils/goal.ts`; the current month counts as one of the months left. A goal is "concluída" when `current_amount >= target_amount`. History opens on demand (`GoalHistoryModal`), per the user's request to keep the page uncluttered.
- **Design process**: the impeccable skill is used for every new screen (PRODUCT.md; direction contracts in `.impeccable/surfaces/`; the design hook is on). Runtime folders under `.impeccable/` (review, mocks, questions) are gitignored.
- **Keyboard**: on Lançamentos, `N` opens a new transaction; in the form, Ctrl/Cmd+Enter = "Salvar e adicionar outro".
- **Forms in modals** re-mount via `key` on each open (see `CategoryFormModal`, `TransactionFormModal`) instead of syncing props into state with effects. Changing a transaction's type clears its category (DB rule). Category type is immutable after creation (only name/color editable).
- **Design tokens** (`src/index.css` `@theme`): besides the base colors there are `surface`, `primary-soft`, `income-strong/soft`, `expense-strong/soft`, `line-strong`, `shadow-card`, `shadow-float` and the `animate-sheet-in` / `animate-toast-in` animations. Browser surfaces (selection, caret, focus ring, scrollbar) are themed in `@layer base`; `prefers-reduced-motion` is honored globally.

### Database (`supabase/migrations/`)

`001_initial_schema.sql` (tables, triggers, RLS), `002_aggregations_and_hardening.sql` (defaults, hardening, RPCs) and `003_demo_read_only.sql` (public demo account protection). The schema encodes rules the frontend relies on rather than reimplements:

- **Signup trigger** (`handle_new_user` on `auth.users`) creates the `profiles` row (name from `raw_user_meta_data.name`) and the 14 default categories. The frontend must pass `name` in signup metadata and must not seed categories itself. `profiles` has no insert policy on purpose.
- **Composite FK** `transactions (category_id, user_id, type) → categories (id, user_id, type)`: a transaction's category must belong to the same user *and* have the same type. Changing a transaction's `type` requires changing or clearing `category_id` in the same update.
- Deleting a category sets `transactions.category_id` to NULL (`on delete set null (category_id)`, PG 15+) and cascades to `budgets`.
- **Goals**: `goals.current_amount` is maintained by a `security definer` trigger on insert into `financial_records` (contribution/withdrawal). `authenticated` only has column-level insert/update grants on `goals` (`name`, `target_amount`, `deadline`, plus `user_id` on insert), so sending `current_amount` fails with `permission denied` (42501). A withdrawal exceeding the balance fails on the `current_amount >= 0` check (23514). `financial_records` is append-only (select/insert policies only).
- **Budgets**: `month` must be the first day of the month; one budget per (user, category, month). Only expense categories: the FK is `(category_id, user_id, category_type)` with `category_type` fixed to `'expense'`. So changing a category's type fails (23503) while it has transactions or budgets.
- **`user_id` defaults to `auth.uid()`** on every table — services don't send it and don't call `auth.getUser()` per request.
- **Demo protection (003)**: `public.demo_accounts` (no grants to anon/authenticated, no policies) lists protected accounts. A `for each statement` trigger on every app table raises `DM001` when `is_read_only_demo()` is true (a trigger rather than RLS, so a refused delete errors instead of silently affecting 0 rows), and a `before update` trigger on `auth.users` blocks password/email changes for it. `auth.uid()` is null in the SQL Editor and in `handle_new_user`, so those paths are unaffected. New app tables need the same trigger.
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
