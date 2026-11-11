---
version: 1
slug: "src-pages-dashboard-tsx"
primary_target: "src/pages/Dashboard.tsx"
related_targets: []
---

# Dashboard (rota `/`)

Modo: Operate. Primeira tela depois do login; recrutador avaliando o portfólio e, no futuro, o próprio usuário conferindo o mês.

Tarefa: responder "como estou neste mês?" (mês em destaque) e, logo abaixo, mostrar a evolução dos últimos 6 meses. Navegação mês a mês (‹ mês ›), mês na URL (`?mes=yyyy-MM`). Indicadores da especificação: saldo, receitas, despesas, quantidade de lançamentos, despesas por categoria, evolução mensal.

Restrições: identidade atual mantida (PRODUCT.md); totais vêm das RPCs do banco, nunca somados no navegador; gráficos com Recharts.

## Direction contract

THESIS: O mês como uma ficha clara: três números com a comparação ao mês anterior, para onde foi o dinheiro e como este mês se encaixa nos últimos seis. Recusa o painel de mosaico com dez widgets do mesmo peso.

OWN-WORLD: Shell azul-marinho #0f172a, fundo #f8fafc, cartões brancos com borda #e2e8f0 e sombra suave, azul #2563eb só para ação e mês selecionado, verde #15803d receita, vermelho #b91c1c despesa, cores próprias de cada categoria nos gráficos de categoria. Fonte do sistema, algarismos tabulares, sinais +/−.

STORY: Ao abrir, a pessoa lê o saldo do mês e se gastou mais ou menos que no mês anterior; vê as maiores categorias de despesa; confere a tendência de seis meses; clica numa categoria ou num mês para ir aos lançamentos ou navegar.

FIRST VIEWPORT: Topo: seletor ‹ Novembro de 2026 › à esquerda, "Ver lançamentos do mês" à direita. Linha de três cartões iguais (Receitas, Despesas, Saldo do mês) com valor grande e variação vs. mês anterior. Linha seguinte: rosca de despesas por categoria com total no centro e lista ranqueada ao lado (≈40%); barras receitas x despesas de 6 meses (≈60%). Abaixo da dobra: evolução do saldo acumulado e últimos lançamentos do mês.

FORM: Mês em foco, posição 1 da lista ordenada (escolhido pelo usuário entre as estruturas sorteadas 7, 1, 3). seed:ebe3556175294331. Movimento-assinatura: o gráfico de 6 meses também é o seletor de mês: as barras do mês selecionado ficam em cor plena, as demais esmaecidas, e clicar numa barra navega para aquele mês.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
