# Controle de Gastos Pessoais

Aplicação web full stack de finanças pessoais: registre receitas e despesas, organize por categorias, acompanhe o mês no dashboard, exporte relatórios em CSV e PDF, defina orçamentos por categoria e guarde dinheiro para metas.

**🔗 Acesse:** [controle-gastos-pessoais-kappa.vercel.app](https://controle-gastos-pessoais-kappa.vercel.app)

**Conta de demonstração** (já com 3 meses de dados de exemplo):

| E-mail | Senha |
|---|---|
| `demo@controle-gastos.dev` | `Demo2026gastos` |

A conta de demonstração é **somente leitura**: dá para navegar por tudo, mas o banco recusa alterações. Para testar cadastro, edição e exclusão, crie sua própria conta; o cadastro é instantâneo e já vem com 14 categorias prontas.

![Dashboard](docs/etapa4-dashboard.png)

## Funcionalidades

- **Lançamentos:** cadastro rápido no celular e em lote no computador ("salvar e adicionar outro", atalhos de teclado), filtros por descrição, tipo, categoria e período, ordenação e paginação feitos no banco, filtros na URL.
- **Categorias:** cores próprias, contagem de uso e exclusão segura (os lançamentos ficam sem categoria).
- **Dashboard:** mês em foco com variação em relação ao mês anterior, despesas por categoria, receitas × despesas dos últimos 6 meses (o gráfico também é o seletor de mês), evolução do saldo e aviso de orçamentos estourados.
- **Relatórios:** mensal, anual ou personalizado, com tabela comparativa mês a mês. Exportação em **PDF** (igual à tela) e **CSV** (abre direto no Excel em português).
- **Orçamentos:** limite por categoria e mês, situação escrita ("Dentro do limite", "Atenção", "Estourou R$ X") e cópia dos limites do mês anterior.
- **Metas:** progresso, quanto guardar por mês até o prazo, aportes e retiradas com histórico.
- Responsivo do celular ao desktop, em português do Brasil, com valores sempre em reais.

| Relatórios | Orçamentos | Metas (celular) |
|---|---|---|
| ![Relatórios](docs/etapa5-relatorios.png) | ![Orçamentos](docs/etapa6-orcamentos.png) | ![Metas](docs/etapa6-metas-mobile.png) |

## Stack

React 19 + TypeScript (Vite) · Tailwind CSS v4 · Supabase (Auth + PostgreSQL) · Recharts · jsPDF · Vitest · Vercel

## Arquitetura

Não há backend próprio: o navegador fala direto com o Supabase, e **o banco é a fronteira de segurança**.

```mermaid
flowchart LR
  UI[React: pages] --> H[hooks] --> S[services] --> SB[(Supabase)]
  SB --> RLS{{RLS por usuário}}
  SB --> RPC[Funções SQL de totais]
  SB --> TRG[Triggers e FKs compostas]
```

- **Row Level Security** em todas as tabelas: cada usuário só lê e altera os próprios dados. Testado com duas contas reais (veja [docs/TESTES.md](docs/TESTES.md)).
- **Regras no PostgreSQL:**
  - a categoria de um lançamento precisa ser do mesmo usuário e do mesmo tipo (FK composta);
  - orçamento só em categoria de despesa;
  - o saldo das metas é atualizado por trigger a partir dos aportes, e o cliente não pode gravá-lo;
  - o cadastro cria o perfil e as categorias;
  - a conta de demonstração pública é somente leitura, inclusive senha e e-mail.
- **Totais calculados no banco** (funções RPC `security invoker`): o navegador nunca soma milhares de linhas, nem esbarra no limite de 1000 registros por resposta da API.
- **Dinheiro exato:** somas em centavos inteiros, valores `numeric(12,2)` e datas sem deslocamento de fuso.
- **Acessibilidade:** receita e despesa nunca dependem só da cor (sinal, ícone e texto), as cores dos gráficos foram validadas para daltonismo e cada gráfico tem uma tabela equivalente para leitores de tela.
- **Desempenho:** páginas e bibliotecas pesadas (gráficos, PDF) são carregadas sob demanda.

Documentação completa: [especificação](SISTEMA_DE_CONTROLE_DE_GASTOS_PESSOAIS.md) · [sistema visual](DESIGN.md) · [testes](docs/TESTES.md) · [migrações SQL](supabase/migrations/).

## Como rodar localmente

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie um projeto no [Supabase](https://supabase.com/) e execute no SQL Editor, nesta ordem:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_aggregations_and_hardening.sql`
   - `supabase/migrations/003_demo_read_only.sql` (protege a conta de demonstração; opcional se não houver uma)

3. Copie `.env.example` para `.env` e preencha com a URL e a chave **pública** (publishable/anon) do projeto. Nunca use a chave `service_role` no frontend.

4. Inicie:

   ```bash
   npm run dev
   ```

Para recriar os dados de exemplo de uma conta: `DEMO_EMAIL=... DEMO_PASSWORD=... node scripts/seed-demo.mjs`. Na conta demo protegida, libere antes no SQL Editor (`update public.demo_accounts set read_only = false;`) e proteja de novo depois.

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento (porta 5173) |
| `npm run build` | Checagem de tipos + build de produção |
| `npm test` | Testes automatizados (Vitest) |
| `npm run lint` | Lint (oxlint) |
| `npm run preview` | Pré-visualiza o build |

## Licença

[MIT](LICENSE)
