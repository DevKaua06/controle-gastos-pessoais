-- =====================================================================
-- Controle de Gastos Pessoais — 002: agregações e reforços de integridade
-- Executar no SQL Editor do Supabase DEPOIS da 001.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. user_id preenchido automaticamente
-- O frontend não precisa (nem deve) enviar user_id: o banco usa o usuário
-- autenticado. As policies de RLS continuam validando o valor.
-- ---------------------------------------------------------------------

alter table public.categories        alter column user_id set default auth.uid();
alter table public.transactions      alter column user_id set default auth.uid();
alter table public.budgets           alter column user_id set default auth.uid();
alter table public.goals             alter column user_id set default auth.uid();
alter table public.financial_records alter column user_id set default auth.uid();

-- ---------------------------------------------------------------------
-- 2. Orçamentos só em categorias de DESPESA
-- A coluna fixa category_type entra na FK composta, que reaproveita a
-- unique (id, user_id, type) de categories. Também impede mudar para
-- "receita" uma categoria que tenha orçamentos.
-- (Se já existir orçamento em categoria de receita, a FK abaixo falha:
--  exclua esses orçamentos antes de rodar.)
-- ---------------------------------------------------------------------

alter table public.budgets
    add column category_type varchar(20) not null default 'expense'
        check (category_type = 'expense');

alter table public.budgets drop constraint budgets_category_fk;

alter table public.budgets
    add constraint budgets_category_fk
        foreign key (category_id, user_id, category_type)
        references public.categories (id, user_id, type)
        on delete cascade;

-- ---------------------------------------------------------------------
-- 3. goals.current_amount só muda via financial_records
-- O usuário não pode mais gravar current_amount direto (insert/update);
-- o trigger passa a rodar como dono da função para conseguir atualizá-lo.
-- ---------------------------------------------------------------------

revoke insert, update on public.goals from anon, authenticated;
grant insert (user_id, name, target_amount, deadline) on public.goals to authenticated;
grant update (name, target_amount, deadline) on public.goals to authenticated;

-- Seguro como security definer: a policy de insert garante
-- new.user_id = auth.uid() e a FK (goal_id, user_id) garante que a meta
-- pertence a esse usuário. O filtro por id + user_id fica como reforço.
create or replace function public.apply_financial_record()
returns trigger
language plpgsql
security definer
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

revoke execute on function public.apply_financial_record() from public, anon, authenticated;

-- ---------------------------------------------------------------------
-- 4. ÍNDICE para as agregações por tipo e período
-- ---------------------------------------------------------------------

create index transactions_user_type_date_idx
    on public.transactions (user_id, type, date);

-- ---------------------------------------------------------------------
-- 5. FUNÇÕES DE AGREGAÇÃO (RPC)
-- security invoker: rodam com as permissões do usuário, então o RLS vale.
-- O filtro explícito por auth.uid() ajuda o planner a usar os índices.
-- Somar no banco evita o limite de linhas por resposta da API (1000).
-- Período: p_start/p_end inclusivos; null = sem limite naquele lado.
-- ---------------------------------------------------------------------

-- 5.1. Totais do período (cards do dashboard / relatórios).
create function public.get_financial_summary(
    p_start date default null,
    p_end date default null
)
returns table (income numeric, expenses numeric, balance numeric, count bigint)
language sql
stable
security invoker
set search_path = ''
as $$
    select
        coalesce(sum(t.amount) filter (where t.type = 'income'), 0),
        coalesce(sum(t.amount) filter (where t.type = 'expense'), 0),
        coalesce(sum(case when t.type = 'income' then t.amount else -t.amount end), 0),
        count(*)
    from public.transactions t
    where t.user_id = (select auth.uid())
      and (p_start is null or t.date >= p_start)
      and (p_end is null or t.date <= p_end);
$$;

-- 5.2. Receitas e despesas mês a mês, incluindo meses sem lançamentos.
-- month = primeiro dia do mês (yyyy-MM-01).
create function public.get_monthly_totals(p_start date, p_end date)
returns table (month date, income numeric, expenses numeric)
language sql
stable
security invoker
set search_path = ''
as $$
    with months as (
        select generate_series(
            date_trunc('month', p_start::timestamp),
            date_trunc('month', p_end::timestamp),
            interval '1 month'
        )::date as month_start
    )
    select
        m.month_start,
        coalesce(sum(t.amount) filter (where t.type = 'income'), 0),
        coalesce(sum(t.amount) filter (where t.type = 'expense'), 0)
    from months m
    left join public.transactions t
        on t.user_id = (select auth.uid())
       and t.date >= m.month_start
       and t.date < (m.month_start + interval '1 month')::date
       and t.date between p_start and p_end
    group by m.month_start
    order by m.month_start;
$$;

-- 5.3. Total por categoria para um tipo (gráfico de pizza / relatórios).
-- Lançamentos sem categoria aparecem como "Sem categoria" (category_id null).
create function public.get_totals_by_category(
    p_type text,
    p_start date default null,
    p_end date default null
)
returns table (category_id uuid, name text, color text, total numeric)
language sql
stable
security invoker
set search_path = ''
as $$
    select
        t.category_id,
        coalesce(c.name, 'Sem categoria')::text,
        coalesce(c.color, '#94a3b8')::text,
        sum(t.amount)
    from public.transactions t
    left join public.categories c on c.id = t.category_id
    where t.user_id = (select auth.uid())
      and t.type = p_type
      and (p_start is null or t.date >= p_start)
      and (p_end is null or t.date <= p_end)
    group by t.category_id, c.name, c.color
    order by sum(t.amount) desc;
$$;

-- 5.4. Situação dos orçamentos de um mês: limite, gasto e disponível.
-- p_month pode ser qualquer dia do mês.
create function public.get_budget_status(p_month date)
returns table (
    budget_id uuid,
    category_id uuid,
    name text,
    color text,
    limit_amount numeric,
    spent numeric,
    available numeric
)
language sql
stable
security invoker
set search_path = ''
as $$
    select
        b.id,
        b.category_id,
        c.name::text,
        c.color::text,
        b.amount,
        coalesce(s.spent, 0),
        b.amount - coalesce(s.spent, 0)
    from public.budgets b
    join public.categories c on c.id = b.category_id
    left join lateral (
        select sum(t.amount) as spent
        from public.transactions t
        where t.user_id = b.user_id
          and t.category_id = b.category_id
          and t.type = 'expense'
          and t.date >= b.month
          and t.date < (b.month + interval '1 month')::date
    ) s on true
    where b.user_id = (select auth.uid())
      and b.month = date_trunc('month', p_month::timestamp)::date
    order by c.name;
$$;

revoke execute on function public.get_financial_summary(date, date) from public, anon;
revoke execute on function public.get_monthly_totals(date, date) from public, anon;
revoke execute on function public.get_totals_by_category(text, date, date) from public, anon;
revoke execute on function public.get_budget_status(date) from public, anon;

grant execute on function public.get_financial_summary(date, date) to authenticated;
grant execute on function public.get_monthly_totals(date, date) to authenticated;
grant execute on function public.get_totals_by_category(text, date, date) to authenticated;
grant execute on function public.get_budget_status(date) to authenticated;
