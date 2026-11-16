# Testes

Resultado da etapa 7 (novembro de 2026). Os itens seguem a seção 18 da especificação.

## Testes automatizados

`npm test` roda 113 testes (Vitest) das regras de negócio em `src/utils`:

| Arquivo | O que cobre |
|---|---|
| `currency.test.ts` | formatação BRL, leitura de valores digitados (`1.234,56`), centavos |
| `calculations.test.ts` | resumo em centavos (0,1 + 0,2 = 0,3), disponível do orçamento, progresso de meta |
| `date.test.ts` | datas sem deslocamento de fuso, atalhos de período, mês na URL |
| `transactionFilters.test.ts` | filtros na URL, escape do ILIKE |
| `dashboard.test.ts` | variação %, saldo acumulado, top categorias, média mensal |
| `report.test.ts` / `reportPeriod.test.ts` | tabela comparativa, meses vazios, períodos mensal/anual/personalizado |
| `csv.test.ts` | CSV para Excel (BOM, `;`, vírgula decimal) e proteção contra injeção de fórmulas |
| `budget.test.ts` / `goal.test.ts` | situação do orçamento (80% / 100%), ritmo da meta até o prazo |
| `errors.test.ts` / `validation.test.ts` | mensagens de erro em português, validação de e-mail e senha |

O build (`npm run build`) também verifica os tipos de todo o código, inclusive dos testes.

## Testes de segurança (RLS), contra o banco real

Executados com duas contas reais (A = conta demo, B = conta de teste) e sem login, usando apenas a chave pública, como o navegador faz.

| Teste | Resultado |
|---|---|
| B lê lançamentos, categorias, orçamentos, metas, histórico e perfil de A | ✅ 0 linhas em todas as tabelas |
| B lê um lançamento de A pelo id | ✅ 0 linhas |
| B altera lançamento e meta de A | ✅ 0 linhas afetadas; valor de A intacto |
| B exclui lançamento e orçamento de A | ✅ 0 linhas afetadas |
| B insere lançamento em nome de A | ✅ recusado (42501, RLS) |
| B usa categoria de A / cria orçamento na categoria de A | ✅ recusado (23503, FK composta) |
| B faz aporte na meta de A | ✅ recusado (23503); saldo da meta de A intacto |
| Funções de totais chamadas por B | ✅ somam só os dados de B |
| Sem login: leitura, inserção e funções de totais | ✅ 0 linhas / recusado (42501) |
| Cadastro cria perfil e as 14 categorias padrão | ✅ |
| Despesa com categoria de receita / orçamento em categoria de receita | ✅ recusado (23503) |
| Gravar `goals.current_amount` direto | ✅ recusado (42501); só aportes e retiradas mudam o saldo |
| Retirada maior que o saldo da meta | ✅ recusada (23514) |
| Chave `service_role` / secreta no código publicado | ✅ ausente (só a chave pública) |
| `.env` versionado ou segredos no histórico do git | ✅ não |
| Rotas privadas sem login | ✅ redirecionam para `/entrar` |

## Testes funcionais e de interface

Verificados no app em execução (Edge headless controlado por script, com capturas em `docs/`), em 390 px (celular), 820 px (tablet, com toque emulado), 1024–1440 px (desktop):

- Cadastro, login, logout, erro de senha, recuperação de senha (telas), perfil.
- Lançamentos: criar, "salvar e adicionar outro", editar, excluir com confirmação, filtros (busca, tipo, categoria, período), ordenação, paginação, estados vazio/sem resultado/erro.
- Categorias: criar com cor, editar, excluir com aviso do impacto.
- Dashboard: navegação por mês, cartões com variação, gráficos com tooltip, mês vazio, aviso de orçamentos.
- Relatórios: modos mensal/anual/personalizado, CSV (aberto e conferido) e PDF (aberto e conferido).
- Orçamentos: copiar do mês anterior, definir limite, situação escrita, total.
- Metas: aporte, retirada (inclusive acima do saldo), histórico, abas de concluídas.
- Sem erros no console em nenhuma das telas capturadas.

As telas novas passaram por revisão de design independente (skill impeccable) até o veredito de publicação.
