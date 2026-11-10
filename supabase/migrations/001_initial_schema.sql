-- =====================================================================
-- Controle de Gastos Pessoais — schema inicial
-- Executar no SQL Editor do Supabase (ou via `supabase db push`).
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. TABELAS
-- ---------------------------------------------------------------------

create table public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    name varchar(120),
    created_at timestamptz not null default now()
);

create table public.categories (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    name varchar(100) not null check (length(trim(name)) > 0),
    type varchar(20) not null check (type in ('income', 'expense')),
    color varchar(20) not null default '#64748b',
    created_at timestamptz not null default now(),

    -- Alvo das chaves estrangeiras compostas: garante que a categoria usada
    -- pertence ao mesmo usuário E tem o mesmo tipo do lançamento.
    constraint categories_id_user_type_unique unique (id, user_id, type),
    constraint categories_id_user_unique unique (id, user_id),
    -- Evita categorias duplicadas para o mesmo usuário/tipo.
    constraint categories_user_name_type_unique unique (user_id, name, type)
);

create table public.transactions (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    category_id uuid,
    description varchar(255) not null check (length(trim(description)) > 0),
    amount numeric(12,2) not null check (amount > 0),
    type varchar(20) not null check (type in ('income', 'expense')),
    date date not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),

    -- Ao excluir uma categoria, os lançamentos são preservados e ficam
    -- "sem categoria" (apenas category_id vira NULL — recurso do PG 15+).
    constraint transactions_category_fk
        foreign key (category_id, user_id, type)
        references public.categories (id, user_id, type)
        on delete set null (category_id)
);

create table public.budgets (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    category_id uuid not null,
    amount numeric(12,2) not null check (amount > 0),
    -- Sempre o primeiro dia do mês de referência.
    month date not null check (extract(day from month) = 1),
    created_at timestamptz not null default now(),

    constraint budgets_category_fk
        foreign key (category_id, user_id)
        references public.categories (id, user_id)
        on delete cascade,
    constraint budgets_user_category_month_unique
        unique (user_id, category_id, month)
);

create table public.goals (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    name varchar(120) not null check (length(trim(name)) > 0),
    target_amount numeric(12,2) not null check (target_amount > 0),
    current_amount numeric(12,2) not null default 0 check (current_amount >= 0),
    deadline date,
    created_at timestamptz not null default now(),

    constraint goals_id_user_unique unique (id, user_id)
);

-- Histórico de aportes e retiradas das metas.
create table public.financial_records (
    id uuid primary key default gen_random_uuid(),
    goal_id uuid not null,
    user_id uuid not null references auth.users(id) on delete cascade,
    amount numeric(12,2) not null check (amount > 0),
    type varchar(20) not null check (type in ('contribution', 'withdrawal')),
    created_at timestamptz not null default now(),

    -- Garante que a meta pertence ao mesmo usuário do registro.
    constraint financial_records_goal_fk
        foreign key (goal_id, user_id)
        references public.goals (id, user_id)
        on delete cascade
);

-- ---------------------------------------------------------------------
-- 2. ÍNDICES
-- ---------------------------------------------------------------------

create index transactions_user_date_idx
    on public.transactions (user_id, date desc);
create index transactions_category_idx
    on public.transactions (category_id);
create index budgets_user_month_idx
    on public.budgets (user_id, month);
create index budgets_category_idx
    on public.budgets (category_id);
create index goals_user_idx
    on public.goals (user_id);
create index financial_records_goal_idx
    on public.financial_records (goal_id, created_at desc);
create index financial_records_user_idx
    on public.financial_records (user_id);

-- ---------------------------------------------------------------------
-- 3. FUNÇÕES E TRIGGERS
-- ---------------------------------------------------------------------

-- 3.1. Mantém updated_at correto em qualquer UPDATE de transactions.
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.updated_at := now();
    return new;
end;
$$;

create trigger transactions_set_updated_at
    before update on public.transactions
    for each row execute function public.set_updated_at();

-- 3.2. Ao criar um usuário no Auth: cria o perfil e as categorias iniciais.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.profiles (id, name)
    values (new.id, new.raw_user_meta_data ->> 'name');

    insert into public.categories (user_id, name, type, color)
    values
        (new.id, 'Alimentação',   'expense', '#f97316'),
        (new.id, 'Transporte',    'expense', '#0ea5e9'),
        (new.id, 'Moradia',       'expense', '#8b5cf6'),
        (new.id, 'Saúde',         'expense', '#ef4444'),
        (new.id, 'Educação',      'expense', '#14b8a6'),
        (new.id, 'Lazer',         'expense', '#ec4899'),
        (new.id, 'Compras',       'expense', '#eab308'),
        (new.id, 'Contas',        'expense', '#6366f1'),
        (new.id, 'Outros',        'expense', '#64748b'),
        (new.id, 'Salário',       'income',  '#16a34a'),
        (new.id, 'Freelance',     'income',  '#22c55e'),
        (new.id, 'Investimentos', 'income',  '#0d9488'),
        (new.id, 'Vendas',        'income',  '#84cc16'),
        (new.id, 'Outros',        'income',  '#64748b');

    return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
    after insert on auth.users
    for each row execute function public.handle_new_user();

-- 3.3. Cada aporte/retirada atualiza o valor acumulado da meta.
-- Roda com as permissões do próprio usuário (RLS continua valendo) e a
-- constraint current_amount >= 0 impede retirar mais do que o acumulado.
create function public.apply_financial_record()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    update public.goals
    set current_amount = current_amount
        + case when new.type = 'contribution' then new.amount else -new.amount end
    where id = new.goal_id
      and user_id = new.user_id;
    return new;
end;
$$;

create trigger financial_records_apply
    after insert on public.financial_records
    for each row execute function public.apply_financial_record();

-- ---------------------------------------------------------------------
-- 4. ROW LEVEL SECURITY
-- (select auth.uid()) é avaliado uma vez por consulta, não por linha.
-- ---------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.transactions enable row level security;
alter table public.budgets enable row level security;
alter table public.goals enable row level security;
alter table public.financial_records enable row level security;

-- profiles: o registro é criado pelo trigger; o usuário só lê e edita o seu.
create policy "Users can view own profile"
    on public.profiles for select to authenticated
    using ((select auth.uid()) = id);

create policy "Users can update own profile"
    on public.profiles for update to authenticated
    using ((select auth.uid()) = id)
    with check ((select auth.uid()) = id);

-- categories
create policy "Users can view own categories"
    on public.categories for select to authenticated
    using ((select auth.uid()) = user_id);

create policy "Users can insert own categories"
    on public.categories for insert to authenticated
    with check ((select auth.uid()) = user_id);

create policy "Users can update own categories"
    on public.categories for update to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

create policy "Users can delete own categories"
    on public.categories for delete to authenticated
    using ((select auth.uid()) = user_id);

-- transactions
create policy "Users can view own transactions"
    on public.transactions for select to authenticated
    using ((select auth.uid()) = user_id);

create policy "Users can insert own transactions"
    on public.transactions for insert to authenticated
    with check ((select auth.uid()) = user_id);

create policy "Users can update own transactions"
    on public.transactions for update to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

create policy "Users can delete own transactions"
    on public.transactions for delete to authenticated
    using ((select auth.uid()) = user_id);

-- budgets
create policy "Users can view own budgets"
    on public.budgets for select to authenticated
    using ((select auth.uid()) = user_id);

create policy "Users can insert own budgets"
    on public.budgets for insert to authenticated
    with check ((select auth.uid()) = user_id);

create policy "Users can update own budgets"
    on public.budgets for update to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

create policy "Users can delete own budgets"
    on public.budgets for delete to authenticated
    using ((select auth.uid()) = user_id);

-- goals
create policy "Users can view own goals"
    on public.goals for select to authenticated
    using ((select auth.uid()) = user_id);

create policy "Users can insert own goals"
    on public.goals for insert to authenticated
    with check ((select auth.uid()) = user_id);

create policy "Users can update own goals"
    on public.goals for update to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

create policy "Users can delete own goals"
    on public.goals for delete to authenticated
    using ((select auth.uid()) = user_id);

-- financial_records: histórico imutável (somente leitura e inserção).
create policy "Users can view own financial records"
    on public.financial_records for select to authenticated
    using ((select auth.uid()) = user_id);

create policy "Users can insert own financial records"
    on public.financial_records for insert to authenticated
    with check ((select auth.uid()) = user_id);
