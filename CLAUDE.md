# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Controle de Gastos Pessoais: a personal finance web app (React + TypeScript on Vite, Tailwind CSS v4, Supabase for Auth + PostgreSQL, Recharts for charts, deployed on Vercel). All UI text, error messages, and code comments are in Brazilian Portuguese; identifiers are in English.

The project is being built in reviewed stages. Only stage 1 (scaffold, database schema, types, utils) exists so far; `src/App.tsx` is a placeholder and `components/`, `pages/`, `hooks/`, `contexts/` are empty. Planned order: auth + layout → categories/transactions CRUD with filters → dashboard + charts → reports + CSV/PDF export → budgets + goals → publish.

## Commands

```bash
npm run dev      # Vite dev server (port 5173)
npm run build    # tsc -b (type check) + vite build
npm run lint     # oxlint
npm run preview  # serve the production build
```

There is no test runner configured yet.

Requires a `.env` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see `.env.example`). `src/services/supabase.ts` throws at import time if they are missing, so anything importing it needs them set. Only the public anon/publishable key belongs in the frontend — never `service_role`.

## Architecture

There is no custom backend. The browser talks directly to Supabase through `src/services/supabase.ts`, and **the database is the security boundary**: every table has Row Level Security restricting rows to `auth.uid()`. Frontend validation is for UX only.

Intended layering: `pages/` → `hooks/` → `services/*Service.ts` (all Supabase queries) → Supabase. Pure business rules live in `utils/`. Filters and sorting should be applied in the Supabase query, not client-side after fetching everything.

### Database (`supabase/migrations/001_initial_schema.sql`)

The schema encodes rules the frontend relies on rather than reimplements:

- **Signup trigger** (`handle_new_user` on `auth.users`) creates the `profiles` row (name from `raw_user_meta_data.name`) and the 14 default categories. The frontend must pass `name` in signup metadata and must not seed categories itself. `profiles` has no insert policy on purpose.
- **Composite FK** `transactions (category_id, user_id, type) → categories (id, user_id, type)`: a transaction's category must belong to the same user *and* have the same type. Changing a transaction's `type` requires changing or clearing `category_id` in the same update.
- Deleting a category sets `transactions.category_id` to NULL (`on delete set null (category_id)`, PG 15+) and cascades to `budgets`.
- **Goals**: `goals.current_amount` is maintained by a trigger on insert into `financial_records` (contribution/withdrawal). Insert a record instead of updating `current_amount` directly. A withdrawal exceeding the balance fails on the `current_amount >= 0` check. `financial_records` is append-only (select/insert policies only).
- `budgets.month` must be the first day of the month; one budget per (user, category, month).
- `transactions.updated_at` is set by trigger — don't send it from the client.
- RLS policies use `(select auth.uid())` (evaluated once per query); keep that form in new policies.

Schema changes go in new numbered migration files, and `src/types/index.ts` must be kept in sync by hand. The user applies migrations manually in the Supabase SQL Editor.

### Conventions in `src/utils`

- **Money**: amounts arrive as JS numbers from `numeric(12,2)`. Sum via integer cents (`toCents`/`fromCents` in `currency.ts`, as done in `calculations.ts`), never by adding floats. Parse user input with `parseCurrencyInput` (accepts `1.234,56`); display with `formatCurrency` (BRL).
- **Dates**: DB dates are `yyyy-MM-dd` strings. Always parse with date-fns `parseISO` / the helpers in `date.ts`; `new Date('2026-11-01')` is UTC and renders as the previous day in Brazil. Use `monthStartISO()` for `budgets.month`.
- Goal progress: `calculateGoalProgress` returns the real `percent` and a 0–100 `displayPercent` for progress bars.

### Styling

Tailwind v4 via the `@tailwindcss/vite` plugin — there is no `tailwind.config.js`. Design tokens are declared in `@theme` in `src/index.css` and used as utilities: `bg-background`, `bg-sidebar`, `bg-primary`, `text-income`, `text-expense`, `text-content`, `text-muted`, `border-line`. Icons come from `lucide-react`.

### TypeScript

`verbatimModuleSyntax` is on (use `import type` for types) and `erasableSyntaxOnly` forbids enums and parameter properties — use union types as in `src/types/index.ts`.
