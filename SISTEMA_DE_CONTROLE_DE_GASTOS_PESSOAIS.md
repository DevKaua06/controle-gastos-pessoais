# CONTROLE DE GASTOS PESSOAIS

## Documentação técnica e planejamento completo do projeto

**Tipo:** Aplicação Web Full Stack  
**Categoria:** Finanças pessoais  
**Arquitetura:** Frontend + Backend as a Service (BaaS)  
**Frontend:** React + TypeScript  
**Estilização:** Tailwind CSS  
**Backend:** Supabase  
**Banco de dados:** PostgreSQL  
**Gráficos:** Recharts  
**Hospedagem:** Vercel  
**Versionamento:** Git + GitHub

---

# 1. APRESENTAÇÃO DO PROJETO

## 1.1. Descrição

O Controle de Gastos Pessoais será uma aplicação web desenvolvida para permitir que usuários organizem suas finanças, registrem receitas e despesas, acompanhem seu saldo e visualizem relatórios financeiros.

O sistema terá persistência de dados em banco de dados relacional, autenticação de usuários, operações CRUD e gráficos atualizados dinamicamente.

A aplicação será desenvolvida utilizando tecnologias modernas do ecossistema JavaScript e TypeScript.

## 1.2. Objetivo geral

Desenvolver uma aplicação financeira funcional que permita gerenciar movimentações financeiras, organizar despesas por categorias e acompanhar a evolução financeira por meio de indicadores e relatórios.

## 1.3. Objetivos específicos

- Implementar cadastro e autenticação de usuários.
- Desenvolver cadastro de receitas e despesas.
- Permitir edição e exclusão de movimentações.
- Criar gerenciamento de categorias.
- Implementar filtros por data, categoria e tipo.
- Calcular automaticamente receitas, despesas e saldo.
- Desenvolver gráficos dinâmicos.
- Criar relatórios financeiros.
- Garantir persistência dos dados.
- Implementar segurança e controle de acesso.

# 2. TECNOLOGIAS E FERRAMENTAS

## 2.1. Frontend

### React.js

Biblioteca utilizada para construção da interface.

Responsabilidades:

- Criar componentes reutilizáveis.
- Construir páginas e layouts.
- Gerenciar estados da aplicação.
- Atualizar a interface conforme os dados mudam.

Documentação: [https://react.dev/](https://react.dev/)

### TypeScript

Linguagem utilizada para desenvolver a aplicação com tipagem estática.

Responsabilidades:

- Definir interfaces e tipos.
- Evitar erros relacionados aos dados.
- Facilitar manutenção.
- Melhorar a organização do código.

Documentação: [https://www.typescriptlang.org/](https://www.typescriptlang.org/)

### Tailwind CSS

Framework CSS utilizado para estilização.

Responsabilidades:

- Construção de layouts responsivos.
- Padronização visual.
- Criação de componentes estilizados.
- Adaptação para dispositivos móveis.

Documentação: [https://tailwindcss.com/](https://tailwindcss.com/)

### React Router

Responsável pelo gerenciamento das rotas.

Documentação: [https://reactrouter.com/](https://reactrouter.com/)

### Recharts

Biblioteca utilizada para construção dos gráficos.

Responsabilidades:

- Gráfico de despesas por categoria.
- Gráfico de receitas e despesas.
- Gráfico de evolução financeira.
- Visualização de indicadores.

Documentação: [https://recharts.org/](https://recharts.org/)

## 2.2. Backend

### Supabase

Plataforma responsável por fornecer os serviços de backend.

Funcionalidades utilizadas:

- Autenticação.
- Banco de dados PostgreSQL.
- API para operações CRUD.
- Políticas de segurança.
- Gerenciamento de usuários.

Documentação: [https://supabase.com/docs](https://supabase.com/docs)

## 2.3. Banco de dados

### PostgreSQL

Banco de dados relacional utilizado para armazenar:

- Usuários.
- Categorias.
- Movimentações financeiras.
- Orçamentos.
- Metas financeiras.

Documentação: [https://www.postgresql.org/docs/](https://www.postgresql.org/docs/)

## 2.4. Hospedagem e versionamento

- Vercel: hospedagem da aplicação.
- GitHub: versionamento e armazenamento do código.
- Supabase: hospedagem do banco de dados e serviços backend.

# 3. REQUISITOS DO SISTEMA

## 3.1. Requisitos funcionais

|Código|Requisito|
|---|---|
|RF01|Permitir cadastro de usuários|
|RF02|Permitir login e logout|
|RF03|Permitir recuperação de senha|
|RF04|Permitir cadastro de receitas|
|RF05|Permitir cadastro de despesas|
|RF06|Permitir edição de movimentações|
|RF07|Permitir exclusão de movimentações|
|RF08|Permitir cadastro de categorias|
|RF09|Permitir edição de categorias|
|RF10|Permitir exclusão de categorias|
|RF11|Exibir saldo financeiro|
|RF12|Exibir total de receitas|
|RF13|Exibir total de despesas|
|RF14|Exibir gráficos financeiros|
|RF15|Permitir filtros por período|
|RF16|Permitir filtros por categoria|
|RF17|Gerar relatórios|
|RF18|Permitir cadastro de orçamentos|
|RF19|Permitir cadastro de metas financeiras|
|RF20|Permitir exportação de dados|

## 3.2. Requisitos não funcionais

- RNF01: A aplicação deverá ser responsiva.
- RNF02: Os dados deverão ser persistidos no PostgreSQL.
- RNF03: Cada usuário deverá acessar somente seus próprios registros.
- RNF04: As operações deverão possuir validação.
- RNF05: A aplicação deverá utilizar HTTPS em produção.
- RNF06: O sistema deverá apresentar mensagens de sucesso e erro.
- RNF07: As informações financeiras deverão utilizar precisão decimal.
- RNF08: As páginas privadas deverão exigir autenticação.

# 4. MÓDULOS DA APLICAÇÃO

## 4.1. Autenticação

Funcionalidades:

- Cadastro de usuário.
- Login.
- Logout.
- Recuperação de senha.
- Persistência da sessão.
- Proteção de rotas.

O Supabase Auth será responsável pela autenticação.

## 4.2. Dashboard

O dashboard será a página inicial após o login.

Indicadores:

- Saldo atual.
- Total de receitas.
- Total de despesas.
- Quantidade de lançamentos.
- Despesas por categoria.
- Evolução financeira mensal.

## 4.3. Lançamentos financeiros

O módulo permitirá:

- Cadastrar receitas.
- Cadastrar despesas.
- Editar movimentações.
- Excluir movimentações.
- Consultar histórico.
- Pesquisar lançamentos.
- Filtrar movimentações.

Campos do formulário:

|Campo|Tipo|
|---|---|
|Descrição|Texto|
|Valor|Decimal|
|Tipo|Receita ou despesa|
|Categoria|Seleção|
|Data|Data|

## 4.4. Categorias

Categorias iniciais sugeridas:

**Despesas**

- Alimentação.
- Transporte.
- Moradia.
- Saúde.
- Educação.
- Lazer.
- Compras.
- Contas.
- Outros.

**Receitas**

- Salário.
- Freelance.
- Investimentos.
- Vendas.
- Outros.

O usuário poderá criar categorias personalizadas.

## 4.5. Relatórios

O módulo apresentará:

- Resumo mensal.
- Resumo anual.
- Receitas por período.
- Despesas por período.
- Despesas por categoria.
- Comparação entre meses.

## 4.6. Orçamentos

Permitir que o usuário defina um limite de gastos por categoria.

Exemplo:

|Categoria|Limite|Gasto|Disponível|
|---|---|---|---|
|Alimentação|R$ 800|R$ 500|R$ 300|
|Transporte|R$ 400|R$ 250|R$ 150|
|Lazer|R$ 300|R$ 350|-R$ 50|

## 4.7. Metas financeiras

Permitir criar objetivos financeiros.

Exemplo:

- Nome: Reserva de emergência.
- Valor desejado: R$ 10.000.
- Valor acumulado: R$ 3.500.
- Progresso: 35%.

# 5. ARQUITETURA DO SISTEMA

## 5.1. Arquitetura geral

mermaid

```
flowchart TD
    A[Usuário] --> B[React + TypeScript]
    B --> C[Componentes e páginas]
    C --> D[Serviços e regras de negócio]
    D --> E[Supabase Client]
    E --> F[Supabase Auth]
    E --> G[PostgreSQL]
    G --> H[Registros financeiros]
    H --> I[Cálculos e relatórios]
    I --> J[Recharts]
    J --> B
```

## 5.2. Fluxo de funcionamento

1. O usuário acessa a aplicação.
2. O sistema verifica a autenticação.
3. O usuário acessa o dashboard.
4. O React solicita os dados ao Supabase.
5. O Supabase consulta o PostgreSQL.
6. Os registros são retornados.
7. A aplicação calcula os indicadores.
8. Os gráficos são atualizados.
9. O usuário pode cadastrar, editar ou excluir registros.
10. A interface reflete os dados persistidos.

# 6. ESTRUTURA DE PASTAS

text

```
controle-gastos/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── StatCard.tsx
│   │   ├── Modal.tsx
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── TransactionTable.tsx
│   │   └── ProtectedRoute.tsx
│   │
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Transactions.tsx
│   │   ├── Categories.tsx
│   │   ├── Reports.tsx
│   │   ├── Budgets.tsx
│   │   ├── Goals.tsx
│   │   └── Profile.tsx
│   │
│   ├── services/
│   │   ├── supabase.ts
│   │   ├── transactionService.ts
│   │   ├── categoryService.ts
│   │   ├── budgetService.ts
│   │   └── goalService.ts
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useTransactions.ts
│   │   └── useCategories.ts
│   │
│   ├── contexts/
│   │   └── AuthContext.tsx
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── utils/
│   │   ├── calculations.ts
│   │   ├── currency.ts
│   │   └── date.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql
│
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

# 7. MODELAGEM DO BANCO DE DADOS

O sistema utilizará seis tabelas principais.

## 7.1. Tabela profiles

Armazena informações complementares do usuário.

|Campo|Tipo|Descrição|
|---|---|---|
|id|UUID|Identificador vinculado ao Auth|
|name|VARCHAR|Nome|
|created_at|TIMESTAMP|Cadastro|

## 7.2. Tabela categories

|Campo|Tipo|Descrição|
|---|---|---|
|id|UUID|Identificador|
|user_id|UUID|Usuário proprietário|
|name|VARCHAR|Nome|
|type|VARCHAR|income ou expense|
|color|VARCHAR|Cor|
|created_at|TIMESTAMP|Cadastro|

## 7.3. Tabela transactions

|Campo|Tipo|Descrição|
|---|---|---|
|id|UUID|Identificador|
|user_id|UUID|Usuário proprietário|
|category_id|UUID|Categoria|
|description|VARCHAR|Descrição|
|amount|NUMERIC(12,2)|Valor|
|type|VARCHAR|income ou expense|
|date|DATE|Data|
|created_at|TIMESTAMP|Cadastro|
|updated_at|TIMESTAMP|Atualização|

## 7.4. Tabela budgets

|Campo|Tipo|Descrição|
|---|---|---|
|id|UUID|Identificador|
|user_id|UUID|Proprietário|
|category_id|UUID|Categoria|
|amount|NUMERIC(12,2)|Limite|
|month|DATE|Mês de referência|
|created_at|TIMESTAMP|Cadastro|

## 7.5. Tabela goals

|Campo|Tipo|Descrição|
|---|---|---|
|id|UUID|Identificador|
|user_id|UUID|Proprietário|
|name|VARCHAR|Nome da meta|
|target_amount|NUMERIC(12,2)|Valor desejado|
|current_amount|NUMERIC(12,2)|Valor acumulado|
|deadline|DATE|Prazo|
|created_at|TIMESTAMP|Cadastro|

## 7.6. Tabela financial_records

Opcional para registrar aportes e retiradas de metas, permitindo manter o histórico de evolução.

|Campo|Tipo|Descrição|
|---|---|---|
|id|UUID|Identificador|
|goal_id|UUID|Meta relacionada|
|user_id|UUID|Proprietário|
|amount|NUMERIC(12,2)|Valor movimentado|
|type|VARCHAR|contribution ou withdrawal|
|created_at|TIMESTAMP|Data|

# 8. SCRIPT SQL INICIAL

Executar no SQL Editor do Supabase.

sql

```
create extension if not exists pgcrypto;

create table public.profiles (
    id uuid primary key references auth.users(id)
        on delete cascade,
    name varchar(120),
    created_at timestamptz default now()
);

create table public.categories (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id)
        on delete cascade,
    name varchar(100) not null,
    type varchar(20) not null
        check (type in ('income', 'expense')),
    color varchar(20) default '#64748b',
    created_at timestamptz default now()
);

create table public.transactions (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id)
        on delete cascade,
    category_id uuid,
    description varchar(255) not null,
    amount numeric(12,2) not null check (amount > 0),
    type varchar(20) not null
        check (type in ('income', 'expense')),
    date date not null,
    created_at timestamptz default now(),
    updated_at timestamptz default now(),

    constraint transactions_category_fk
        foreign key (category_id, user_id)
        references public.categories(id, user_id)
);

alter table public.categories
    add constraint categories_id_user_unique
    unique (id, user_id);

create table public.budgets (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id)
        on delete cascade,
    category_id uuid not null,
    amount numeric(12,2) not null check (amount > 0),
    month date not null,
    created_at timestamptz default now(),

    foreign key (category_id, user_id)
        references public.categories(id, user_id),

    unique (user_id, category_id, month)
);

create table public.goals (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id)
        on delete cascade,
    name varchar(120) not null,
    target_amount numeric(12,2) not null
        check (target_amount > 0),
    current_amount numeric(12,2) not null default 0
        check (current_amount >= 0),
    deadline date,
    created_at timestamptz default now()
);

create table public.financial_records (
    id uuid primary key default gen_random_uuid(),
    goal_id uuid not null references public.goals(id)
        on delete cascade,
    user_id uuid not null references auth.users(id)
        on delete cascade,
    amount numeric(12,2) not null check (amount > 0),
    type varchar(20) not null
        check (type in ('contribution', 'withdrawal')),
    created_at timestamptz default now()
);
```

Observação: a constraint de chave estrangeira composta de `transactions` depende da constraint única em `categories`. No script, ela é criada logo após a criação das tabelas; em uma migração, pode ser criada antes da tabela `transactions` para manter a ordem de dependências. A tabela `categories` deve ter a chave única `(id, user_id)` antes de criar essa chave estrangeira.

# 9. SEGURANÇA DO BANCO DE DADOS

O Supabase deverá utilizar Row Level Security (RLS).

Exemplo de configuração:

sql

```
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.transactions enable row level security;
alter table public.budgets enable row level security;
alter table public.goals enable row level security;
alter table public.financial_records enable row level security;
```

Políticas para movimentações:

sql

```
create policy "Users can view own transactions"
on public.transactions
for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can insert own transactions"
on public.transactions
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Users can update own transactions"
on public.transactions
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete own transactions"
on public.transactions
for delete
to authenticated
using (auth.uid() = user_id);
```

Criar políticas equivalentes para as outras tabelas, sempre garantindo que o usuário só possa acessar registros pertencentes ao seu próprio `auth.uid()`.

Também deverá ser validada a propriedade das metas nos registros financeiros e a consistência entre usuário e categoria.

**Regra de segurança:** nunca colocar a chave `service_role` do Supabase no frontend. Utilizar somente a chave pública `anon` ou a chave publicável apropriada, sempre com RLS configurado.

# 10. CONFIGURAÇÃO INICIAL DO PROJETO

## 10.1. Criar projeto React

bash

```
npm create vite@latest controle-gastos -- --template react-ts

cd controle-gastos

npm install
```

## 10.2. Instalar dependências

bash

```
npm install @supabase/supabase-js
npm install react-router-dom
npm install recharts
npm install lucide-react
npm install date-fns
```

## 10.3. Configurar Tailwind CSS

Instalar:

bash

```
npm install tailwindcss @tailwindcss/vite
```

Configurar o plugin no `vite.config.ts`:

typescript

```
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ]
})
```

No arquivo `src/index.css`:

css

```
@import "tailwindcss";
```

## 10.4. Variáveis de ambiente

Criar `.env`:

env

```
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SUA_CHAVE_PUBLICA
```

Não versionar o arquivo `.env`.

Criar `.env.example`:

env

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

## 10.5. Configurar Supabase

Arquivo: `src/services/supabase.ts`

typescript

```
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Configure as variáveis do Supabase')
}

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)
```

# 11. TIPAGEM DOS DADOS

Arquivo: `src/types/index.ts`

typescript

```
export type TransactionType = 'income' | 'expense'

export interface Category {
  id: string
  user_id: string
  name: string
  type: TransactionType
  color: string
}

export interface Transaction {
  id: string
  user_id: string
  category_id: string | null
  description: string
  amount: number
  type: TransactionType
  date: string
  created_at: string
}

export interface Budget {
  id: string
  user_id: string
  category_id: string
  amount: number
  month: string
}

export interface Goal {
  id: string
  user_id: string
  name: string
  target_amount: number
  current_amount: number
  deadline: string | null
}
```

# 12. IMPLEMENTAÇÃO DO CRUD

## 12.1. Cadastrar movimentação

Arquivo: `src/services/transactionService.ts`

typescript

```
import { supabase } from './supabase'
import type { TransactionType } from '../types'

interface TransactionInput {
  description: string
  amount: number
  category_id: string | null
  type: TransactionType
  date: string
}

export async function createTransaction(
  input: TransactionInput
) {
  const {
    data: { user }
  } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Usuário não autenticado')
  }

  if (!input.description.trim()) {
    throw new Error('Informe a descrição')
  }

  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    throw new Error('Valor inválido')
  }

  const { data, error } = await supabase
    .from('transactions')
    .insert({
      ...input,
      user_id: user.id
    })
    .select()
    .single()

  if (error) throw error

  return data
}
```

## 12.2. Listar movimentações

typescript

```
export async function getTransactions() {
  const { data, error } = await supabase
    .from('transactions')
    .select(`
      *,
      categories (
        name,
        color
      )
    `)
    .order('date', { ascending: false })

  if (error) throw error

  return data
}
```

## 12.3. Editar movimentação

typescript

```
export async function updateTransaction(
  id: string,
  input: Partial<{
    description: string
    amount: number
    category_id: string | null
    type: 'income' | 'expense'
    date: string
  }>
) {
  const { data, error } = await supabase
    .from('transactions')
    .update({
      ...input,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error

  return data
}
```

## 12.4. Excluir movimentação

typescript

```
export async function deleteTransaction(id: string) {
  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', id)

  if (error) throw error
}
```

As políticas RLS deverão proteger todas as operações. O frontend também deverá validar os campos antes de enviar os dados.

# 13. REGRAS DE NEGÓCIO E CÁLCULOS

## 13.1. Saldo financeiro

Fórmula:

text

```
Saldo = Total de Receitas - Total de Despesas
```

Arquivo: `src/utils/calculations.ts`

typescript

```
import type { Transaction } from '../types'

export function calculateFinancialSummary(
  transactions: Transaction[]
) {
  const income = transactions
    .filter(item => item.type === 'income')
    .reduce((total, item) => total + item.amount, 0)

  const expenses = transactions
    .filter(item => item.type === 'expense')
    .reduce((total, item) => total + item.amount, 0)

  return {
    income,
    expenses,
    balance: income - expenses
  }
}
```

Para aplicações financeiras com maior exigência de precisão, utilizar cálculos em centavos inteiros ou biblioteca de decimal, evitando erros de ponto flutuante.

## 13.2. Formatação de moeda

Arquivo: `src/utils/currency.ts`

typescript

```
export function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value)
}
```

## 13.3. Orçamento disponível

text

```
Disponível = Limite do Orçamento - Total de Despesas
```

## 13.4. Progresso da meta

text

```
Progresso = (Valor Acumulado / Valor Desejado) * 100
```

O percentual deverá ser limitado visualmente a 100%, sem perder o valor real acumulado.

# 14. GRÁFICOS DINÂMICOS

A biblioteca Recharts será responsável pela visualização dos dados.

## 14.1. Gráfico de despesas por categoria

Tipo: gráfico de pizza.

Dados:

- Alimentação.
- Transporte.
- Moradia.
- Saúde.
- Lazer.
- Outros.

## 14.2. Gráfico de receitas versus despesas

Tipo: gráfico de barras.

Eixo X: meses.

Séries:

- Receitas.
- Despesas.

## 14.3. Gráfico de evolução financeira

Tipo: gráfico de linha.

Apresentará a evolução do saldo ao longo dos meses.

Os gráficos deverão receber dados provenientes do banco de dados, respeitando os filtros aplicados pelo usuário.

# 15. INTERFACE E EXPERIÊNCIA DO USUÁRIO

## 15.1. Layout principal

A aplicação terá:

- Menu lateral.
- Cabeçalho.
- Área principal.
- Cards financeiros.
- Gráficos.
- Tabelas.

## 15.2. Menu de navegação

text

```
CONTROLE DE GASTOS

Dashboard
Lançamentos
Categorias
Relatórios
Orçamentos
Metas
Perfil
Sair
```

## 15.3. Identidade visual

Sugestão de cores:

|Elemento|Cor|
|---|---|
|Fundo|#F8FAFC|
|Sidebar|#0F172A|
|Primária|#2563EB|
|Receitas|#16A34A|
|Despesas|#DC2626|
|Texto|#1E293B|
|Bordas|#E2E8F0|

## 15.4. Responsividade

A aplicação deverá funcionar em:

- Computadores.
- Notebooks.
- Tablets.
- Smartphones.

No celular, o menu lateral deverá ser substituído por uma navegação adaptada.

# 16. FILTROS E PESQUISAS

O módulo de movimentações deverá possuir:

- Pesquisa por descrição.
- Filtro por categoria.
- Filtro por tipo.
- Data inicial.
- Data final.
- Ordenação por data.
- Ordenação por valor.

Os filtros deverão ser aplicados às consultas realizadas no banco de dados, evitando carregar registros desnecessários.

# 17. RELATÓRIOS E EXPORTAÇÃO

O usuário poderá gerar relatórios contendo:

- Período selecionado.
- Total de receitas.
- Total de despesas.
- Saldo.
- Despesas por categoria.
- Histórico de movimentações.

Formatos de exportação:

- CSV.
- PDF.

Os arquivos deverão respeitar os filtros e os dados pertencentes ao usuário autenticado.

# 18. TESTES

## 18.1. Testes funcionais

- [ ] Cadastro de usuário.
- [ ] Login.
- [ ] Logout.
- [ ] Cadastro de receita.
- [ ] Cadastro de despesa.
- [ ] Edição de movimentação.
- [ ] Exclusão de movimentação.
- [ ] Cadastro de categoria.
- [ ] Edição de categoria.
- [ ] Exclusão de categoria.
- [ ] Cálculo correto do saldo.
- [ ] Atualização dos gráficos.
- [ ] Aplicação de filtros.
- [ ] Cadastro de orçamento.
- [ ] Cadastro de meta.
- [ ] Exportação de relatórios.

## 18.2. Testes de segurança

- [ ] Usuário não acessa registros de outro usuário.
- [ ] Usuário não altera registros de outro usuário.
- [ ] Usuário não exclui registros de outro usuário.
- [ ] Rotas privadas exigem autenticação.
- [ ] RLS está habilitado em todas as tabelas.
- [ ] Chaves administrativas não são expostas.
- [ ] Categorias e metas são vinculadas ao proprietário correto.

## 18.3. Testes de interface

- [ ] Layout desktop.
- [ ] Layout mobile.
- [ ] Estados de carregamento.
- [ ] Mensagens de erro.
- [ ] Mensagens de sucesso.
- [ ] Formulários com validação.
- [ ] Confirmação de exclusão.

# 19. PUBLICAÇÃO DO PROJETO

## 19.1. GitHub

Criar um repositório para armazenar o código.

bash

```
git init

git add .

git commit -m "feat: initial project structure"

git branch -M main

git remote add origin URL_DO_REPOSITORIO

git push -u origin main
```

## 19.2. Vercel

1. Acessar [https://vercel.com/](https://vercel.com/)
2. Conectar a conta do GitHub.
3. Importar o repositório.
4. Configurar as variáveis de ambiente.
5. Realizar o deploy.
6. Testar a aplicação publicada.

## 19.3. Supabase

1. Criar projeto.
2. Configurar o banco PostgreSQL.
3. Executar as migrações SQL.
4. Configurar autenticação.
5. Habilitar RLS.
6. Criar as políticas de acesso.
7. Configurar as variáveis de ambiente.

# 20. ETAPAS DE DESENVOLVIMENTO

|Etapa|Atividade|Prioridade|
|---|---|---|
|1|Configuração do ambiente|Alta|
|2|Configuração do Supabase|Alta|
|3|Modelagem do banco|Alta|
|4|Autenticação|Alta|
|5|Layout principal|Alta|
|6|CRUD de categorias|Alta|
|7|CRUD de movimentações|Alta|
|8|Dashboard|Alta|
|9|Gráficos|Alta|
|10|Filtros|Média|
|11|Relatórios|Média|
|12|Orçamentos|Média|
|13|Metas financeiras|Média|
|14|Exportação|Média|
|15|Testes e publicação|Alta|

# 21. CRITÉRIOS DE CONCLUSÃO

O projeto será considerado funcional quando:

1. O usuário conseguir criar uma conta e acessar o sistema.
2. Os registros forem salvos no PostgreSQL.
3. O usuário conseguir cadastrar, editar e excluir movimentações.
4. O sistema calcular receitas, despesas e saldo automaticamente.
5. Os gráficos forem alimentados pelos dados reais.
6. Os filtros funcionarem corretamente.
7. Os dados permanecerem disponíveis após sair e entrar novamente.
8. O controle de acesso impedir acesso a dados de outros usuários.
9. A aplicação funcionar em computadores e dispositivos móveis.
10. O sistema estiver publicado e acessível pela internet.

# 22. RESULTADO ESPERADO

Ao finalizar o desenvolvimento, será entregue uma aplicação web Full Stack com:

- Interface moderna e responsiva.
- Autenticação de usuários.
- Banco de dados PostgreSQL.
- Persistência de informações.
- CRUD completo.
- Categorias personalizadas.
- Dashboard financeiro.
- Gráficos dinâmicos.
- Filtros e relatórios.
- Orçamentos mensais.
- Metas financeiras.
- Exportação de dados.
- Segurança com RLS.
- Publicação na internet.

# 23. CONSIDERAÇÕES FINAIS

O Controle de Gastos Pessoais foi planejado para demonstrar conhecimentos práticos em desenvolvimento de sistemas web.

O projeto vai além de uma página estática, pois envolve integração entre frontend e backend, modelagem de dados, autenticação, persistência, regras de negócio, operações CRUD e visualização de informações.

A combinação de React, TypeScript, Supabase e PostgreSQL permite construir uma aplicação organizada, escalável e adequada para apresentação em portfólio profissional.

**Nome sugerido do repositório:** `controle-gastos-pessoais`

**Descrição sugerida:** Sistema web Full Stack para gerenciamento financeiro pessoal, com autenticação, operações CRUD, dashboard interativo, relatórios e gráficos dinâmicos.

**Status inicial:** Planejamento e especificação técnica.

**Próximo passo:** Implementação da estrutura inicial, banco de dados e autenticação.