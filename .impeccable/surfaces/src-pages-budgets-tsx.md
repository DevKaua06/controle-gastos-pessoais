---
version: 1
slug: "src-pages-budgets-tsx"
primary_target: "src/pages/Budgets.tsx"
related_targets: []
---

# Orçamentos (rota `/orcamentos`)

Modo: Operate. Definir limites de gasto por categoria de despesa no mês e acompanhar limite, gasto e restante (§4.6 e RF18).

Tarefa: navegar mês a mês (`?mes=yyyy-MM`), ver a tabela de limites, copiar os limites do mês anterior, criar, editar e excluir orçamentos; saber na hora quais estouraram. Alertas: atenção a partir de 80%, estourado acima de 100%, também avisados no Dashboard.

Restrições: identidade atual (DESIGN.md); situação calculada pela RPC get_budget_status; só categorias de despesa; um orçamento por categoria por mês.

## Direction contract

THESIS: O orçamento é uma tabela de cinco colunas rotuladas (Categoria, Limite, Gasto, Restante, Situação), como o exemplo da especificação, e a situação de cada linha está escrita, não só pintada. Recusa barras soltas sem o limite à vista, que o usuário achou confusas na primeira rodada.

OWN-WORLD: Shell azul-marinho, fundo #f8fafc, tabela em superfície branca com borda line; azul #2563eb para ação; barras de progresso: azul dentro do limite, âmbar #f59e0b em atenção, vermelho #b91c1c estourado; selos com fundo -soft e texto -strong (verde #15803d, âmbar #b45309, vermelho #b91c1c); algarismos tabulares; fonte do sistema.

STORY: A pessoa abre o mês, lê os três totais (Orçado, Gasto, Restante), percorre a tabela vendo o limite de cada categoria, quanto gastou e quanto resta ou excedeu, identifica pelo selo o que estourou e ajusta limites ou copia os do mês anterior.

FIRST VIEWPORT: Topo: ‹ mês › à esquerda; "Copiar do mês anterior" (secundário) e "Novo orçamento" (primário) à direita. Faixa com Orçado, Gasto e Restante. Tabela: Categoria (bolinha + nome), Limite, Gasto (valor + barra fina colorida pela situação), Restante (verde; "− R$ X" vermelho quando excede), Situação (selo), ações editar/excluir; linha Total no rodapé. Abaixo, categorias de despesa sem orçamento, com "Definir limite". No celular, cada linha vira um cartão com os mesmos rótulos.

FORM: Tabela de orçamento, posição 1 da lista da segunda rodada (re-roll pedido pelo usuário por falta de clareza; estruturas sorteadas 3, 1, 5; escolhida a 1). seed:623de36cd9f14a1b. Movimento-assinatura: o selo de situação que diz o estado em palavras ("Estourou R$ 60", "Atenção", "Dentro do limite") com a barra do gasto na mesma cor, e a ordem da tabela que põe os estourados primeiro.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
