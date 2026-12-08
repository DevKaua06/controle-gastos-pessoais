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

**Implementação (`src/pages/Budgets.tsx`):** tabela por mês (`?mes=yyyy-MM`) com Categoria, Limite, Gasto, Restante e Situação. A situação é escrita num selo ("Dentro do limite", "Atenção" a partir de 80% do limite, "Estourou R$ X" acima de 100%), e a barra do gasto usa a mesma cor (azul, âmbar ou vermelho, validadas para daltonismo). Os estourados aparecem primeiro, e há linha de total. "Copiar de {mês anterior}" cria de uma vez os limites que existiam no mês anterior, mantendo os que já existem. As categorias de despesa sem orçamento aparecem abaixo, com "Definir limite". O Dashboard mostra um aviso com os orçamentos estourados ou perto do limite do mês.

## 4.7. Metas financeiras

Permitir criar objetivos financeiros.

Exemplo:

- Nome: Reserva de emergência.
- Valor desejado: R$ 10.000.
- Valor acumulado: R$ 3.500.
- Progresso: 35%.

**Implementação (`src/pages/Goals.tsx`):** abas "Em andamento" e "Concluídas"; cada meta é um cartão com anel de progresso (o número mostra o percentual real), "R$ guardado de R$ desejado" e o ritmo ("Guarde R$ X/mês até {prazo}", "Faltam R$ X", "Prazo vencido" ou "Meta atingida"). Aporte e retirada são registrados em `financial_records`, e o banco atualiza o valor guardado; uma retirada maior que o saldo é recusada. O histórico de cada meta abre só quando pedido.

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
7. Os totais e indicadores são calculados no PostgreSQL (funções RPC) e formatados pela aplicação.
8. Os gráficos são atualizados.
9. O usuário pode cadastrar, editar ou excluir registros.
10. A interface reflete os dados persistidos.

# 6. ESTRUTURA DE PASTAS

Camadas: `pages/` → `hooks/` → `services/*Service.ts` (todas as consultas ao Supabase) → Supabase. Regras de negócio puras ficam em `utils/`.

text

```
controle-gastos-pessoais/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx        (Sidebar + Header + <Outlet>)
│   │   │   ├── AuthLayout.tsx       (telas de login/cadastro)
│   │   │   ├── Sidebar.tsx
│   │   │   ├── MobileNav.tsx        (navegação no celular)
│   │   │   ├── Header.tsx
│   │   │   └── navItems.ts          (itens do menu)
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── ConfirmDialog.tsx    (confirmação de exclusão)
│   │   │   ├── SegmentedControl.tsx
│   │   │   ├── IconButton.tsx
│   │   │   ├── Pagination.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── Spinner.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   └── ErrorState.tsx
│   │   ├── categories/              (formulário, seletor de cor, ícone)
│   │   ├── transactions/            (barra de filtros, lista/tabela, formulário)
│   │   ├── Money.tsx                (valor em BRL com sinal e cor)
│   │   ├── CategoryDot.tsx
│   │   ├── StatCard.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── PublicRoute.tsx
│   │
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── ForgotPassword.tsx
│   │   ├── ResetPassword.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Transactions.tsx
│   │   ├── Categories.tsx
│   │   ├── Reports.tsx
│   │   ├── Budgets.tsx
│   │   ├── Goals.tsx
│   │   ├── Profile.tsx
│   │   ├── ComingSoon.tsx           (provisória para módulos futuros)
│   │   └── NotFound.tsx
│   │
│   ├── services/
│   │   ├── supabase.ts
│   │   ├── authService.ts
│   │   ├── profileService.ts
│   │   ├── transactionService.ts
│   │   ├── categoryService.ts
│   │   ├── budgetService.ts
│   │   ├── goalService.ts
│   │   └── reportService.ts         (chamadas RPC de agregação)
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useToast.ts
│   │   ├── useAsyncData.ts          (busca com descarte de respostas antigas)
│   │   ├── useTransactions.ts
│   │   └── useCategories.ts
│   │
│   ├── contexts/
│   │   ├── AuthContext.ts           (createContext + tipo)
│   │   ├── AuthProvider.tsx         (sessão + perfil)
│   │   ├── ToastContext.ts
│   │   └── ToastProvider.tsx        (mensagens de sucesso e erro)
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── utils/
│   │   ├── calculations.ts
│   │   ├── currency.ts
│   │   ├── date.ts
│   │   ├── errors.ts                (erros do Supabase → PT-BR)
│   │   ├── validation.ts            (e-mail e senha)
│   │   ├── transactionFilters.ts    (filtros ↔ URL)
│   │   ├── export.ts                (CSV e PDF)
│   │   └── *.test.ts                (testes com Vitest)
│   │
│   ├── App.tsx                      (rotas)
│   ├── main.tsx
│   └── index.css                    (tokens de cor em @theme)
│
├── supabase/
│   └── migrations/
│       ├── 001_initial_schema.sql
│       └── 002_aggregations_and_hardening.sql
│
├── .env.example
├── .gitignore
├── vercel.json                      (rewrite da SPA)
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
|month|DATE|Mês de referência (sempre o dia 1)|
|category_type|VARCHAR|Sempre `expense`: orçamento só em categoria de despesa|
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

Registra aportes e retiradas de metas e mantém o histórico de evolução. É somente inserção (não há edição nem exclusão), e cada registro atualiza `goals.current_amount` por trigger.

|Campo|Tipo|Descrição|
|---|---|---|
|id|UUID|Identificador|
|goal_id|UUID|Meta relacionada|
|user_id|UUID|Proprietário|
|amount|NUMERIC(12,2)|Valor movimentado|
|type|VARCHAR|contribution ou withdrawal|
|created_at|TIMESTAMP|Data|

# 8. SCRIPTS SQL (MIGRAÇÕES)

O SQL fica versionado em `supabase/migrations/` e é a fonte da verdade do schema. Execute os arquivos **em ordem** no SQL Editor do Supabase:

|Arquivo|Conteúdo|
|---|---|
|`001_initial_schema.sql`|Tabelas, índices, triggers (`updated_at`, criação de perfil e categorias no cadastro, saldo das metas) e todas as políticas RLS|
|`002_aggregations_and_hardening.sql`|`user_id` com default `auth.uid()`, orçamento só em despesa, `current_amount` protegido, índice para agregações e as funções RPC de totais|

Mudanças no schema sempre entram em um **novo** arquivo numerado. `src/types/index.ts` deve ser atualizado junto.

## 8.1. Regras garantidas pelo banco

- **Cadastro:** o trigger `handle_new_user` cria o `profiles` (nome vindo de `raw_user_meta_data.name`) e as 14 categorias iniciais. O frontend envia `name` nos metadados do `signUp` e **não** cria categorias.
- **Categoria do lançamento:** a FK composta `transactions (category_id, user_id, type) → categories (id, user_id, type)` exige que a categoria seja do mesmo usuário **e** do mesmo tipo. Ao trocar o `type` de um lançamento, troque ou limpe `category_id` no mesmo update.
- **Exclusão de categoria:** os lançamentos ficam sem categoria (`category_id = null`) e os orçamentos dela são excluídos.
- **Orçamentos:** `month` é sempre o primeiro dia do mês; um orçamento por (usuário, categoria, mês); só categorias de despesa.
- **Metas:** `current_amount` só muda por inserção em `financial_records` (o usuário não tem permissão de gravar a coluna). Uma retirada maior que o saldo falha na checagem `current_amount >= 0`.
- **`user_id`:** preenchido automaticamente com o usuário logado; o frontend não precisa enviar.
- **`updated_at`:** atualizado por trigger; o frontend não envia.

# 9. SEGURANÇA DO BANCO DE DADOS

Todas as tabelas têm Row Level Security (RLS) habilitado, com políticas que restringem cada linha ao `auth.uid()` do dono. **O banco é a fronteira de segurança**: a validação no frontend é só para experiência do usuário.

Padrão das políticas (o `(select auth.uid())` é avaliado uma vez por consulta, não por linha):

sql

```
create policy "Users can view own transactions"
    on public.transactions for select to authenticated
    using ((select auth.uid()) = user_id);
```

- `profiles`: somente leitura e edição do próprio perfil (a criação é feita pelo trigger).
- `categories`, `transactions`, `budgets`, `goals`: select, insert, update e delete do próprio usuário.
- `financial_records`: somente select e insert (histórico imutável).
- Funções RPC: `security invoker` (o RLS vale dentro delas) e executáveis apenas por `authenticated`.
- As FKs compostas garantem que categorias e metas referenciadas pertencem ao mesmo usuário.

**Regra de segurança:** nunca colocar a chave `service_role` do Supabase no frontend. Utilizar somente a chave pública `anon` ou a chave publicável apropriada, sempre com RLS configurado.

# 10. CONFIGURAÇÃO INICIAL DO PROJETO

## 10.1. Dependências

O projeto usa Vite + React + TypeScript, com:

bash

```
npm install @supabase/supabase-js react-router-dom recharts lucide-react date-fns
npm install tailwindcss @tailwindcss/vite
npm install -D vitest
```

Na etapa de exportação: `npm install jspdf jspdf-autotable`.

## 10.2. Tailwind CSS v4

Configurado pelo plugin `@tailwindcss/vite` em `vite.config.ts` (não há `tailwind.config.js`). Os tokens de cor da seção 15.3 estão em `@theme` no `src/index.css` e viram utilitários: `bg-background`, `bg-sidebar`, `bg-primary`, `text-income`, `text-expense`, `text-content`, `text-muted`, `border-line`.

## 10.3. Variáveis de ambiente

Copiar `.env.example` para `.env` (o `.env` não é versionado):

env

```
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SUA_CHAVE_PUBLICA
```

## 10.4. Cliente Supabase

`src/services/supabase.ts` cria o cliente e lança erro na importação se as variáveis não estiverem configuradas.

# 11. TIPAGEM DOS DADOS

Arquivo: `src/types/index.ts`, mantido em sincronia manual com as migrações. Contém:

- Tabelas: `Profile`, `Category`, `Transaction`, `TransactionWithCategory` (com o join da categoria), `Budget`, `Goal`, `FinancialRecord`.
- Uniões: `TransactionType = 'income' | 'expense'`, `FinancialRecordType = 'contribution' | 'withdrawal'`.
- Retornos das RPCs: `FinancialSummary`, `MonthlyTotal`, `CategoryTotal`, `BudgetStatus`.

O `tsconfig` usa `verbatimModuleSyntax` (importar tipos com `import type`) e `erasableSyntaxOnly` (sem `enum`; use uniões de strings).

# 12. IMPLEMENTAÇÃO DO CRUD

Todas as consultas ficam em `src/services/*Service.ts`. Regras:

- Não enviar `user_id` (default `auth.uid()`) nem `updated_at` (trigger).
- Não chamar `supabase.auth.getUser()` a cada operação: o RLS já identifica o usuário pelo token da sessão.
- Filtros, ordenação e paginação são feitos **na consulta**, não no navegador.
- Erros do Supabase são traduzidos para português em `utils/errors.ts`.

## 12.1. Cadastrar movimentação

typescript

```
export async function createTransaction(input: TransactionInput) {
  const { data, error } = await supabase
    .from('transactions')
    .insert(input)
    .select('*, categories(name, color)')
    .single()

  if (error) throw error
  return data as TransactionWithCategory
}
```

## 12.2. Listar movimentações (com filtros e paginação)

typescript

```
let query = supabase
  .from('transactions')
  .select('*, categories(name, color)', { count: 'exact' })

if (filters.search) query = query.ilike('description', `%${filters.search}%`)
if (filters.type) query = query.eq('type', filters.type)
if (filters.categoryId) query = query.eq('category_id', filters.categoryId)
if (filters.startDate) query = query.gte('date', filters.startDate)
if (filters.endDate) query = query.lte('date', filters.endDate)

const { data, count, error } = await query
  .order(filters.sortBy, { ascending: filters.ascending })
  .range(from, to)
```

## 12.3. Editar movimentação

typescript

```
export async function updateTransaction(id: string, input: Partial<TransactionInput>) {
  const { data, error } = await supabase
    .from('transactions')
    .update(input) // updated_at é preenchido pelo trigger
    .eq('id', id)
    .select('*, categories(name, color)')
    .single()

  if (error) throw error
  return data as TransactionWithCategory
}
```

Ao mudar `type`, o formulário envia também o novo `category_id` (ou `null`).

## 12.4. Excluir movimentação

typescript

```
export async function deleteTransaction(id: string) {
  const { error } = await supabase.from('transactions').delete().eq('id', id)
  if (error) throw error
}
```

# 13. REGRAS DE NEGÓCIO E CÁLCULOS

## 13.1. Precisão decimal

Valores chegam como `number` (de `numeric(12,2)`). Somas no frontend são feitas em **centavos inteiros** (`toCents`/`fromCents` em `src/utils/currency.ts`), nunca somando floats. A entrada do usuário é interpretada por `parseCurrencyInput` (aceita `1.234,56`, `R$ 50`, `1234.56`) e exibida com `formatCurrency` (BRL).

## 13.2. Totais: no banco (RPC)

A API do Supabase limita as respostas a 1000 linhas. Por isso, os totais do dashboard, dos relatórios e dos orçamentos são calculados no PostgreSQL:

|Função|Retorno|Uso|
|---|---|---|
|`get_financial_summary(p_start, p_end)`|receitas, despesas, saldo, quantidade|Cards do dashboard e relatórios|
|`get_monthly_totals(p_start, p_end)`|receitas e despesas por mês (inclui meses zerados)|Barras e evolução do saldo|
|`get_totals_by_category(p_type, p_start, p_end)`|total por categoria ("Sem categoria" incluída)|Pizza e relatórios|
|`get_budget_status(p_month)`|limite, gasto e disponível por orçamento|Página de orçamentos|

Datas são inclusivas; `null` em `p_start`/`p_end` significa sem limite. Exemplo de chamada: `supabase.rpc('get_financial_summary', { p_start, p_end }).single()`.

`calculateFinancialSummary` (em `utils/calculations.ts`) continua disponível para somar listas já carregadas.

## 13.3. Saldo, orçamento e metas

text

```
Saldo      = Total de Receitas − Total de Despesas
Disponível = Limite do Orçamento − Despesas da categoria no mês (pode ser negativo)
Progresso  = (Valor Acumulado / Valor Desejado) × 100
```

`calculateGoalProgress` retorna o `percent` real e um `displayPercent` limitado a 0–100 para as barras de progresso.

## 13.4. Datas

Datas do banco são strings `yyyy-MM-dd`. Sempre interpretar com `parseISO` / helpers de `src/utils/date.ts`: `new Date('2026-11-01')` é UTC e aparece como o dia anterior no Brasil. Usar `monthStartISO()` para `budgets.month`.

# 14. GRÁFICOS DINÂMICOS

A biblioteca Recharts será responsável pela visualização dos dados.

## 14.0. Dashboard implementado (`src/pages/Dashboard.tsx`)

- Mês em foco com navegação ‹ mês › (mês na URL, `?mes=yyyy-MM`; o mês atual não aparece na URL).
- Cards de receitas, despesas e saldo do mês, com variação em relação ao mês anterior. Os rodapés mostram a média mensal dos últimos 6 meses e o saldo acumulado.
- Rosca de despesas por categoria (5 maiores, demais em "Outras"), com lista de nomes, percentuais e valores; cada linha abre os lançamentos daquela categoria no mês.
- Barras de receitas x despesas dos últimos 6 meses. O gráfico também é o seletor de mês: o mês escolhido fica em cor plena e clicar numa barra ou no rótulo navega até ele.
- Evolução do saldo acumulado (área) e os 5 últimos lançamentos do mês.
- Cores das séries de receita e despesa nos gráficos (`--color-chart-income` #22c55e e `--color-chart-expense` #b91c1c) foram validadas para daltonismo; o par verde/vermelho do texto não passava. Cada gráfico tem tabela equivalente para leitores de tela.
- Recharts é carregado só quando o Dashboard abre (páginas carregadas sob demanda e bibliotecas em arquivos separados no build).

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

Os gráficos deverão receber dados provenientes do banco de dados, respeitando os filtros aplicados pelo usuário. Os dados vêm das funções RPC da seção 13.2 (`get_totals_by_category` para a pizza, `get_monthly_totals` para barras e linha). A evolução do saldo parte do saldo anterior ao período (`get_financial_summary(null, dia anterior ao início)`) e acumula mês a mês em centavos.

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

Implementação (`src/pages/Transactions.tsx`):

- Os filtros ficam na URL (`?q=&tipo=&categoria=&periodo=&de=&ate=&ordem=&pagina=`), então uma busca pode ser compartilhada e sobrevive ao recarregar a página. Leitura e escrita em `src/utils/transactionFilters.ts`.
- Atalhos de período: todo o período, este mês, mês passado, últimos 30 dias, este ano ou personalizado (data inicial e final).
- Categoria aceita "Sem categoria"; escolher um tipo limita a lista de categorias àquele tipo.
- A busca por descrição usa `ilike` com os curingas escapados e espera uma pausa na digitação antes de consultar.
- Paginação de 20 itens com `.range()` e total via `count: 'exact'`.

# 17. RELATÓRIOS E EXPORTAÇÃO

O usuário poderá gerar relatórios contendo:

- Período selecionado.
- Total de receitas.
- Total de despesas.
- Saldo.
- Despesas por categoria.
- Histórico de movimentações.

Formatos de exportação (`src/utils/export.ts`):

- **CSV:** gerado no navegador com BOM UTF-8 e separador `;`, para abrir corretamente no Excel em português. Os lançamentos são buscados em páginas (`.range`) até o fim, sem esbarrar no limite de 1000 linhas.
- **PDF:** `jspdf` + `jspdf-autotable`, com cabeçalho (período e totais) e tabela de lançamentos. A biblioteca é carregada sob demanda (`import()`) para não aumentar o bundle inicial.

Os arquivos deverão respeitar os filtros e os dados pertencentes ao usuário autenticado.

## 17.1. Implementação (`src/pages/Reports.tsx`)

- **Período:** Mensal (navegação mês a mês), Anual (ano a ano) ou Personalizado (data inicial e final). Fica na URL: `?modo=mensal&mes=2026-11`, `?modo=anual&ano=2026`, `?modo=personalizado&de=…&ate=…`.
- **Totais:** receitas, despesas, saldo e quantidade de lançamentos do período (RPC `get_financial_summary`).
- **Comparação mensal:** tabela com receitas, despesas, saldo e variação das despesas em relação ao mês anterior, com barras finas na mesma escala dentro das células. No modo mensal, mostra o mês escolhido em destaque e os 5 anteriores, e o rodapé é a média; nos demais, o rodapé é o total. Meses sem lançamentos ficam esmaecidos e sem variação. Cada mês abre os lançamentos dele.
- **Categorias:** despesas e receitas por categoria, com participação e barra proporcional.
- **PDF:** totais e comparação mensal, idênticos à tela (escolha do usuário), com cabeçalho, data de geração e numeração de páginas.
- **CSV:** todos os lançamentos do período (data, descrição, categoria, tipo e valor com sinal), em páginas de 1000 até o fim, com proteção contra injeção de fórmulas.

# 18. TESTES

## 18.0. Testes automatizados

`npm test` roda o Vitest sobre `src/utils/*.test.ts`: moeda, cálculos em centavos, datas, filtros, dashboard, relatórios, CSV, orçamentos, metas, mensagens de erro, validação e configuração do Supabase. Novas regras de negócio em `utils/` devem vir com testes.

Resultado da etapa 7 (todos os itens abaixo, com o detalhe de cada teste): [docs/TESTES.md](docs/TESTES.md).

## 18.1. Testes funcionais

- [x] Cadastro de usuário.
- [x] Login.
- [x] Logout.
- [x] Cadastro de receita.
- [x] Cadastro de despesa.
- [x] Edição de movimentação.
- [x] Exclusão de movimentação.
- [x] Cadastro de categoria.
- [x] Edição de categoria.
- [x] Exclusão de categoria.
- [x] Cálculo correto do saldo.
- [x] Atualização dos gráficos.
- [x] Aplicação de filtros.
- [x] Cadastro de orçamento.
- [x] Cadastro de meta.
- [x] Exportação de relatórios.

## 18.2. Testes de segurança

- [x] Usuário não acessa registros de outro usuário.
- [x] Usuário não altera registros de outro usuário.
- [x] Usuário não exclui registros de outro usuário.
- [x] Rotas privadas exigem autenticação.
- [x] RLS está habilitado em todas as tabelas.
- [x] Chaves administrativas não são expostas.
- [x] Categorias e metas são vinculadas ao proprietário correto.

## 18.3. Testes de interface

- [x] Layout desktop.
- [x] Layout mobile.
- [x] Estados de carregamento.
- [x] Mensagens de erro.
- [x] Mensagens de sucesso.
- [x] Formulários com validação.
- [x] Confirmação de exclusão.

# 19. PUBLICAÇÃO DO PROJETO

## 19.1. GitHub

O repositório git local já existe (branch `main`, um commit por etapa). Para publicar:

bash

```
git remote add origin URL_DO_REPOSITORIO

git push -u origin main
```

## 19.2. Vercel

1. Acessar [https://vercel.com/](https://vercel.com/)
2. Conectar a conta do GitHub.
3. Importar o repositório (framework: Vite).
4. Configurar as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
5. Realizar o deploy. O `vercel.json` redireciona todas as rotas para `index.html`, para que recarregar `/lancamentos` não dê 404.
6. Testar a aplicação publicada.

## 19.3. Supabase

1. Criar projeto.
2. Executar `001_initial_schema.sql` e depois `002_aggregations_and_hardening.sql` no SQL Editor (RLS e políticas já estão nos scripts).
3. Em **Authentication → URL Configuration**: definir o *Site URL* (domínio do Vercel) e adicionar em *Redirect URLs* o domínio de produção e `http://localhost:5173/**` (necessário para confirmação de e-mail e recuperação de senha).
4. Decidir se a confirmação de e-mail fica ligada (padrão). Ligada, o cadastro mostra "verifique seu e-mail" antes do primeiro login.
5. Copiar a URL e a chave pública para o `.env` e para o Vercel.

# 20. ETAPAS DE DESENVOLVIMENTO

O projeto é construído em etapas revisadas; cada etapa termina com build, lint e testes passando e vira um commit.

|Etapa|Atividade|Status|
|---|---|---|
|1|Ambiente (Vite, Tailwind, Supabase client), schema do banco (001), tipos e utils|Concluída|
|1.5|Ajustes de base: git, migração 002 (RPCs de totais, orçamento só em despesa, metas protegidas, `user_id` default), `vercel.json`, Vitest, documentação|Concluída|
|2|Autenticação (cadastro, login, logout, recuperação de senha, rotas protegidas) + layout (sidebar, navegação mobile, toasts, perfil)|Concluída|
|3|CRUD de categorias e de lançamentos, com filtros, ordenação e paginação na consulta|Concluída|
|4|Dashboard: cards e gráficos (pizza, barras, evolução do saldo) via RPC|Concluída|
|5|Relatórios + exportação CSV/PDF|Concluída|
|6|Orçamentos e metas financeiras|Concluída|
|7|Testes (checklists da seção 18, RLS com duas contas) e publicação (GitHub, Vercel, URLs do Supabase Auth)|Concluída — publicada em https://controle-gastos-pessoais-kappa.vercel.app|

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

**Status:** Etapas 1 a 6 concluídas: todos os módulos (autenticação, lançamentos, categorias, dashboard, relatórios com exportação, orçamentos e metas).

**Próximo passo:** publicar no GitHub e no Vercel e configurar as URLs do Supabase Auth.