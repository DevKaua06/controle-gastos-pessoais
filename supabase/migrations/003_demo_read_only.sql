-- =============================================================================
-- 003 — Conta de demonstração somente leitura
--
-- A conta demo é compartilhada publicamente (README). Sem esta proteção,
-- qualquer visitante poderia apagar os dados de exemplo ou trocar a senha e
-- deixar os próximos visitantes de fora.
--
-- * public.demo_accounts lista as contas protegidas. Só o dono do banco
--   (SQL Editor) lê e altera a tabela: anon e authenticated não têm acesso.
-- * Toda gravação (insert/update/delete) nas tabelas do app feita por uma
--   conta protegida é recusada com o erro DM001, que o frontend traduz.
--   Gatilho por comando, e não RLS, para que um delete recusado dê erro em
--   vez de "apagar 0 linhas" em silêncio.
-- * Troca de senha e de e-mail da conta protegida é recusada em auth.users.
--
-- Para recriar os dados de exemplo (scripts/seed-demo.mjs), libere a conta,
-- rode o script e proteja de novo:
--   update public.demo_accounts set read_only = false;
--   -- node scripts/seed-demo.mjs
--   update public.demo_accounts set read_only = true;
-- =============================================================================

create table public.demo_accounts (
  user_id uuid primary key references auth.users (id) on delete cascade,
  read_only boolean not null default true
);

alter table public.demo_accounts enable row level security;
revoke all on public.demo_accounts from anon, authenticated;
-- Sem políticas de propósito: nenhum usuário do app lê ou altera esta tabela.

insert into public.demo_accounts (user_id)
select id from auth.users where email = 'demo@controle-gastos.dev'
on conflict (user_id) do nothing;

-- -----------------------------------------------------------------------------
-- O usuário logado é uma conta demo protegida?
-- security definer: precisa ler demo_accounts, que o usuário não acessa.
-- Exposta como RPC para o frontend mostrar o aviso e esconder a troca de senha.
-- -----------------------------------------------------------------------------
create or replace function public.is_read_only_demo()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.demo_accounts d
    where d.user_id = (select auth.uid())
      and d.read_only
  );
$$;

revoke execute on function public.is_read_only_demo() from public, anon;
grant execute on function public.is_read_only_demo() to authenticated;

-- -----------------------------------------------------------------------------
-- Bloqueio de gravações nas tabelas do app.
-- auth.uid() é nulo no SQL Editor e no gatilho de cadastro (handle_new_user),
-- então esses caminhos continuam funcionando.
-- -----------------------------------------------------------------------------
create or replace function public.block_demo_writes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.is_read_only_demo() then
    raise exception 'Conta de demonstração: somente leitura.'
      using errcode = 'DM001';
  end if;
  return null;
end;
$$;

revoke execute on function public.block_demo_writes() from public, anon, authenticated;

create trigger profiles_block_demo_writes
  before insert or update or delete on public.profiles
  for each statement execute function public.block_demo_writes();

create trigger categories_block_demo_writes
  before insert or update or delete on public.categories
  for each statement execute function public.block_demo_writes();

create trigger transactions_block_demo_writes
  before insert or update or delete on public.transactions
  for each statement execute function public.block_demo_writes();

create trigger budgets_block_demo_writes
  before insert or update or delete on public.budgets
  for each statement execute function public.block_demo_writes();

create trigger goals_block_demo_writes
  before insert or update or delete on public.goals
  for each statement execute function public.block_demo_writes();

create trigger financial_records_block_demo_writes
  before insert or update or delete on public.financial_records
  for each statement execute function public.block_demo_writes();

-- -----------------------------------------------------------------------------
-- Senha e e-mail da conta demo não podem ser trocados (nem pelo app nem pelo
-- link de recuperação). Login e renovação de sessão continuam normais.
-- -----------------------------------------------------------------------------
create or replace function public.protect_demo_credentials()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (new.encrypted_password is distinct from old.encrypted_password
      or new.email is distinct from old.email
      or new.email_change is distinct from old.email_change)
     and exists (
       select 1 from public.demo_accounts d
       where d.user_id = new.id and d.read_only
     ) then
    raise exception 'Conta de demonstração: senha e e-mail não podem ser alterados.'
      using errcode = 'DM001';
  end if;
  return new;
end;
$$;

revoke execute on function public.protect_demo_credentials() from public, anon, authenticated;

create trigger on_auth_user_protect_demo
  before update on auth.users
  for each row execute function public.protect_demo_credentials();
